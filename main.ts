import{mkdirSync as M,readdirSync as Rd,readFileSync as Rf,writeFileSync as Wr}from'node:fs';
let I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',
T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
fl=Math.floor,at=s=>[s.charCodeAt(0)-64,+s.slice(1)],
E=c=>({e:c}),V=E('#VALUE!'),DV=E('#DIV/0!'),RF=E('#REF!'),NM=E('#NAME?'),NA=E('#N/A'),NU=E('#NUM!'),CC=E('#CIRC!'),
e=v=>v?.e,Q=v=>v*1===v,Y=v=>v+''===v,H=v=>v===!!v,mn=Math.min,mx=Math.max,ck=(a,l,h)=>a.length<l||a.length>h,_m,
P=s=>{
let t=[],m,i=0,R=[];T.lastIndex=0;
while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
let o=v=>t[i]?.[5]==v,
B=(n,ps)=>()=>{let a=n();while(t[i]&&ps.includes(t[i][5]))a=[6,t[i++][5],a,n()];return a},
pr=()=>{
let x=t[i++];
if(x[1])return[0,+x[1]];
if(x[2])return[0,x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){let p=x[3].replaceAll('$','').split(':').map(at),a=p[0],b=p[1]||a,g=[mn(a[0],b[0]),mn(a[1],b[1]),mx(a[0],b[0]),mx(a[1],b[1])];R.push(g);return[1,g,p[1]?0:1]}
if(x[4]){let w=x[4].toUpperCase(),a=[];
if(!o('('))return w=='TRUE'||w=='FALSE'?[0,w=='TRUE']:[2,w];
i++;if(!o(')')){a.push(c());while(o(',')){i++;a.push(c())}}i++;return[3,w,a]}
let a=c();i++;return a},
u=()=>o('-')||o('+')?[4,t[i++][5],u()]:pr(),
pc=()=>{let a=u();while(o('%')){i++;a=[5,a]}return a},
c=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce((f,p)=>B(f,p),pc);
return[c(),R]},
wb=s=>{
let G=new Map(),L=[];
for(let l of s.split('\n')){if(!l)continue;let j=l.indexOf('\t'),r=l.slice(0,j),v=l.slice(j+1),[c,n]=at(r),x={};
if(v[0]=='='){[x.a,x.r]=P(v.slice(1));L.push(r)}else x.v=v[0]=="'"?v.slice(1):v=='TRUE'?true:v=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(v)?+v:v;
G.set(n*32+c,x)}
let dp=new Map();
for(let[k,x]of G)if(x.a){let o=new Set();for(let[a,b,c,d]of x.r)for(let r=b;r<=d;r++)for(let q=a;q<=c;q++){let y=G.get(r*32+q);if(y&&y.a)o.add(r*32+q)}dp.set(k,o)}
let ci=new Set();
for(let k of dp.keys()){let sn=new Set(),st=[...dp.get(k)];while(st.length){let y=st.pop();if(y==k){ci.add(k);break}if(!sn.has(y)){sn.add(y);dp.get(y)?.forEach(z=>st.push(z))}}}
let get=(c,r)=>{let x=G.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(ci.has(r*32+c))return CC;if(!('v'in x)){let v=ev(x.a);x.v=v===null?0:v}return x.v},
N=v=>Q(v)?v:v===null?0:e(v)?v:H(v)?v?1:0:(_m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?_m[2]?+_m[1]/100:+_m[1]:V,
S=v=>Y(v)?v:v===null?'':e(v)?v:H(v)?v?'TRUE':'FALSE':v==0?'0':String(Number(v.toPrecision(15))),
Bo=v=>H(v)?v:e(v)?v:v===null?false:Q(v)?v!=0:v.toUpperCase()=='TRUE'?true:v.toUpperCase()=='FALSE'?false:V,
rk=v=>Q(v)?0:Y(v)?1:2,
od=(a,b)=>{if(a===null||b===null){if(a===b)return 0;if(a===null)a=Q(b)?0:Y(b)?'':false;else b=Q(a)?0:Y(a)?'':false}
let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}
a=+a;b=+b;return a<b?-1:a>b?1:0},
f=x=>Number.isFinite(x)?x:NU,
q=n=>n[0]==1?n[1]:null,
cs=g=>{let o=[];for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)o.push(get(c,r));return o},
ns=a=>{let o=[];for(let x of a){let g=q(x);if(g)for(let v of cs(g)){if(e(v))return v;if(Q(v))o.push(v)}else{let v=N(ev(x));if(e(v))return v;o.push(v)}}return o},
lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||e(x)||rk(x)!=rk(v))continue;let o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f},
Z=n=>{let v=N(ev(n));return e(v)?v:Math.trunc(v)},
sm=x=>x.reduce((a,b)=>a+b,0),
ag=(a,m)=>{let x=ns(a);if(e(x))return x;if(m==0)return f(sm(x));if(m==1)return x.length?f(sm(x)/x.length):DV;let z=x.length?x[0]:0;for(let y of x)if(m==2?y<z:y>z)z=y;return z},
sd=(a,l)=>{if(ck(a,1,2))return V;let t=S(ev(a[0]));if(e(t))return t;let n=a.length==2?Z(a[1]):1;if(e(n))return n;return n<0?V:l?t.slice(0,n):n?t.slice(-n):''},
pt=(a,k)=>{if(ck(a,1,1))return V;let n=N(ev(a[0]));if(e(n))return n;n=fl(n);return n<61||n>2958465?NU:(t=>[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()])(new Date((n-25569)*864e5))[k]},
vv=a=>{let v=ev(a[0]);return e(v)?v:v===null?NA:v},
F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(let x of a){let g=q(x);if(g){for(let v of cs(g))if(Q(v))n++}else{let v=ev(x);if(Q(v)||H(v)||Y(v)&&!e(N(v)))n++}}return n},
IF:a=>{if(ck(a,2,3))return V;let c=Bo(ev(a[0]));return e(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return V;let v=vv(a);if(e(v)||v===NA)return v;let g=q(a[1]);if(!g)return V;let c=Z(a[2]);if(e(c))return c;let p=a.length==4?Bo(ev(a[3])):true;if(e(p))return p;if(c<1)return V;if(c>g[2]-g[0]+1)return RF;let k=lk(v,cs([g[0],g[1],g[0],g[3]]),p?1:0);return k<0?NA:get(g[0]+c-1,g[1]+k)},
INDEX:a=>{if(ck(a,2,3))return V;let g=q(a[0]);if(!g)return V;let r=Z(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=Z(a[2]);if(e(c))return c}else if(g[1]==g[3]&&g[2]>g[0]){c=r;r=1}if(r<1||c<1)return V;if(r>g[3]-g[1]+1||c>g[2]-g[0]+1)return RF;return get(g[0]+c-1,g[1]+r-1)},
MATCH:a=>{if(ck(a,2,3))return V;let v=vv(a);if(e(v)||v===NA)return v;let g=q(a[1]);if(!g)return V;let t=1;if(a.length==3){t=Z(a[2]);if(e(t))return t;t=Math.sign(t)}if(g[1]!=g[3]&&g[0]!=g[2])return NA;let k=lk(v,cs(g),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(let x of a){let g=q(x);for(let v of g?cs(g):[ev(x)]){let t=S(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>ck(a,1,1)?V:(t=>e(t)?t:t.length)(S(ev(a[0]))),
DATE:a=>{if(ck(a,3,3))return V;let p=[];for(let x of a){let v=Z(x);if(e(v))return v;p.push(v)}let[y,m,d]=p;if(y<1900||y>9999)return NU;let t=y*12+m-1,w=fl(t/12),o=w>=0&&w<100?146097:0,z=Date.UTC(w+(o?400:0),t-w*12,1)/864e5+25569+d-1-o;return z>=61&&z<=2958465?z:NU},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)},
ev=n=>{
let k=n[0];
if(k==0)return n[1];
if(k==1)return n[2]?get(n[1][0],n[1][1]):V;
if(k==2)return NM;
if(k==4){if(n[1]=='+')return ev(n[2]);let x=N(ev(n[2]));return e(x)?x:x==0?0:-x}
if(k==5){let x=N(ev(n[1]));return e(x)?x:x/100}
if(k==3)return F[n[1]]?F[n[1]](n[2]):NM;
let o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o=='&'){let s=S(a);if(e(s))return s;let t=S(b);return e(t)?t:s+t}
if(o=='='||o[0]=='<'||o[0]=='>'){if(e(a))return a;if(e(b))return b;let d=od(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
let x=N(a);if(e(x))return x;let y=N(b);if(e(y))return y;let p=Math.pow(x,y);
return o=='+'?f(x+y):o=='-'?f(x-y):o=='*'?f(x*y):o=='/'?(y==0?DV:f(x/y)):x==0&&y==0?NU:x==0&&y<0?DV:Number.isNaN(p)?NU:f(p)},
fmt=v=>e(v)?v.e:Y(v)?JSON.stringify(v):H(v)?v?'TRUE':'FALSE':String(v||0);
return L.map(r=>r+'\t'+fmt(get(...at(r)))+'\n').join('')};
for(let d of Rd(I)){M(O+'/'+d,{recursive:true});Wr(O+'/'+d+'/values.txt',wb(Rf(I+'/'+d+'/workbook.txt','utf8')))}
