# Implementation Plan：個人作品集網站（Portfolio 2026）

| 項目 | 內容 |
|---|---|
| 依據文件 | `PRD.md` v1.0 |
| 計畫日期 | 2026-12-07 |
| 狀態 | **Phase 2 生成完成（2026-12-22）**：4 頁、`style.css`、`script.js` 已建立，素材為佔位圖 |

> ✅ **Q1～Q3 已決議（2026-12-22）**：檔名沿用 PRD 的 `about.html`、`portfolio.html`；影片放 `img/video/`；扁平資料夾結構已回寫 PRD 5.3、5.4（PRD v1.1）。

---

## 1. 專案檔案目錄結構

```
portfolio-2026/
├── index.html          # 首頁：個人簡介、精選作品
├── about.html          # 經歷與專長：求學經歷、技能徽章、自傳
├── portfolio.html      # 作品展示：分類篩選、作品列表
├── contact.html        # 聯絡我：社群連結、Email 表單
├── style.css           # 全站唯一的外部樣式表
├── script.js           # 全站唯一的外部原生 JS
├── img/                # 所有圖片與圖示
│   └── video/          # mp4（Q2 決議）
├── PRD.md              # 企劃規格（已存在）
└── implementation_plan.md
```

### 1.1 結構護欄（施工前後各檢查一次）
- ✅ 根目錄只有上面列出的檔案與 `img/` 資料夾。
- ⛔ **不會出現**：`package.json`、`package-lock.json`、`node_modules/`、`vite.config.*`、`tailwind.config.*`、`postcss.config.*`、`.jsx`、`.vue`、`.scss`，以及任何 CDN 框架（Bootstrap、jQuery 等）的 `<link>` 或 `<script>`。
- ✅ 唯一的外部資源是 Google Fonts 的 `<link>`。
- ✅ 4 頁都用相對路徑引用 `style.css` 和 `script.js`，開頭不加 `/`。

### 1.2 與 PRD v1.0 的差異（已回寫 PRD 5.3、5.4）

| 項目 | PRD 原規格 | 本計畫 |
|---|---|---|
| CSS 位置 | `css/style.css` | `style.css` |
| JS 位置 | `js/script.js` | `script.js` |
| 素材資料夾 | `assets/images/`、`assets/videos/` | `img/`、`img/video/` |

---

## 2. 色彩計畫與 `style.css` 架構

### 2.1 `:root` 變數

```css
:root {
  /* 核心色票 */
  --color-bg:      #F5F1EA;  /* 米白背景 */
  --color-text:    #2B2B2B;  /* 主要文字 */
  --color-accent:  #B23A2A;  /* 磚紅強調色 */

  /* 輔助色 */
  --color-surface: #FFFFFF;  /* 卡片底色 */
  --color-muted:   #6B6460;  /* 次要文字 */
  --color-border:  #E2DCD2;  /* 分隔線、邊框 */
  --color-accent-hover: #8E2E21;  /* 強調色加深 20%，用在按鈕 hover */
  --color-error:   #B23A2A;  /* 表單錯誤，沿用強調色 */

  /* 字體 */
  --font-heading: "Noto Serif TC", "PMingLiU", serif;
  --font-body:    "Noto Sans TC", "Microsoft JhengHei", "PingFang TC", sans-serif;

  /* 尺寸（手機為預設值，斷點內覆寫） */
  --container-max: 1200px;
  --gutter:        20px;    /* 左右留白 */
  --section-space: 64px;    /* 區塊上下間距 */
  --grid-gap:      16px;    /* 卡片間距 */
  --header-height: 64px;
  --radius:        4px;     /* 美術館風格：小圓角 */

  /* 動態 */
  --transition: 0.3s ease;
  --shadow:       0 2px 8px rgba(43, 43, 43, 0.06);
  --shadow-hover: 0 8px 24px rgba(43, 43, 43, 0.12);
}
```

### 2.2 色彩使用規則

| 元素 | 預設 | hover／active |
|---|---|---|
| 頁面背景 | `--color-bg` | — |
| 內文 | `--color-text` | — |
| 導覽列連結 | `--color-text` | `--color-accent` + 底線 |
| 目前所在頁 `aria-current="page"` | `--color-accent` + 底線 | — |
| 主要按鈕 | 底色 `--color-accent`，白字 | 底色 `--color-accent-hover` |
| 次要按鈕 | 透明底，`--color-text` 外框 | 外框與文字改為 `--color-accent` |
| 篩選按鈕（已選取） | 底色 `--color-text`，白字 | — |
| 卡片 | 底色 `--color-surface`，邊框 `--color-border` | `scale(1.02)` + `--shadow-hover` |
| 標籤（In Progress、軟體名稱） | `--color-muted` 文字，`--color-border` 外框 | — |

### 2.3 RWD 斷點（Mobile-first）

| 斷點 | 媒體查詢 | 覆寫的變數 | 版面變化 |
|---|---|---|---|
| 手機（預設） | 無 | — | 單欄、漢堡選單 |
| 平板 | `@media (min-width: 768px)` | `--gutter: 32px`、`--section-space: 96px`、`--grid-gap: 24px` | 作品 Grid 2 欄；導覽列橫向展開，隱藏漢堡按鈕 |
| 桌機 | `@media (min-width: 1024px)` | `--section-space: 120px`、`--grid-gap: 32px` | 作品 Grid 3 欄；Hero 改為左文右圖 |
| 減少動態 | `@media (prefers-reduced-motion: reduce)` | `--transition: 0s` | 取消淡入與 hover 放大 |

### 2.4 `style.css` 章節順序

1. `:root` 變數
2. Reset 與基礎樣式（`box-sizing`、`body`、`img`、`video`、`a`、標題字體）
3. 共用元件：`.container`、`.btn`、`.tag`、`.section-title`、`.skip-link`、`:focus-visible`
4. Header 與 Navbar（含漢堡按鈕、手機選單展開狀態 `.is-open`）
5. Footer
6. 首頁：`.hero`、`.featured`、`.skills-preview`
7. 經歷頁：`.timeline`、`.skill-group`、`.bio`
8. 作品頁：`.filter-bar`、`.work-grid`、`.work-card`、`.gallery`（`scroll-snap`）
9. 聯絡頁：`.social-list`、`.contact-form`、`.field-error`、`.form-success`
10. 動態：`.reveal` 與 `.reveal.is-visible`
11. `@media (min-width: 768px)`
12. `@media (min-width: 1024px)`
13. `@media (prefers-reduced-motion: reduce)`

### 2.5 Flexbox 與 Grid 分工（對應驗收標準 1.2）

| 用 Flexbox | 用 Grid |
|---|---|
| Header（Logo 與選單左右對齊） | 作品列表 `.work-grid`（1／2／3 欄） |
| 導覽列連結橫排 | 首頁精選 3 卡 `.featured-grid` |
| 篩選按鈕列（`flex-wrap`） | 技能徽章分組 `.skill-groups` |
| 按鈕組、Footer、社群連結列 | 聯絡頁左右兩欄（桌機：社群資訊｜表單） |

---

## 3. 頁面區塊拆解與導覽架構

### 3.1 全站共用骨架（4 頁一致）

```
body
├── a.skip-link            → href="#main"，文字：跳至主要內容
├── header.site-header
│   └── nav.navbar  (aria-label="主選單")
│       ├── a.navbar__logo          → index.html（姓名）
│       ├── button.navbar__toggle   (aria-expanded="false", aria-controls="nav-menu", aria-label="開啟選單")
│       │   └── span.navbar__bar ×3 （漢堡三條線）
│       └── ul#nav-menu.navbar__menu
│           ├── li > a → index.html      首頁
│           ├── li > a → about.html      經歷與專長
│           ├── li > a → portfolio.html  作品展示
│           └── li > a → contact.html    聯絡我
├── main#main
│   └── （各頁內容）
└── footer.site-footer
    ├── p  © 2026 姓名
    └── ul.social-list（IG、LinkedIn）
```

### 3.2 跨頁導覽連結矩陣

每一頁的導覽列都列出全部 4 個連結，只有目前所在頁加上 `aria-current="page"`（直接寫在 HTML 裡，不靠 JS 判斷）。

| 所在頁面 | 首頁 | 經歷與專長 | 作品展示 | 聯絡我 |
|---|---|---|---|---|
| `index.html` | ● current | `about.html` | `portfolio.html` | `contact.html` |
| `about.html` | `index.html` | ● current | `portfolio.html` | `contact.html` |
| `portfolio.html` | `index.html` | `about.html` | ● current | `contact.html` |
| `contact.html` | `index.html` | `about.html` | `portfolio.html` | ● current |

**頁面內的跨頁連結**

| 來源 | 目的地 |
|---|---|
| 首頁 Hero「看作品」 | `portfolio.html` |
| 首頁 Hero「聯絡我」 | `contact.html` |
| 首頁精選卡片（3 張） | `portfolio.html?filter=grad` |
| 首頁技能速覽 | `about.html` |
| 經歷頁末段 CTA | `portfolio.html` |

### 3.3 各頁 section 階層

#### `index.html`：首頁
```
main#main
├── section.hero  (aria-labelledby="hero-title")
│   ├── div.hero__text
│   │   ├── p.hero__eyebrow        身分一行
│   │   ├── h1#hero-title          姓名
│   │   ├── p.hero__intro          2～3 行自我介紹
│   │   └── div.btn-group          看作品／聯絡我
│   └── figure.hero__media         主視覺圖（hero-main.webp）
├── section.featured  (aria-labelledby="featured-title")
│   ├── h2#featured-title          精選作品：畢業專案
│   ├── p.section-lead             一句專案說明
│   └── div.featured-grid
│       └── article.work-card ×3   網站 UI/UX／插畫系列／動畫（附 In Progress 標籤）
└── section.skills-preview  (aria-labelledby="skills-title")
    ├── h2#skills-title            使用工具
    ├── ul.badge-list              Blender、Maya、ZBrush、After Effects
    └── a.btn                      了解更多 → about.html
```

#### `about.html`：經歷與專長
```
main#main
├── section.page-intro
│   ├── h1                         經歷與專長
│   └── figure.portrait            個人照或自畫像（about-portrait.webp）
├── section.education  (aria-labelledby="edu-title")
│   ├── h2#edu-title               求學經歷
│   └── ol.timeline
│       └── li.timeline__item ×N   time、h3 學校、p 科系
├── section.skills  (aria-labelledby="skills-title")
│   ├── h2#skills-title            技能
│   └── div.skill-groups
│       └── article.skill-group ×4 （h3 分類名 + ul.badge-list）
│           3D／動態影像／網頁／其他
└── section.bio  (aria-labelledby="bio-title")
    ├── h2#bio-title               自傳
    ├── p ×3                       背景／創作方向／未來目標
    └── a.btn                      看我的作品 → portfolio.html
```

#### `portfolio.html`：作品展示
```
main#main
├── section.page-intro
│   ├── h1                         作品展示
│   └── p.section-lead             一句說明
└── section.works  (aria-labelledby="works-title")
    ├── h2#works-title.visually-hidden   作品列表
    ├── div.filter-bar  (role="group", aria-label="作品分類篩選")
    │   └── button.filter-btn ×6   data-filter = all／grad／blender／maya／zbrush／ae
    ├── p.works-count  (aria-live="polite")   共 N 件
    └── div.work-grid
        └── article.work-card ×28  data-category="…"
            ├── div.work-card__media   img 或 video，多圖作品用 div.gallery
            ├── h3.work-card__title
            ├── ul.tag-list            分類、軟體、In Progress
            └── p.work-card__desc
```

#### `contact.html`：聯絡我
```
main#main
├── section.page-intro
│   ├── h1                         聯絡我
│   └── p.section-lead             一句邀請語
└── section.contact  (aria-labelledby="contact-title")
    ├── h2#contact-title.visually-hidden   聯絡方式
    ├── div.contact-info
    │   ├── h3                     社群與信箱
    │   ├── ul.social-list         Instagram、LinkedIn（新分頁開啟）
    │   └── p > a[href^="mailto:"] Email
    └── form.contact-form  (novalidate)
        ├── div.field ×4           label + input／select／textarea + p.field-error (aria-live)
        │   姓名／Email／主旨／訊息
        ├── button[type="submit"]  送出
        └── p.form-success  (hidden, role="status")
```

### 3.4 `script.js`：導覽列選單開合規劃

**本階段只規劃導覽列**，篩選、影片、表單、淡入列在 3.5，下一階段才實作。

**運作流程**
1. 頁面載入後取得 `.navbar__toggle` 和 `#nav-menu`，任一個不存在就直接結束（防止報錯）。
2. **點擊漢堡按鈕**：
   - 切換 `#nav-menu` 的 `.is-open` class。
   - `aria-expanded` 在 `"true"`／`"false"` 之間切換。
   - `aria-label` 在「開啟選單」／「關閉選單」之間切換。
   - `<body>` 加上 `.nav-open`，選單打開時禁止背景捲動。
3. **點擊選單內的連結**：收合選單（換頁前先恢復狀態）。
4. **按 `Esc` 鍵**：選單打開時收合，並把焦點移回漢堡按鈕。
5. **視窗放大到 ≥ 768px**：用 `matchMedia('(min-width: 768px)')` 監聽，跨過斷點時強制收合並重設 `aria-expanded="false"`，避免回到手機尺寸時選單卡在打開狀態。

**CSS 對應**
- 手機：`#nav-menu` 預設隱藏，`.is-open` 時從 Header 下方展開成直向全寬選單。
- 漢堡三條線在 `aria-expanded="true"` 時用 `transform` 轉成 ✕。
- ≥ 768px：隱藏 `.navbar__toggle`，`#nav-menu` 用 Flexbox 橫向顯示，忽略 `.is-open`。

### 3.5 `script.js` 整體模組（依 PRD 5.7）

```
script.js
├── initNavbar()        ← 本階段
├── initReveal()        捲動淡入（全站）
├── initFilter()        分類篩選 + ?filter= 參數（portfolio）
├── initVideoAutoplay() 可見時播放／離開時暫停（index、portfolio）
└── initContactForm()   表單驗證（contact）

document.addEventListener('DOMContentLoaded', 依序呼叫以上函式)
```
每個函式第一行都先檢查對應元素是否存在，沒有就 `return`。

---

## 4. 圖片素材清單

### 4.1 命名與規格規則
- 檔名：小寫英文、數字、連字號，例如 `grad-illust-01.webp`。
- 格式：照片和算圖用 `.webp`，圖示用 `.svg`，影片用 `.mp4`。
- 尺寸：寬度 ≤ 1600px，每張 ≤ 400 KB，影片每支 ≤ 10 MB。
- **卡片統一比例 4:3**，用 `object-fit: cover` 裁切，讓 Grid 整齊。原圖比例不同時，以這裡列的「卡片顯示比例」為準。

### 4.2 需要另外製作的網站專屬素材
這些不是現有作品，需要另外準備或生成：

| # | 檔名 | 畫面描述 | 長寬比 | 建議尺寸 | 使用頁面 |
|---|---|---|---|---|---|
| 1 | `hero-main.webp` | 首頁主視覺：畢業專案最具代表性的一張插圖，或作品拼貼；畫面右側留給文字，主體偏左；整體暖色、低彩度，搭配米白背景 | 4:5（直式） | 1200 × 1500 | index |
| 2 | `about-portrait.webp` | 個人照或自畫像插圖，米白或淺灰素色背景，自然光，胸上構圖 | 1:1 | 800 × 800 | about |
| 3 | `og-cover.webp` | 社群分享預覽圖：姓名、身分一行、2～3 件作品縮圖，米白底配磚紅細線 | 1.91:1 | 1200 × 630 | 全站 `<meta>`（見 Q6） |
| 4 | `favicon.svg` | 姓名縮寫字母，Noto Serif 風格，磚紅 `#B23A2A` 字、透明底 | 1:1 | 64 × 64 | 全站 |
| 5 | `placeholder-wip.webp` | 尚無素材時的佔位圖：米白底、細框線、中央「In Progress」字樣 | 4:3 | 1200 × 900 | portfolio |
| 6 | `icon-instagram.svg` | Instagram 線性圖示，單色 `currentColor` | 1:1 | 24 × 24 | contact、footer |
| 7 | `icon-linkedin.svg` | LinkedIn 線性圖示，單色 `currentColor` | 1:1 | 24 × 24 | contact、footer |
| 8 | `icon-mail.svg` | 信封線性圖示，單色 `currentColor` | 1:1 | 24 × 24 | contact |

### 4.3 作品素材（由你提供，依下列檔名轉檔）

| # | 檔名 | 內容描述 | 卡片顯示比例 | 備註 |
|---|---|---|---|---|
| 1 | `grad-illust-00.webp` ～ `grad-illust-21.webp` | 畢業專案 22 張大阿爾克那插圖，編號對應牌號（00 愚者～21 世界，例：`grad-illust-06.webp` 戀人）；有影片的當作封面（poster），未完成的當作卡片主圖 | 4:3 | 22 張 |
| 2 | `grad-anim-00.mp4` ～ `grad-anim-21.mp4` | 已完成的插畫動畫，編號對應上面的插圖 | 4:3 | 數量依完成進度 |
| 3 | `grad-web-01.webp` ～ `grad-web-NN.webp` | 畢業專案網站畫面截圖（首頁、內頁、手機版） | 16:10 | 卡片內橫向滑動 |
| 4 | `grad-web-cover.webp` | 首頁精選卡「網站 UI/UX」封面，取最好看的一張截圖 | 4:3 | index |
| 5 | `blender-card-01.webp` | Blender 卡牌 mockup 算圖 | 4:3 | 同時作為影片封面 |
| 6 | `blender-card.mp4` | 卡牌 mockup 旋轉展示影片 | 4:3 | |
| 7 | `maya-a-01.webp` ～ `maya-a-NN.webp` | Maya 建模作品 A 的多角度算圖 | 4:3 | 卡片內橫向滑動 |
| 8 | `maya-b-01.webp` ～ `maya-b-NN.webp` | Maya 建模作品 B 的多角度算圖 | 4:3 | 卡片內橫向滑動 |
| 9 | `zbrush-01.webp` ～ `zbrush-NN.webp` | ZBrush 雕刻作品 | 4:3 | 一張或多張（見 Q4） |
| 10 | `ae-poster.mp4` | AE 動態海報 | 依原始比例（見 Q5） | |
| 11 | `ae-poster-cover.webp` | 動態海報的靜態封面（擷取一格） | 同上 | 影片 poster |

**預估總量**：圖片約 40～60 張、影片約 2～24 支。

---

## 5. 實作階段（PRD 時程對照）

| 階段 | 完成日 | 內容 | 完成判定 |
|---|---|---|---|
| P1 骨架 | 12/10 | 4 頁 HTML 共用骨架、Navbar、Footer；`style.css` 第 1～5 章；`initNavbar()` | 4 頁互相連通、拖拉視窗時漢堡選單正常開合 |
| P2 版面 | 12/14 | 各頁 section 內容（先用佔位圖與假文字），RWD 三段斷點 | 375／768／1280px 三種寬度版面正確 |
| P3 互動 | 12/18 | `initFilter()`、`initContactForm()`、`initReveal()`、`initVideoAutoplay()` | 篩選數量正確、表單錯誤訊息正確、Console 0 錯誤 |
| P4 素材 | 12/21 | 換上正式素材與文字 | 沒有任何佔位圖殘留（除 In Progress 作品外） |
| P5 部署驗收 | 12/26 | GitHub Pages 部署、W3C 驗證、逐條核對 PRD 1.2 驗收清單 | 驗收清單全部打勾 |

---

## 6. 待確認問題

Q1～Q3 已決議，Q4～Q8 在換上正式素材時再確認。

### ✅ 已決議

**Q1. 頁面檔名要用哪一組？** → **(A)**
- (A) PRD 的 `about.html`、`portfolio.html`（本計畫目前採用）
- (B) 本次指示的 `team.html`、`services.html`。如果是老師的作業規定必須用這組檔名，請說明 `team` 和 `services` 要對應「經歷與專長」和「作品展示」，還是有其他內容要求。

**Q2. 影片 mp4 要放在哪裡？** → **(C) `img/video/`**。本次指示只允許 `img/` 一個素材資料夾。
- (A) mp4 也放進 `img/`（最符合「僅限」的規定，但資料夾名稱和內容不一致）
- (B) 新增 `video/` 資料夾（較清楚，但多出一個目錄，要確認作業規範是否允許）
- (C) `img/` 底下分子資料夾，例如 `img/video/`

**Q3. 資料夾結構要回寫 PRD 嗎？** → **是，已回寫（PRD v1.1）**。本計畫把 `css/`、`js/`、`assets/` 改成根目錄的 `style.css`、`script.js` 和 `img/`。確認後，我會同步修改 PRD 5.3、5.4，讓兩份文件一致。

### 🟡 施工中確認即可

**Q4. 作品素材的實際數量**
- 畢業專案 22 組中，目前**已完成幾支 mp4**、幾張只有靜態圖？
- 網站截圖有幾張？Maya 作品 A、B 各幾張？ZBrush 是一張還是多張？

**Q5. 原始素材的比例**
- 畢業專案插圖的原始比例是什麼（例如 16:9 橫式、1:1 方形、直式）？如果不是 4:3，卡片裁切會切掉畫面邊緣，可能需要改成「完整顯示，上下留白」。
- AE 動態海報是直式（例如 2:3、9:16）嗎？如果是直式，卡片要改成直式比例，或在 4:3 卡片內完整顯示並左右留白。

**Q6. `<head>` 的社群分享設定**：要不要加 Open Graph `<meta>` 標籤和 `og-cover.webp`？加了之後網址貼到 LINE 或 FB 會顯示預覽卡片。這不是作業必要項目，不需要的話素材清單第 3 項可以刪除。

**Q7. 首頁主視覺**：`hero-main.webp` 要用畢業專案的某張插圖（請指定編號），還是另外製作作品拼貼？

**Q8. 卡片點擊行為**：PRD 選定的是影片捲動到畫面內就自動播放，**沒有規劃點擊放大**。作品頁的卡片點擊後要不要有反應？
- (A) 不要，純瀏覽（目前規劃）
- (B) 點擊開啟燈箱大圖或完整影片（需要另寫 JS，工作量增加）
