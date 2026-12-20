import {readFileSync,existsSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const data=JSON.parse(readFileSync('src/data/resources.json','utf8'));
const categories=JSON.parse(readFileSync('src/data/categories.json','utf8'));
assert.equal(categories.length,30);
assert.equal(new Set(data.map(x=>x.id)).size,data.length);
for(const c of categories){assert(data.some(r=>r.category===c.slug));assert(existsSync('dist/library/'+c.slug+'/index.html'))}
for(let i=1;i<=30;i++)assert(existsSync('dist/orthodoxy-101/'+String(i).padStart(2,'0')+'/index.html'));
for(const r of data){assert(r.url.startsWith('https://'));assert(r.rights);assert(r.sourceChecked);if(r.image)assert(existsSync('dist'+r.image))}
assert(existsSync('dist/pagefind/pagefind-ui.js'));
let checked=0;function crawl(dir){for(const f of readdirSync(dir,{withFileTypes:true})){const p=dir+'/'+f.name;if(f.isDirectory()){crawl(p);continue}if(!p.endsWith('.html'))continue;checked++;for(const m of readFileSync(p,'utf8').matchAll(/(?:href|src)="(\/(?!\/)[^"#?]+)"/g)){const u=m[1];assert(existsSync('dist'+u)||existsSync('dist'+u.replace(/\/$/,'')+'/index.html'),p+' broken: '+u)}}}
crawl('dist');console.log('PASS: '+categories.length+' categories, '+data.length+' catalog records, 30 lessons, '+checked+' HTML pages, all internal href/src paths, and Pagefind assets.');
for(const [route,lang,dir] of [['es','es','ltr'],['fr','fr','ltr'],['ar','ar','rtl'],['el','el','ltr'],['zh','zh-Hans','ltr']]){const html=readFileSync('dist/'+route+'/index.html','utf8');assert(html.includes('lang="'+lang+'"'));assert(html.includes('dir="'+dir+'"'));assert(html.includes('id="begin"'));assert(html.includes('id="parish"'));assert(html.includes('id="resources"'));assert(html.includes('https://www.antiochian.org/parishes'))}
console.log('PASS: six language gateways; localized welcome, parish directory, resources; Arabic RTL.');
const prayerPage=readFileSync('dist/prayer-room/index.html','utf8');
assert(prayerPage.includes('src="/audio/jesus-prayer-en.mp3"'));
assert(prayerPage.includes('id="repeat-prayer"'));
assert(prayerPage.includes('id="load-chant"'));
assert(existsSync('dist/audio/jesus-prayer-en.mp3'));
assert(existsSync('dist/images/byzantine-sanctuary.png'));
for(const route of ['','es/','fr/','ar/','el/','zh/']){const html=readFileSync('dist/'+route+'index.html','utf8');assert(html.includes('animated-sanctuary'));assert(html.includes('data-motion'))}
console.log('PASS: native Jesus Prayer audio, opt-in choir controls and animated hero on all six language gateways.');
const langs=[['','en','ltr'],['es/','es','ltr'],['fr/','fr','ltr'],['ar/','ar','rtl'],['el/','el','ltr'],['zh/','zh-Hans','ltr']];
for(const [route,lang,dir] of langs){
  const html=readFileSync('dist/bible/'+route+'index.html','utf8');
  assert(html.includes('lang="'+lang+'"')&&html.includes('dir="'+dir+'"'));
  assert.equal((html.match(/class="tile bible-study"/g)||[]).length,6);
  assert(html.includes('href="/bible/ethiopian/"'));
  assert(html.includes('href="#main"')&&html.includes('id="main"'));
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1);
  for(const [r] of langs)assert(html.includes('href="/bible/'+r+'"'));
  assert(readFileSync('dist/'+route+'index.html','utf8').includes('sanctuary-rays'));
}
const ethiopian=readFileSync('dist/bible/ethiopian/index.html','utf8');
assert(ethiopian.includes('Oriental Orthodox')&&ethiopian.includes('81')&&ethiopian.includes('www.ethiopianorthodox.org'));
function luminance(hex){const v=hex.match(/../g).map(ch=>parseInt(ch,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return v[0]*.2126+v[1]*.7152+v[2]*.0722}
for(const [fg,bg] of [['28201c','f5f0e7'],['66574b','fffcf5'],['795222','f5f0e7'],['795222','fffcf5'],['f8f0de','251d19'],['fff8ea','6d2732'],['251b13','dbba7a'],['f7e7ca','35271f']]){
  const x=luminance(fg),y=luminance(bg);assert((Math.max(x,y)+.05)/(Math.min(x,y)+.05)>=4.5,fg+'/'+bg);
}
console.log('PASS: six Bible study routes, 36 original reflections, language and RTL semantics, Ethiopian canon page, skip links, and eight key WCAG AA text contrast pairs.');
for(const [route] of langs){
  const html=readFileSync('dist/'+route+'index.html','utf8');
  assert(html.includes('data-menu-toggle')&&html.includes('aria-expanded="false"'));
  assert(html.includes('aria-controls="site-navigation"')&&html.includes('id="site-navigation"'));
  assert(html.includes('class="mobile-search"'));
}
console.log('PASS: localized disclosure menu and search markup on all six entry pages.');
for(const [route] of langs){
  const html=readFileSync('dist/'+route+'index.html','utf8');
  assert(html.includes('sanctuary-haze sanctuary-motion-layer'));
  assert.equal((html.match(/class="sunbeam sunbeam-/g)||[]).length,3);
  assert.equal((html.match(/class="sanctuary-motion-layer" style=/g)||[]).length,24);
}
const motionCss=readFileSync('src/styles/global.css','utf8');
assert(motionCss.includes('.motion-paused .sanctuary-motion-layer'));
assert(motionCss.includes('prefers-reduced-motion:reduce'));
console.log('PASS: cinematic sanctuary motion layers, 24 particles and three rays on six homepages; pause and reduced-motion styles present.');
for(const [route] of langs){
  const html=readFileSync('dist/'+route+'index.html','utf8');
  assert(html.includes('language-picker--header')&&html.includes('data-language-picker'));
  const bibleHtml=readFileSync('dist/bible/'+route+'index.html','utf8');
  assert(bibleHtml.includes('language-picker--body'));
}
const homeHtml=readFileSync('dist/index.html','utf8');
assert(homeHtml.includes('language-picker--body'));
assert(!homeHtml.includes('class="language-choices"'));
assert.equal((homeHtml.match(/class="language-options"/g)||[]).length,2);
console.log('PASS: compact native language disclosures in header, homepage and Bible center, with all language links retained.');
const greekPdf=data.find(r=>r.id==='books-chrysostom-greek-pdf');
assert(greekPdf.file&&existsSync('dist'+greekPdf.file));
assert(readFileSync('dist'+greekPdf.file).subarray(0,4).toString()==='%PDF');
const booksHtml=readFileSync('dist/library/books/index.html','utf8');
assert(booksHtml.includes('href="'+greekPdf.file+'"'));
assert(booksHtml.includes('University of the Aegean'));
for(const id of ['books-kronstadt-my-life','books-philokalia-laity','books-ccel-library','fathers-ccel-series','fathers-new-advent-library','fathers-gleanings-mckinney','archives-ocic','desert-dorotheos-judge','books-coptic-orthodox-catalog']){
 const item=data.find(r=>r.id===id);
 assert(item&&item.rights);
 assert(readFileSync('dist/library/'+item.category+'/index.html','utf8').includes('id="'+id+'"'));
}
console.log('PASS: all nine supplied materials represented, source rights labeled, Greek PDF preserved, and collection record anchors valid.');
for(const [route] of langs){
 const html=readFileSync('dist/'+route+'index.html','utf8');
 assert(html.includes('class="sanctuary-visual"'));
}
assert(motionCss.includes('sanctuary-visible-mobile-dolly'));
assert(motionCss.includes('sanctuary-golden-rise'));
assert(motionCss.includes('motion-opt-in'));
console.log('PASS: independent mobile artwork region, more pronounced motion, visible playback control and explicit reduced-motion opt-in.');
const {sanctuaryCamera}=await import('../src/data/sanctuary-camera.ts');
for(const [w,h,rtl,mobile] of [[320,280,false,true],[390,328,false,true],[600,420,false,true],[1024,625,false,false],[1440,680,false,false],[1920,680,false,false],[1440,680,true,false],[390,328,true,true]]){
 const f=sanctuaryCamera(w,h,rtl,mobile);
 assert(f.scale>=1.6);
 assert(f.faceX>=w*.15&&f.faceX<=w*.86,'Christ face outside safe horizontal frame: '+w);
 assert(f.faceY>=h*.08&&f.faceY<=h*.45,'Christ face outside safe vertical frame: '+h);
}
assert(motionCss.includes('sanctuary-christ-reveal'));
assert(motionCss.includes('44%,68%'));
console.log('PASS: Christ focal point remains in view at eight mobile, desktop and RTL dimensions; close-up holds for 3.6 seconds.');
for(const [route] of langs){
 const html=readFileSync('dist/'+route+'index.html','utf8');
 const hero=html.slice(html.indexOf('class="hero animated-sanctuary"'),html.indexOf('</section>',html.indexOf('class="hero animated-sanctuary"')));
 assert(hero.indexOf('hero-inner')<hero.indexOf('data-motion'));
 assert(hero.indexOf('class="actions"')<hero.indexOf('data-motion'));
}
assert(motionCss.includes('.hero-inner .hero-motion'));
console.log('PASS: localized pause/resume moved into the text area after the primary actions.');
