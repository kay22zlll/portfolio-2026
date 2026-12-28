# PRD：個人作品集網站（Portfolio 2026）

| 項目 | 內容 |
|---|---|
| 文件版本 | v1.2（2026-12-28 版面與配色改用個人網站的設計規範） |
| 建立日期 | 2026-12-07 |
| 交付期限 | **2026-12-29**（部署至 GitHub Pages 並繳交網址） |
| 專案性質 | 網頁設計課程作業 |

> 第 1～3 維度的內容來自訪談，已逐項確認。第 4～5 維度依訪談結論與作業規範寫成預設規格，標示 **【預設】** 的項目可以直接施工，之後也可以調整。標示 **【待補】** 的是需要本人提供的內容。

---

## 1. 網站目標 (Project Goal)

### 1.1 主要目標
完成網頁設計課程作業並取得評分。網站品質的評判重點是**網頁技術與版面**，不是作品內容本身。

### 1.2 成功指標（驗收標準）
以下全部達成才算完成：

- [ ] 4 個頁面（`index.html`、`about.html`、`portfolio.html`、`contact.html`）都存在，導覽列互相連通，0 個死連結
- [ ] 全站只用 **1 份外部 `style.css`** 和 **1 份外部 `script.js`**，沒有 inline `style`、沒有 inline `<script>`、沒有 `onclick` 等 HTML 事件屬性
- [ ] 使用 HTML5 語意標籤：`header`、`nav`、`main`、`section`、`article`、`footer`
- [ ] `:root` 定義色票變數，版面同時用到 Flexbox 和 Grid
- [ ] 視窗寬度 ≤ 767px 時切成單欄
- [ ] JS 互動至少包含：作品分類篩選、手機版漢堡選單、聯絡表單驗證
- [ ] 4 頁都通過 W3C HTML Validator，**0 個錯誤**
- [ ] 部署到 GitHub Pages，網址可以正常開啟，所有圖片和影片都載入得出來

### 1.3 時程

| 日期 | 里程碑 |
|---|---|
| 12/07 | PRD 定稿 |
| 12/14 | 4 頁 HTML 骨架、style.css 版面、RWD 完成 |
| 12/21 | script.js 互動完成，素材壓縮後放入網站 |
| 12/26 | 部署到 GitHub Pages，跑 W3C 驗證並修正錯誤 |
| 12/29 | 繳交網址 |

---

## 2. 目標受眾 (Target Audience)

### 2.1 唯一受眾：任課老師

| 項目 | 描述 |
|---|---|
| 裝置 | 老師自己的筆電，開 GitHub Pages 網址 |
| 停留時間 | 每個網站約 **3 分鐘以內** |
| RWD 檢查方式 | 在筆電上直接拖拉視窗寬度 |
| 最先確認的事（依優先順序） | ① 4 頁導覽列互通 ② 縮小視窗時切成單欄 ③ 作品篩選按鈕有作用 |
| 不在意的事 | 作品內容本身的美術品質 |

### 2.2 對設計的影響
- RWD 一律用 CSS `@media` 寬度斷點實作，**不判斷裝置類型**，拖拉視窗就能看到變化。
- 篩選按鈕放在作品頁第一屏，不需要捲動就看得到。
- 首頁不做全螢幕開場動畫，一進站就看到導覽列和精選作品。
- 交完作業後網站不再維護，聯絡表單和社群連結做到**示意程度**即可，不串接後端。

---

## 3. 視覺風格與色彩調性 (Vibe & Style)

### 3.1 風格關鍵字
**沉穩、像美術館、留白多**。淺色背景，用作品當視覺主角，介面本身低調。

### 3.2 色票（`:root` 變數）

> v1.2（2026-12-28）：版面與配色改用本人個人網站的設計規範（紙白 × 墨黑，沒有強調色）。原本的米白 × 磚紅色票不再使用。

| 變數 | 色碼 | 用途 |
|---|---|---|
| `--paper` | `#F5F4F0` | 全站唯一的背景色（紙白） |
| `--ink` | `#1B1B1A` | 文字、手機版全螢幕選單底色（對比 15.7:1） |
| `--ink-soft` | `#61605E` | 次要文字：標籤、日期、圖說（對比 5.7:1） |
| `--line-link` | `#8C8C89` | 連結與按鈕平常的淺底線 |
| `--rule` | `#D2D1CE` | 細線、圖片載入前的底色，不當文字色 |
| `--art-night` | `#16152E` | 網站截圖圖庫的底色，取自《浮光秘儀》網站 |

**介面沒有強調色**：目前所在頁、已選的篩選按鈕都用底線標示，hover 是底線從左畫出。顏色全部來自作品。

### 3.3 字體
- 透過 Google Fonts 外部 `<link>` 載入（已確認作業規範允許）。
- 全站：`"Inter Tight", "Chiron Hei HK", "Microsoft JhengHei", "PingFang TC", sans-serif`。西文字體排第一，中文由昭源黑體接手。
- 標題用 300 細體、字距 +0.04em；24px 以下的字不用細體。昭源黑體是香港字形，少數字和台灣標準不同。
- 頁面大標與作品名用直排（`writing-mode: vertical-rl`）。

### 3.4 留白與尺寸

| 項目 | 數值 |
|---|---|
| 網格 | 768px 起 12 欄，欄距 `clamp(12px, 2.88vw, 51px)`；手機單欄 |
| 內容最大寬度 | `1600px` |
| 頁面左右邊距 | `clamp(24px, 5.76vw, 102px)`，手機 24px |
| 區塊間距 | `clamp(72px, 9.4vw, 160px)`；頁尾前 `clamp(112px, 16vw, 272px)` |
| 字級 | 大標 `clamp(36px, 5.2vw, 76px)`、區塊標題 `clamp(24px, 2.6vw, 38px)`、導言 `clamp(18px, 1.5vw, 22px)`、內文 17px、小字 14px |
| 形狀 | 直角，不加框線、不加陰影、卡片沒有底色，分組只靠留白 |

### 3.5 動態效果
- **hover**：作品圖在框內慢慢放大到 1.07 倍（1.2 秒），影片不放大；按鈕與連結的底線從左畫出。
- **捲動淡入**：區塊進入畫面時由下往上淡入（有細線的區塊先畫線，內容再出現），用原生 JS 的 `IntersectionObserver` 加上 class 觸發，動畫本身用 CSS `transition` 寫。
- **影片**：mp4 捲動到畫面內時自動**靜音循環播放**，離開畫面就暫停（規格見 5.6）。
- 使用者系統設定 `prefers-reduced-motion: reduce` 時，關閉淡入效果和影片自動播放。

---

## 4. 網站地圖與各頁核心區塊 (Site Map & Sections)

### 4.1 網站地圖

```
index.html（首頁）
├── about.html（經歷與專長）
├── portfolio.html（作品展示）
└── contact.html（聯絡我）
```

4 頁都在根目錄，導覽列在每一頁都顯示全部 4 個連結。

### 4.2 全站共用區塊

| 區塊 | 標籤 | 內容 |
|---|---|---|
| 頁首 | `<header>` + `<nav>` | 左側放姓名 Logo（連回首頁），右側放 4 個頁面連結。目前所在頁加上 `aria-current="page"`，並以底線標示。≤ 767px 時收合成漢堡選單（點開是全螢幕墨黑選單） |
| 跳至主內容 | `<a class="skip-link">` | 鍵盤使用者可以略過導覽列 |
| 頁尾 | `<footer>` | 版權宣告 © 2026、IG／LinkedIn 小圖示連結 |

### 4.3 首頁 `index.html`

| 區塊 | 內容 |
|---|---|
| Hero 個人簡介 | 姓名【待補】、身分一行（例：「3D 建模・動畫・插畫創作者」）【待補】、2～3 行自我介紹【待補】、兩顆按鈕：「看作品」→ `portfolio.html`、「聯絡我」→ `contact.html` |
| 精選作品：畢業專案 | 3 張卡片，都屬於畢業專案，並加上「In Progress」標籤：① 網站 UI/UX（網站截圖） ② 插畫系列（代表插圖） ③ 動畫（代表 mp4）。點擊後前往 `portfolio.html?filter=grad`，作品頁會自動套用「畢業專案」篩選 |
| 技能速覽 | 4 枚軟體徽章（Blender、Maya、ZBrush、After Effects），連到 `about.html` |

### 4.4 經歷與專長 `about.html`

| 區塊 | 內容 |
|---|---|
| 求學經歷 | 用 `<ol>` 做時間軸，由新到舊排列，每筆包含：期間、學校、科系【待補】 |
| 技能徽章 | 依類別分組：**3D**（Blender、Maya、ZBrush）／**動態影像**（After Effects）／**網頁**（HTML5、CSS3、JavaScript）／其他【待補】 |
| 自傳 | 300～500 字，分 3 段：背景、創作方向、未來目標【待補】 |

### 4.5 作品展示 `portfolio.html`

**篩選按鈕**（放在第一屏，用 `<button>` 加上 `aria-pressed` 標示目前選取的分類）：

`全部` ／ `畢業專案` ／ `Blender` ／ `Maya` ／ `ZBrush` ／ `After Effects`

**作品列表**：用 Grid 排列。每張卡片是一個 `<article>`，以 `data-category` 屬性標示分類。

| 分類 `data-category` | 作品 | 素材 | 卡片數 |
|---|---|---|---|
| `grad` 畢業專案 | 插畫動畫系列 | 22 組：已完成的放 mp4，未完成的先放靜態圖，標示「In Progress」 | 22 |
| `grad` 畢業專案 | 網站 UI/UX | 網站截圖若干張，在卡片內橫向滑動瀏覽 | 1 |
| `blender` | 卡牌 mockup | 1 張圖片、1 支 mp4 | 1 |
| `maya` | 建模展示 × 2 | 每件多張圖片，在卡片內橫向滑動瀏覽 | 2 |
| `zbrush` | 雕刻作品 | 圖片 | 1 |
| `ae` | 動態海報 | 1 支 mp4 | 1 |

**卡片內容**：媒體（圖片或影片）、作品名稱、分類標籤、使用軟體、一句說明【待補】。

**多張圖片的作品**：卡片內用 CSS `scroll-snap` 做橫向滑動圖庫，不需要 JS。

**篩選行為**：
1. 點擊按鈕後，不符合分類的卡片加上 `hidden` 屬性隱藏，按鈕切換成 `aria-pressed="true"`。
2. 顯示目前的作品數量，例如「共 23 件」。
3. 網址帶有 `?filter=grad` 等參數時，載入頁面後自動套用對應篩選。

### 4.6 聯絡我 `contact.html`

| 區塊 | 內容 |
|---|---|
| 社群連結 | Instagram、LinkedIn（網址【待補】），用 `target="_blank" rel="noopener"` 另開新分頁 |
| Email | `mailto:` 連結（信箱【待補】） |
| 聯絡表單 | 欄位：姓名（必填）、Email（必填，需符合 Email 格式）、主旨（`<select>`：課程相關／合作邀約／其他）、訊息（必填，至少 10 個字） |

**表單行為**（示意，不串接後端）：
1. 送出時 JS 攔截（`preventDefault`），逐欄檢查。
2. 不合格的欄位，在欄位下方顯示紅字錯誤訊息（`aria-live="polite"`），並加上 `aria-invalid="true"`。
3. 全部合格時，顯示「訊息已送出（示意）」並清空表單。

---

## 5. 技術規格與架構護欄 (Technical Requirements & Guardrails)

### 5.1 允許使用的技術
- **HTML5** 語意標籤
- **CSS3**：一份外部 `style.css`，內含 `:root` 變數、Flexbox、Grid、`@media`
- **原生 JavaScript（ES6+）**：一份外部 `script.js`
- **外部資源只允許 Google Fonts**

### 5.2 明文禁止

> ⛔ **禁止使用任何前端框架、函式庫與建置工具**，包括但不限於：
> Vue、React、Angular、Svelte、jQuery、Vite、Webpack、Tailwind CSS、Bootstrap、Sass/SCSS、npm 套件。
>
> ⛔ 禁止 inline `style="..."`、禁止 `<style>` 區塊、禁止 inline `<script>`、禁止 `onclick` 等 HTML 事件屬性。

### 5.3 資料夾結構

> v1.1（2026-12-22）：依 implementation_plan Q1～Q3 決議，改為扁平結構。

```
portfolio-2026/
├── index.html
├── about.html
├── portfolio.html
├── contact.html
├── style.css          # 全站唯一外部樣式表
├── script.js          # 全站唯一外部原生 JS
└── img/               # 作品圖片、截圖、影片封面（poster）、圖示
    └── video/         # mp4
```

### 5.4 路徑規範

4 頁都在根目錄，所有連結一律使用**相對路徑**：

```html
<!-- 頁面連結 -->
<a href="index.html">首頁</a>
<a href="about.html">經歷與專長</a>
<a href="portfolio.html">作品展示</a>
<a href="contact.html">聯絡我</a>

<!-- 資源連結 -->
<link rel="stylesheet" href="style.css">
<script src="script.js" defer></script>
<img src="img/xxx.webp" alt="...">
<source src="img/video/xxx.mp4" type="video/mp4">
```

- ⛔ **禁止開頭加 `/`**（例如 `/about.html`）。GitHub Pages 的專案網址是 `https://帳號.github.io/portfolio-2026/`，絕對路徑會指到錯誤位置而失效。
- 檔名一律使用**小寫英文、數字、連字號**，不用中文或空格（例如 `maya-model-01.webp`）。GitHub Pages 區分大小寫。

### 5.5 RWD 斷點（Mobile-first）

| 斷點 | 寬度 | 作品 Grid | 導覽列 |
|---|---|---|---|
| 手機 | ≤ 767px（預設樣式） | **單欄** | 漢堡選單 |
| 平板 | `@media (min-width: 768px)` | 2 欄 | 橫向展開 |
| 桌機 | `@media (min-width: 1024px)` | 3 欄 | 橫向展開 |

- `<head>` 必須加上 `<meta name="viewport" content="width=device-width, initial-scale=1">`。
- 漢堡選單按鈕要有 `aria-expanded` 與 `aria-controls`，視窗放大到 ≥ 768px 時自動恢復成橫向選單。

### 5.6 媒體規格

**影片（mp4）**
- 標籤：`<video muted loop playsinline preload="none" poster="...">`
- 播放：`IntersectionObserver` 偵測，影片可見面積 ≥ 50% 時播放，低於就暫停。畫面上只播看得到的影片，避免 20 幾支同時播放拖慢筆電。
- 壓縮：H.264 編碼、寬度 ≤ 1280px、**每支 ≤ 10 MB**。可用 HandBrake 壓縮，或去掉音軌。
- GitHub 限制：單一檔案上限 100 MB，整個 repo 建議 ≤ 1 GB。

**圖片**
- 格式：WebP 或 JPG，寬度 ≤ 1600px，每張 ≤ 400 KB。
- 每張都要有 `alt` 文字、`width`／`height` 屬性，首屏以外的圖片加 `loading="lazy"`。

### 5.7 script.js 功能清單

| 功能 | 作用頁面 | 說明 |
|---|---|---|
| 漢堡選單 | 全站 | 切換選單開關與 `aria-expanded` |
| 捲動淡入 | 全站 | `IntersectionObserver` 加上 `.is-visible` class |
| 作品分類篩選 | portfolio | 按鈕篩選、作品數量、讀取 `?filter=` 參數 |
| 影片可見時播放 | portfolio、index | `IntersectionObserver` 控制 `play()`／`pause()` |
| 表單驗證 | contact | 欄位檢查、錯誤訊息、送出成功提示 |

- 共用同一份 `script.js`，每個功能先檢查頁面上有沒有對應元素才執行，避免在其他頁面報錯。
- 開啟網頁時，瀏覽器 Console 要 **0 個錯誤**。

### 5.8 HTML 共通規範
- `<html lang="zh-Hant">`、`<meta charset="UTF-8">`
- 每頁的 `<title>` 都不一樣，格式為「頁面名稱｜姓名」
- 每頁只有一個 `<h1>`，標題層級不跳級
- 互動元素用 `<button>`，不用 `<div>` 加點擊事件
- 鍵盤操作時要看得到焦點框（`:focus-visible`）

---

## 6. 待補清單（施工前或施工中提供）

| # | 項目 | 用在哪一頁 |
|---|---|---|
| 1 | 姓名、身分一行、2～3 行自我介紹 | index |
| 2 | 求學經歷（期間、學校、科系） | about |
| 3 | 除了 3D、AE、網頁之外的其他技能（例：Figma、Photoshop） | about |
| 4 | 自傳 300～500 字 | about |
| 5 | 每件作品的名稱與一句說明 | portfolio |
| 6 | IG、LinkedIn 網址、Email | contact、footer |
| 7 | 壓縮好的圖片與 mp4（依 5.6 規格），以及每支影片的封面圖 | index、portfolio |
| 8 | 畢業專案插畫的主色調。如果大量使用紅色，強調色 `#B23A2A` 改成墨綠 `#2F4F3E` | 全站 |
