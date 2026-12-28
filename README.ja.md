# Live 2D スタジオ

制作ツールと作例付きの Skill です。画像の読み取りとコード実行ができるエージェントに、使用許可のあるキャラクターの画像と次の指示を渡してください。

> https://stasischen.github.io/live2d-studio/AGENTS.md を読み、選んだキャラクターのパーツを分け、隠れた部分を描き足して動かしてください。ルニは作例です。原画を残し、再生を確認してから、オフラインで開けるページとレイヤー付き PSD を渡してください。

**[活用例｜Lingourmet トップページ](https://lingourmet.web.app/)** — ルニの韓国語のあいさつに返事をしてみましょう。

**[AI と作る](AGENTS.md)** · [制作ツール](maker/README.md) · [Demo](https://stasischen.github.io/live2d-studio/maker/demo.html) · [PSD2Live](https://github.com/tsunehimatoi/psd2live)

[中文](README.md)　｜　[English](README.en.md)　｜　**日本語**　｜　[한국어](README.ko.md)

[全身キャラクターを動かす](https://stasischen.github.io/live2d-studio/?lang=ja)　｜　[ジェスチャーをコマ送りで比較](https://stasischen.github.io/live2d-studio/hands.html)　｜　[図解の制作手順](https://github.com/stasischen/live2d-studio/tree/main/docs)　｜　[Skill をインストール](https://github.com/stasischen/live2d-studio/tree/main/skills/rig-2d-character)

[▶ 31 秒でわかるスタジオ：付け耳、パーツ分け PSD、ジェスチャー、表情、4 言語の画面](https://stasischen.github.io/live2d-studio/media/lunni-promo.mp4)　縦型動画・ボイスと音楽つき

[韓国語ボイスのデモ（18 秒）](https://stasischen.github.io/live2d-studio/media/lunni-korean.mp4)もあります。中国語と韓国語の字幕付きです。

原画のパーツ分け、隠れた部分の描き足し、リギングから、ブラウザでルニを動かすところまで。すぐに試すことも、図解ガイドを見ながら自分のキャラクターを作ることもできます。スタジオの画面は中国語・英語・日本語・韓国語に切り替えられます。ジェスチャー比較ページとガイドは中国語です。

[![半身の原画から、パーツを重ね直して全身を試し組み](docs/images/layers/origin.webp)](docs/cutting.md)

## ルニを一度作ってみる

1. [パーツ分けのインタラクティブ図解](https://stasischen.github.io/live2d-studio/docs/layers.html)　部位をクリックし、スライダーで 1 枚ずつ確認できます。
2. [パーツ分けの実作業](docs/cutting.md)　胸のリボンから始めて、マスクの描き方、下地の補い方、元の位置への重ね直しを学びます。
3. [リギングと仕上げ](docs/rigging.md)　ひじとひざの回転軸、口の形の修正前後、靴の 6 段階テストを見比べます。

[![リボンの実際の切り線と、下の布の描き足し](docs/images/layers/patch.webp)](docs/cutting.md)

![両手ハートをするルニとコントロールパネル](docs/images/studio.ja.webp)

## まずはこの 3 つ

1. 「左右ステップ」を押して、スカート、ひざ、つま先の動きを見てみましょう。「リセット」で立ち姿に戻ります。
2. 「手」タブで「指ハート」を選び、「手のアップ」で人差し指が親指と交差する様子を見ます。続けて「両手ハート」で、胸の前で手が触れる位置も確認できます。
3. ジェスチャー比較ページで「指愛心」（指ハート）を選びます。75% と 100% までドラッグし、左右の手を切り替えてみましょう。A と B は各ジェスチャーの修正前後で、指ハートの A は一つ前の修正版です。

## ローカルで動かす

リポジトリをまるごとダウンロードし、ルートで `python3 -m http.server 8000 --bind 127.0.0.1` を実行して `http://127.0.0.1:8000/` を開きます。WebGL が使えるデスクトップ版 Chrome を使ってください。HTML は 1 ファイル約 12 MB なので、初回はキャラクターが表示されるまで少し待ちます。

これはブラウザ向けにまとめたデモ版です。キャラクターデータ、テクスチャ、デモ音声はページに埋め込まれています。制作ツールは別に付属します。Cubism モデルは含まれていません。ジェスチャー比較は横幅の広いデスクトップ画面向けです。

## パーツ分け PSD

[psd/lunni.psd](psd/lunni.psd) はルニの全身パーツです。1480 × 3300、69 レイヤー。髪、顔のパーツ、腕と手の各ポーズ、脚と靴に加えて、デモでは使っていないスカートの色違いや衣装も入っています。[パーツ分けの実作業](docs/cutting.md)と並べて、各レイヤーの切り方や描き足した場所を確認できます。

## 利用について

プレイヤーは [PSD2Live](https://github.com/tsunehimatoi/psd2live) をもとに改変したもので、[MIT の表示](NOTICE.txt)を残しています。ルニのキャラクター画像、パーツ分け PSD、音声、デモのスクリーンショットは閲覧と学習のためのもので、素材としての利用は許可していません。自分のキャラクターを作るときは、使用権のある原画と音声を使ってください。
