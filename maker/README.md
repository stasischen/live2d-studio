# Pose Lab · 製作工具

[Run the commands / 從一張 PNG 開始](../AGENTS.md) · [Try it / 操作範例](demo.html) · [Skill](../skills/rig-2d-character)

Use a character image of your choice. The cutter reads PNG, JPEG and WebP. If needed, the agent converts a copy locally. Mask coordinates must match the decoded image.

Node.js 22+ and npm. Run in this folder. Keep your drawings outside the repository. No image upload or API key required.

```sh
npm ci --ignore-scripts --no-audit --no-fund
node build.cjs example/rig.json demo-out
```

Open demo-out/index.html locally. Move the slider to +100%. The robot's arm rotates 45° clockwise, its head 10° counterclockwise, its body stays still. The PSD contains the original layers at rest. Change the output name each time to preserve earlier work.

## 關節與拆件 / Layers and pivots

1. 先用[拆件教學](../docs/cutting.md)準備身體、手臂和頭。遮擋處要補底。把每層匯出為同尺寸透明 PNG，保留原位和透明邊界。單圖不會自動拆件。
2. 複製 [rig.json](example/rig.json) 到圖檔旁。依背到前排列，file 是同資料夾內的檔名。pivot 從左上量，以像素位置分別除以畫布寬、高。swing 是滑桿推到底時順時針角度，負值反轉，省略就固定。每層獨立旋轉，不含父子骨架或網格變形。
3. 執行 `node build.cjs "/path/to/rig.json" my-out`。直接開啟 my-out/index.html。兩端與中間都看一遍，肩部露縫就補底，關節飄移就調轉軸。重新輸出到新目錄。

Use equal-size transparent PNGs, bottom to top, with restored overlap. Put rig.json beside them. Each file uses its basename. The pivot is [x/width, y/height] from the top left. Swing is clockwise degrees at +100%, default 0. Test both extremes. This is independent rotation per layer, without mesh deformation or parent bones.

## 從原畫描圖拆件 / Trace a drawing

依[露妮圖解](../docs/layers.html)的次序找出遮擋與關節。Agent 需要看圖描出輪廓，工具只照路徑切割。範例是假設一張 200 × 200 透明圖，右側矩形手臂接在 (120, 90)。請按自己的圖更換座標。

Use `node cut.cjs source.png cuts.json parts` then `node build.cjs parts/rig.json character-out`. Example cuts.json for a rectangular arm on a 200 × 200 transparent drawing, back to front:

```json
[
  {"file":"body.png","erase":["M120 80H190V100H120Z"],"under":[["M110 80H130V100H110Z","#9876AA"]],"breath":true},
  {"file":"arm.png","keep":"M120 80H190V100H120Z","pivot":[0.6,0.45],"swing":12,"breath":true}
]
```

- Use simple PNG filenames (ASCII letters, digits, underscore and hyphen). Each layer starts from the original. Trace new SVG path data in pixels. `keep` clips the source, `erase` removes paths, then `under` paints [path, #RRGGBB] patches behind it. Restore textured areas manually in the resulting PNGs before building.
- For blinking, erase both eyes from the face and patch the holes. Put the original eyes on layers with `"eye":"open"`. Draw the closed lids as filled paths in `under` on a layer with `"blank":true,"eye":"closed"`. Both states must exist. The PSD starts with lids hidden.
- Mark all layers that rise together with `"breath":true`, including both eye states. Play animates breathing and blinking. The slider controls swing. Reset returns to open eyes at rest.

## Optional PSD2Live Web export / 進階匯出

Install Java 25 and download [the upstream 4.1.4 headless JAR](https://github.com/tsunehimatoi/psd2live/releases/download/v4.1.4/PSD2Live-4.1.4-headless.jar). Put it in this folder for the command below. Use Python 3 for local HTTP preview.

```sh
java -Djava.awt.headless=true --enable-native-access=ALL-UNNAMED -jar PSD2Live-4.1.4-headless.jar export demo-out/character.psd --target web --output web-out
python3 -m http.server 8000 --bind 127.0.0.1 --directory web-out
```

Open http://127.0.0.1:8000/ and check character.web.report.json for losses. Stop with Ctrl+C. The PSD passes artwork to PSD2Live, **not** the Pose Lab controls. Author parameters in [PSD2Live](https://github.com/tsunehimatoi/psd2live) for a fully rigged model. The third-party CLI is obtained separately.

這步會輸出 .p2lrt、播放器與 WebAssembly。PSD 只帶入原始圖層，網頁滑桿的擺動設定不會轉成模型參數。要做表情、手勢或網格動作，請在原版工具另做[綁定](../docs/rigging.md)。舊版若報缺少 runtime.jar，請核對是否使用上述完整版本。
