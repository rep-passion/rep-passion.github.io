/* 民代熱忱榜 共用資料：民代名單來自 officials.js（中選會、立法院官方資料） */
window.MY=(()=>{
const DAY=864e5,now=()=>Date.now();
const O=window.OFFICIALS;
const DEMO={id:'demo',n:'示範民代（範例帳號）',k:'示範',c:'*',p:'',t:'示範'};
const OFF=O.P.map(x=>({...x,t:x.k==='長'?'縣市長':x.k==='立'?'立委':'議員'})).concat([DEMO]);
const PARTY={'國':'中國國民黨','民':'民主進步黨','眾':'台灣民眾黨','無':'無黨籍'};
const party=p=>PARTY[p]||p;
const COUNTIES=['臺北市','新北市','桃園市','臺中市','臺南市','高雄市','基隆市','新竹市','新竹縣','苗栗縣','彰化縣','南投縣','雲林縣','嘉義市','嘉義縣','屏東縣','宜蘭縣','花蓮縣','臺東縣','澎湖縣','金門縣','連江縣'];
const REG={'北部':['臺北市','新北市','基隆市','桃園市','新竹市','新竹縣','宜蘭縣'],'中部':['苗栗縣','臺中市','彰化縣','南投縣','雲林縣'],'南部':['嘉義市','嘉義縣','臺南市','高雄市','屏東縣'],'東部':['花蓮縣','臺東縣'],'離島':['澎湖縣','金門縣','連江縣']};
const RC={'北部':'#ffd77a','中部':'#9be7b4','南部':'#ffab8a','東部':'#9fd8ff','離島':'#d6c2ff'};
const towns=c=>O.towns[c]||[];
/* 2027 立委補選：8 位區域立委當選縣市長，12/25 就職出缺，依選罷法 3 個月內補選（日期待中選會公告） */
const BY=[
 {c:'臺中市',d:'7',was:'何欣純',p:'民',to:'臺中市長'},
 {c:'彰化縣',d:'4',was:'陳素月',p:'民',to:'彰化縣長'},
 {c:'雲林縣',d:'2',was:'劉建國',p:'民',to:'雲林縣長',note:'縣長選舉重新計票 12/12 完成，劉建國維持當選；正式票數待中選會公布'},
 {c:'嘉義縣',d:'1',was:'蔡易餘',p:'民',to:'嘉義縣長'},
 {c:'嘉義市',d:'1',was:'王美惠',p:'民',to:'嘉義市長'},
 {c:'臺南市',d:'3',was:'陳亭妃',p:'民',to:'臺南市長'},
 {c:'高雄市',d:'8',was:'賴瑞隆',p:'民',to:'高雄市長'},
 {c:'金門縣',d:'1',was:'陳玉珍',p:'國',to:'金門縣長'}
].map(b=>({...b,towns:(O.lmap[b.c]||{})[b.d]||[]}));
const BYSRC=[['雲林縣長重新計票完成（Yahoo 新聞 2026/12/14）','https://tw.news.yahoo.com/%E9%9B%B2%E6%9E%97%E9%A9%97%E7%A5%A8%E8%90%BD%E5%B9%95-%E5%BC%B5%E5%98%89%E9%83%A1%E4%B8%8D%E6%8F%90%E9%81%B8%E8%88%89%E7%84%A1%E6%95%88-131000126.html'],['中選會：補選日期研議中（公視 2026/11/30）','https://news.pts.org.tw/article/838023'],['8 個補選選區一覽（遠見城市學）','https://city.gvm.com.tw/article/134949'],['補選法源與期限（TVBS）','https://news.tvbs.com.tw/politics/4058618']];

/* 住在 c 縣市 t 區 → 你的民代 */
function who(c,t,dd){
 const cd=dd?[dd]:Object.entries(O.cmap[c]||{}).filter(([d,ts])=>!t||ts.includes(t)).map(([d])=>d);
 const tw=dd?(O.cmap[c]||{})[dd]||[]:null;
 const ld=Object.entries(O.lmap[c]||{}).filter(([d,ts])=>tw?ts.some(x=>tw.includes(x)):(!t||ts.includes(t))).map(([d])=>d);
 return {
  mayor:OFF.filter(o=>o.k==='長'&&o.c===c),
  council:OFF.filter(o=>o.k==='議'&&o.c===c&&!o.g&&cd.includes(o.d)),
  leg:OFF.filter(o=>o.k==='立'&&o.c===c&&ld.includes(o.d)),
  cd,ld,
  native:OFF.filter(o=>o.k==='議'&&o.c===c&&o.g),
  split:(t||dd)&&(cd.length>1||ld.length>1)
 };
}
function search(q,c){q=q.trim().replace(/台/g,'臺');if(!q)return {p:[],t:[]};
 const p=OFF.filter(o=>o.k!=='示範'&&o.n.includes(q)&&(!c||o.c===c)).slice(0,12);
 const t=[];for(const k of (c?[c]:COUNTIES))for(const x of towns(k))if(x.includes(q))t.push([k,x]);
 return {p,t:t.slice(0,12)};
}
function seed(){return {issues:[],apply:[]}}
const KEY='rp_v1',API='https://script.google.com/macros/s/AKfycbw1vwH_02MUnQAX7TIh5yglW3KlBkIB1qyecS-2zpXSnZK1368W_avfwTUl28jX4J3seg/exec';
function load(){let D;try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!D||!D.issues)D=seed();if(!D.apply)D.apply=[];return D}
function save(D){try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}}
/* 每台裝置一個匿名代號：用來做「每人每題一票」與每日上限，不含任何個資 */
function dev(){let d;try{d=localStorage.getItem('rp_dev')}catch(e){}if(!d||!/^[A-Za-z0-9_-]{8,40}$/.test(d)){d='d'+Math.random().toString(36).slice(2,12)+Date.now().toString(36);try{localStorage.setItem('rp_dev',d)}catch(e){}}return d}
function mine(){try{const m=JSON.parse(localStorage.getItem('rp_mine'));if(m&&m.v)return m}catch(e){}return {v:{},cf:{}}}
function mark(kind,id,val){const m=mine();(m[kind]=m[kind]||{})[id]=val??1;try{localStorage.setItem('rp_mine',JSON.stringify(m))}catch(e){}}
function fromCloud(x){const me=mine(),d=dev(),n=Math.max(+x.votes||0,me.v[x.id]?1:0);
 return {id:x.id,title:x.title,c:x.c,town:x.town||'',to:x.to||[],cat:'',body:'',author:'',created:x.created,
  votes:Array.from({length:n},(_,k)=>({u:k===0&&me.v[x.id]?d:'o'+k,res:false,obs:false,t:x.created})),
  comments:(x.comments||[]).map(c=>({u:'選民',text:c.text,t:c.t})),status:x.status,owner:x.owner,claimT:x.claimT,
  updates:x.updates||[],confirm:{y:+x.yes||0,n:+x.no||0},frozen:false}}
async function sync(D){const r=await fetch(API,{cache:'no-store'}).then(r=>r.json());if(!r||!r.ok)throw new Error('read');
 const pend=D.issues.filter(i=>i.pending&&!r.issues.some(x=>x.title===i.title&&x.c===i.c));
 D.issues=r.issues.map(fromCloud).concat(pend);D.at=r.at;save(D);return D}
const ERR={limit:'今天送出的次數到上限了，明天再來',busy:'現在人比較多，請稍後再試',personal:'不要寫電話或身分證字號喔',dup:'你已經投過了',invalid:'內容格式不對，請再檢查一下',nf:'找不到這一題，請重新整理'};
async function post(p){p.dev=dev();try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(p)}).then(r=>r.json());if(!r.ok)r.msg=ERR[r.error]||'沒有送出，請稍後再試';return r}catch(e){return {ok:false,msg:'連不上，請檢查網路後再試'}}}
function role(){try{return localStorage.getItem('mytz_role')||'guest'}catch(e){return 'guest'}}
function setRole(r){try{localStorage.setItem('mytz_role',r)}catch(e){}}
/* 熱忱分：認領一件 10 分、選民說解決 20 分、平均越快回覆越多分（當天回 +20，每慢一天 -2）；只算真的發生過的事 */
function heat(D){
 return OFF.map(o=>{const own=D.issues.filter(i=>i.owner===o.id);const days=own.map(i=>(i.claimT-i.created)/DAY);
  const avg=days.length?days.reduce((a,b)=>a+b,0)/days.length:null;const done=own.filter(i=>i.status==='已結案').length;
  const score=own.length?Math.max(0,Math.round(own.length*10+done*20+Math.max(0,20-avg*2))):0;
  return {o,claim:own.length,avg,done,score}}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const short=c=>/^(新竹|嘉義)/.test(c)?c:c.replace(/[市縣]$/,'');
const title=o=>o.k==='長'?o.c+(o.c.endsWith('市')?'長':'長'):o.k==='立'?(o.g?o.g+'立委':o.c+'第 '+o.d+' 選區立委'):o.k==='議'?(o.g?o.c+o.g+'議員':o.c+'第 '+o.d+' 選區議員'):'範例帳號';
return {cmap:c=>O.cmap[c]||{},BY,BYSRC,DAY,now,OFF,DEMO,COUNTIES,REG,RC,towns,who,search,seed,load,save,role,setRole,dev,mine,mark,sync,post,heat,esc,short,party,title,updated:O.updated,src:O.src};
})();
