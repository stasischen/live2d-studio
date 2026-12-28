# rig-2d-character

先讀[可執行起步指南](https://github.com/stasischen/live2d-studio/blob/main/AGENTS.md)。單張 PNG 可整體擺動，分層 PNG 可分開轉動。[工具及 PSD2Live 匯出指令](https://github.com/stasischen/live2d-studio/tree/main/maker)可獨立下載。

一套繁體中文的 Codex Skill，協助規劃分層、綁定與動畫細修。可從單張原畫、分層檔或已能操作的模型開始。需要實際繪製或匯出時，請準備相應工具及有權使用的角色檔。

[試玩露妮](https://stasischen.github.io/live2d-studio/) · [閱讀圖文流程](https://github.com/stasischen/live2d-studio/tree/main/docs) · [查看 Skill](SKILL.md)

![露妮單手指愛心。左為修前，中右為兩側修後](../../docs/images/crossing.jpg)

## 安裝到 Codex

在 macOS 或 Linux 的終端機執行下方指令。若已有同名資料夾，先檢查現有版本，避免覆寫自己的修改。

~~~sh
mkdir -p ~/.agents/skills
git clone --depth 1 --filter=blob:none --sparse https://github.com/stasischen/live2d-studio.git live2d-studio &&
  git -C live2d-studio sparse-checkout set --no-cone '/skills/rig-2d-character/' &&
  ln -s "$PWD/live2d-studio/skills/rig-2d-character" ~/.agents/skills/rig-2d-character
~~~

保留下載的 live2d-studio 資料夾，安裝位置會連到內部的 Skill。重新開啟 Codex 對話，輸入 `$rig-2d-character`，並附上要處理的檔案。也可直接閱讀 [細修步驟](references/workflow.md) 和 [動作案例](references/cases.md)。

## 試跑

> $rig-2d-character 我有一張全身原畫，要能眨眼、說話、抬手。先列最少需要的圖層和被遮住的補圖，暫時不改圖。

預期會列出每個圖層的父節點、需要補畫的位置，以及如何驗證。

> $rig-2d-character 比較我附的指愛心前後截圖。先辨認手背或手心，說明哪一指在前，再找出過渡中最早不自然的一格。

若只提供定格，應指出還缺哪些中間格。這套 Skill 提供作業方法，沒有內附生成器、模型權重或自動轉檔程式。示意圖僅供教學展示。
