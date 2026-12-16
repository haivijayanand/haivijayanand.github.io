/*
TOOL:    _scripts/math-symbols/build.mjs — builds tools/math-symbols.html
FAMILY:  maths-explainers
VERSION: 1.0.0
DATE:    2026-12-16
CHAT:    100 maths symbols quiz page (offline HTML for GitHub)
CHANGES: 1.0.0 — first release: TeX to MathML (Temml), font subsets embedded, one self-contained page

Needs:  npm i temml @fontsource/stix-two-math @fontsource/stix-two-text   and   pip install fonttools brotli
Run:    node build.mjs [--modules path/to/node_modules] [--offline out.html]
        --offline also writes a copy without the two site scripts, for a pen drive or phone
*/
import fs from "node:fs"; import path from "node:path"; import os from "node:os";
import {execFileSync} from "node:child_process"; import {createRequire} from "node:module"; import {fileURLToPath} from "node:url";
import {ROUNDS,SYMBOLS} from "./symbols.mjs";
const here=path.dirname(fileURLToPath(import.meta.url)), arg=k=>{const i=process.argv.indexOf(k);return i>0?process.argv[i+1]:null};
const mods=path.resolve(arg("--modules")||path.join(here,"node_modules"));
const temml=createRequire(path.join(mods,"x.js"))("temml");
if(SYMBOLS.length!==100||ROUNDS.length!==10) throw new Error("need 10 rounds of 10");
const ml=(s,display)=>temml.renderToString(s.replace(/(\d),(?=\d)/g,"$1,\\,"),{displayMode:display,throwOnError:true,annotate:false}).replace(/ class="[^"]*"/g,m=>/tml-/.test(m)?"":m).replace(/ display="block"/,display?' displaystyle="true"':'').replace(/ style="display:block math;"/,'');
/* Temml sets the arc beside the letters, so this one is written by hand */
const ARC='<math displaystyle="true"><mover><mrow><mi>A</mi><mi>B</mi></mrow><mo stretchy="true">⏜</mo></mover></math>';
const prime=h=>h.replace(/height="0.5em"/g,'height="0.72em"').replace(/<msup>(<mi>\w<\/mi>)<mo[^>]*>′<\/mo><\/msup>/g,'<mrow>$1<mo lspace="0" rspace="0">′</mo></mrow>');   // ′ is already a raised character
const D=SYMBOLS.map(([s,n,y,m,x,t])=>{const r={s:n==="Arc"?ARC:prime(ml(s,s.includes("frac"))),n,y,m,x:prime(ml(x,true)),t};if(/\(|:|_b|AB|setminus|times|cdot|bra|langle|circ|frac|mod|ln|lim|det|nabla f|mid|n[PC]/.test(s)&&s!=="\\setminus")r.w=1;return r});
const names=D.map(d=>d.n);if(new Set(names).size!==100)throw new Error("duplicate names");
/* fonts: keep only the characters used; a lone <mi> letter is drawn with the maths-italic letter, so keep those too */
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"sym-"));
let mc=new Set(D.map(d=>(d.s+d.x).replace(/<[^>]+>/g,"").replace(/&[a-z#0-9]+;/g," ")).join(""));
"<>&√¯‾→ˆ˙′".split("").forEach(c=>mc.add(c));for(let c=0x1D434;c<=0x1D467;c++)mc.add(String.fromCodePoint(c));mc.add("ℎ");for(let c=0x1D6FC;c<=0x1D71B;c++)mc.add(String.fromCodePoint(c));
const b64=(pkg,file,chars,keep)=>{const list=path.join(tmp,"u.txt"),out=path.join(tmp,"o.woff2");fs.writeFileSync(list,[...chars].join(""));
  execFileSync("pyftsubset",[path.join(mods,pkg,"files",file),"--text-file="+list,"--flavor=woff2","--layout-features="+keep,"--output-file="+out]);return fs.readFileSync(out).toString("base64")};
const latin=Array.from({length:95},(_,i)=>String.fromCharCode(32+i)).join("")+"“”‘’…–—";
const fonts=`/* STIX Two Math and STIX Two Text, subset, SIL Open Font License 1.1 (The STIX Fonts Project Authors) */
@font-face{font-family:SymMath;src:url(data:font/woff2;base64,${b64("@fontsource/stix-two-math","stix-two-math-latin-400-normal.woff2",mc,"ssty,dtls,flac,rtlm,kern,mark,mkmk")}) format("woff2")}
/* root sign from Latin Modern Math (GUST Font License): browsers join it to its bar more cleanly than the STIX one */
@font-face{font-family:SymRoot;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(here,"root-sign.woff2")).toString("base64")}) format("woff2")}
@font-face{font-family:SymText;font-weight:600;src:url(data:font/woff2;base64,${b64("@fontsource/stix-two-text","stix-two-text-latin-600-normal.woff2",latin,"kern,liga")}) format("woff2")}`;
const js=o=>JSON.stringify(o).replace(/<\//g,"<\\/");
const html=fs.readFileSync(path.join(here,"template.html"),"utf8").replace("/*FONTS*/",()=>fonts).replace("/*ROUNDS*/",()=>js(ROUNDS)).replace("/*DATA*/",()=>js(D));
const out=path.join(here,"../../tools/math-symbols.html");
fs.writeFileSync(out,html.replace(/<!--\/?SITE-->/g,""));console.log(out,Math.round(html.length/1024)+" KB");
const off=arg("--offline");if(off){fs.writeFileSync(off,html.replace(/<!--SITE-->.*?<!--\/SITE-->\n?/g,""));console.log(off)}
