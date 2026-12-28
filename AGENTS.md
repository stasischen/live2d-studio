# Make a playable character

Use the supplied artwork with permission. Preserve the source. Work locally and return the files. Do not publish the character. The studio homepage is a bundled Lunni demo. Start with the small standalone Maker below.

## From one PNG to a working page

Use Node.js 22+ with npm and Git. In a fresh directory, run the first two lines only if you do not already have the repository.

```sh
git clone --depth 1 --filter=blob:none --sparse https://github.com/stasischen/live2d-studio.git
git -C live2d-studio sparse-checkout set maker
cd live2d-studio/maker
npm ci --ignore-scripts --no-audit --no-fund
node build.cjs example/rig.json example-out
node build.cjs "/absolute/path/to/your.png" character-out
```

Replace the PNG path. Pick new output names on repeat runs. Open each output's index.html directly. Drag Pose, press Play, Pause and Reset. Verify the supplied art loads and changes pose, Reset returns to 0%, and the console is clear. Return character-out/index.html and character-out/character.psd with what you actually tested. If execution is unavailable, say which step is missing.

One PNG gives a one-layer PSD and whole-image rotation. Do not claim separate limbs, automatic cutting or a Cubism model. For an independent head or hand, prepare overlapping parts on equal transparent canvases, restore hidden areas, then follow [the rig example](maker/README.md). For a PSD2Live runtime export use the tested Java command there. For detailed work see [the Skill](skills/rig-2d-character/SKILL.md) and [upstream agent guide](https://github.com/tsunehimatoi/psd2live/blob/master/README4AGENT.md).

## Download without Git

If you received a website URL, you can also use the files served next to this guide. For a preview, use that preview’s base URL in place of the production URL. In a new directory with Node.js 22+ run the following with Bash. Use only a site you trust.

```bash
base=https://stasischen.github.io/live2d-studio
mkdir -p maker/example
cd maker
for file in build.cjs player.html package.json package-lock.json example/{rig.json,body.png,arm.png,head.png}; do
  curl -fsSL "$base/maker/$file" -o "$file" || exit 1
done
npm ci --ignore-scripts --no-audit --no-fund
node build.cjs example/rig.json example-out
node build.cjs "/absolute/path/to/your.png" character-out
```

## 中文

執行上方命令，換成使用者原圖的實際路徑。先試範例再做自己的圖。請交付能離線打開的網頁和 PSD，實測滑桿、播放、暫停、回正，說明限制。只有一張圖就只能整體擺動。想做獨立關節，先讀[拆件實作](docs/cutting.md)和[製作工具](maker/README.md)，完成補底後再綁定。不要把私人原畫提交到公開庫。
