// A trace is supplied by the artist or agent in original canvas pixels.
const fs = require('node:fs')
const path = require('node:path')
const {createCanvas, Image, Path2D} = require('@napi-rs/canvas')
const [source, spec, out] = process.argv.slice(2)
if (!out) throw Error('node cut.cjs <image> cuts.json new-directory')
const cuts = JSON.parse(fs.readFileSync(spec,'utf8'))
if (!Array.isArray(cuts) || !cuts.length || cuts.length>64) throw Error('Expected 1–64 cuts')
const image = new Image()
const bytes = fs.readFileSync(source)
const png = bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a'
const jpeg = bytes.subarray(0,3).toString('hex')==='ffd8ff'
const webp = bytes.toString('latin1',0,4)==='RIFF' && bytes.toString('latin1',8,12)==='WEBP'
if (!png && !jpeg && !webp) throw Error('Convert a copy to PNG, JPEG or WebP first')
image.src = bytes
if (!image.width || !image.height) throw Error('Cannot decode the source image')
const canvas = createCanvas(image.width,image.height)
const ctx = canvas.getContext('2d')
fs.mkdirSync(out)
const rig = cuts.map(({file,keep,erase=[],under=[],blank=false,pivot,swing,breath,eye})=>{
  if (typeof file!=='string' || !/^[a-z0-9_-]+\.png$/i.test(file)) throw Error('Invalid layer filename')
  ctx.clearRect(0,0,image.width,image.height)
  ctx.save()
  if (keep) ctx.clip(new Path2D(keep))
  if (!blank) ctx.drawImage(image,0,0)
  ctx.restore()
  ctx.globalCompositeOperation='destination-out'
  for (const d of erase) ctx.fill(new Path2D(d))
  ctx.globalCompositeOperation='destination-over'
  for (const [d,color] of under) {
    if (!/^#[a-f0-9]{6}$/i.test(color)) throw Error('Use #RRGGBB')
    ctx.fillStyle=color
    ctx.fill(new Path2D(d))
  }
  ctx.globalCompositeOperation='source-over'
  fs.writeFileSync(path.join(out,file),canvas.toBuffer('image/png'),{flag:'wx'})
  return {file,pivot,swing,breath,eye}
})
fs.writeFileSync(path.join(out,'rig.json'),JSON.stringify(rig,null,2),{flag:'wx'})
