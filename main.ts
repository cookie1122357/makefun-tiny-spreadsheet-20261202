import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),e=v=>v?.e!==undefined,th=c=>{throw c};
const VA=E('#VALUE!'),NA=E('#N/A'),NU=E('#NUM!'),RF=E('#REF!'),DV=E('#DIV/0!');
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>v===null?0:typeof v==='number'?v:typeof v==='boolean'?+v:((m)=>m?m[2]?+m[1]/100:+m[1]:th(VA))(R.exec(v));
const T=v=>typeof v==='string'?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));
const B=v=>typeof v==='boolean'?v:v===null?false:typeof v==='number'?v!==0:((u)=>u==='TRUE'?true:u==='FALSE'?false:th(VA))(v.toUpperCase());
const K=v=>typeof v==='number'?0:typeof v==='string'?1:2;
function C(a,b){const q=t=>typeof t==='number'?0:typeof t==='string'?'':false;a=a??q(b);b=b??q(a);const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),u=b.toLowerCase();return p<u?-1:p>u?1:0}return a<b?-1:a>b?1:0}
const Q0=Date.UTC(1899,11,30);
const X=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
function L(s){const t=[];let a=0,m,k;while(a<s.length){X.lastIndex=a;m=X.exec(s);if(!m)break;a=X.lastIndex;k=1;while(m[k]===undefined)k++;const v=m[k];t.push([k-1,k===1?+v:k===2?v.slice(1,-1).replaceAll('""','"'):k===3?v.replaceAll('$',''):k===4?v.toUpperCase():v])}return t}
function p(s){const t=L(s);let i=0;const o=v=>t[i]?.[0]===4&&t[i][1]===v;const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];const b=(n,w)=>()=>{let a=n();while(t[i]?.[0]===4&&w.includes(t[i][1])){const q=t[i++][1];a=['B',q,a,n()]}return a};const r=()=>{const t0=t[i++];if(t0[0]===0||t0[0]===1)return['L',t0[1]];if(t0[0]===2){const a=cc(t0[1]);if(!o(':'))return['C',a[0],a[1]];i++;const t1=t[i++];const c=cc(t1[1]);return['G',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]}if(t0[0]===3){if(o('(')){i++;const a=[];if(!o(')'))do{a.push(m())}while(o(',')&&i++);i++;return['F',t0[1],a]}return t0[1]==='TRUE'?['L',true]:t0[1]==='FALSE'?['L',false]:['X',t0[1]]}if(t0[1]==='('){const q=m();i++;return q}};const u=()=>{if(o('-')||o('+')){const q=t[i++][1];return['U',q,u()]}return r()};const y=()=>{let a=u();while(o('%')){i++;a=['P',a]}return a};let m=y;for(const w of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])m=b(m,w);const g=m();return g}
function S(t){const c={};for(const l of t.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),x=[r.charCodeAt(0)-64,+r.slice(1),0,0,null,r];if(s[0]==='='){x[2]=true;x[3]=p(s.slice(1))}else x[4]=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;c[x[1]*32+x[0]]=x}
const m=Object.values(c).filter(x=>x[2]);
function Wd(n,u){const k=n[0];if(k==='C'){const g=c[n[2]*32+n[1]];if(g?.[2])u.add(g)}else if(k==='G'){for(const g of m)if(g[0]>=n[1]&&g[0]<=n[3]&&g[1]>=n[2]&&g[1]<=n[4])u.add(g)}else if(k==='B'){Wd(n[2],u);Wd(n[3],u)}else if(k==='U')Wd(n[2],u);else if(k==='P')Wd(n[1],u);else if(k==='F')for(const a of n[2])Wd(a,u)}
for(const f of m){const u=new Set();Wd(f[3],u);f[6]=u}
for(const f of m){const o=new Set([f]);let s=[...f[6]];while(s.length){const x=s.pop();if(x===f){f[7]=1;break}if(o.has(x))continue;o.add(x);s.push(...x[6])}}
const g=(a,b)=>{const x=c[b*32+a];if(x===undefined)return null;if(!x[2])return x[4];if(x[7])th(E('#CIRC!'));if(x[4]===null){try{x[4]=ev(x[3])??0}catch(er){x[4]=er}}const v=x[4];if(e(v))th(v);return v};
const Q=n=>n[0]==='G'?n:n[0]==='C'?['G',n[1],n[2],n[1],n[2]]:null;
const A=(q,t)=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let a=q[1];a<=q[3];a++){if(t){try{o.push(g(a,r))}catch{o.push(null)}}else o.push(g(a,r))}return o};
const G=(a,k)=>{const o=[];for(const x of a){const q=Q(x);if(q!==null){for(const v of A(q))if(typeof v==='number')o.push(v)}else o.push(N(ev(x)))}if(!o.length)return k===1?th(DV):0;let r=k>1?o[0]:0;for(const x of o)r=k<2?r+x:k===2?Math.min(r,x):Math.max(r,x);return k===0?F(r):k===1?F(r/o.length):r};
const Z=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||K(x)!==K(v))continue;const o=C(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const k=(a,l,h)=>{if(a.length<l||a.length>h)th(VA)},h=a=>Math.trunc(N(ev(a)));
const y=(a,l)=>{k(a,1,2);const t=T(ev(a[0]));const n=a.length===2?h(a[1]):1;if(n<0)th(VA);return l?t.slice(0,n):n===0?'':t.slice(-n)};
const z=(a,k2)=>{k(a,1,1);let n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)th(NU);const q=new Date(n*864e5+Q0);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()][k2]};
const H={__proto__:null,
COUNT(a){let n=0;for(const x of a){const q=Q(x);if(q!==null){for(const v of A(q,1))if(typeof v==='number')n++;continue}let v;try{v=ev(x)}catch{v=null}if(typeof v==='number')n++;else if(typeof v==='boolean')n++;else if(typeof v==='string'&&R.test(v))n++;}return n},
IF(a){k(a,2,3);const c=B(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP(a){k(a,3,4);const v=ev(a[0]);if(v===null)th(NA);const q=Q(a[1]);if(q===null)th(VA);const col=h(a[2]);const t=a.length===4?B(ev(a[3])):true;if(col<1)th(VA);if(col>q[3]-q[1]+1)th(RF);const i=Z(v,A([0,q[1],q[2],q[1],q[4]],1),t?1:0);if(i<0)th(NA);return g(q[1]+col-1,q[2]+i)},
INDEX(a){k(a,2,3);const q=Q(a[0]);if(q===null)th(VA);let r=h(a[1]);let c2=1;if(a.length===3){c2=h(a[2])}else if(q[2]===q[4]&&q[3]>q[1]){c2=r;r=1}if(r<1||c2<1)th(VA);if(r>q[4]-q[2]+1||c2>q[3]-q[1]+1)th(RF);return g(q[1]+c2-1,q[2]+r-1)},
MATCH(a){k(a,2,3);const v=ev(a[0]);if(v===null)th(NA);const q=Q(a[1]);if(q===null)th(VA);let t=a.length===3?Math.sign(h(a[2])):1;if(q[2]!==q[4]&&q[1]!==q[3])th(NA);const i=Z(v,A(q,1),t);if(i<0)th(NA);return i+1},
CONCAT(a){let s='';for(const x of a){const q=Q(x);for(const v of q!==null?A(q):[ev(x)])s+=T(v)}return s},
LEN(a){k(a,1,1);return T(ev(a[0])).length},
DATE(a){k(a,3,3);const[y2,m2,d2]=a.map(h);if(y2<1900||y2>9999)th(NU);const s=(Date.UTC(y2,m2-1,d2)-Q0)/864e5;if(!(s>=61&&s<=2958465))th(NU);return s}};
for(const[n,f2,v]of[['SUM',G,0],['AVERAGE',G,1],['MIN',G,2],['MAX',G,3],['LEFT',y,true],['RIGHT',y,false],['YEAR',z,0],['MONTH',z,1],['DAY',z,2]])H[n]=a=>f2(a,v);
const F=x=>isFinite(x)?x:th(NU);
function ev(n){switch(n[0]){case'L':return n[1];case'C':return g(n[1],n[2]);case'G':th(VA);case'X':th(E('#NAME?'));case'U':{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return x===0?0:-x}case'P':return N(ev(n[1]))/100;case'F':{const h2=H[n[1]];if(h2===undefined)th(E('#NAME?'));return h2(n[2])}default:return J(n[1],ev(n[2]),ev(n[3]))}}
function J(o,a,b){if(o==='&')return T(a)+T(b);if('<=>'.includes(o[0])){const c=C(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}const x=N(a),y=N(b);if(o==='+')return F(x+y);if(o==='-')return F(x-y);if(o==='*')return F(x*y);if(o==='/'){if(y===0)th(DV);return F(x/y)}const p=Math.pow(x,y);if(x===0&&y===0||Number.isNaN(p))th(NU);if(x===0&&y<0)th(DV);return F(p)}
const M=v=>e(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v||0);
return m.map(x=>{let v;try{v=g(x[0],x[1])}catch(er){v=er}return x[5]+'\t'+M(v)+'\n'}).join('')}
for(const i of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+i,{recursive:!0});fs.writeFileSync(O+'/'+i+'/values.txt',S(fs.readFileSync(I+'/'+i+'/workbook.txt','utf8')))}
