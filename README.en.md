# Live 2D Studio

This Skill comes with tools and examples. Give an agent that can see images and run code a character image you have permission to use, along with this prompt.

> Read https://stasischen.github.io/live2d-studio/AGENTS.md and follow the workflow to separate parts, restore hidden areas and animate my chosen character. Lunni is only an example. Adapt the layers to the artwork, preserve the original, test playback and return an offline page and a layered PSD.

**[See Lunni on the Lingourmet homepage](https://lingourmet.web.app/)** — Listen to her Korean greeting and try replying.

**[Create with AI](AGENTS.md)** · [Maker tools](maker/README.md) · [Demo](https://stasischen.github.io/live2d-studio/maker/demo.html) · [PSD2Live](https://github.com/tsunehimatoi/psd2live)

[中文](README.md)　｜　**English**　｜　[日本語](README.ja.md)　｜　[한국어](README.ko.md)

[Play with the full-body character](https://stasischen.github.io/live2d-studio/?lang=en)　｜　[Compare gestures frame by frame](https://stasischen.github.io/live2d-studio/hands.html)　｜　[Illustrated workflow](https://github.com/stasischen/live2d-studio/tree/main/docs)　｜　[Install the Skill](https://github.com/stasischen/live2d-studio/tree/main/skills/rig-2d-character)

[▶ The studio in 31 seconds: costume ears, layered PSD, gestures, expressions and four languages](https://stasischen.github.io/live2d-studio/media/lunni-promo.mp4)　Vertical video with voice and music

There is also an [18-second Korean voice demo](https://stasischen.github.io/live2d-studio/media/lunni-korean.mp4) with Chinese and Korean subtitles.

From cutting the original art into layers, patching hidden areas and rigging, to playing with Lunni in the browser. Try it right away, or follow the illustrated guides to build your own character. The studio interface is available in Chinese, English, Japanese and Korean. The gesture comparison page and the guides are in Chinese.

[![From the half-body art, cut layers reassembled into a full-body test build](docs/images/layers/origin.webp)](docs/cutting.md)

## Build Lunni once with us

1. [Interactive layer guide](https://stasischen.github.io/live2d-studio/docs/layers.html)　Click a body part and drag the slider to see each layer.
2. [Cutting the layers](docs/cutting.md)　Start from the chest bow: trace masks, paint the hidden underside and put each piece back in place.
3. [Rigging and polish](docs/rigging.md)　Elbow and knee pivots, mouth shapes before and after fixes, and the six-step shoe test.

[![The real bow cut lines and the patched cloth underneath](docs/images/layers/patch.webp)](docs/cutting.md)

![Lunni making a two-hand heart, with the control panel](docs/images/studio.en.webp)

## Try these three things

1. Press **Side steps** and watch the skirt, knees and toes. Press **Reset** to stand again.
2. Open **Gestures**, pick **Finger heart**, then press **Hand close-up** to see the index finger cross the thumb. Then try **Two-hand heart** and look at where the hands meet.
3. Open the gesture comparison page and pick 指愛心 (finger heart). Drag to 75% and 100% and switch hands. A and B are the before and after of each gesture; for the finger heart, A is the previous revision.

## Run it locally

Download the whole repo, run `python3 -m http.server 8000 --bind 127.0.0.1` in its root folder and open the `http://127.0.0.1:8000/`. Use desktop Chrome with WebGL. Each HTML file is about 12 MB, so wait for the character to appear on first load.

This is a packaged browser demo. The character data, textures and demo audio are embedded in the pages. A separate Maker is included. Cubism models are not included. The gesture comparison works best on a wide desktop screen.

## Layered PSD

[psd/lunni.psd](psd/lunni.psd) holds Lunni's full-body layers: 1480 × 3300, 69 layers. It includes hair, facial parts, every arm and hand pose, legs and shoes, plus skirt colours and outfits not used in the demo. Open it next to [Cutting the layers](docs/cutting.md) to see how each layer was cut and where the underside was painted.

## Terms of use

The player is adapted from [PSD2Live](https://github.com/tsunehimatoi/psd2live) and keeps its [MIT notice](NOTICE.txt). The Lunni character art, layered PSD, audio and demo screenshots are for viewing and learning only and are not licensed for reuse as assets. Please use art and audio you have the rights to when making your own character.
