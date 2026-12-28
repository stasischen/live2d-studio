// Node 22+. Input paths in a manifest are relative to that manifest.
const fs = require('node:fs')
const path = require('node:path')
const { PNG } = require('pngjs')
const psd = require('ag-psd')
const [input, output] = process.argv.slice(2)
if (!input || !output) throw Error('node build.cjs <character.png|rig.json> <new-directory>')
const single = /\.png$/i.test(input)
const rig = single ? [{file:path.basename(input), swing:8}] : JSON.parse(fs.readFileSync(input,'utf8'))
if (!Array.isArray(rig) || !rig.length || rig.length > 64) throw Error('Expected 1–64 layers')
let width, height
const layers = rig.map(({file, pivot=[.5,.8], swing=0, eye, breath=false},i)=>{
  if (!/^[^/\\]+\.png$/i.test(file) || !Array.isArray(pivot) || pivot.length!==2 ||
    pivot.some(v=>!Number.isFinite(v)||v<0||v>1) || !Number.isFinite(swing) || Math.abs(swing)>180)
    throw Error('Invalid PNG, pivot or swing at layer '+i)
  if ((eye!==undefined && !['open','closed'].includes(eye)) || typeof breath!=='boolean')
    throw Error('Invalid eye or breath at layer '+i)
  const bytes = fs.readFileSync(path.join(path.dirname(input),file))
  const image = PNG.sync.read(bytes)
  width ??= image.width
  height ??= image.height
  if (width!==image.width || height!==image.height) throw Error('All PNGs must use the same canvas size')
  if (!image.data.some((v,k)=>k%4===3 && v)) throw Error('Empty layer '+file)
  return {name:path.parse(file).name, imageData:{width,height,data:new Uint8ClampedArray(image.data)},
    src:PNG.sync.write(image).toString('base64'), pivot, swing, eye, breath}
})
if (layers.some(x=>x.eye==='open')!==layers.some(x=>x.eye==='closed')) throw Error('Pair open and closed eyes')
if (!layers.some(x=>x.swing||x.breath||x.eye)) throw Error('Set swing, breath or eye motion')
const data = new Uint8ClampedArray(width*height*4)
for (const {imageData:{data:s},eye} of layers) {
  if (eye==='closed') continue
  for(let i=0;i<data.length;i+=4){
    const a=s[i+3]/255, b=data[i+3]/255*(1-a)
    if(!a) continue
    for(let c=i;c<i+3;c++) data[c]=(s[c]*a+data[c]*b)/(a+b)
    data[i+3]=255*(a+b)
  }
}
const file = psd.writePsdBuffer({width,height,imageData:{width,height,data},
  children:layers.map(({name,imageData,eye})=>({name,imageData,hidden:eye==='closed'}))})
const preview = fs.readFileSync(path.join(__dirname,'player.html'),'utf8')
  .replace('/*LAYERS*/[]',JSON.stringify(layers.map(({src,pivot,swing,eye,breath})=>({src,pivot,swing,eye,breath}))))
fs.mkdirSync(output)
fs.writeFileSync(path.join(output,'character.psd'),file)
fs.writeFileSync(path.join(output,'index.html'),preview)
console.log(width+'×'+height, layers.length+' layer(s)', output)
