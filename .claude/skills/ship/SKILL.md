---
name: ship
description: 把網站改動上線：檢查、commit、push 到 main，再確認 GitHub Pages 的線上版真的更新了。使用者說「上線」「改好就上線」「提交」「推上去」「合併到 main」「commit and push」時使用。
allowed-tools:
  - Bash(node .claude/check-site.mjs)
  - Bash(node .claude/check-site.mjs *)
  - Bash(git status *)
  - Bash(git add *)
  - Bash(git commit *)
  - Bash(git push origin main)
---

# 上線

照順序做完，中間不用停下來問：

1. 跑 `node .claude/check-site.mjs`。有錯誤就修好再跑一次。「提醒」不用修，記下來最後告訴使用者。
2. 跑 `git status`，只 `git add` 這次工作改到的檔案。看到無關的改動就留著，最後提一句。
3. commit 訊息用中文，第一行寫改了什麼。
4. 跑 `git push origin main`。現在在別的分支就先合併到 main 再 push。被拒絕就先 `git pull --rebase origin main` 再試，不要 force push。
5. 跑 `node .claude/check-site.mjs --live`，它會等線上版更新，最多 5 分鐘，所以指令的 timeout 要設 360000。
6. 用三行以內回報：改了什麼、線上網址、有哪些提醒。第 5 步沒有通過，就直接說線上還沒確認到，以及原因。
