#!/usr/bin/env node
// 靜態網站檢查。不用安裝任何套件，Node 18 以上就能跑。
//
//   node .claude/check-site.mjs                檢查本機檔案，有錯誤時結束碼是 1
//   node .claude/check-site.mjs --live         等 GitHub Pages 更新，再確認每個檔案都開得起來（後面可以接網址）
//   node .claude/check-site.mjs --hook         給 Stop hook 用：改過網頁檔才檢查，有錯就請 Claude 先修好
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import { basename, dirname, join, relative, resolve, sep } from "node:path"
import { fileURLToPath } from "node:url"
import { execFileSync, spawnSync } from "node:child_process"
import vm from "node:vm"

const args = process.argv.slice(2)
const option = (name) => { const v = args.includes(name) && args[args.indexOf(name) + 1]; return v && !v.startsWith("--") ? v : null }
const ROOT = resolve(option("--root") || join(dirname(fileURLToPath(import.meta.url)), ".."))
const MB = 1024 * 1024
const IMAGE_LIMIT = 1.5 * MB
const VIDEO_LIMIT = 10 * MB
const IS_VIDEO = /\.(mp4|webm|mov|m4v|ogv)$/i
const IS_TEXT = /\.(html?|css|js|mjs)$/i
const SKIP_DIRS = new Set(["node_modules", ".git", ".claude", ".agents"])

const git = (...a) => {
  try { return execFileSync("git", ["-C", ROOT, "-c", "core.quotepath=off", ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trimEnd() } catch { return null }
}
const show = (file) => relative(ROOT, file).split(sep).join("/")
const read = (file) => readFileSync(file, "utf8")

// ───────── 檢查本機檔案 ─────────
function checkLocal() {
  const errors = []
  const hints = new Map() // 同一種提醒合併成一行，免得洗版
  const files = new Set() // 網站實際用到的檔案，--live 會逐一確認
  const ids = new Map()
  const anchors = []
  const userSite = /\.github\.io(\.git)?$/i.test(git("remote", "get-url", "origin") || basename(ROOT))
  const error = (where, text) => errors.push(`${where}  ${text}`)
  const hint = (kind, where) => hints.set(kind, [...(hints.get(kind) || []), where])

  const listing = new Map()
  const names = (dir) => {
    if (!listing.has(dir)) { let l = []; try { l = readdirSync(dir) } catch {} listing.set(dir, l) }
    return listing.get(dir)
  }
  // 逐層比對檔名：GitHub Pages 分大小寫，Windows 不分，本機看不出來
  const locate = (target) => {
    let dir = ROOT
    for (const part of relative(ROOT, target).split(sep)) {
      if (!part) continue
      if (part === ".." || !names(dir).includes(part)) {
        return { near: names(dir).find((n) => n.toLowerCase() === part.toLowerCase()) }
      }
      dir = join(dir, part)
    }
    return { found: dir }
  }

  // 檢查一個站內路徑，回傳實際檔案；外部網址和模板字串略過
  const use = (ref, base, where, soft) => {
    ref = String(ref).trim()
    if (!ref || /^([a-z][\w+.-]*:|\/\/|#)/i.test(ref) || /[{}<>]/.test(ref)) return null
    let path = ref.split(/[?#]/)[0]
    if (!path) return null
    try { path = decodeURIComponent(path) } catch {}
    if (path.startsWith("/")) {
      if (!userSite) { error(where, `「${ref}」用 / 開頭，在 GitHub Pages 專案網址會指錯位置，要改成相對路徑`); return null }
      path = path.slice(1); base = ROOT
    }
    let { found, near } = locate(resolve(base, path))
    if (found && statSync(found).isDirectory()) ({ found, near } = locate(join(found, "index.html")))
    if (!found) {
      if (near) error(where, `「${ref}」大小寫不符，實際檔名是 ${near}，上線後會找不到`)
      else if (soft) hint("程式裡提到、但專案裡沒有的檔案", `${where} ${ref}`)
      else error(where, `找不到檔案「${ref}」`)
      return null
    }
    if (!files.has(found)) {
      files.add(found)
      const size = statSync(found).size
      const mb = `${show(found)}（${(size / MB).toFixed(1)} MB）`
      if (size > 100 * MB) error(where, `${mb} 超過 100 MB，GitHub 會拒收`)
      else if (IS_VIDEO.test(found) ? size > VIDEO_LIMIT : /\.(jpe?g|png|webp|gif|avif)$/i.test(found) && size > IMAGE_LIMIT) hint("檔案太大，手機會載很久", mb)
      if (/\.css$/i.test(found)) checkCss(read(found), dirname(found), show(found))
    }
    return found
  }

  const checkCss = (css, base, where) => {
    const clean = css.replace(/\/\*[\s\S]*?\*\//g, (s) => s.replace(/[^\n]/g, " "))
    for (const m of clean.matchAll(/url\(\s*(["']?)([^"')]+)\1\s*\)/g)) use(m[2], base, `${where}:${lineAt(clean, m.index)}`)
  }

  const scripts = new Set()
  const checkJs = (code, where, base) => {
    try { new vm.Script(code, { filename: where }) } catch (e) {
      const line = String(e.stack).split("\n")[0].match(/:(\d+)$/)?.[1]
      error(line ? `${where}:${line}` : where, `JavaScript 語法錯誤，整支程式都不會執行：${e.message}`)
    }
    for (const m of code.matchAll(/(["'])((?:\.\/)?[\w\-.%]+\/[\w\-./%\u3000-\u9fff]+\.(?:json|png|jpe?g|webp|svg|gif|mp3|mp4|webm))\1/g)) {
      use(m[2], base, `${where}:${lineAt(code, m.index)}`, true)
    }
  }

  const pages = htmlFiles(ROOT)
  for (const page of pages) {
    files.add(page)
    const name = show(page), base = dirname(page)
    const { tags, blocks } = parseHtml(read(page))
    const seen = new Set()
    let title = false, viewport = false, placeholders = 0
    for (const { tag, at, line } of tags) {
      const where = `${name}:${line}`
      if (at.id !== undefined) {
        if (seen.has(at.id)) error(where, `id="${at.id}" 重複`)
        seen.add(at.id)
      }
      if (tag === "title") title = true
      if (tag === "meta" && at.name === "viewport") viewport = true
      if (tag === "html" && !at.lang) hint("<html> 沒寫 lang", name)
      if (tag === "img") {
        const path = (at.src || "").split(/[?#]/)[0]
        if (!at.src && !at.srcset) error(where, "<img> 沒有 src")
        if (IS_VIDEO.test(path)) error(where, `影片「${at.src}」放在 <img> 裡不會顯示，要改用 <video>`)
        if (at.alt === undefined) error(where, `圖片「${at.src}」沒有 alt（W3C 驗證會報錯）`)
        if (/placeholder/i.test(path)) placeholders++
      }
      if ((tag === "img" || tag === "video") && !(at.width && at.height)) hint("圖片或影片沒寫 width／height，載入時版面會跳", where)
      if (tag === "video" && at.autoplay !== undefined && (at.muted === undefined || at.playsinline === undefined)) hint("自動播放的影片要同時加 muted 和 playsinline，不然會被瀏覽器擋下或在 iPhone 跳全螢幕", where)
      for (const key of ["src", "href", "poster", "data"]) {
        if (at[key] === undefined || (key === "data" && tag !== "object") || tag === "base") continue
        const found = use(at[key], base, where)
        const hash = at[key].includes("#") ? at[key].split("#")[1] : ""
        if (tag === "a" && hash && !/^([a-z][\w+.-]*:|\/\/)/i.test(at[key])) anchors.push({ page: found || (at[key].startsWith("#") ? page : null), hash, where })
        if (tag === "script" && key === "src" && found && at.type !== "module" && !scripts.has(found)) { scripts.add(found); checkJs(read(found), show(found), base) }
      }
      for (const part of (at.srcset || "").split(",")) if (part.trim()) use(part.trim().split(/\s+/)[0], base, where)
    }
    for (const b of blocks) {
      if (b.tag === "style") checkCss(b.body, base, name)
      else if (!b.at.src && (!b.at.type || /javascript/i.test(b.at.type))) checkJs("\n".repeat(b.line - 1) + b.body, name, base)
    }
    if (!title) error(name, "沒有 <title>（W3C 驗證會報錯）")
    if (!viewport) hint("沒有 viewport，手機版面會縮成一小塊", name)
    if (placeholders) hint("還沒換掉的佔位圖", `${name} ${placeholders} 張`)
    ids.set(page, seen)
  }
  for (const { page, hash, where } of anchors) {
    let id = hash; try { id = decodeURIComponent(hash) } catch {}
    if (page && ids.has(page) && id !== "top" && !ids.get(page).has(id)) error(where, `連結「#${id}」指到的區塊不存在`)
  }

  // 離線快取清單：少一個檔案，整個 Service Worker 就裝不起來
  const sw = join(ROOT, "sw.js")
  if (existsSync(sw)) {
    const code = read(sw)
    files.add(sw)
    checkJs(code.replace(/\[[^\]]*\]/g, "[]"), "sw.js", ROOT)
    const list = code.match(/\b(?:CORE|PRECACHE\w*|ASSETS|FILES)\s*=\s*\[([\s\S]*?)\]/)
    if (list) {
      const cached = [...list[1].matchAll(/["'`]([^"'`]+)["'`]/g)].map((m) => use(m[1], ROOT, "sw.js 快取清單"))
      for (const js of scripts) if (!cached.includes(js)) hint("沒放進 sw.js 快取清單，離線時會打不開", show(js))
    }
  }
  return { errors, hints, files: [...files], pages }
}

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? (SKIP_DIRS.has(d.name) ? [] : htmlFiles(join(dir, d.name))) : /\.html?$/i.test(d.name) ? [join(dir, d.name)] : [])
}
function lineAt(text, index) { return text.slice(0, index).split("\n").length }
function parseHtml(html) {
  const blank = (s) => s.replace(/[^\n]/g, " ")
  const attrs = (s) => {
    const at = {}
    for (const m of s.matchAll(/([^\s=>"'/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) at[m[1].toLowerCase()] ??= (m[2] ?? m[3] ?? m[4] ?? "").replaceAll("&amp;", "&")
    return at
  }
  const blocks = [], tags = []
  html = html.replace(/<!--[\s\S]*?-->/g, blank)
  html = html.replace(/<(script|style)\b([^>]*)>([\s\S]*?)<\/\1\s*>/gi, (all, tag, a, body, index) => {
    const open = all.length - body.length - all.slice(all.lastIndexOf("</")).length
    blocks.push({ tag: tag.toLowerCase(), at: attrs(a), body, line: lineAt(html, index + open) })
    return all.slice(0, open) + blank(body) + all.slice(open + body.length)
  })
  for (const m of html.matchAll(/<([a-z][\w-]*)((?:\s+[^\s=>"'/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>"']+))?|\s*\/)*)\s*>/gi)) {
    tags.push({ tag: m[1].toLowerCase(), at: attrs(m[2]), line: lineAt(html, m.index) })
  }
  return { tags, blocks }
}

function report({ errors, hints, files, pages }) {
  const out = []
  if (errors.length) out.push(`✗ ${errors.length} 個錯誤，上線前要修好`, ...errors.slice(0, 30).map((e) => `  ${e}`))
  if (errors.length > 30) out.push(`  …還有 ${errors.length - 30} 個`)
  if (hints.size) out.push(`△ ${hints.size} 種提醒，不擋上線`)
  for (const [kind, places] of hints) out.push(`  ${kind}：${places.slice(0, 5).join("、")}${places.length > 5 ? ` 等 ${places.length} 處` : ""}`)
  if (!errors.length) out.push(`✓ ${pages.length} 頁、${files.length} 個檔案，沒有錯誤`)
  return out.join("\n")
}

// ───────── 確認線上版 ─────────
function pagesUrl() {
  const m = (git("remote", "get-url", "origin") || "").match(/github\.com[/:]([^/]+)\/(.+?)(?:\.git)?\/?$/i)
  if (!m) return null
  return /\.github\.io$/i.test(m[2]) ? `https://${m[2]}/` : `https://${m[1]}.github.io/${m[2]}/`
}
async function checkLive(site, { files }) {
  if (!site) { console.log("不知道線上網址，請在 --live 後面加上網址"); return 2 }
  site = site.endsWith("/") ? site : `${site}/`
  const url = (file) => new URL(show(file).split("/").map(encodeURIComponent).join("/"), site).href
  const same = (s) => s.replace(/\r\n/g, "\n").replace(/^\ufeff/, "").trimEnd()
  const text = files.filter((f) => IS_TEXT.test(f)), media = files.filter((f) => !IS_TEXT.test(f))
  const until = Date.now() + Number(option("--wait") || 300) * 1000
  let stale = text
  for (;;) {
    const still = []
    for (const f of stale) {
      try {
        const res = await fetch(`${url(f)}?t=${Date.now()}`, { cache: "no-store" })
        if (!res.ok || same(await res.text()) !== same(read(f))) still.push(`${show(f)}（${res.ok ? "還是舊版" : res.status}）`)
      } catch (e) {
        console.log(`連不到 ${new URL(site).host}：${e.cause?.code || e.message}\n如果是雲端環境，要先在環境設定把這個網域加進允許清單。這次沒有確認到線上版。`)
        return 2
      }
    }
    if (!still.length || Date.now() > until) { stale = still; break }
    stale = stale.filter((f) => still.some((s) => s.startsWith(`${show(f)}（`)))
    console.log(`線上還沒更新：${still.length} 個檔案，10 秒後再看`)
    await new Promise((r) => setTimeout(r, 10_000))
  }
  const bad = [...stale]
  await Promise.all(media.map(async (f) => {
    const res = await fetch(url(f), { method: "HEAD", cache: "no-store" }).catch(() => ({ ok: false, status: "連線失敗" }))
    const size = !res.ok || res.headers.get("content-encoding") ? null : res.headers.get("content-length")
    if (!res.ok) bad.push(`${show(f)}（${res.status}）`)
    else if (size && Number(size) !== statSync(f).size) bad.push(`${show(f)}（還是舊檔）`)
  }))
  console.log(bad.length ? `✗ 線上有 ${bad.length} 個檔案不對\n  ${bad.join("\n  ")}` : `✓ ${site} 已經是最新版，${files.length} 個檔案都開得起來`)
  return bad.length ? 1 : 0
}

// ───────── 進入點 ─────────
// Node 的 fetch 預設不走代理伺服器，但雲端環境一定要走，所以帶著設定重跑一次自己
if (args.includes("--live") && (process.env.HTTPS_PROXY || process.env.https_proxy) && !process.env.NODE_USE_ENV_PROXY) {
  const again = spawnSync(process.execPath, process.argv.slice(1), { stdio: "inherit", env: { ...process.env, NODE_USE_ENV_PROXY: "1", NODE_NO_WARNINGS: "1" } })
  process.exit(again.status ?? 2)
}
if (args.includes("--hook")) {
  let input = {}
  try { input = JSON.parse(readFileSync(0, "utf8")) } catch {}
  const changed = `${git("status", "--porcelain", "-uall") ?? "x.html"}\n${git("diff", "--name-only", "@{upstream}...HEAD") ?? ""}`
  if (!input.stop_hook_active && /\.(html?|css|js|mjs)"?$/im.test(changed)) {
    const result = checkLocal()
    if (result.errors.length) console.log(JSON.stringify({ decision: "block", reason: `網站檢查沒過，請先修好再結束：\n${report({ ...result, hints: new Map() })}` }))
  }
} else {
  const result = checkLocal()
  console.log(report(result))
  process.exitCode = result.errors.length ? 1 : args.includes("--live") ? await checkLive(option("--live") || pagesUrl(), result) : 0
}
