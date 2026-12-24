# portfolio-2026

網頁設計課的個人作品集，2026-12-29 前繳交網址。規格看 `PRD.md`，驗收條件在 1.2 節。
線上版：https://kay22zlll.github.io/portfolio-2026/

## 合作方式

- 用繁體中文回覆。訊息有錯字就照意思理解。
- 能從這個 repo 查到的事不要問。真的需要問就一次問完，最多 3 題，每題附上你建議的答案；沒得到回答就照建議做，最後列出你替使用者決定了什麼。
- 使用者的訊息裡有說「上線」，改完就用 `ship` 一路做到線上版更新，中間不用再問。沒說就不要 commit 或 push，做完檢查後問一句要不要上線。
- 沒有親自確認過的事，直接說沒有確認。

## 從檔案看不出來的事

- 學歷、經歷、專長等個人資料有缺，就去舊網站 repo `kay22zlll/kay22zlll.github.io` 的 `index.html` 找，不要留空，也不要自己編。
- 課程講義用別的網站當範例。講義寫的 `team.html`、`services.html`，在這裡是 `about.html`、`portfolio.html`。
- 從講義 PDF 貼過來的程式碼常被換行拆開（像 `img-` 換行 `fluid`），先接回來再用。
- W3C 驗證在 2026-12-24 跑過，4 頁都是 0 錯誤。改了 HTML 要重驗：https://validator.w3.org/nu/ ，連不到時用 npm 套件 `vnu-jar` 裡的 `vnu.jar`（`java -jar vnu.jar *.html`）。
