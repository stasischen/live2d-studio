# Make a playable character

Use the supplied artwork with permission. Preserve the source. Work locally and return the files. Do not publish the character. The studio homepage is a bundled Lunni demo. Start with the small standalone Maker below.

## Start with the character the user chooses

Ask for artwork only if it is missing. Do not ask the user to convert or separate it. The cutter accepts still PNG, JPEG and WebP. For other formats, convert a copy locally and inspect its orientation, dimensions and transparency before tracing. Preserve the original. If a drawing has a background, trace the character separately so the scenery stays still. Use Lunni as a process example only.

## Check the tools

Use Node.js 22+ with npm and Git. In a fresh directory, run the first two lines only if you do not already have the repository.

```sh
git clone --depth 1 --filter=blob:none --sparse https://github.com/stasischen/live2d-studio.git
git -C live2d-studio sparse-checkout set maker docs skills/rig-2d-character
cd live2d-studio/maker
npm ci --ignore-scripts --no-audit --no-fund
node build.cjs example/rig.json example-out
```

Open example-out/index.html and check the robot’s arm with the slider. Continue with the user’s drawing. Always choose a fresh output directory. If you cannot execute a step, say which step remains untested.

## Make separate parts from a character drawing

For a character request, use this workflow after the robot smoke test. A one-layer preview alone does not complete it. Inspect the original at native resolution. If you cannot inspect it, report the missing capability. Keep the original intact.

1. Follow [Lunni’s 49 illustrated steps](https://stasischen.github.io/live2d-studio/docs/layers.html) as a reference. Original → trace → hair → face base → eyes → mouth → restore hidden areas → chest accessories → seams → arms → skirt → legs. Read [cutting](docs/cutting.md) and [rigging](docs/rigging.md). Use the new drawing’s contours and joints. Omit absent parts and keep stationary details together.
2. Trace the visible parts as SVG paths in source pixels. Prepare cuts.json using [the trace format](maker/README.md). For a blink, remove the eyes from the face, restore skin and make open and closed layers. For a wave, overlap the elbow and rotate forearm and hand around the same point. Move the upper body and its attachments together for breathing. Use only motions the art supports.
3. Run these commands in maker, changing the input paths. If layers already exist, start with their rig.json.

```sh
node cut.cjs "/absolute/path/to/character.jpg" "/absolute/path/to/cuts.json" parts
node build.cjs parts/rig.json character-out
```

4. Compare the resting pose with the original. Check both slider extremes for holes or duplicated outlines. Play at least four seconds. Inspect the moving parts, pause and reset. Verify that the original pose returns and check the console. Return parts, cuts.json, the layered PSD and the offline HTML. List verified motions and any gaps. This is a layered browser animation, not a Cubism model. See [the Skill](skills/rig-2d-character/SKILL.md) for detailed work.

## Download without Git

If you received a website URL, you can also use the files served next to this guide. For a preview, use that preview’s base URL in place of the production URL. In a new directory with Node.js 22+ run the following with Bash. Use only a site you trust.

```bash
base=https://stasischen.github.io/live2d-studio
mkdir -p maker/example docs skills/rig-2d-character
for file in docs/{cutting,rigging}.md skills/rig-2d-character/SKILL.md; do
  curl -fsSL "$base/$file" -o "$file" || exit 1
done
cd maker
for file in build.cjs cut.cjs README.md player.html package.json package-lock.json example/{rig.json,body.png,arm.png,head.png}; do
  curl -fsSL "$base/maker/$file" -o "$file" || exit 1
done
npm ci --ignore-scripts --no-audit --no-fund
node build.cjs example/rig.json example-out
```

## 中文

讓使用者選一張角色圖，露妮只作示範。需要轉檔時請在本機另存副本。執行上方命令，換成實際路徑。先試範例再做自己的圖。請交付能離線打開的網頁和 PSD，實測滑桿、播放、暫停、回正，說明限制。單張原畫要先由 Agent 依[露妮圖解](docs/layers.html)辨認輪廓、描出遮罩，再用 cut.cjs 拆件。直接用 build.cjs 只會整體擺動。先讀[拆件實作](docs/cutting.md)和[製作工具](maker/README.md)，完成補底後再綁定。不要把私人原畫提交到公開庫。
