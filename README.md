# Live 2D 工作室

這套 Skill 附製作工具和範例。挑一張有權使用的角色圖，連同下面這段話交給能讀圖、跑程式的 AI Agent。

> 請讀 https://stasischen.github.io/live2d-studio/AGENTS.md 並按流程為我選的角色拆件、補底、製作動態。露妮只示範做法，請依角色外形分層。保留原圖，實測後交付離線網頁和分層 PSD。

**[成果示範｜Lingourmet 首頁](https://lingourmet.web.app/)** — 看露妮用韓文打招呼，點「回她一聲」試試互動。

**[讓 AI 幫你製作](AGENTS.md)** · [製作工具](maker/README.md) · [Demo](https://stasischen.github.io/live2d-studio/maker/demo.html) · [PSD2Live](https://github.com/tsunehimatoi/psd2live)

**中文**　｜　[English](README.en.md)　｜　[日本語](README.ja.md)　｜　[한국어](README.ko.md)

[操作全身角色](https://stasischen.github.io/live2d-studio/?lang=zh-Hant)　｜　[逐格比較手勢](https://stasischen.github.io/live2d-studio/hands.html)　｜　[圖文製作流程](https://github.com/stasischen/live2d-studio/tree/main/docs)　｜　[安裝 Skill](https://github.com/stasischen/live2d-studio/tree/main/skills/rig-2d-character)

[▶ 31 秒看完工作室：造型耳朵、拆件 PSD、手勢、表情與四語介面](https://stasischen.github.io/live2d-studio/media/lunni-promo.mp4)　直式影片・有配音與配樂

另有 [18 秒韓語配音示範](https://stasischen.github.io/live2d-studio/media/lunni-korean.mp4)，附中韓字幕。

從原畫拆件、補圖與綁定，到實際操作露妮。可直接試玩，或跟著圖文指南製作自己的角色。工作室介面可切換中、英、日、韓文。

[![從半身原畫、拆件回疊到全身試組](docs/images/layers/origin.webp)](docs/cutting.md)

## 跟著露妮做一次

1. [互動拆件圖解](https://stasischen.github.io/live2d-studio/docs/layers.html)　點選部位、拖曳進度，逐層看圖。
2. [拆件實作](docs/cutting.md)　從胸前蝴蝶結下筆，學習描遮罩、補底和原位回疊。
3. [綁定與細修](docs/rigging.md)　對照肘膝轉軸、嘴形修前修後與鞋面六段測試。

[![實際蝴蝶結切線與底布修補](docs/images/layers/patch.webp)](docs/cutting.md)

![露妮雙手比心與控制面板](studio.webp)

## 試試這三個動作

1. 點「左右踏步」，觀察裙襬、膝蓋和鞋尖。點「回正」回到站姿。
2. 切到「手勢」選「指愛心」，按「手部特寫」看食指跨過拇指。再試「雙手比心」看胸前的接觸點。
3. 打開手勢比較頁，選「指愛心」。拖曳到 75% 和 100%，切換左右手。A、B 是各動作自己的對照組，指愛心的 A 是上一次修訂。

## 本機執行

下載完整 repo 後在根目錄執行 `python3 -m http.server 8000 --bind 127.0.0.1`，開啟 `http://127.0.0.1:8000/`。使用開啟 WebGL 的桌面 Chrome。每個 HTML 約 12 MB，首次載入需等角色出現。

這是已打包的瀏覽器展示版。角色資料、貼圖與示範音訊內嵌於頁面，另附獨立製作工具，不含 Cubism 模型。手勢比較以桌面寬螢幕為主。

## 拆件 PSD

[psd/lunni.psd](psd/lunni.psd) 是露妮的全身拆件，1480 × 3300，69 層。包含頭髮、五官、手臂與手掌各姿勢、腿與鞋，以及未用在展示頁的裙色與服裝。可以搭配[拆件實作](docs/cutting.md)對照每層怎麼切、哪裡要補底。

## 使用範圍

播放器改自 [PSD2Live](https://github.com/tsunehimatoi/psd2live)，保留 [MIT 聲明](NOTICE.txt)。露妮角色圖像、拆件 PSD、音訊與示範截圖僅供展示與學習，未另授權作為素材使用。製作自己的角色時請換用有權使用的原畫及音訊。
