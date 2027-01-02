// 加碼演出的驚喜結局。CTF 回傳的 [招式] 有 5 種，從原本那一招演到第 c 秒的地方接過去演 s 秒。
// q [秒,聲音,字幕]（ctm_ 開頭的是換音樂，一定要有一個 win）、g(L,v,o) 畫接過去以後第 v 秒、au 觀眾、e 結束時站的地方。
// 大家還沒看過的結局不要寫在按鈕、說明或更新紀錄裡。新的結局加在最後面就好，順序不要動（看過的是記第幾個）。
// index.html 第一次用到的時候呼叫 CTF，把畫圖和聲音的工具傳進來
const CTF=({SND,SP,CTA,ctMel,ctU,ezz,ctP,ctQk,ctSh,ctSq,ctIt,ctDiz,ctCirc,ctStar,ctFin,ctNote,ctHe,ctBig,ctAl,arc,wd,CF,cw_,ch_,hdOfK,hdAt,R})=>{
Object.assign(SND,{en_fart:[[150,60,90],[190,50,110],[130,70,80],[170,60,95],[110,220,60]],en_slurp:[[300,420,1500],[1500,60,2100]],en_zap:[...Array(12)].map((_,i)=>[700+i*977%2300,16]),en_quack:[[620,70,420],[0,50],[640,120,380]],en_hic:[[500,50,1300],[0,40],[900,30,500]],en_chomp:[[900,30,300],[0,30],[700,40,200],[0,30],[500,30,180]],en_bell:[[2093,70],[1568,70],[2093,70],[1568,70],[2093,200]],en_grow:[[120,500,520]],
 ctm_e1:ctMel('E5 - E5 F5 G5 - E5 - C5 D5 E5 C5 G4 - G4 - E5 - E5 F5 G5 - C6 - B5 A5 G5 F5 E5 D5 C5 - A5 - A5 B5 C6 - A5 - F5 G5 A5 F5 C5 - C5 - G5 F5 E5 D5 C5 D5 E5 F5 G5 - B5 - C6 - - -',96),
 ctm_e0:[...ctMel('G5 - G5 - C6 - G5 - E5 G5 C6 E6 D6 - - - F5 A5 C6 F6 E6 - C6 - D6 B5 G5 B5 C6 - - -',110),...ctMel('G5 G5 - G5 A5 G5 E5 - C5 D5 E5 - D5 - G4 - G5 G5 - G5 A5 B5 C6 - B5 A5 G5 - C6 - - - E6 E6 - E6 D6 C6 A5 - G5 A5 C6 - A5 - G5 -',125)],
 ctm_e2:ctMel('C4 - D#4 - F#4 - D#4 - C4 - D#4 - F#4 G4 F#4 - C4 - D#4 - F#4 - A4 - G#4 - F#4 - D#4 - - - C4 - D#4 - F#4 - D#4 - C5 - A4 - F#4 D#4 C4 -',150),
 ctm_e3:ctMel('C5 G5 E5 C6 G5 E6 C6 G5 D5 A5 F#5 D6 A5 F#6 D6 A5 C5 G5 E5 C6 G5 E6 C6 G5 B4 F#5 D#5 B5 F#5 D#6 B5 F#5',190),
 ctm_e4:ctMel('G5 G5 - G5 A5 G5 E5 - C5 D5 E5 - D5 - G4 - G5 G5 - G5 A5 B5 C6 - B5 A5 G5 - C6 - - - E6 E6 - E6 D6 C6 A5 - G5 A5 C6 - A5 - G5 -',125)});
Object.assign(SP,{en_q:'.KKK./K...K/....K/..KK./..K../...../..K..'.split('/'),en_ck:'.KKK./KhKhK/KKhKK/KhKhK/.KKK.'.split('/')});
const mv=(v,x,y,...S)=>{let r=0;// 從 x,y 出發，一段一段走：[開始,結束,x,y,跳多高,轉幾圈,1 等速 2 越來越快 3 越來越慢]
  for(const[a,b,X,Y,h=0,n=0,l=0]of S){if(v<a)break;const q=ctU(v,a,b),e=l==1?q:l==2?q*q:l==3?1-(1-q)**2:h?q:ezz(q);x+=(X-x)*e;y+=(Y-y)*e-4*q*(1-q)*h;r=q<1?n*6.283*q:0}return{x,y,r}},
 pt=(L,o,p,z)=>ctP(L,o,p.x,p.y,{r:p.r||0,...z}),
 I=(L,k,x,y,z)=>ctP(L,{k},x,y,z),
 J=(v,f,h)=>Math.abs(Math.sin(v*f))*h,
 at=(v,a,b)=>v>=a&&v<b,
 sh=(L,v,...T)=>ctSh(L,ctQk(v,...T)),
 B=(L,x,y,w,h,c=1)=>L.box(Math.round(x),Math.round(y),Math.round(w),Math.round(h),c),
 wr=(L,m)=>{const d=(x,y,v)=>{const p=m(Math.round(x),Math.round(y));p&&L.dot(p[0],p[1],v)};return{...L,dot:d,box:(x,y,w,h,v)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)d(x+i,y+j,v)},line:(a,b,c,e,v)=>{const n=Math.max(1,Math.abs(c-a),Math.abs(e-b));for(let i=0;i<=n;i++)d(a+(c-a)*i/n,b+(e-b)*i/n,v)},sp:(n,x,y)=>ctP({dot:d},{k:n},x+wd(n)/2,y+SP[n].length)}},
 cl=(L,f)=>wr(L,(x,y)=>f(x,y)?[x,y]:0),
 fill=(L,c)=>L.box(0,0,76,72,c),
 puff=(L,v,t,x,y=CF,n=1)=>{const q=v-t;if(q>0&&q<.4)for(const s of[-1,1])for(let i=0;i<5;i++)B(L,x+s*(5+q*50*n+i*3),y-1-i-q*6,2,2)},
 dust=(L,v,x,w=14)=>{for(let i=0;i<14;i++){const s=i%2?1:-1,q=(v*2.4+i*.071)%1;B(L,x+s*(3+q*w),CF-1-Math.sin(q*3.14)*(5+i%4*3),1+i%2,1+i%2)}},
 swt=(L,v,x,y)=>{for(const s of[-1,1])B(L,x+s*(9+v*3%1*3),y+v*3%1*5,1,2)},
 ex=(L,x,y)=>{B(L,x-1,y-8,2,5);B(L,x-1,y-2,2,2)},
 qu=(L,x,y)=>L.sp('en_q',Math.round(x-2),Math.round(y-8)),
 hrt=(L,v,x,y,i=0)=>{const q=(v*.8+i*.37)%1;L.sp('heart',Math.round(x-2+Math.sin(q*6+i)*2),Math.round(y-q*13),{v:q>.7?.5:1})},
 eye=(L,x,y,v=0)=>{if((v*1.3%1)>.9)return;for(const s of[-3,2])B(L,x+s,y,2,3,0)},
 hd=o=>CF-ch_(o),
 ball=(L,v,x,y,s=1)=>{x=Math.round(x);y=Math.round(y);if(s)L.line(x,0,x,y-5);ctCirc(L,x,y,5,1,0);for(let j=-4;j<=4;j+=2)for(let i=-4;i<=4;i+=2)if(Math.hypot(i,j)<4.6&&(i/2+j/2+(v*7|0))%2)L.dot(x+i,y+j)},
 rays=(L,v,X=38,Y=12)=>{for(let i=0;i<6;i++){const g=v*.9+3.6+i*1.047,x=X+Math.sin(g)*54;for(let q=8;q<60;q+=2)L.dot(Math.round(X+(x-X)*q/60),Y+q,.35)}},
 star=(L,v,n=26,c=1)=>{for(let i=0;i<n;i++)if((v*3+i*1.7|0)%4)L.dot(i*29%76,i*17%58+2,c)},
 tw=(L,a,b,th,R,y=CF-1,z={})=>{const P=[a,b].map((o,i)=>({o,x:38+Math.cos(th+i*Math.PI)*R,y:y+Math.sin(th+i*Math.PI)*4})).sort((p,q)=>p.y-q.y);ctP(L,P[0].o,P[0].x,P[0].y,{f:P[0].x>38,...z});ctP(L,P[1].o,P[1].x,P[1].y,{f:P[1].x>38,...z})},
 TH=19.3,// 手牽手轉圈演到 4.2 秒的角度
 swl=(L,v,R=14)=>{for(let j=0;j<4;j++)for(let g=0;g<14;g++)L.dot(Math.round(38+Math.cos(g*.45+v*14+j)*(R+j*2)),Math.round(CF-3-j*7+Math.sin(g*.45+v*14+j)*4),.6)},
 two=[[20,CF,0],[56,CF,1]];
const X={};

/* ---------- 一起跳舞：第 4 秒 a 在右邊 56、b 在左邊 20，上面有燈球 ---------- */
const DN=(L,v,a,b,o={})=>{const bt=v/.592,k=bt|0,j=Math.abs(Math.sin(bt*Math.PI)),w=(k%2?-1:1)*3*j;ctP(L,b,20+w,CF-j*4,{f:k%2,...o});ctP(L,a,56+w,CF-j*4,{f:k%2,...o})};
X.dance=[
{c:4,s:7.2,e:()=>[[60,CF,1],[16,CF,0]],q:[[.9,'ct_snap','…停電了？'],[1.9,'ct_ding','這位是誰？！'],[1.95,'ctm_e4'],[3.3,'ct_whirl','好會跳！！'],[4.4,'turn','快，跟著跳！'],[6,'win','今天的主角是便便！']],
 au:(v,i)=>at(v,.9,1.9)?{hide:1}:0,
 g(L,v,[a,b]){if(v<.9){rays(L,v);ball(L,v,38,12);return DN(L,v,a,b)}
  if(v<1.9){fill(L,1);eye(L,56,hd(a)+6,v);eye(L,20,hd(b)+6,v+.3);if(v>1.5)eye(L,38,46,0);return}
  for(let y=6;y<CF;y++){const w=3+(y-6)*.33;for(let x=-w;x<=w;x++)if((Math.round(x)+y)%2)L.dot(Math.round(38+x),y,.35)}B(L,34,0,8,5);
  const q=(v-1.9)/.3%2,s=2+.5*ezz((v-5.6)/.5),sp=at(v,3.3,4.3),m=Math.sin((v-1.9)*5.3),jy=sp?Math.sin(ctU(v,3.3,4.3)*Math.PI)*20:J(v-1.9,5.3,4);
  const P=v>4.4,w=P?m*4:0,o=P?{f:m>0?1:0,sy:1-.15*Math.abs(m)}:{};
  ctP(L,b,16+w,CF-(P?J(v-1.9,5.3,4):0),P?o:{f:0});ctP(L,a,60+w,CF-(P?J(v-1.9,5.3,4):0),P?o:{f:1});
  I(L,'poo',38+(sp?0:m*4),CF-jy,{sx:s*(sp?Math.cos(v*12)||.1:1)**2||.2,sy:s*(1-.15*(1-Math.abs(m))),f:m>0?1:0});
  if(v<3.2){ex(L,16,hd(b)-2);ex(L,60,hd(a)-2)}for(let i=0;i<4;i++)ctNote(L,v,[28,48,10,66][i],[40,38,30,28][i],i);ctFin(L,v-6)}},
{c:4,s:7.4,e:()=>two.map((p,i)=>[i?20:56,CF,i?0:1]),q:[[.3,'turn','排隊跳！'],[.5,'ctm_e1'],[1.6,0,'一隻、兩隻…'],[2.6,0,'等等，怎麼有這麼多隻？！'],[4.5,'ct_bam','前面的不要突然停！！'],[5.6,'ct_pop'],[5.9,'win','其實只有兩隻，跑太快了']],
 g(L0,v,[a,b]){const L=sh(L0,v,4.5),S=15;if(v<5.6){for(let i=13;i>=0;i--){const o=i%2?b:a,w=cw_(o)/2;let x;if(i<2&&v<1.5){x=(i?20:56)+Math.max(0,v-.5)**1.3*70;if(x>100)continue}else{const t=Math.min(v,4.5);x=-14+(t-1.5)*(28+(t-1.5)*3)-i*S;if(v>4.5)x=Math.min(66-i*6,x+(v-4.5)*200);if(v<1.5)continue}
    const st=v>4.5;ctP(L,o,x,CF-(st?i*.6:J(v+i*.13,11,4)),{f:0,sx:st?.75:1,sy:st?1.08:1,r:st?0:Math.sin(v*11+i)*.12})}
   if(v>4.5&&v<4.9)for(let i=0;i<4;i++)ctStar(L,68+i%2*4,34+i*6,2)}
  else{for(let i=0;i<10;i++){const q=v-5.6,x=6+i*7;if(q<.35)ctCirc(L,x,Math.round(CF-8-q*12),Math.max(1,Math.round(5-q*12)),1,0)}const h=J(v,6,v>5.9?4:0);ctP(L,b,20,CF-h,{f:0});ctP(L,a,56,CF-h,{f:1});swt(L,v,20,hd(b));swt(L,v,56,hd(a));ctFin(L,v-5.9)}}},
{c:4,s:7.6,e:()=>[[60,CF,1],[18,CF,0]],q:[[.8,'ct_creak','燈球怎麼在抖…'],[1.9,'ct_thump'],[2.3,'ct_snap','裂開了！！'],[2.9,'ct_pop','原來燈球是一顆蛋！'],[3.5,'v_dot','小雞：媽媽！'],[4.4,'v_dot','小雞：這個也是媽媽！'],[5.5,'ct_boing'],[6,'win','會發光的小雞，省電費！']],
 au:(v,i)=>v>2.9&&v<3.3?{dy:-Math.sin(ctU(v,2.9,3.3)*Math.PI)*7}:0,
 g(L0,v,[a,b]){const L=sh(L0,v,1.9);if(v<1.6)rays(L,v);const no=at(v,3.6,4.3)?1:at(v,4.5,5.3)?2:0;
  if(v<.8)DN(L,v,a,b);else{const d=v>6?J(v,5.3,4):0;ctP(L,b,18,CF-d,{f:no==1?(v*9|0)%2:0});ctP(L,a,60,CF-d,{f:no==2?(v*9|0)%2:1})}
  if(v<2.9){const p=mv(v,38,12,[1.6,1.9,38,CF-5,0,0,2],[1.9,2.25,38,CF-5,9]);ball(L,v<.8?v:0,p.x+(v>.8&&v<1.6||v>2.3?Math.sin(v*50)*1.3:0),p.y,v<1.6);if(v>1.6)L.line(38,0,38,5+(v*20|0)%2);if(v>2.3){const X=38+Math.round(Math.sin(v*50)*1.3);for(let i=0;i<8;i++)B(L,X-5+i*1.4,CF-6+(i%2?-1:1),2,2)}return}
  const q=v-2.9;if(q<.7)for(const s of[-1,1]){const X=38+s*q*50,Y=CF-8-Math.sin(q*4)*20+q*20;for(let i=0;i<5;i++)B(L,X+i-2,Y+Math.abs(i-2)*s,2,3)}
  const p=mv(v,38,CF,[2.9,3.3,38,CF,14],[3.3,3.6,30,CF,3],[4.1,4.45,48,CF,8],[5.1,5.5,18,hd(b)+hdOfK(b)+1,18]),h=v>6?J(v,5.3,4):0;
  if(v>5.5)for(let i=0;i<9;i++){const g=i*.698+v*1.5;for(let r=13;r<32;r+=2)L.dot(Math.round(p.x+Math.cos(g)*r),Math.round(p.y-h-9+Math.sin(g)*r),.6)}
  I(L,'baby',p.x,p.y-h-(v<5.1?J(v,9,1.5):0),{f:v<4.1||v>5.1&&v<5.5?1:0,sx:.9,sy:.9});if(at(v,3.5,5.1))for(let i=0;i<2;i++)hrt(L,v,p.x,p.y-20,i);ctFin(L,v-6)}},
{old:1,c:4,s:7.6,e:()=>[[62,CF,1],[14,CF,0]],q:[[.9,'jump','看我的！'],[1.5,'ct_thump','劈腿——！'],[2,'ct_snap','嘶————！'],[2.4,'no','褲子破了？！'],[3.3,0,'……可是你沒有穿褲子啊'],[4.2,'ct_creak','是地板破了！！'],[4.9,'ct_dn'],[5.9,'ct_boing'],[6.4,'win','劈得太用力了']],
 au:(v,i)=>at(v,2,3.2)?{dy:-J(v,14,2)}:0,
 g(L0,v,[a,b]){const L=sh(L0,v,1.5,4.2);if(v<4.2){rays(L,v);}ball(L,v<.9?v:0,38,12);
  const o=ctU(v,4.2,4.9),W=o*25;if(o>0&&v<6.9){const z=v>6.4?1-ctU(v,6.4,6.9):1;for(let j=-4;j<=5;j++){const w=Math.sqrt(1-(j/5.5)**2)*W*z;B(L,38-w,CF+j,w*2,1,1)}for(let i=0;i<9;i++)B(L,38-W*z+i*W*z/4,CF-5+(i%2)*2,2,2,1)}
  const U=cl(L,(x,y)=>y<CF+3),fl=ctU(v,4.9,5.3);
  if(v<4.9){const p=mv(v,56,CF,[.9,1.5,42,CF,22,1]),sp=v>1.5?ezz((v-1.5)/.08):0;pt(L,a,p,{f:at(v,3.4,4.2)?(v*3|0)%2:1,sy:1-.5*sp,sx:1+.6*sp});if(v<.9){const j=J(v,5.3,4);ctP(L,b,20,CF-j,{f:0})}else ctP(L,b,16,CF,{f:0,z:at(v,2.1,3.2)});if(at(v,2,3.2)){for(let i=0;i<5;i++)L.line(42,CF-2,42+Math.cos(i*.785+3.14)*(20+v*9%3),CF-2+Math.sin(i*.785+3.14)*(20+v*9%3),.6)}if(at(v,3.3,4.2)){qu(L,16,hd(b)-2);for(let i=0;i<=(v*4|0)%3;i++)B(L,38+i*5,hd(a)+ch_(a)*.5-5,2,2)}}
  else if(v<5.9){if(fl<1){ctP(U,a,42,CF+fl*fl*34,{sy:1.1,f:1});ctP(U,b,20+10*fl,CF+fl*fl*34-Math.sin(fl*3.1)*6,{sy:1.1})}else{eye(L,30,CF-1,v);eye(L,46,CF-1,v+.4)}}
  else{const A=mv(v,42,CF+20,[5.9,6.4,62,CF,46,1]),C=mv(v,30,CF+20,[5.9,6.4,14,CF,46,-1]),h=v>6.5?J(v,6,3):0;pt(U,a,{...A,y:A.y-h},{f:1});pt(U,b,{...C,y:C.y-h})}
  ctFin(L,v-6.4)}},
{c:4,s:7.8,e:()=>[[63,CF,1],[13,CF,0]],q:[[.8,'ct_thump','咚！咚！咚！'],[1.05,'ct_thump'],[1.3,'ct_thump'],[1.6,0,'樓下：太吵了！！'],[2.1,'ctm_e2','噓…小聲跳…'],[3.6,'ct_bam','啊。'],[4.3,'ct_creak','樓下的走上來了！！'],[5.1,'bad','……'],[5.9,'ctm_e4','……牠也想跳！'],[6.6,'win','以後每天都要揪牠']],
 au:(v,i)=>at(v,.8,1.5)?{dy:-J(v-.8,12.6,4)}:at(v,4.3,5.8)?{sy:.85}:0,
 g(L0,v,[a,b]){const L=sh(L0,v,.8,1.05,1.3,3.6,4.4);ball(L,v<2||v>5.9?v:0,38,12);if(v<.8||v>5.9)rays(L,v);
  const e=ezz((v-4.3)/.7),bk=at(v,.8,1.5)?J(v-.8,12.6,6):0;
  if(v<.8)DN(L,v,a,b);else if(v<2.1){ctP(L,b,20,CF-bk,{f:0});ctP(L,a,56,CF-bk,{f:1})}
  else if(v<4.3){const q=v-2.1,t=Math.min(3.6,v)-2.1,l=(t*3.3|0)%2;ctP(L,b,20-t*4,CF-(l?2:0),{f:0,sy:1.1,sx:.92,r:l?.08:-.08,z:v<3.6});const f=ctU(v,3.5,3.65);ctP(L,a,56+t*4,CF-(l?0:2)*(1-f),{f:1,sy:1.1-f*.65,sx:.92+f*.5,z:v<3.6});puff(L,v,3.6,62);if(v<3.5)L.sp('note',36,36-(q*6|0)%4,{v:.5})}
  else if(v<5.9){const d=Math.sin(v*40);ctP(L,b,13+d,CF,{f:0,sy:.9});ctP(L,a,63+d,CF,{f:1,sy:.9});swt(L,v,13,hd(b));swt(L,v,63,hd(a))}
  else{const m=Math.sin(v*5.3),h=J(v,5.3,4);ctP(L,b,13+m*3,CF-h,{f:m>0?0:1});ctP(L,a,63+m*3,CF-h,{f:m>0?0:1})}
  if(v>4.3){const D=v>5.9,m=Math.sin(v*5.3),U=cl(L,(x,y)=>y<CF);I(U,'doll',38+(D?m*5:0),CF+32*(1-e)-(D?J(v,5.3,7):0),{sx:2+(D?.15*m:0),sy:2.1-(D?.25*(1-Math.abs(m)):0),f:D&&m>0?1:0,r:D?m*.12:0});if(!D){for(let i=0;i<8;i++)B(L,20+i*5,CF-1-(i*3+(v*12|0))%4,2,2);if(v>5)for(const[x,y]of[[20,26],[56,26]]){L.line(x-2,y-2,x+2,y+2);L.line(x+2,y-2,x-2,y+2)}}else for(let i=0;i<4;i++)ctNote(L,v,[26,50,8,68][i],[28,26,34,32][i],i)}ctFin(L,v-6.6)}},
{c:4,s:8,e:()=>[[60,CF,1],[16,CF,0]],q:[[.4,'ct_creak','奇怪，停不下來…'],[1.4,'ask','……身上怎麼有線？'],[2.2,'ct_up','是誰在上面拉！！'],[3.1,'v_boo','小豬：嘿嘿，跳快一點～'],[4.2,'turn','我們拉回去！'],[4.7,'ct_dn'],[5.05,'ct_bam'],[5.5,'ctm_e4','換你跳！！'],[6.6,'win','小豬跳得比較好']],
 g(L1,v,[a,b]){const cam=Math.round(48*ezz((v-2.2)/.5)*(1-ezz((v-4.25)/.4)));if(cam)L1.down(cam);const L=sh(cam?ctSh(L1,cam):L1,v,5.05),on=ctU(v,.3,.8),pl=at(v,4.2,5),k=v*7,ja=v<4.2?Math.max(0,Math.sin(k))*9:v<5?J(v,16,2):J(v,5.3,4),jb=v<4.2?Math.max(0,Math.sin(k+1.9))*9:v<5?J(v+.1,16,2):J(v+.2,5.3,4),ra=v<4.2?Math.sin(k)*.35*on:0,ya=CF-ja*on-(1-on)*J(v,5.3,4),yb=CF-jb*on-(1-on)*J(v,5.3,4),A=56+4*ezz((v-5)/.4),C=20-4*ezz((v-5)/.4);
  if(v<2.2){rays(L,v);ball(L,v,38,12)}
  ctP(L,b,C,yb,{f:0,r:-ra});ctP(L,a,A,ya,{f:1,r:ra});
  if(v<5){const T=-5,sw=Math.sin(k)*5;[[C,yb,b,-1],[A,ya,a,1]].forEach(([x,y,o,s])=>{for(const d of[-1,1]){const y0=y-ch_(o)*(d<0?.45:.9),t=T+d*s*sw*.5;if(on<1&&v<.3)continue;L.line(x+d*cw_(o)*.35,y0,x+d*6,y0+(t-y0)*on,1)}if(on>=1){B(L,x-8,T-1,17,2);B(L,x-1,T-5,2,9)}});
   if(v>1.4&&v<2.2){qu(L,C,hd(b)-12);qu(L,A,hd(a)-12)}}
  // 上面的小豬
  const P=mv(v,38,-8,[4.7,5.05,38,CF,0,0,2]),m=Math.sin(v*5.3),up=v<5.5?(at(v,2.2,4.2)?J(v,7,2):0):J(v,5.3,7),S=2.1;if(v<4.7&&v>2)for(let i=0;i<5;i++)ctCirc(L,18+i*10,-6,5,1,0),B(L,14+i*10,-6,9,5,0);
  if(v>2)I(L,'pig2',P.x+(pl&&v<4.7?Math.sin(v*40)*1.5:0)+(v>5.5?m*4:0),P.y-up,{sx:S*(v>5.5?1-.12*m:1),sy:S*ctSq(v,.5,5.05)*(v>5.5?1+.12*m:1),f:v>5.5&&m>0?1:0,r:v>5.5?m*.16:0});
  if(v<4.7&&v>2)for(const[x,s]of[[C,-1],[A,1]])L.line(38+s*9,-16,x-s*5,-6);
  if(v>5.5)for(const[x,o,y,s]of[[C,b,yb,-1],[A,a,ya,1]])for(const d of[4,12])L.line(x-s*cw_(o)*.4,y-ch_(o)*.5,38+m*4+s*9,CF-up-d,.8);
  puff(L,v,5.05,38,CF,1.3);if(v>5.5)for(let i=0;i<3;i++)ctNote(L,v,[30,46,38][i],[30,28,22][i],i);ctFin(L,v-6.6)}}];

/* ---------- 疊羅漢：第 1.6 秒大隻 g 在中間 38，小隻 p 站在牠頭上 ---------- */
const GP=o=>{const i=ctBig(o);return[o[i],o[1-i]]},top=g=>CF-ch_(g)+2,
 ends=(G,P)=>o=>{const i=ctBig(o);return o.map((_,j)=>j==i?[G,CF,G>38?1:0]:[P,CF,P>38?1:0])};
X.stack=[
{c:1.6,s:7.8,e:ends(14,54),q:[[.5,'turn','大隻的：換我站上面！'],[1.1,'jump'],[2.3,'ct_up','預備——跳！'],[3.3,'ct_bam','砰！！'],[4,0,'……咦，牠人呢？'],[5,'ct_pop','變成紙片了！！'],[6.3,'ct_pump','吹一口氣…'],[6.7,'win','噗！恢復原狀']],
 g(L0,v,o){const[g,p]=GP(o),L=sh(L0,v,3.3),G=mv(v,38,CF,[1.5,2.1,14,CF,4],[2.3,2.8,38,-10,0,0,3],[2.9,3.3,38,CF-2,0,0,2],[4.5,4.9,14,CF,14]);
  if(v<2.9||v>=6.3){const P=mv(v,38,top(g),[1,1.5,62,CF,14],[1.7,2.2,38,CF,4],[6.3,6.7,54,CF,0]),e=ctU(v,6.3,6.7);if(v>=6.3)ctP(L,p,54,CF-(v>6.7?J(v-6.7,6,4):0),{f:1,sy:.24+.76*e+Math.sin(e*3.14)*.4,sx:1.6-.6*e});else pt(L,p,P,{f:v>1.5&&v<2.2?1:v>2.3?(v*4|0)%2:0})}
  else if(v<4.9)ctP(L,p,38,CF,{sy:v<3.3?1:.1,sx:v<3.3?1:1.7});
  else{const t=v-4.9,q=Math.min(1,t/1.3),y=CF-34*Math.sin(Math.min(1,t/.35)*1.57)*(1-ctU(t,.35,1.3)),x=46+Math.sin(t*6)*12*(1-q)+8*q;ctP(L,p,x,y,{sy:.24,sx:1.5,r:Math.sin(t*6+1.5)*.5*(1-q),f:1});for(let i=0;i<3;i++)L.line(x-12+i*9,y-8-i,x-8+i*9,y-8-i,.5)}
  if(v<1.5||G.y>-5)pt(L,g,G,{f:at(v,3.6,4.5)?(v*3|0)%2:v>1.5&&v<2.1?1:0,sy:ctSq(v,.3,3.3),sx:1});
  if(at(v,2.3,3.3)){const r=3+(v-2.3)*11;for(let i=0;i<36;i++)L.dot(Math.round(38+Math.cos(i*.175)*r),Math.round(CF+2+Math.sin(i*.175)*2.5))}puff(L,v,3.3,38,CF,1.4);
  if(at(v,3.9,4.5))qu(L,38,hd(g)-3);if(at(v,6.2,6.6))for(let i=0;i<4;i++)L.line(26+i*4,CF-5-i%2*4,30+i*4,CF-5-i%2*4);ctFin(L,v-6.7)}},
{old:1,c:1.6,s:7.9,e:ends(12,42),q:[[.5,'land','再疊！'],[1,'land'],[1.5,'land'],[2,'land','疊得好穩！'],[2.7,'step','大隻的：我看看多高了'],[3.7,0,'……'],[4.3,'ask','……咦？'],[4.9,0,'！！！'],[5.4,'ct_dn'],[5.75,'ct_bam'],[6.1,'ct_bonk'],[6.4,'ct_bonk'],[6.9,'win','你是最下面那個，不能走！']],
 g(L1,v,o){const[g,p]=GP(o),K=['ct_gift','pb','ct_cake','l_tv'],T=[.5,1,1.5,2],H0=top(g)-ch_(p)+2,hi=H0-K.reduce((n,k,i)=>n+SP[k].length*ezz((v-T[i]+.4)/.5),0),cam=Math.round(Math.max(0,10-hi)*(1-ezz((v-5.4)/.3)));if(cam)L1.down(cam);const L0=cam?ctSh(L1,cam):L1,L=sh(L0,v,5.75),f=ctU(v,5.4,5.75),G=mv(v,38,CF,[2.7,3.5,12,CF,2]);
  const wb=v<2.7?Math.sin(v*5)*.6:at(v,4.9,5.4)?Math.sin(v*50)*1.2:0;
  pt(L,g,{...G,y:G.y-(v>2.7&&v<3.5?J(v,14,2):0)},{f:v>3.5?0:v>2.7?1:0,sy:ctSq(v,.12,...T)});
  const py=top(g)+(CF-top(g))*f*f;ctP(L,p,38+wb+(v>5.75?4*ctU(v,5.75,6):0),py,{f:v>4.3?1:0,sy:v>4.3&&v<5.4?1.12:ctSq(v,.5,5.75,6.1,6.4),z:at(v,5.75,6.7)});
  let y=H0;K.forEach((k,i)=>{const t=T[i],e=ctU(v,t-.45,t);if(e>0){if(v<5.4)ctIt(L,k,38+wb+(1-e)*(i%2?-40:40),y-Math.sin(e*3.14)*10);else{const d=.3+i*.22,t2=5.4+d,q=ctU(v,5.4,t2),Y=CF-ch_(p)*.9,b=ctU(v,t2,t2+.35),X=[30,62,26,68][i];ctIt(L,k,38+(X-38)*b,q<1?y+(Y-y)*q*q:Y+(CF-Y)*b*b-Math.sin(b*3.14)*10)}}y-=SP[k].length-0});
  if(at(v,3.6,5.4)){if(v<4.3)for(let i=0;i<=(v*4|0)%3;i++)B(L,8+i*4,hd(g)-5,2,2);else{v<4.9?qu(L,38+cw_(p)/2+5,H0+10):ex(L,38+cw_(p)/2+5,H0+10);ex(L,12,hd(g)-3)}for(let i=0;i<5;i++)L.dot(30+i*4,CF-3-(v*6+i*3|0)%4,.5)}
  if(v>5.9)ctDiz(L,42,hd(p),v);ctFin(L0,v-6.9)}},
{c:1.6,s:8,e:ends(24,54),q:[[.4,'find','上面有餅乾！'],[1.2,'jump'],[1.8,'jump','就差一點點…'],[2.4,'en_chomp','咬到了！！'],[3,'ct_creak','……餅乾怎麼在拉我？'],[3.7,'ct_up','是魚餌！！！'],[4.7,0,'……'],[5.4,'ct_dn','天上的人：太小隻，放生'],[5.95,'ct_bam'],[6.5,'win','被退貨了'],[7.1,'ct_bonk']],
 au:(v)=>at(v,3.7,5.9)?{sy:1.07}:0,
 g(L0,v,o){const[g,p]=GP(o),L=sh(L0,v,5.95),T=top(g),hp=ch_(p),H=T-hp,up=v<3?0:v<3.7?J(v,18,3):ctU(v,3.7,4.3)**2*110;
  if(v<4.4){const hop=at(v,1.2,1.6)?Math.sin(ctU(v,1.2,1.6)*3.14)*7:at(v,1.8,2.2)?Math.sin(ctU(v,1.8,2.2)*3.14)*9:0,jp=ctU(v,2.3,2.45)*(v<2.4?6:0),cy=v<2.4?-6+(H-6+6)*ezz(v/.7)-(at(v,1.2,2.3)?J(v-1.2,5.2,9):0):H+5-up;
   L.line(38,-1,38+Math.sin(v*3),Math.max(0,cy-5));ctP(L,g,38,CF-(up>3?Math.max(0,up-4):0),{f:0,sy:up>3?1.1:1,sx:up>3?.93:1});ctP(L,p,38,T-up-hop-jp,{f:0,sy:up?1.12:1,sx:up?.94:1});ctIt(L,'cookie',38+(v>2.4?cw_(p)*.3:0),cy+3);if(at(v,3.1,3.7)){qu(L,38+cw_(p)/2+5,H+6);swt(L,v,38,CF-ch_(g))}return}
  if(v<5.4){for(let i=0;i<=(v*4|0)%3;i++)B(L,33+i*5,34,2,2);return}
  const d=ctU(v,5.4,5.95)**2,sq=ctSq(v,.5,5.95),h=v>6.5?J(v,6,3):0;ctP(L,g,24,CF-100*(1-d)-h,{f:0,sy:sq,r:(1-d)*5,z:at(v,5.95,6.4)||v>7.1&&v<7.5});ctP(L,p,54,CF-110*(1-d)-h,{f:1,sy:sq,r:(d-1)*6,z:at(v,5.95,6.4)});puff(L,v,5.95,24);puff(L,v,5.95,54);
  if(v>6.6){const q=ctU(v,6.6,7.1);ctIt(L,'cookie',24,q<1?-5+(hd(g)+5)*q*q:hd(g)+2)}ctFin(L0,v-6.5)}},
{c:1.6,s:8.2,e:ends(30,46),q:[[.4,'ct_dn','穿上大衣…'],[.9,'ctm_e2','戴上帽子…'],[1.6,0,'「大人一位，謝謝。」'],[2.8,'see0','售票機：……'],[3.5,'ask','售票機：你肚子上有眼睛？'],[4.5,'ct_thump','大衣在吵架了！'],[5.2,'ct_pop','被發現了！！'],[6.3,'ct_ding'],[6.5,'win','兒童票兩張，比較便宜！']],
 au:(v,i)=>at(v,5.2,5.6)?{dy:-Math.sin(ctU(v,5.2,5.6)*3.14)*7}:0,
 g(L,v,o){const[g,p]=GP(o),T=top(g),W=Math.max(cw_(g),cw_(p))/2+2,X=38-10*ezz((v-1)/.5)+4*ezz((v-1.9)/.7),on=ezz((v-.4)/.5),of=v-5.2,wk=at(v,1,2.6)?Math.sin(v*9):0,ar=at(v,4.5,5.2)?Math.sin(v*38)*2:0;
  const mx=66+20*(1-ezz((v-1)/.5));if(v>1){I(L,'gacha',mx,CF-(v>2.8&&v<3.4?J(v,20,1):0),{sy:at(v,6.2,6.5)?.88:1});if(at(v,2.8,3.5))for(let i=0;i<=(v*4|0)%3;i++)B(L,60+i*4,34,2,2)}
  const sp=ezz((v-5.5)/.5),ty=T+(CF-T)*sp;ctP(L,g,X+(30-X)*sp-ar,CF,{f:0});ctP(L,p,X+(46-X)*sp+wk*.8+ar,ty-Math.sin(sp*3.14)*8,{f:0});
  if(on>0&&of<1){const y0=Math.round(T-ch_(p)*.3),dy=of>0?-of*70:-(1-on)*50,dx=of>0?of*30:0;const C=ctSh(L,Math.round(dy));
   for(let y=y0;y<CF-2;y++){const q=(y-y0)/(CF-y0),w=W*(.8+.25*q)+Math.sin(y*.3+v*9)*(ar?1.5:.4),x=X+dx+wk*(1-q)+ar*(1-2*q);B(C,x-w,y,w*2,1,(y-y0)%4==3?.35:0);B(C,x-w,y,1,1);B(C,x+w-1,y,1,1);if(y%2)B(C,x,y,1,1)}B(C,X+dx-W*.8,y0,W*1.6,1);B(C,X+dx-W*1.05,CF-3,W*2.1,1);for(const s of[-1,1])C.line(X+dx,y0+5,X+dx+s*5,y0);
   if(v>2.9&&of<0){const ey=Math.round(T+ch_(g)*.45);B(C,X-5,ey-2,11,6,1);if((v*1.2%1)<.85)for(const s of[-3,2])B(C,X+s,ey-1,2,4,0)}
   if(v>.9||of>0)ctIt(C,'l_cowboy',X+dx+wk*1.5+ar,T-ch_(p)+hdOfK(p)+3)}
  if(at(v,5.25,6))ex(L,X,T-ch_(p)-3+6);if(v>6.2)for(const i of[0,1]){const q=ctU(v,6.25+i*.2,6.7+i*.2),x=60-(i?14:30)*q,y=44+(hd(i?p:g)-5-44)*q-Math.sin(q*3.14)*8;if(q>0){B(L,x-5,y-5,11,7,1);B(L,x-4,y-4,9,5,0);ctStar(L,x,y-2,1)}}ctFin(L,v-6.5)}},
{old:1,c:1.6,s:8.2,e:ends(20,56),q:[[.6,'ct_thump','地板怎麼在動？'],[1,'ct_thump'],[1.5,'en_grow','！！！'],[2.9,'ct_bam','原來一直站在牠頭上！！'],[4,0,'牠：頭上癢癢的…'],[4.7,'ct_sn','牠：哈…哈…'],[5.45,'ct_bam','哈啾！！！'],[6.5,'land'],[6.9,'win','牠又回去睡了']],
 au:(v)=>at(v,1.5,5.4)?{sy:.85}:at(v,5.45,6.4)?{r:(v-5.45)*9,dy:-Math.sin(ctU(v,5.45,6.4)*3.14)*14}:0,
 g(L0,v,o){const[g,p]=GP(o),L=sh(L0,v,.6,1,1.5,1.8,2.1,2.9,5.45),e=ezz((v-1.5)/1.3),dn=ezz((v-5.9)/.9),z=1-.45*e,S=Math.min(2.6,62/cw_(g),58/ch_(g)),H=ch_(g)*S,top0=CF+2+(34-CF-2)*e+50*dn,sw=at(v,4,4.7)?Math.sin(v*22)*2:0,hz=v>4.7&&v<5.45?ctU(v,4.7,5.45)*5:0;
  if(v>1.5)ctP(cl(L,(x,y)=>y<66),g,38+sw,top0+H+hdOfK(g)*-S+hz,{sx:S,sy:S,z:v<2.9||v>4.7||(v*.9%1)>.9});
  if(v>1.5&&dn<1)for(let i=0;i<14;i++)B(L,3+i*5.3,CF+3-(i*7+(v*16|0))%6*(e<1||dn>0?1:.2),3,3,1);
  if(v<5.45){const y=Math.min(CF,top0+hz+1)-(at(v,.6,1.5)?J(v-.6,7.8,4):0),hg=ch_(g)*z;ctP(L,g,38+sw,y,{sx:z,sy:z});ctP(L,p,38+sw,y-hg+2*z,{sx:z,sy:z,f:v>1.5?(v*3|0)%2:0});if(at(v,2.9,4))ex(L,38+14,y-hg-4)}
  else{const q=ctU(v,5.45,6.5),G=mv(v,38,34,[5.45,6.5,20,CF,26,-2]),P=mv(v,38,18,[5.45,6.5,56,CF,26,2]),k=.55+.45*q,h=v>6.9?J(v,6,3):0;pt(L,g,{...G,y:G.y-h},{sx:k,sy:k});pt(L,p,{...P,y:P.y-h},{sx:k,sy:k,f:1});if(v<5.9)for(let i=0;i<20;i++){const r=(v-5.45)*(60+i%5*25);B(L,38+Math.cos(i*.7)*r,40+Math.sin(i*.7)*r*.5,2,1)}for(let i=0;i<2;i++)if(v>6.9)L.sp('zz',Math.round(34+i*7),Math.round(CF-14-i*6-(v*2|0)%2))}ctFin(L0,v-6.9)}},
{c:1.6,s:8.6,e:ends(20,56),q:[[.4,'ct_ding','叮！電梯來了？！'],[1.2,'ct_up','上樓囉～'],[1.9,'ct_ding','三樓：海底'],[2.9,'ct_up'],[3.6,'ct_ding','九樓：外太空'],[4.5,'ct_up'],[5.2,'ct_ding','頂樓：……'],[5.55,'no','廁所：有人啦！！！'],[6.1,'ct_dn','快關門快關門！'],[7,'ct_thump'],[7.3,'win','牠怎麼跟下來了']],
 au:(v)=>at(v,1.2,7)?{hide:1}:0,
 g(L0,v,o){const[g,p]=GP(o),L=sh(L0,v,7),P=ezz((v-1.2)/.7)+ezz((v-2.9)/.7)+ezz((v-4.5)/.7)-3*ezz((v-6.15)/.8),F=ezz((v-.1)/.5)*(1-ezz((v-7.05)/.25)),K=Math.min(1,34/Math.max(cw_(g),cw_(p)),50/(ch_(g)+ch_(p))),x=38-18*ezz((v-.1)/.6),y=CF,mo=at(v,1.2,1.9)||at(v,2.9,3.6)||at(v,4.5,5.2)||at(v,6.15,6.95),z=at(v,5.55,6.2);
  // 右邊：每一層樓
  if(F>.95||at(v,.6,7.1)){const X0=40,U=cl(L,(i,j)=>i>=X0&&i<75&&j>3&&j<CF);if(v>.7&&v<7.05){B(L,X0,4,36,CF-4,0);const fl=(n,d)=>{const Y=Math.round((P-n)*76);if(Math.abs(Y)>72)return;const C=ctSh(U,Y);const V=wr(U,(i,j)=>[i,j+Y]);d(V);B(V,X0,CF-2,36,2)};
     fl(0,C=>{I(C,'l_rd_mill',57,CF-2)});
     fl(1,C=>{for(let i=X0;i<76;i++){const q=Math.round(14+Math.sin(i*.4+v*5)*1.5);C.dot(i,q)}shk(C,57+Math.sin(v*3)*4,36,{f:Math.cos(v*3)>0?0:1});I(C,'l_squid',66,56);I(C,'dc_fish',47,50+Math.sin(v*6)*2);for(let i=0;i<4;i++)ctCirc(C,44+i*8,52-(v*12+i*9|0)%34,1)});
     fl(2,C=>{B(C,X0,0,36,CF,1);for(let i=0;i<14;i++)C.dot(X0+i*17%35,6+i*13%48,0);I(C,'mt_ufo',57+Math.sin(v*3)*5,22);I(C,'slime',57+Math.sin(v*3)*5,17,{sx:.7,sy:.7});I(C,'mt_m7moon',58,54,{sx:.9,sy:.9})});
     fl(3,C=>{for(let i=X0;i<76;i+=7)C.line(i,0,i,CF,.35);for(let j=6;j<CF;j+=7)C.line(X0,j,76,j,.35);I(C,'mt_m6toilet',57,CF-2);I(C,'poo',56+(z?Math.sin(v*50)*1.5:0),CF-12-(z?J(v,16,4):0),{sx:1.7,sy:1.7});if(z){for(const[i,j]of[[43,20],[57,14],[71,20]])C.line(57+(i-57)*.5,30+(j-30)*.5,i,j)}});
     if(mo)for(let i=0;i<5;i++)B(U,43+i*7,(i*23+(v*190|0)*(v>6.1?-1:1)%60+120)%56+4,1,8,.6)}}
  // 左邊：電梯
  const E=Math.round(-70*(1-F)),W=ctSh(L,E);if(F>0){B(W,0,2,40,2);B(W,0,CF-1,40,2);B(W,0,2,2,CF-2);B(W,38,2,2,CF-2);const op=at(v,1.9,2.9)||at(v,3.6,4.5)||at(v,5.2,6.1);if(!op)B(W,37,12,3,CF-12);L.line(20,0,20,Math.max(0,E+2));for(let i=0;i<4;i++)B(W,8+i*7,6,4,3,(op?[0,1,2,3][Math.round(P)]==i:(v*9|0)%4==i)?1:.35)}
  const sq=at(v,1.2,1.5)?.86:at(v,6.15,6.9)?1.08:ctSq(v,.25,7),b=mo?Math.sin(v*40)*.6:0,Q=K+(1-K)*(1-F),sp=ezz((v-7.1)/.3);
  ctP(L,g,x+b,y-(v>7.3?J(v,6,3):0),{sx:Q,sy:Q*sq,f:0});ctP(L,p,x+b+(56-x)*sp,y-(ch_(g)*Q*sq-2)*(1-sp)-Math.sin(sp*3.14)*8-(v>7.3?J(v+.2,6,3):0)-(z?J(v,15,2):0),{sx:Q,sy:Q*sq,f:sp>0?1:0});
  if(z)ex(L,x+12,14);if(v>6.9)I(L,'poo',38,CF-(v>7.3?J(v,6,6):0),{sx:1.7,sy:1.7});puff(L,v,7.05,38,CF,1.3);ctFin(L0,v-7.3)}},
{c:1.6,s:8.6,e:o=>{const i=ctBig(o);return o.map((_,j)=>j==i?[24,CF,0]:[52,CF,1])},q:[[.4,'turn','合體——！！'],[.9,'ct_snap'],[1.15,'ct_snap'],[1.4,'ct_snap'],[1.7,'ct_ding','變身成機器人了！！'],[1.75,'ctm_e1'],[2.7,'mb_low','便便大怪獸來了！！'],[3.6,'ct_up','火箭拳！！！'],[4.1,'ct_bam','打飛了——！'],[5.1,'ct_dn','嗶…嗶…嗶…'],[5.7,0,'……沒電了'],[6.3,'ct_bonk','充電中'],[7,'win','打三秒，充三天']],
 au:(v)=>at(v,2.7,4.1)?{dx:Math.sin(v*34),sy:.9}:at(v,4.1,5)?{dy:-J(v,9,5)}:0,
 g(L0,v,o){const[g,p]=GP(o),L=sh(L0,v,1.4,3,4.1),X=38-14*ezz((v-2.2)/.5),K=Math.min(1,26/cw_(g),22/ch_(g)),k2=Math.min(1,20/ch_(p)),on=ctU(v,.4,1),hh=Math.round(ch_(g)*K),ww=Math.round(cw_(g)*K),LG=10*on,of=at(v,5.7,7)||v>=7,dr=ezz((v-5.1)/.6)*3,
   part=(t,dx,dy)=>{const e=1-ezz((v-t+.35)/.35);return[dx*e,dy*e]},bo=v>2.2&&v<2.9||at(v,1.7,2.2)?J(v,8,2):0,y=CF-LG-bo+(of?0:0),ty=y-hh-3;
  const bx=(x,y,w,h,c=0)=>{B(L,x,y,w,h,1);B(L,x+1,y+1,w-2,h-2,c)};
  // 腳、手
  if(v>.55){const[a,b]=part(.9,-50,0);for(const s of[-1,1]){bx(X+s*8-4+a*s,CF-LG-bo*.4+1,8,LG+bo*.4,.35);bx(X+s*9-5+a*s,CF-4,10,5)}}
  const fx=ctU(v,3.6,4.1),back=ezz((v-4.3)/.5);if(v>.8){const[a]=part(1.15,50,0);for(const s of[-1,1]){const H=s>0,ax=X+s*(ww/2+5)+s*a,ay=ty+8+dr*1.5,ps=H&&at(v,3.3,4.9),sw=at(v,1.7,2.7)?Math.sin(v*9)*3:0;if(ps){bx(ax-3,ay-3,9,7,.35);const d=fx*(1-back)*36;ctCirc(L,Math.round(ax+10+d),Math.round(ay),5,1,0);B(L,ax+9+d,ay-3,1,6);B(L,ax+12+d,ay-3,1,6);if(d>3)for(let i=0;i<5;i++)B(L,ax+4+d-i*5,ay-1+Math.sin(v*40+i)*2,3,2)}else{bx(ax-4,ay-2,8,13+(at(v,1.7,2.7)?-sw:0),.35);ctCirc(L,Math.round(ax),Math.round(ay+13-(at(v,1.7,2.7)?sw:0)),4,1,0)}}}
  // 身體：大隻坐在裡面
  if(v>1.05){const[,b]=part(1.4,0,-60);bx(X-ww/2-3,ty+b,ww+7,hh+5);if(v>1.7)for(let i=0;i<3;i++)B(L,X-ww/2-1+i*3,ty+2,2,2,!of&&(v*8+i|0)%3==0?1:.35)}
  ctP(L,g,X,y,{sx:K+(1-K)*(1-on),sy:K+(1-K)*(1-on),z:of,f:0});
  // 頭：小隻戴天線
  const py=(ty+1)*on+(top(g))*(1-on)+dr;ctP(L,p,X,py,{sx:k2,sy:k2,z:of,f:0,r:of?.12:0});if(v>1.4&&v<7.9){const q=py-ch_(p)*k2+hdOfK(p)*k2;for(const s of[-1,1]){L.line(X+s*3,q+1,X+s*6,q-5+dr);ctStar(L,X+s*6,q-5+dr,of?0:(v*6+s|0)%2)}}
  // 怪獸
  if(v>2.5&&v<5){const m=mv(v,100,CF,[2.6,3.2,62,CF,6],[4.1,4.9,120,-30,0,2,3]);pt(L,{k:'poo'},m,{sx:3,sy:3*(1+.06*Math.sin(v*14))});if(v<4.1&&v>3){for(const s of[-1,1]){L.line(m.x+s*7,CF-17,m.x+s*2,CF-14);}}if(at(v,4.1,4.4))for(let i=0;i<4;i++)ctStar(L,56+i*4,CF-24+i*6%15,2)}
  if(at(v,5.1,5.7)&&(v*6|0)%2)ex(L,X+ww/2+9,ty-6);
  if(v>5.9){const q=ezz((v-5.9)/.4),sx=62+30*(1-q);bx(sx-6,CF-16,12,16);B(L,sx-2,CF-12,1,4);B(L,sx+2,CF-12,1,4);if(q>=1){for(let i=X+ww/2+3;i<sx-6;i++)B(L,i,CF-5+Math.sin(i*.7)*1.5,1,1);bx(sx-9,24,18,10);B(L,sx+9,27,2,4);B(L,sx-7,26,1+(v*2%3|0)*(v<7?1:2),6)}for(let i=0;i<3;i++)L.sp('zz',Math.round(X+10+i*6),Math.round(py-12-i*6-(v*2|0)%2))}ctFin(L0,v-7)}}];

/* ---------- 手牽手轉圈：第 4.2 秒轉得很快，角度 TH ---------- */
const fus=(L,t,b,x,y,z={})=>{const cy=Math.round(y-ch_(b)*.45);ctP(cl(L,(_,j)=>j>=cy),b,x,y,z);ctP(cl(L,(_,j)=>j<cy),t,x,cy+ch_(t)*.45,z)},
 wash=(L,v,a,b,on)=>{const s=on?Math.round(Math.sin(v*45)):0;B(L,10+s,4,56,57,1);B(L,11+s,5,54,55,0);B(L,11+s,14,54,1,1);for(let i=0;i<3;i++)B(L,15+s+i*6,8,3,3,1);B(L,46+s,7,15,5,1);B(L,47+s,8,(v*5|0)%4*4+1,3,0);ctCirc(L,38+s,37,21,1,0);ctCirc(L,38+s,37,19,1);const W=cl(L,(x,y)=>Math.hypot(x-38-s,y-37)<18.5);
  for(let x=18;x<58;x++)for(let y=Math.round(42+Math.sin(x*.3+v*12)*2);y<57;y++)W.dot(x,y,(x+y+(v*20|0))%3?0:.35);for(let x=18;x<58;x++)W.dot(x,Math.round(42+Math.sin(x*.3+v*12)*2));
  const g=v*(on?9:0)+1,k=Math.min(.75,17/Math.max(ch_(a),ch_(b)));[a,b].forEach((o,i)=>{const q=g+i*3.14;ctP(W,o,38+s+Math.cos(q)*9,37+Math.sin(q)*9+ch_(o)*k/2,{sx:k,sy:k,r:q})});ctIt(W,'dc_sock',38+s+Math.cos(g*1.2+1.5)*13,40+Math.sin(g*1.2+1.5)*12);for(let i=0;i<5;i++)ctCirc(W,26+i*6,Math.round(50-(v*16+i*9)%30),1+i%2)};
X.spin=[
{c:4.2,s:8,e:()=>two,q:[[.3,'ct_whirl','鑽下去了！！'],[1.2,'ctm_e3','一直鑽…一直鑽…'],[2.1,0,'有點熱…'],[3,'ct_pop','到地球的另一邊了！！'],[4,'v_peng','企鵝：你們怎麼倒過來？'],[5.2,'ask','是你們倒過來吧？'],[5.9,'ct_dn','啊，要掉下去了！'],[6.6,'ct_bam'],[7,'win','掉回家了，省車錢！']],
 au:(v)=>at(v,1.1,5.9)?{hide:1}:0,
 g(L0,v,[a,b]){if(v<1.1){const e=ezz((v-.2)/.8),U=cl(L0,(x,y)=>y<CF);tw(U,a,b,TH+v*16,11*(1-e*.6),CF-1+e*34);swl(L0,v,14-6*e);dust(L0,v,38,20);return}
  if(v<3){fill(L0,1);const d=(v-1.1)*60;for(let i=0;i<9;i++){const y=Math.round(((i*23-d)%110+110)%110-15),x=[5,58,66,12,62,4,56,10,64][i];if(i%3==0){ctCirc(L0,x+3,y,3,0)}else if(i%3==1){L0.line(x,y,x+6,y,0);for(const q of[0,6])L0.box(x+q,y-1,1,3,0)}else L0.box(x,y,4,2,.35)}for(let y=0;y<72;y++){const w=14+Math.round(Math.sin(y*.5+d*.5)*1.5);L0.box(38-w,y,w*2,1,0)}tw(L0,a,b,v*22,6,46,{sx:.8,sy:.8});for(let i=0;i<6;i++)L0.line(27+i*4,8+(v*60+i*13|0)%12,27+i*4,13+(v*60+i*13|0)%12,.6);if(v>2.1){swt(L0,v,38,24);for(let x=24;x<52;x++)L0.box(x,70-Math.round(J(x+v*9,.7,5)),1,8,(x+(v*9|0))%2?1:.5)}return}
  if(v<5.9){fill(L0,0);const F=wr(L0,(x,y)=>[x,68-y]);for(let x=0;x<76;x++){F.dot(x,CF);for(let j=1;j<9;j++)if((x*3+j*5)%7==0)F.dot(x,CF+j,.5)}for(let i=0;i<16;i++)F.dot((i*19+Math.round(Math.sin(v+i)*2))%76,(i*13+(v*9|0))%50,.7);
   const A=mv(v,38,CF+18,[3,3.5,52,CF,26,1]),C=mv(v,38,CF+18,[3,3.5,26,CF,26,-1]),U=cl(F,(x,y)=>y<=CF);pt(U,a,A,{f:0});pt(U,b,C,{f:1});for(const[x,f]of[[8,0],[69,1]])ctP(F,{k:'n_peng'},x,CF-(at(v,4,5.2)?J(v,9,2):0),{f});if(at(v,5.2,5.9))for(const x of[26,52])F.line(x-3,CF-30,x+3,CF-30,.5);return}
  const L=sh(L0,v,6.6),d=ctU(v,5.9,6.6)**2,h=v>7?J(v,6,4):0,sq=ctSq(v,.45,6.6);ctP(L,a,20,8+(CF-8)*d-h,{r:Math.PI*(1-d),sy:sq});ctP(L,b,56,8+(CF-8)*d-h,{f:1,r:-Math.PI*(1-d),sy:sq});puff(L,v,6.6,20);puff(L,v,6.6,56);ctFin(L0,v-7)}},
{c:4.2,s:7.8,e:()=>two,q:[[.3,'ct_whirl','越轉越蓬…'],[1.6,'ct_pop','變成棉花糖了！！'],[2.6,0,'……好甜'],[3.3,'v_dot','觀眾：開動！！'],[3.5,'en_chomp'],[4.1,'en_chomp'],[4.6,'en_chomp'],[5,'en_chomp'],[5.35,'en_chomp'],[5.9,'ct_pop'],[6.2,'win','被舔得乾乾淨淨']],
 au:(v,i,x)=>at(v,3.3,5.8)?{x:38+(i-1.5)*13+Math.sin(v*6+i),dy:-4-J(v+i*.2,11,6)}:0,
 g(L,v,[a,b]){const n=[3.5,4.1,4.6,5,5.35].filter(t=>v>t).length;if(v<1.6){const r=ctU(v,.2,1.6);tw(L,a,b,TH+v*12,11);swl(L,v,13);for(let i=0;i<60*r;i++){const g=i*2.4+v*12,R=4+i%15;L.box(Math.round(38+Math.cos(g)*R*1.6),Math.round(CF-4-i%23+Math.sin(g)*3),2,2,i%3?.5:1)}return}
  for(const[o,x,f]of[[a,20,0],[b,56,1]]){const h=ch_(o),w=cw_(o),r=Math.round((Math.max(h,w)/2+5)*(1-n*.1)*(1+Math.sin(v*3+x)*.02)),cy=CF-Math.max(h/2+3,r-1);if(n<5){const V=(i,j)=>{for(let c=0;c<n*3;c++){const g=c*2.4+x;if(Math.hypot(i-x-Math.cos(g)*r,j-cy-Math.sin(g)*r)<5)return 0}return 1},M=cl(L,V);for(let i=0;i<9;i++){const g=i*.698+Math.sin(v)*.1;ctCirc(M,Math.round(x+Math.cos(g)*r*.8),Math.round(cy+Math.sin(g)*r*.8),Math.round(r*.38),1,0)}ctCirc(M,x,Math.round(cy),Math.round(r*.82),0,0);for(let j=-r;j<r;j+=3)for(let i=-r;i<r;i+=3)if(Math.hypot(i,j)<r*.9)M.dot(x+i+(j&1),Math.round(cy)+j,.5)}
   const hp=v>6.2?J(v,6,4):at(v,2.6,3.3)?J(v,8,1):0;ctP(L,o,x+(at(v,3.3,5.8)?Math.sin(v*40):0),(n<5?cy+h/2:CF)-hp,{f,sx:n<5?.82:1,sy:n<5?.82:1,z:at(v,2.6,3.3)})}
  if(at(v,2.5,3.3))for(let i=0;i<2;i++)hrt(L,v,38,36,i);if(at(v,3.5,5.7))for(let i=0;i<8;i++){const q=(v*2+i*.13)%1;B(L,14+i*7,CF-6-Math.sin(q*3.14)*14,2,2,i%2?1:.5)}if(v>5.9)for(const x of[20,56])for(let i=0;i<3;i++)ctStar(L,x-10+i*10,30+i%2*5,(v*6+i|0)%3);ctFin(L,v-6.2)}},
{c:4.2,s:8.2,e:()=>two,q:[[.9,'ct_bonk','停！'],[1.6,'ask','……咦？'],[2.3,'no','頭裝錯了！！！'],[2.5,'ctm_e1'],[3.5,'ct_whirl','再轉一次！'],[4.6,'ct_bonk'],[5,0,'……這次是上下顛倒'],[5.7,'ct_whirl','再轉！！'],[6.6,'ct_ding'],[6.8,'win','裝回來了！大概吧']],
 au:(v)=>at(v,2.3,3.4)?{dy:-J(v,12,4)}:0,
 g(L,v,[a,b]){const S=(t,n)=>{tw(L,a,b,TH+t*14,11+t*4);swl(L,v)};if(v<.9)return S(v);if(at(v,3.5,4.6))return S(v-3.5);if(at(v,5.7,6.6))return S(v-5.7);
  if(v<3.5){const pn=v>2.3?J(v,13,5):0,x=v>2.3?Math.sin((v-2.3)*8)*9:0,w=v<1.5?Math.sin(v*14)*.1:0;fus(L,b,a,20+x,CF-pn,{f:at(v,1.6,2.3)?(v*4|0)%2:x<0?1:0});fus(L,a,b,56-x,CF-pn,{f:at(v,1.6,2.3)?(v*4|0)%2:x<0?0:1});if(v<1.5){ctDiz(L,20,CF-ch_(b)-3,v);ctDiz(L,56,CF-ch_(a)-3,v)}else if(v<2.3){qu(L,20,CF-ch_(b)-5);qu(L,56,CF-ch_(a)-5)}else{swt(L,v,20+x,30);swt(L,v,56-x,30)}return}
  if(v<5.7){ctP(L,a,20,CF,{r:Math.PI+Math.sin(v*9)*.08});ctP(L,b,56,CF,{r:Math.PI-Math.sin(v*9)*.08,f:1});if(v>5)for(let i=0;i<=(v*4|0)%3;i++)B(L,33+i*5,30,2,2);return}
  const h=v>6.8?J(v-6.8,6,5):0;ctP(L,a,20,CF-h);ctP(L,b,56,CF-h,{f:1});ctFin(L,v-6.8)}},
{old:1,c:4.2,s:8,e:()=>[[24,CF,0],[58,CF,1]],q:[[.45,'ct_snap','手滑！！'],[.6,'ct_up'],[1.2,0,'……飛去哪裡了？'],[1.9,'ctm_e3','正在繞地球…'],[3.7,'ct_bam','繞一圈回來了！！'],[4.4,'ct_whirl','換牠去繞了'],[5.5,'ct_up','這次我會閃！'],[6.3,'land'],[6.7,'win','還帶了伴手禮！']],
 au:(v,i)=>at(v,1.9,3.3)?{hide:1}:0,
 g(L0,v,[a,b]){const L=sh(L0,v,3.7);if(v<.45){tw(L,a,b,TH+v*12,11);return swl(L,v)}
  if(at(v,1.9,3.3)){fill(L,1);star(L,v,26,0);ctCirc(L,38,34,17,0,0);for(const[x,y,q]of[[30,27,5],[32,35,3],[44,28,4],[46,38,4],[37,46,3]])ctCirc(L,x,y,q,.5,.5);ctCirc(L,38,34,17,1);const g=(v-1.9)*9-2;for(let j=1;j<9;j++)B(L,38+Math.cos(g-j*.13)*25,34+Math.sin(g-j*.13)*25,1+(j<4),1+(j<4),0);const k=12/ch_(a);ctP(L,a,38+Math.cos(g)*25,34+Math.sin(g)*25+6,{sx:k,sy:k,r:g+1.57});return}
  const A=v<1.9?mv(v,49,CF,[.45,.9,110,20,0,3,1]):mv(v,-20,38,[3.4,3.72,40,CF-4,0,2,1],[3.72,4.1,24,CF,10]),C=v<3.7?mv(v,27,CF,[.45,.8,38,CF,3]):v<4.6?mv(v,50,CF,[3.72,4.2,120,10,0,4,1]):mv(v,-20,34,[5.45,6.3,58,CF,10,2,1]),dk=at(v,5.3,6)?ezz((v-5.3)/.15):0,h=v>6.7?J(v,6,3):0;
  if(A.x<100)pt(L,a,{...A,y:A.y-h},{f:at(v,4.4,5.2)?0:0,sy:1-.5*dk,sx:1+.3*dk});if(C.x<100)pt(L,b,{...C,y:C.y-h},{f:v>6?1:0});
  if(at(v,1.1,1.9)||at(v,4.4,5.2)){const o=v<2?b:a,x=v<2?38:24;qu(L,x,hd(o)-3)}if(at(v,3.72,3.95))for(let i=0;i<4;i++)ctStar(L,46+i*3,30+i*7,2);
  if(v>6.3){ctIt(L,'l_straw',58,hd(b)+hdOfK(b)+2-h);const q=ctU(v,6.35,6.7);ctIt(L,'ct_gift',58-17*q,CF-Math.sin(q*3.14)*16)}ctFin(L0,v-6.7)}},
{c:4.2,s:8,e:()=>[[24,CF,0],[52,CF,1]],q:[[.5,'ct_whirl','等一下，這裡是…'],[.9,'ctm_e1','洗衣機裡面！！'],[3.2,'en_bell','洗好了！'],[4,'ct_pop'],[4.3,0,'……縮水了'],[5.1,'ct_spl','澆點水試試看'],[5.9,'en_grow'],[6.5,'ct_boing'],[6.8,'win','變回來了！還香香的']],
 au:(v)=>at(v,.5,4)?{sy:.9}:0,
 g(L,v,[a,b]){if(v<.5){tw(L,a,b,TH+v*12,11);return swl(L,v)}if(v<4){wash(L,v,a,b,v<3.1);return}
  const q=v-4;if(q<.4)for(let i=0;i<7;i++)ctCirc(L,14+i*8,Math.round(44+i%3*6-q*14),Math.max(1,Math.round(7-q*16)),1,0);
  const k=v<5.9?.36:.36+(1.3-.36)*ezz((v-5.9)/.5)-.3*ezz((v-6.45)/.25),h=v>6.8?J(v,6,4):v<5?J(v,11,1):0;ctP(L,a,24,CF-h,{sx:k,sy:k,f:at(v,4.3,5)?(v*3|0)%2:0});ctP(L,b,52,CF-h,{sx:k,sy:k,f:at(v,4.3,5)?(v*3+1|0)%2:1});
  if(at(v,5,6)){const X=38;ctIt(L,'ct_cl1',X,18);ctIt(L,'ct_cl1',X-18,14);ctIt(L,'ct_cl1',X+18,15);for(let i=0;i<22;i++)B(L,12+i*13%54,18+(v*60+i*17)%40,1,3)}
  if(v>6.8)for(let i=0;i<5;i++)ctCirc(L,10+i*14,Math.round(50-(v*14+i*11)%36),1+i%2);ctFin(L,v-6.8)}},
{c:4.2,s:8,e:()=>two,q:[[.4,'ct_whirl','從上面看下去…'],[1,'ct_ding','是一張唱片！！'],[1.5,'ctm_e4','小雞 DJ：大家好～'],[2.9,'en_zap','刷、刷刷！'],[3.3,'en_zap'],[3.7,'en_zap'],[4.2,'ct_snap','糟糕，跳針了'],[4.5,'ct_ding','好、'],[4.85,'ct_ding','好、好、'],[5.2,'ct_ding','好、好、好、'],[5.55,'ct_ding','好、好、好、好聽'],[6.2,'ct_bonk','……拍一下就好了'],[6.9,'win','下次聽 B 面']],
 au:(v)=>at(v,.6,6.5)?{hide:1}:0,
 g(L0,v,[a,b]){if(v<.6){tw(L0,a,b,TH+v*12,11);return swl(L0,v)}
  if(v>=6.5){const h=v>6.9?J(v,6,4):0;ctP(L0,a,20,CF-h);ctP(L0,b,56,CF-h,{f:1});ctDiz(L0,20,hd(a)-3,v);ctDiz(L0,56,hd(b)-3,v+1);I(L0,'baby',38,CF-J(v,6,v>6.9?5:0),{sx:.9,sy:.9});ctIt(L0,'l_phones',38,CF-12-(v>6.9?J(v,6,5):0));return ctFin(L0,v-6.9)}
  const L=sh(L0,v,6.2),sc=at(v,2.9,4.2),jp=at(v,4.2,6.2),t0=(v-.6)*3.2,g=sc?7.4+Math.sin((v-2.9)*14)*1.1:jp?8+((v-4.2)%.35)*3.2:v<2.9?t0:8+(v-6.2)*3,cx=32,cy=36,R=31;fill(L,0);B(L,0,0,76,72,.35);B(L,1,1,74,70,0);B(L,1,1,74,1);B(L,1,70,74,1);B(L,1,1,1,70);B(L,74,1,1,70);
  ctCirc(L,cx,cy,R,1,1);for(const q of[28,25,11])for(let i=0;i<90;i++)if((i+(g*14.3|0))%15<11)L.dot(Math.round(cx+Math.cos(i*.0698)*q),Math.round(cy+Math.sin(i*.0698)*q),.5);
  [a,b].forEach((o,i)=>{const q=g+i*3.14,k=Math.min(.95,17/Math.max(ch_(o),cw_(o))),x=cx+Math.cos(q)*18,y=cy+Math.sin(q)*18;ctCirc(L,Math.round(x),Math.round(y),10,0,0);ctP(L,o,x,y+ch_(o)*k/2,{sx:k,sy:k,r:q+1.57,z:sc})});ctCirc(L,cx,cy,7,1,0);I(L,'heart',cx,cy+3,{r:g});
  // 唱針、DJ
  const nx=54+(jp?((v-4.2)%.35<.08?3:0):Math.sin(v*2)),ny=24-(jp&&(v-4.2)%.35<.08?3:0);ctCirc(L,69,8,4,1,0);for(const d of[0,1])L.line(69+d,12,66+d,22),L.line(66+d,22,nx+d,ny+6);B(L,nx-2,ny+5,5,5);
  const hx=v>6.05?60:65+(sc?Math.sin((v-2.9)*14)*3:0),dj=J(v,sc?14:5.3,2);I(L,'baby',hx+1,70-dj,{sx:.95,sy:.95,f:1});ctIt(L,'l_phones',hx+1,58-dj);if(!jp)for(let i=0;i<3;i++)ctNote(L,v,[6,70,12][i],[16,46,68][i],i);if(sc)for(const s of[-1,1])L.line(cx+s*33,cy-8,cx+s*33,cy+8);if(jp&&v>4.4)qu(L,70,48)}}];

/* ---------- 一起比心：第 5.6 秒中間畫好一顆愛心，a 在 14、b 在 62 ---------- */
const HT=(L,cx,cy,S,z={})=>{const{r=0,fl=1,cut}=z,c=Math.cos(r),s=Math.sin(r),H=[...Array(81)].map((_,i)=>{const q=i/40,[x,y]=ctHe(q>1?2-q:q,S),X=q>1?-x:x;return[X*c-y*s,X*s+y*c]}),D=(x,y,v)=>{if(!cut||cut(x,y))L.dot(Math.round(x),Math.round(y),v)};
  if(fl)for(let j=Math.floor(-17*S-2);j<=17*S+2;j++){const X=[];for(let i=0;i<80;i++){const[p,q]=H[i],[v,w]=H[i+1];if(q>j!=w>j)X.push(p+(v-p)*(j-q)/(w-q))}X.sort((p,q)=>p-q);for(let n=0;n+1<X.length;n+=2)for(let i=Math.ceil(X[n]);i<=X[n+1];i++)D(cx+i,Math.round(cy)+j,fl==2?0:(i+j&1)?.5:.35)}
  for(let i=0;i<80;i++){const[p,q]=H[i],[v,w]=H[i+1];for(let k=0;k<4;k++)D(cx+p+(v-p)*k/4,cy+q+(w-q)*k/4,1)}},
 HF=(L,x,y,m)=>{for(const s of[-1,1]){B(L,x+s*5-1,y-3,2,4);}m?B(L,x-3,y+4,6,1+(m>1?2:0)):0},
 leg=(L,v,x,y)=>{for(const s of[-1,1]){const k=Math.sin(v*22+s*1.57)*4;L.line(x+s*3,y-6,x+s*3+k,y);B(L,x+s*3+k-(k<0?2:0),y-1,3,1)}},
 stk=(L,v,x,f,t)=>{const s=Math.sin(v*9+t),y=CF-J(v,9,2);ctCirc(L,Math.round(x),Math.round(y-25),6,1,0);B(L,x-3,y-27,1,2);B(L,x+2,y-27,1,2);B(L,x-2,y-23,4,1);if(t)for(const i of[-1,0,1])L.line(x+i*2,y-31,x+i*4,y-35);else{L.line(x-5,y-30,x-7,y-35);L.line(x+5,y-30,x+7,y-35)}L.line(x,y-18,x,y-8);L.line(x,y-15,x-7,y-15-s*6);L.line(x,y-15,x+7,y-15+s*6);L.line(x,y-8,x-4-s*2,y);L.line(x,y-8,x+4-s*2,y)};
X.heart=[
{c:5.6,s:7.4,e:()=>[[22,CF,0],[54,CF,1]],q:[[.4,'ct_pop','愛心張開眼睛了？！'],[1.4,'land','還長腳？！'],[2,'ctm_e1','愛心跑走了！！'],[2.5,0,'快追！'],[4.1,0,'……怎麼換牠追我們！'],[5.9,'ct_boing'],[6.2,'win','原來牠只是要抱抱']],
 g(L,v,[a,b]){let hx=38,hy=21,S=.93,run=v>1.5;if(v>1)hy=21+20*ctU(v,1,1.4)**2+0;if(v>1.4)hy=41-J(v,run?11:0,3);if(v>6.2)hy=40-J(v,6,3);
  let A={x:14,y:CF},C={x:62,y:CF},fa=0,fc=1;
  if(at(v,2,3)){hx=38+(v-2)*70;A=mv(v,14,CF,[2.3,3.1,100,CF,0,0,1]);C=mv(v,62,CF,[2.45,3,110,CF,0,0,1]);fc=0}
  else if(at(v,3,4.1)){hx=100-(v-3)*130;A={x:126-(v-3)*130,y:CF};C={x:148-(v-3)*130,y:CF};fa=fc=1}
  else if(at(v,4.1,5.3)){const t=v-4.1;S=.93+.25;A={x:-6+t*120,y:CF};C={x:14+t*120,y:CF};hx=-44+t*120;fa=fc=0;hy-=4}
  else if(v>=5.3){S=1.18;hy-=4;hx=mv(v,-25,0,[5.4,5.9,38,0,0]).x;const sq=3*ctU(v,5.9,6.1);A=mv(v,-50,CF,[5.3,5.7,20,CF]);C=mv(v,110,CF,[5.3,5.7,56,CF]);A.x+=sq;C.x-=sq;fa=0;fc=1}
  const j=at(v,2,5.7)?J(v,16,4):v>6.2?J(v,6,3):0;
  if(v<5.3){ctP(L,a,A.x,A.y-j,{f:fa});ctP(L,b,C.x,C.y-j,{f:fc})}
  HT(L,hx,hy,S,{r:at(v,2,5.3)?Math.sin(v*11)*.12:0});if(v>1)leg(L,at(v,1.5,5.9)?v:0,hx,CF);if(v>.4)HF(L,Math.round(hx),Math.round(hy-2),v>5.9?2:v>4.1?2:1);
  if(v>=5.3){ctP(L,a,A.x-4,A.y-j,{f:0,sx:v>5.9?.85:1,z:v>6.2});ctP(L,b,C.x+4,C.y-j,{f:1,sx:v>5.9?.85:1,z:v>6.2});if(v>5.9)for(const s of[-1,1])L.line(hx+s*10,hy+4,hx+s*22,hy+8)}
  if(at(v,4.1,5.3)){swt(L,v,A.x,30);swt(L,v,C.x,30)}ctFin(L,v-6.2)}},
{c:5.6,s:7.4,e:()=>[[14,CF,0],[62,CF,1]],q:[[.4,'ct_creak','咦，怎麼倒過來了…'],[1.5,0,'……'],[2,'ask','……看起來好像屁股'],[2.7,'yes','噗…噗哈哈哈'],[3.7,'en_fart','噗————！'],[4.1,'en_fart','它真的放屁了！！'],[4.7,'ct_bam','好臭！！！'],[5.9,'ct_ding'],[6.1,'win','愛心：…不好意思']],
 au:(v,i,x)=>at(v,4.2,6)?{dx:(x<38?-1:1)*(4+Math.sin(v*30)),f:x<38?1:0}:0,
 g(L0,v,[a,b]){const L=sh(L0,v,3.7,4.1),r=Math.PI*(ezz((v-.4)/.9)-ezz((v-5.1)/.6)),pf=ctSq(v,-.14,3.7,4.1),la=at(v,2.5,3.6),fa=at(v,4.7,5.9);HT(L,38,at(v,1.3,5.1)?24:21,.93*pf,{r});
  if(at(v,1.4,5.1))for(let j=0;j<13;j++)L.dot(38,Math.round(16+j));if(v>5.7){HF(L,38,20,1);for(const s of[-1,1])for(let i=0;i<3;i++)L.line(38+s*9+i*2-2,25,38+s*9+i*2-3,27)}
  if(at(v,3.7,5.8))for(let i=0;i<14;i++){const t=(v-3.7)*.9-i*.05;if(t<0)continue;const s=i%2?1:-1,x=38+s*Math.min(1,t)*(6+i*2.3),y=32+Math.min(1,t)*(i%5*6-6)-Math.max(0,t-.6)*10;ctCirc(L,Math.round(x+Math.sin(v*5+i)),Math.round(y),Math.max(1,Math.round((v>5.3?(5.8-v)*2:1)*(2+i%3*1.3))),1,(i%2)*.35)}
  for(const[o,x,f]of[[a,14,0],[b,62,1]]){const e=fa?ezz((v-4.7)/.15):0;ctP(L,o,x,CF-(la?J(v,15,4):0),{f,z:la||fa,sy:1-.6*e,sx:1+.45*e});if(fa)ctDiz(L,x,CF-ch_(o)*.4-2,v);if(v>5.9){const E=hdAt(o.k),X=f?x+cw_(o)/2-E.x:x-cw_(o)/2+E.x;ctIt(L,'l_fc_mask',X,hd(o)+E.e+9)}}ctFin(L0,v-6.1)}},
{c:5.6,s:7.6,e:()=>[[16,CF,0],[62,CF,1]],q:[[.5,'ct_ding','邱比特小雞來了！'],[1.5,'at_shot'],[1.7,'ct_bonk','中箭了！！'],[2.2,0,'第一眼看到的是…'],[2.9,'ct_thump','仙人掌！！！'],[3.9,'ouch','好痛！！'],[4.4,0,'……可是好愛'],[4.9,'at_shot'],[5.1,'ct_bonk','另一隻也中了！'],[5.9,'ouch','好痛！！'],[6.4,'win','三角戀，刺刺的']],
 g(L,v,[a,b]){const f=ezz((v-.2)/.7);if(f<1)HT(L,38+22*f,21-9*f,.93*(1-f*.9));const cx=mv(v,62,10,[1.9,2.4,38,12],[4.3,4.7,16,10]).x,cy=12+Math.sin(v*5)*2;if(f>.6){I(L,'baby',cx,cy+12,{sx:.8,sy:.8,f:v<4.5?1:0});for(const s of[-1,1]){const w=Math.sin(v*24)*4;for(let i=0;i<3;i++)L.line(cx+s*6,cy+4+i,cx+s*12,cy+4+i-w)}}
  const ar=(t,x0,y0,x1,y1)=>{const q=(v-t)/.2;if(q>0&&q<1){const x=x0+(x1-x0)*q,y=y0+(y1-y0)*q,d=x1<x0?1:-1;L.line(x,y,x+d*8,y-5);L.sp('heart',Math.round(x-2),Math.round(y-2))}};ar(1.5,cx-6,cy+6,14,CF-10);ar(4.9,cx+6,cy+6,62,CF-10);
  const c=ctU(v,2.6,2.9),cw=8;if(c>0)I(L,'l_cactus',38,c<1?-5+(CF+5)*c*c:CF,{sx:1.7,sy:1.7*ctSq(v,.25,2.9,3.9,5.9)});
  const wa=cw_(a)/2,wb=cw_(b)/2,pa=mv(v,14,CF,[3.1,3.8,Math.max(8,34-cw-wa+4),CF,5],[3.9,4.25,16,CF,26],[4.5,5,Math.max(8,34-cw-wa+4),CF,4],[5.9,6.25,16,CF,26]),pb=mv(v,62,CF,[5.3,5.8,Math.min(68,42+cw+wb-4),CF,5],[5.9,6.25,62,CF,26]),ha=v>6.4?J(v,6,2):0;
  pt(L,a,{...pa,y:pa.y-ha},{f:0,z:at(v,3.5,3.9)||at(v,4.9,5.9)});pt(L,b,{...pb,y:pb.y-ha},{f:1,z:at(v,5.7,5.9)});for(const[t,p,o]of[[1.7,pa,a],[5.1,pb,b]])if(v>t)for(let i=0;i<2;i++)hrt(L,v,p.x,p.y-ch_(o)-1,i);
  if(at(v,2.2,2.8))qu(L,38,40);if(at(v,2.9,4.9)){L.sp('rxq',Math.round(60),hd(b)-7)}for(const[t,x]of[[3.9,30],[5.9,38]])if(at(v,t,t+.35))for(let i=0;i<8;i++)L.line(x+Math.cos(i*.785)*9,42+Math.sin(i*.785)*9,x+Math.cos(i*.785)*14,42+Math.sin(i*.785)*14);ctFin(L,v-6.4)}},
{c:5.6,s:7.2,e:()=>[[16,CF,0],[60,CF,1]],q:[[.6,0,'畫得好像餅乾…'],[1.5,'en_chomp','等等，不要吃！！'],[2.1,'en_chomp'],[2.6,'en_chomp','喀滋、喀滋'],[3,'en_chomp'],[3.35,'en_chomp'],[3.9,'eat','……吃光了'],[4.7,'en_hic','嗝！'],[5.2,'en_hic'],[5.7,'en_hic','嗝！'],[6.1,'win','嗝出來的也是愛']],
 g(L0,v,[a,b]){const T=[1.5,2.1,2.6,3,3.35],L=sh(L0,v,1.5,2.6),n=T.filter(t=>v>t).length,bt=[[56,12],[52,30],[40,10],[38,32],[24,18]],fat=ezz((v-3.5)/.5),cut=(x,y)=>!bt.slice(0,n).some(([p,q],i)=>Math.hypot(x-p,y-q)<11.5+(i>2?3:0)+Math.sin(Math.atan2(y-q,x-p)*9));
  if(n<5){HT(L,38,21,.93,{cut});if(v>.3)for(const[x,y]of[[30,14],[45,13],[38,22],[32,25],[44,24],[37,31]])if(cut(x,y))B(L,x-1,y-1,3,2)}
  let P={x:62,y:CF};for(let i=0;i<5;i++)if(v>T[i]-.3)P=mv(v,i?62-i*5:62,CF,[T[i]-.3,T[i],bt[i][0]+2,Math.min(CF,bt[i][1]+ch_(b)*.55)],[T[i]+.02,T[i]+.22,62-(i+1)*(i<4?5:.4),CF]);if(v>3.9)P={x:60,y:CF};
  const hc=[4.7,5.2,5.7].map(t=>v>t&&v<t+.25?Math.sin((v-t)/.25*3.14):0),hc2=Math.max(...hc),d=v>6.1?J(v,6,3):0;
  ctP(L,a,at(v,1.5,3.5)?16+Math.sin(v*40):16,CF-(at(v,1.5,3.5)?J(v,14,4):0)-d,{f:0});pt(L,b,{...P,y:P.y-hc2*6-d},{f:1,sx:1+.35*fat,sy:1+.08*hc2,z:at(v,3.9,4.7)||hc2>0});
  for(const t of T)if(at(v,t,t+.5)){const q=v-t,[x,y]=bt[T.indexOf(t)];for(let i=0;i<7;i++)B(L,x+(i-3)*q*26,y-q*20+q*q*130+i%3*3,2,2)}
  if(at(v,3.9,4.7))for(let i=0;i<=(v*4|0)%3;i++)B(L,12+i*4,hd(a)-5,2,2);[4.7,5.2,5.7].forEach((t,k)=>{const q=v-t;if(q>0&&q<1.8)for(let i=0;i<5;i++)L.sp('heart',Math.round(52-q*(14+i*8)),Math.round(CF-16-q*(10+i*5+k*3)))});ctFin(L0,v-6.1)}},
{c:4.3,s:8.4,e:()=>two,q:[[.2,'turn','這次要畫什麼？'],[1.2,'ct_ding','畫一扇門！'],[1.9,'ct_creak','打得開？！'],[2.5,'step','進去看看…'],[3.7,'bil'],[4,0,'……'],[4.7,'ct_creak'],[5.1,'ask','怎麼變成火柴人了！！'],[5.4,'ctm_e4'],[6.8,'ct_whirl','快回去重畫！'],[7.3,'win','好險，畫得回來']],
 g(L,v,[a,b]){const e=ctU(v,.2,1.2),op=ezz((v-1.9)/.4)*(1-ezz((v-3.5)/.25))+ezz((v-4.7)/.3),O=Math.min(1,op),X0=27,X1=49,Y0=12,pts=[[X0,CF],[X0,Y0],[X1,Y0],[X1,CF]];
  if(v<7.3){let l=e*(48*2+22);for(let i=0;i<3;i++){const[p,q]=pts[i],[r,s]=pts[i+1],n=Math.abs(r-p)+Math.abs(s-q),k=Math.min(1,l/n);if(l>0){L.line(p,q,p+(r-p)*k,q+(s-q)*k);if(k<1)ctStar(L,p+(r-p)*k,q+(s-q)*k,2)}l-=n}
   if(e>=1){B(L,X0+1,Y0+1,21,CF-Y0-1,O>0?1:0);if(O<1){const w=Math.round(21*(1-O));B(L,X0+1,Y0+1,w,CF-Y0-1,0);L.line(X0+w,Y0,X0+w,CF);if(w>8){B(L,X0+w-4,38,2,2);B(L,X0+4,18,w-8,8,.35)}}else if(v<3)for(let i=0;i<7;i++)L.box(30+i*17%17,18+i*23%36,1,1,(v*4+i|0)%3?0:1);if(O>.9)for(let j=0;j<CF-Y0;j++){L.dot(X0-5,Y0+j+((j<48)?-2:0));}if(O>.9){L.line(X0,Y0,X0-5,Y0-2);L.line(X0,CF,X0-5,CF-2)}}}
  if(v<4.7){const dr=v<1.2;for(const[o,x0,t,f]of[[a,14,2.5,0],[b,62,3,1]]){const q=ctU(v,t,t+.5),k=1-.35*q;if(q<1)ctP(L,o,x0+(38-x0)*q,CF-(dr?J(v,8,2):q>0?J(v,14,2):0)-q*3,{f,sx:k,sy:k})}if(at(v,1.5,1.9))qu(L,14,hd(a)-3);return}
  if(v<7.3){const q=ezz((v-5)/.5),r=ezz((v-6.9)/.35);if(r<1&&v>4.8){stk(L,v,38-20*q*(1-r),0,0);stk(L,v,38+20*q*(1-r),1,1)}return}
  const q=ctU(v,7.3,7.6),h=J(v,6,q<1?0:3);ctP(L,a,38-18*q,CF-h-Math.sin(q*3.14)*8);ctP(L,b,38+18*q,CF-h-Math.sin(q*3.14)*8,{f:1});puff(L,v,7.3,38);ctFin(L,v-7.3)}}];

/* ---------- 一起衝浪：第 4.9 秒大浪要從右邊蓋過來 ---------- */
const WV=(L,u,o)=>CTA.wave.g(L,Math.min(u,5.48),o),
 sea=(L,v,B0,A=1.5,f=x=>0,i=.35)=>{for(let x=0;x<76;x++){const y=Math.round(B0+Math.sin(x*.13+v*4)*A-f(x));for(let j=Math.max(0,y);j<72;j++){const d=j-y;L.dot(x,j,d<1?1:d<3?0:(d%7==4&&(x+j*3+(v*16|0))%13<7)?.5:d>9&&(x*3+j*5)%17==0?i:0)}}},
 bd=(L,x,y,r=0,w=11)=>{for(let j=-w;j<=w;j++){const q=Math.round(y+j*r);L.dot(Math.round(x+j),q);L.dot(Math.round(x+j),q+1,.5);L.dot(Math.round(x+j),q+2)}},
 shk=(L,x,y,z)=>I(L,'ct_shk',x,y,z),
 zap=(L,v)=>{for(let y=0;y<72;y++)for(let x=0;x<76;x++)L.dot(x,y,(x*7+y*13+(v*60|0)*31^x*y)%5<2?1:0)},
 shore=()=>[[16,CF,0],[60,CF,1]];
X.wave=[
{c:4.9,s:9,e:shore,q:[[.5,'ct_ding','暫停！！'],[1.5,'ct_dn','倒帶～'],[2.7,'en_zap','按錯了，轉台了！'],[2.95,'ctm_e3','沙漠台'],[3.9,'en_zap'],[4.05,0,'太空台'],[5,'en_zap'],[5.15,0,'美食台…等等，我們是食材！'],[6.2,'en_zap'],[6.35,0,'鯊魚：晚安，這裡是晚間新聞'],[7.3,'ct_snap'],[7.6,'win','關電視，睡覺']],
 au:(v)=>at(v,2.7,7.3)?{hide:1}:0,
 g(L,v,o){const[a,b]=o,Z=t=>at(v,t,t+.17);if(v<.5)return WV(L,4.9+v,o);
  if(v<2.7){WV(L,v<1.5?5.4:5.4-(v-1.5)*3.4,o);B(L,50,4,22,13,0);if(v<1.5){if((v*3|0)%2==0||v<.9){B(L,54,5,4,11);B(L,62,5,4,11)}}else{for(const x of[52,61])for(let j=0;j<8;j++)L.line(x+j,10-j*.7,x+j,10+j*.7);for(let y=(v*90|0)%24;y<72;y+=24)for(let x=0;x<76;x++)if((x*7+y)%5)L.box(x,y,1,2,(x*3+y|0)%2)}return}
  if(Z(2.7)||Z(3.9)||Z(5)||Z(6.2)||Z(7.3))return zap(L,v);
  if(v<3.9){fill(L,0);ctCirc(L,62,11,6,1,0);for(let i=0;i<8;i++)L.line(62+Math.cos(i*.785+v)*9,11+Math.sin(i*.785+v)*9,62+Math.cos(i*.785+v)*12,11+Math.sin(i*.785+v)*12);for(let j=0;j<22;j++){L.dot(12-j*.6,30+j);L.dot(12+j,30+j)}for(let x=0;x<76;x++){const y=Math.round(54+Math.sin(x*.12)*2);for(let j=y;j<72;j++)L.dot(x,j,j==y?1:(x*5+j*3)%11==0?.5:0)}ctIt(L,'l_cactus',68,58);const x=46-(v-2.9)*12,y=61-J(v,8,2);I(L,'mt_m8camel',x,y+5,{sx:1.5,sy:1.5,f:1});ctP(L,a,x-6,y-8,{f:1,sx:.8,sy:.8});ctP(L,b,x+10,y-8,{f:1,sx:.8,sy:.8});swt(L,v,x,y-30);return}
  if(v<5){fill(L,1);star(L,v,26,0);I(L,'mt_m7moon',62,30);I(L,'mt_ufo',12+(v-4)*20,16,{sx:1.3,sy:1.3});ctP(L,a,26+Math.sin(v*2)*3,50,{r:v*2});ctP(L,b,52,58+Math.sin(v*3)*3,{r:-v*2.4});return}
  if(v<6.2){fill(L,0);B(L,0,62,76,2);for(const[x,i]of[[20,0],[56,1]]){const o2=i?b:a;ctP(cl(L,(_,y)=>y<46),o2,x+Math.sin(v*30),52-J(v+i,7,2),{f:i});B(L,x-15,46,30,14,0);B(L,x-15,46,30,2);B(L,x-13,48,26,10,.35);B(L,x-13,48,1,11);B(L,x+12,48,1,11);B(L,x-13,58,26,1);for(let j=0;j<5;j++)B(L,x-10+j*5,60-(v*14+j*3|0)%3,2,3);for(let j=0;j<3;j++)ctCirc(L,x-8+j*8,Math.round(16-(v*10+j*5)%12),1,.5)}ctIt(L,'l_chef',38,12);return}
  if(v<7.3){fill(L,0);for(let y=4;y<40;y+=6)L.line(2,y,73,y,.35);B(L,4,6,20,14,0);B(L,4,6,20,1);B(L,4,19,20,1);B(L,4,6,1,14);B(L,23,6,1,14);I(L,'ct_gift',14,18);shk(L,42,52,{sx:1.7,sy:1.7*(1+.04*Math.sin(v*16)),f:0});const m=J(v,11,3);B(L,0,50,76,22,0);B(L,0,50,76,2);B(L,0,58,76,8,1);for(let i=0;i<12;i++)B(L,((i*9-(v*22|0))%90+90)%90-8,61,5+i%3,2,0);ctIt(L,'l_mic',16,52);B(L,30,44-m,8,1);return}
  const q=ctU(v,7.45,7.65),h=v>7.6?J(v,6,3):0;ctP(L,a,16,CF-h);ctP(L,b,60,CF-h,{f:1});if(q<1){const H=Math.round(34*(1-q));B(L,0,36-H,76,H*2+1,1);B(L,0,35,76,2,0)}for(let i=0;i<3;i++)L.sp('zz',Math.round(34+i*6),Math.round(38-i*7-(v*2|0)%2));ctFin(L,v-7.6)}},
{c:4.9,s:8.7,e:shore,q:[[.55,'ct_spl','哇啊啊——'],[.9,'en_quack','……這裡是浴缸？！'],[1.5,'en_quack','原來是鴨子在推浪'],[2.7,'ct_pop','誰拔了塞子！！'],[3,'ct_whirl','要被沖走了！！'],[3.5,'ct_whirl'],[4.2,'ct_dn','咕嚕咕嚕…'],[5,'ct_bonk','從水龍頭出來了？'],[5.6,'ct_bonk'],[6.3,0,'還有什麼卡在裡面…'],[6.9,'en_quack'],[6.95,'ct_bam'],[7.2,'win','鴨子：呱！']],
 au:(v)=>at(v,.55,4.6)?{hide:1}:0,
 g(L0,v,o){const[a,b]=o,L=sh(L0,v,6.95);if(v<.55)return WV(L,4.9+v,o);
  if(v<4.5){fill(L,0);for(let x=0;x<76;x+=12)L.line(x,0,x,40,.35);for(let y=4;y<40;y+=12)L.line(0,y,75,y,.35);const lv=36+26*ezz((v-2.9)/1.5),T=(x,y)=>x>4+Math.max(0,y-60)&&x<71-Math.max(0,y-60)&&y<68;B(L,4,30,68,38,0);const W=cl(L,T);sea(W,v*1.4,lv,1.5);L.line(4,30,4,62);L.line(71,30,71,62);L.line(4,62,10,68);L.line(71,62,65,68);B(L,10,68,56,1);B(L,1,28,74,3,1);B(L,2,29,72,1,0);B(L,12,69,4,3);B(L,60,69,4,3);
   const e=ezz((v-2.9)/1.3),g=v*(4+e*8)*(v>2.9?1:0),R=22*(1-e)+2,dk=mv(v,110,0,[.9,1.7,58,0]).x;const S=.62*(1-e*.45);if(v>2.9)for(let j=0;j<4;j++)for(let i=0;i<22;i++){const q=i*.285+v*9+j;L.dot(Math.round(38+Math.cos(q)*(5+j*6)*(1-e*.4)),Math.round(lv+5+Math.sin(q)*(1+j)),1)}
   [[a,-16],[b,2]].forEach(([p,dx],i)=>{const x=v<2.9?36+dx:38+Math.cos(g+i*2)*R,y=(v<2.9?lv:lv+4+Math.sin(g+i*2)*3)+Math.sin(v*5+i);if(v<2.9)bd(L,x,y,0,7);ctP(W,p,x,Math.min(y,68),{sx:S,sy:S,f:v>.9&&v<2.9?0:(v*6|0)%2,r:v>2.9?Math.sin(g):0})});
   {const x=v<2.9?dk:38+Math.cos(g+4)*R,K=v<2.9?1.1:1.1*(1-e*.6);I(W,'mt_m5duck',x,lv+4+Math.sin(v*4),{sx:K*1.1,sy:K*1.7,f:1})}if(v>2.7&&v<3.6){const q=ctU(v,2.7,3.3);L.line(38,68,38-q*10,20);ctIt(L,'l_plung',36,64-q*36)}return}
  B(L,30,0,16,5);B(L,33,5,10,7);B(L,34,6,8,5,.35);B(L,24,6,28,2);B(L,35,12,6,3);const P=(o,t,x,f)=>{if(v<t-.45)return;const q=ctU(v,t-.45,t),s=.25+.75*ctU(v,t,t+.3),k=ctU(v,t,t+.3);ctP(L,o,38+(x-38)*k,q<1?14+(CF-14)*q*q:CF-Math.sin(k*3.14)*6-(v>7.2?J(v,6,3):0),{sx:s,sy:s*ctSq(v,.3,t+.3,6.95),f})};P(a,5,16,0);P(b,5.6,60,1);if((v*3%1)<.5&&v<6.5)B(L,37,16+(v*3%1)*80,2,3);
  if(at(v,6.1,6.7)){const s=Math.round(Math.sin(v*50));B(L,33+s,12,10,3)}if(v>6.55){const q=ctU(v,6.6,6.95);I(L,'mt_m5duck',38,14+(CF-14)*q*q,{sx:.5+.6*q,sy:(.6+1.1*q)*ctSq(v,.3,6.95)});puff(L,v,6.95,38)}ctFin(L0,v-7.2)}},
{c:4.9,s:8.4,e:shore,q:[[.5,0,'這不是浪…'],[1.2,'mb_low','是鯨魚！！！'],[2,'ct_thump','咕嚕。'],[2.4,'ctm_e2','……好黑喔'],[3.2,'h_fire','肚子裡面還不錯欸'],[3.9,0,'鯊魚：你們也來啦'],[4.9,'ct_creak','鯨魚：鼻子癢…'],[5.8,'ct_up','噗————！！'],[6.1,'ct_spl','噴出來了！！！'],[6.8,'win','鯨魚導遊團，下次再來']],
 au:(v)=>at(v,2,4.8)?{hide:1}:at(v,5.8,6.8)?{dy:-J(v,8,5)}:0,
 g(L0,v,o){const[a,b]=o,L=sh(L0,v,2,5.8),whale=(x,y,op)=>{const S=2.5;I(L,'mt_whale',x,y,{sx:S,sy:S*1.3,f:0});};
  if(v<.5)return WV(L,4.9+v,o);
  if(v<2){const X=128-ezz((v-.5)/1.4)*100;[[a,21,0],[b,55,1]].forEach(([p,x,f])=>{if(X-26+ (v>1.85?60:0)>x-8||v<1.7){bd(L,x,50);ctP(L,p,x+Math.sin(v*40),49,{f:0});swt(L,v,x,49-ch_(p))}});const y=54;for(let j=-26;j<=10;j++){const q=Math.sqrt(1-((j+8)/19)**2)||0,xx=X-14+ (1-q)*26;B(L,xx,y+j,90,1,1);if(q>.15)B(L,xx+1,y+j,90,1,j>-2?0:.35)}const mo=Math.round(13*(1-ctU(v,1.7,2)));for(let j=0;j<mo*2;j++)B(L,X-16,y-14+j,30-Math.abs(j-mo)*1.4,1,1);for(let j=0;j<5;j++)if(mo>3)B(L,X-12+j*5,y-14,3,3,0);B(L,X+22,y-22,4,5,1);B(L,X+23,y-21,1,2,0);sea(L,v,56,1.5);return}
  if(v<4.8){fill(L,1);for(let i=0;i<5;i++)for(let j=0;j<46;j++){const q=j/46*3.14;L.box(Math.round(6+i*16+Math.sin(q)*4),4+j,2,1,.35)}for(let x=0;x<76;x++){const y=58+Math.round(Math.sin(x*.2)*1.2);L.box(x,y,1,1,0)}if(v<3){eye(L,18,42,v);eye(L,56,42,v+.3);return}
   const gl=Math.round(23+Math.sin(v*14));for(let y=58-gl;y<58;y++)for(let x=38-gl*1.4;x<38+gl*1.4;x++)if(Math.hypot((x-38)/1.4,y-58)<gl)L.dot(Math.round(x),y,0);I(L,'l_rd_fire',38,58,{sx:.8,sy:.8*(1+.06*Math.sin(v*20))});ctP(L,a,16,58-J(v,3,1),{f:0});ctP(L,b,60,58-J(v,3,1),{f:1});for(const s of[-1,1]){L.line(38+s*14,52,38+s*6,44);ctIt(L,'l_sn_dango',38+s*6,44)}if(v>3.9){const q=ezz((v-3.9)/.4);shk(L,60+26*(1-q)-6,30,{f:1});L.line(54,30,46,38,0)}return}
  const sp=ezz((v-5.8)/.25)*(1-ezz((v-6.9)/.6)),dn=ezz((v-7)/.8),wy=CF+2+dn*34,sw=at(v,4.9,5.8)?Math.sin(v*34)*1.4:0;whale(38+sw,wy-(v>5.8&&v<6?3:0));sea(L,v,CF+dn*16,1.2);
  const ty=wy-26-sp*(10)-0,A=mv(v,38,CF-16,[5.8,6.1,22,26,8,2],[6.9,7.3,16,CF,6]),C=mv(v,38,CF-16,[5.8,6.1,54,26,8,-2],[6.9,7.3,60,CF,6]);if(v>5.8){const h=at(v,6.1,6.9)?Math.sin(v*13)*2:v>7.3?J(v,6,3):0;if(sp>0){for(let y=26;y<wy-10;y++){const w=3+Math.max(0,34-y)*2;for(let x=-w;x<=w;x++)if((x*3+y+(v*50|0))%4<2&&Math.abs(x)<w*sp+1)L.dot(38+x,y,.8)}for(let i=0;i<16;i++){const q=(v*1.8+i*.06)%1,s=i%2?1:-1;B(L,38+s*(4+q*30),24-Math.sin(q*3.14)*10+q*30,2,2)}if(v<7)shk(L,38,24-Math.sin(v*13)*3,{r:Math.sin(v*6)*.3})}pt(L,a,{...A,y:A.y-Math.abs(h)},{f:0});pt(L,b,{...C,y:C.y-Math.abs(h)},{f:1})}ctFin(L0,v-6.8)}},
{c:4.9,s:8,e:shore,q:[[.5,'ct_dn','……咦？'],[1.2,0,'就這麼一點點？'],[1.9,'yes','哈哈哈哈哈'],[2.3,'yes'],[2.9,0,'小浪：……'],[3.5,'bad','小浪生氣了'],[4.1,'ct_bonk','啊。'],[4.6,'ct_bonk','啊。'],[5.2,'ct_spl','兩隻都被絆倒了！！'],[6.3,'win','不要看不起小浪！']],
 au:(v)=>at(v,1.9,2.8)?{dy:-J(v,14,3)}:0,
 g(L0,v,o){const[a,b]=o,L=sh(L0,v,4.1,4.6);if(v<.15)return WV(L,4.95,o);const wx=v<3.5?mv(v,90,0,[.5,1.6,71,0]).x:v<5.6?mv(v,71,0,[3.5,3.9,73,0],[3.9,4.1,55,0,0,0,1],[4.1,4.6,21,0,0,0,1],[4.9,5.6,38,0]).x:38,B0=52+8*ezz((v-7.1)/.8)*2,big=at(v,3.5,5.6)?1+.3*Math.sin(v*20):1,wb=x=>6.5*big*Math.exp(-(((x-wx)/4)**2));
  const la=at(v,1.9,2.8),K=(p,x,t,f)=>{const q=ctU(v,t,t+.5),y=B0-3+Math.sin(v*4+x*.13)*1.5;if(v<t){bd(L,x,y+1);ctP(L,p,x,y-(la?J(v,14,3):0),{f,z:la});return}const r=ezz((v-6.9)/.4);if(r>0){ctP(L,p,x+(x<38?-5:5)*r,y+4+(CF-y-4)*r-Math.sin(r*3.14)*14,{f:x>38?1:0,r:Math.PI*(1-r)});return}const Y=B0+ch_(p)*.55-Math.sin(q*3.14)*16;ctP(cl(L,(_,j)=>j<B0),p,x+(f?-1:1)*0,Y+Math.sin(v*6+x)*1.2,{r:Math.PI*q*(f?-1:1),f});if(q>=1){bd(L,x+(x<38?-9:9),B0-1+Math.sin(v*4),.3*(x<38?1:-1),7)}};
  K(b,55,4.1,v>1.6?0:0);K(a,21,4.6,0);sea(L,v,B0,1.5,v<7?wb:()=>0);
  if(v<7&&v>.5){const y=Math.round(B0+Math.sin(wx*.13+v*4)*1.5-6*big);if(wx<74){B(L,wx-2,y+3,1,2);B(L,wx+1,y+3,1,2);if(at(v,3.3,5.6)){L.line(wx-4,y,wx-2,y+2);L.line(wx+3,y,wx+1,y+2)}}if(at(v,2.9,3.5))for(let i=0;i<=(v*5|0)%3;i++)B(L,62+i*4,y-7,2,2);if(v>6.1)ctIt(L,'l_troph',38,y-J(v,7,4))}
  for(const[t,x]of[[4.1,55],[4.6,21]])if(at(v,t,t+.5))for(let i=0;i<9;i++)B(L,x+(i-4)*(v-t)*30,B0-4-Math.sin((v-t)*6)*16+i%3*3,2,2);ctFin(L0,v-6.3)}},
{old:1,c:4.9,s:8,e:()=>[[14,CF,0],[40,CF,0]],q:[[.55,'ct_spl','哇啊啊啊！！'],[1.3,0,'……沖來好多東西'],[2.2,'mb_low','還有鯊魚！！！'],[3,'ctm_e2','鯊魚拿出了鍋子…'],[3.9,0,'要被煮掉了！！'],[4.8,'h_fire','呼——！'],[5.5,'ct_ding','鯊魚：上菜囉！'],[6.1,'win','鯊魚：今天我請客'],[6.9,0,'鯊魚：可以給五顆星嗎？']],
 g(L0,v,o){const[a,b]=o,L=sh(L0,v,4.8);if(v<.55)return WV(L,4.9+v,o);if(v<1){for(let i=0;i<50;i++)B(L,(i*17+(v*60|0)*3)%76,(i*29+(v*50|0)*5)%64+6,1+i%3,1+i%2);ctP(L,a,30,40,{r:v*9});ctP(L,b,48,46,{r:-v*9});return sea(L,v,20,3)}
  const lv=46+40*ezz((v-1)/.9);const sc=at(v,2.3,5.4),d=sc?Math.sin(v*42):0,ea=v>5.9?J(v,10,2):0;
  ctP(L,a,14+d,CF-ea,{f:0,sy:at(v,1,1.3)?.6:1});ctP(L,b,40+d-6*ezz((v-2.3)/.3)+6*ezz((v-5.4)/.4),CF-ea,{f:v>2.2&&v<2.5?1:0});if(v<5.4){ctIt(L,'l_squid',14+d,hd(a)+hdOfK(a)+4);ctIt(L,'dc_sock',40+d-6*ezz((v-2.3)/.3),hd(b)+hdOfK(b)+3)}
  if(v>2.2){const q=ezz((v-2.2)/.7),X=64+34*(1-q),h=v>5.4?J(v,6,2):q<1?J(v,12,2):0;shk(L,X+(v>4.8&&v<5?-3:0),CF-h-1,{sx:1.15,sy:1.25,f:0});ctIt(L,'l_chef',X+1,CF-h-15);if(v>3){const px=47,py=CF-20-J(v,at(v,3.9,5.3)?12:3,3);if(v<5.4){L.line(px+5,py,X-6,CF-8);B(L,px-6,py-1,11,3);if(at(v,4.3,5.3))for(let i=0;i<4;i++)B(L,px-5+i*3,py-5-J(v*3+i,5,9+i%2*5),2,2)}if(at(v,4.75,5.3))for(let i=0;i<9;i++){const H=8+J(v*4+i,6,20);B(L,px-9+i*2,py-3-H,2,H,i%2?1:.5)}}}
  if(v>5.4)[['l_sn_sushi',14,a],['l_sn_ramen',40,b]].forEach(([k,x,p],i)=>{const q=ctU(v,5.4+i*.15,5.8+i*.15),X=47+(x+10-47)*q;ctIt(L,k,X,CF-18+18*q-Math.sin(q*3.14)*16);if(q>=1)for(let j=0;j<2;j++)L.dot(Math.round(x+7+j*5),Math.round(CF-14-(v*6+j*3)%5),.6)});
  if(v>6.9)for(let i=0;i<5;i++)if(v>6.9+i*.13)ctStar(L,18+i*10,16,2);if(v<2.2)sea(L,v,lv,1.5);ctFin(L0,v-6.1)}},
{c:4.9,s:8.4,e:shore,q:[[.35,'ct_snap','咔！'],[.9,'ask','……浪結冰了？！'],[1.9,'ctm_e1','變成溜滑梯了！！'],[4.2,'en_chomp','等等，這個可以吃欸'],[4.6,'en_chomp'],[4.95,'en_chomp'],[5.3,'en_chomp','喀滋喀滋喀滋'],[5.6,'en_chomp'],[5.9,'ct_ding','剩下的做成剉冰！'],[6.7,'ouch','頭好痛！！'],[7.2,'win','可是好好吃']],
 au:(v)=>at(v,.35,1.8)?{sy:.94}:0,
 g(L0,v,o){const[a,b]=o;if(v<.35)return WV(L0,4.9+v,o);const L=sh(L0,v,.35),n=[4.2,4.6,4.95,5.3,5.6].filter(t=>v>t).length,mt=n/5+(ctU(v,5.9,6.2)),F0=x=>52+Math.sin(x*.13+21)*1.5-Math.max(0,30*(1.25-(76-x)/76*1.05)),F=x=>{let y=F0(x)+mt*(CF+13-F0(x))*.8;return y+(n?J(x*.21+n,1,4):0)};
  for(let x=0;x<76;x++){const y=Math.round(F(x));for(let j=Math.max(0,y);j<72;j++){const d=j-y;L.dot(x,j,d<1?1:d<2?0:(x*2+j*3)%23==0||(x-j*2+200)%31==0&&d>4?.5:0)}}
  if(v<4.2)for(let i=0;i<7;i++){const x=6+i*11,y=F(x);L.line(x,y+1,x+1,y+6+i%3*3,.6);L.line(x+3,y+1,x+1,y+6+i%3*3,.6)}
  if(v<6)for(let i=0;i<5;i++)ctStar(L,[20,60,40,8,70][i],F([20,60,40,8,70][i])+8+i%2*5,(v*3+i|0)%3);
  const P=(p,i)=>{let x=i?56:22,y,z={f:i};if(v<1.9){x=i?55:21;y=F(x);if(v<.9)z.sy=1;else if(v<1.9)z.f=(v*3+i|0)%2}
   else if(v<4.1){const q=((v-1.9)*.75+(i?.45:0))%1;if(q<.72){const e=(q/.72)**1.6;x=70-60*e;y=F(x);z.r=-.38*(1-e*.5);z.f=1;for(let j=1;j<5;j++)B(L,x+6+j*4,F(x+6+j*4)-2-j%2*2,2,1)}else{const e=(q-.72)/.28;x=10+60*e;y=F(x)-Math.sin(e*3.14)*22;z.r=e*6.283;z.f=0}}
   else{const e=ezz((v-4.1)/.25);x=(i?60:16);y=Math.min(CF,F(x))-(v<5.9?J(v+i*.1,15,2):v>7.2?J(v+i*.2,6,3):0);z.f=i;if(at(v,6.7,7.2)){x+=Math.sin(v*50)*1.2;z.z=1}}
   ctP(L,p,x,y,z);if(at(v,4.2,5.9))for(let j=0;j<4;j++){const q=(v*3+j*.25)%1;B(L,x+(j-1.5)*6*(1+q),y-6-Math.sin(q*3.14)*8,2,2)}if(at(v,.9,1.9))qu(L,x,y-ch_(p)-3);if(at(v,6.7,7.2))for(const s of[-1,0,1])L.line(x+s*5,y-ch_(p)-3,x+s*8,y-ch_(p)-9)};P(b,1);P(a,0);
  if(v>5.9)for(const[x,t]of[[31,5.95],[46,6.15]]){const q=ctU(v,t,t+.3);if(q>0)ctIt(L,'l_sn_ice',x,-4+(CF+4)*q*q)}ctFin(L0,v-7.2)}}];

/* ---------- 跳山羊：第 4.85 秒 a 在 20 起跳飛上天，b 在 38 ---------- */
const UP=(L,v,a)=>{const q=ctU(v,0,.5);if(v<.5)ctP(L,a,20+18*q,CF-q*95,{sy:1.15,sx:.9})};
X.leap=[
{c:4.85,s:8,e:()=>[[22,CF,0],[50,CF,1]],q:[[.7,0,'……'],[1.3,'ctm_e2','一天…'],[2.1,0,'三天…'],[2.9,0,'一個禮拜……'],[3.6,0,'鬍子都長出來了'],[4.4,'ct_dn'],[4.9,'ct_bam','我回來了——！'],[5.7,'ask','……請問你是哪位？'],[6.7,'win','騙你的啦，好想你！']],
 au:(v)=>at(v,1.3,4.3)?{z:1,sy:.9}:0,
 g(L0,v,[a,b]){const L=sh(L0,v,4.9),n=v<1.3?0:Math.min(6,(v-1.3)/.5),d=(n%1),nt=at(v,1.3,4.3)&&(n|0)%2==1;if(nt){L.box(0,0,76,58,1);star(L,v,16,0)}if(at(v,1.3,4.3)){const x=Math.round(-6+d*88),y=Math.round(22-Math.sin(d*3.14)*14);nt?(ctCirc(L,x,y,5,0,0),L.box(x,y-3,5,6,1)):(ctCirc(L,x,y,5,1,0),[0,1,2,3,4,5,6,7].forEach(i=>ctStar(L,x+Math.cos(i*.785)*8,y+Math.sin(i*.785)*8)))}
  UP(L,v,a);const bx=v<4.9?38:mv(v,38,CF,[4.9,5.2,50,CF,8]).x,by=v<4.9?CF:mv(v,38,CF,[4.9,5.2,50,CF,8]).y-(v>6.7?J(v,6,3):0);ctP(L,b,bx,by,{f:1,z:at(v,2.9,4.3)&&(v*1.5%1)<.6});
  if(v>2.3){const e=hdAt(b.k),k=Math.min(1,(v-2.3)/1.2),X=bx+cw_(b)/2-e.x;I(L,'l_fc_beard',X,by-ch_(b)+e.e+6+7*k,{sy:k*1.5})}if(at(v,2.3,4.9))ctIt(L,v<3.3?'l_sprout':'l_plant',20,CF);
  if(v>4.4){const q=ctU(v,4.4,4.9)**2;const x=22,y=-10+(CF+10)*q-(v>6.7?J(v,6,3):0);ctP(L,a,x,y,{f:0,sy:ctSq(v,.5,4.9),r:0});ctIt(L,'dc_star',x-12,y-10);if(at(v,5.7,6.6)){qu(L,x,y-ch_(a)-3)}puff(L,v,4.9,22)}if(v>6.7)for(let i=0;i<3;i++)hrt(L,v,36,34,i);ctFin(L0,v-6.7)}},
{c:4.85,s:8.2,e:()=>[[52,CF,1],[24,CF,0]],q:[[.5,'step','快快快，搬翹翹板！'],[1.5,'ct_boing','換你飛！'],[2.3,'ct_boing','換我飛！'],[3,'ct_boing'],[3.6,'ct_boing','停不下來了！'],[4.1,'ct_boing'],[4.9,'mb_low','……有東西要掉下來'],[5.4,'ct_bam','胖胖豬——！！'],[5.5,'ct_up'],[6.6,'ct_bonk'],[6.9,'win','坐在豬豬上最穩']],
 au:(v)=>at(v,5.4,5.8)?{dy:-Math.sin(ctU(v,5.4,5.8)*3.14)*9}:0,
 g(L0,v,[a,b]){const L=sh(L0,v,5.4),T=[1.5,2.3,3,3.6,4.1],PX=38,sl=ezz((v-.5)/.5),W=25;let n=T.filter(t=>v>=t).length,til=n?(n%2?1:-1)*-1:1;// 1：右邊低
  const t0=T[n-1]||0,tb=n?(v<5.4?(n%2?-1:1):-1):1,pv=n?-tb:1,w=v>=5.4?-1:n?pv+(tb-pv)*ctU(v,t0,t0+.1):1,py=CF-7,yl=x=>py+(x-PX)/W*6*w,dx=(1-sl)*70;
  UP(L,v,a);if(v>.5){for(let i=0;i<7;i++)B(L,PX+dx-i,CF-7+i,i*2+1,1);L.line(PX+dx-W,yl(PX-W),PX+dx+W,yl(PX+W));L.line(PX+dx-W,yl(PX-W)+1,PX+dx+W,yl(PX+W)+1)}
  const A0=v<1.5;if(v<5.4){// a 在左、b 在右，輪流飛
   const air=(t,t2,hh)=>{const q=ctU(v,t,t2);return Math.sin(q*3.14)*hh};let ya,yb,xb=v<1?mv(v,38,CF,[.9,1.2,PX+W-5,yl(PX+W-5),8]).x:PX+W-5;
   if(A0){yb=v<1.2?mv(v,38,CF,[.9,1.2,PX+W-5,yl(PX+W-5),8]).y:yl(PX+W-5);if(v>1)ctP(L,a,PX-W+5,-20+(yl(PX-W+5)+20)*ctU(v,1,1.5)**2,{f:0})}
   else{const nx=T[n]||5.4,bAir=n%2==1,h=[60,56,46,36,70][n-1];ya=yl(PX-W+5)-(bAir?0:air(t0,nx,h));yb=yl(PX+W-5)-(bAir?air(t0,nx,h):0);if(n==5){yb=yl(PX+W-5)-(v<4.7?air(4.1,4.7,40):0)}ctP(L,a,PX-W+5,ya,{f:0,r:!bAir&&n<5?ctU(v,t0,nx)*6.283:0})}
   if(v>.9||v<.5)ctP(L,b,v<.9?38:xb,v<.9?CF:yb,{f:1,r:n%2==1&&n<5?-ctU(v,t0,T[n]||5.4)*6.283:0});else ctP(L,b,38+(sl)*0,CF-J(v,12,3),{f:0});
   if(v>4.9){const r=3+(v-4.9)*16;for(let i=0;i<40;i++)L.dot(Math.round(PX-W+5+Math.cos(i*.157)*r),Math.round(CF+2+Math.sin(i*.157)*2));ex(L,13,26);ex(L,63,26);I(L,'pig2',PX-W+5,-10+50*((v-4.9)/.5)**2,{sx:2.2,sy:2.2})}return}
  const pg=mv(v,13,CF-2,[5.5,6.1,38,CF,6]),S=2.4;if(v<6.1)I(L,'pig2',pg.x,pg.y,{sx:S,sy:S*ctSq(v,.3,5.4)});else I(L,'pig2',38,CF,{sx:S,sy:S*ctSq(v,.25,6.6)*(1+.03*Math.sin(v*5))});
  const e=ctU(v,5.4,5.8),q=ctU(v,6.15,6.6),h=SP.pig2.length*S,Y=CF-h+2;if(e<1){ctP(L,a,30+e*14,yl(13)-e*90,{r:e*9});ctP(L,b,58,yl(58)-e*90,{f:1,r:-e*9})}else if(q>0){const z=v>6.9?J(v,6,2):0,g=ctU(v,7.5,8.2)*0;ctP(L,b,28,-30+(Y+30)*q*q-z,{f:0});ctP(L,a,48,-30+(Y+30)*q*q-z,{f:1})}puff(L,v,5.4,13,CF,1.3);ctFin(L0,v-6.9)}},
{c:4.85,s:8,e:()=>[[22,CF,0],[56,CF,1]],q:[[.8,0,'……'],[1.3,'ct_whirl','那是鳥嗎？'],[2.3,'ct_whirl','是飛機嗎？'],[3.3,'ct_up','都不是，是——'],[3.9,'ct_bam','……撞到你的螢幕了'],[4.8,'ct_creak','吱————'],[5.6,'ct_creak'],[6.5,'ct_thump'],[6.9,'win','記得擦螢幕喔']],
 au:(v)=>at(v,1.3,3.3)?{f:v<2.3?(v<1.8?1:0):(v<2.8?0:1)}:0,
 g(L0,v,[a,b]){const L=sh(L0,v,3.9);UP(L,v,a);ctP(L,b,v<6.9?mv(v,38,CF,[1,1.3,56,CF,4]).x:56,CF-(v>6.9?J(v,6,3):0),{f:v>1&&v<1.8?1:v<2.8?0:1});
  const hero=(x,y,d,s)=>{for(let i=0;i<7;i++){const w=Math.sin(v*18+i*.7)*2;B(L,x-d*(ch_(a)*s*.2+i*2),y-ch_(a)*s*.55+w-2*s,2,5*s+i*.5,i%2?.5:1)}ctP(L,a,x,y,{f:d<0,r:d*1.1,sx:s,sy:s});for(let i=0;i<3;i++)L.line(x-d*(20+i*3),y-8-i*5,x-d*(30+i*3),y-8-i*5,.6)};
  if(at(v,1.3,2.2))hero(-16+(v-1.3)*125,34-Math.sin((v-1.3)*3.5)*6,1,.8);if(at(v,2.3,3.1))hero(94-(v-2.3)*145,28,-1,1.15);
  if(at(v,3.3,3.9)){const q=ctU(v,3.3,3.9);ctP(L,a,38,34+ch_(a)*.3*q,{sx:.2+1.2*q,sy:.2+1.2*q,r:q*6.283})}
  if(at(v,3.9,6.5)){const S=Math.min(2.7,70/cw_(a),62/ch_(a)),sl=ctU(v,4.8,6.5)**1.6,H=ch_(a)*S,y=40+H/2+sl*70;for(const[g,l]of[[.3,30],[1.2,34],[2.2,28],[3.4,32],[4.3,30],[5.4,33]]){const m=.35;L.line(38,34,38+Math.cos(g)*l*m,34+Math.sin(g+.2)*l*m);L.line(38+Math.cos(g)*l*m,34+Math.sin(g+.2)*l*m,38+Math.cos(g)*l*1.3,34+Math.sin(g)*l*1.2)}if(sl>0)for(const s of[-1,0,1])for(let j=34;j<y-H*.6;j++)if(j%3)L.box(Math.round(38+s*H*.22),j,2,1,.5);ctP(L,a,38,y,{sx:S*1.08*ctSq(v,-.1,3.9),sy:S*(1-.1*ctU(v,3.9,4))});}
  if(v>6.1){const q=ctU(v,6.1,6.5),h=v>6.9?J(v,6,3):0;if(v>=6.5)ctP(L,a,22,CF-h,{sy:ctSq(v,.4,6.5)});ctIt(L,'l_h6_towel',mv(v,56,CF-24,[7,7.3,40,24]).x+Math.sin(v*9)*5,mv(v,56,-5,[7,7.3,40,24]).y)}ctFin(L0,v-6.9)}},
{c:4.85,s:7.6,e:()=>[[38,CF,0],[18,CF,0]],q:[[.6,'ctm_e1','球要來了！準備！'],[1.9,'ct_bam','鏘——！！'],[2.1,'ct_up','打得好遠！！'],[2.9,'ct_ding'],[3.1,'loot','全壘打！！！'],[4.2,0,'……等一下'],[4.7,'ct_dn'],[5.1,'ct_bonk','原來是高飛球'],[5.7,'win','被球自己接殺，出局！']],
 au:(v)=>at(v,3.1,4.2)?{dy:-J(v,10,6)}:0,
 g(L0,v,[a,b]){const L=sh(L0,v,1.9);UP(L,v,a);const run=at(v,3.1,4.2),B2=mv(v,38,CF,[.6,1,18,CF,4]),bx=run?18+Math.sin((v-3.1)*5.7)*0+J(v-3.1,2.856,40):B2.x,h=run?J(v,14,4):0;
  if(v<5.1||v>5.7)ctP(L,b,v>4.2&&v<5.1?18:v>=5.1?18:bx,(v>5.7?CF-J(v,6,3):B2.y-h),{f:run&&v>3.65?1:0,z:run});else ctP(L,b,18,CF,{sy:ctSq(v,.5,5.1),z:1});
  if(at(v,.9,3.1)){const s=v<1.8?-2.1+Math.sin(v*12)*.12:-2.1+ctU(v,1.8,1.95)*3.4,x=18+cw_(b)*.35,y=CF-ch_(b)*.45;I(L,'l_bat',x+Math.cos(s)*12,y+Math.sin(s)*12+9,{r:s+.785,sx:1.6,sy:1.6})}
  if(at(v,1.4,1.9)){const q=ctU(v,1.4,1.9);ctP(L,a,66-34*q,-14+(CF-ch_(b)*.4+ch_(a)/2+14)*q,{r:q*14,sx:.8,sy:.8})}if(at(v,1.9,2.9)){const q=ctU(v,1.9,2.8),k=Math.max(.12,.9*(1-q));ctP(L,a,32+34*q,42-32*q+ch_(a)*k/2,{r:q*30,sx:k,sy:k});for(let i=0;i<5;i++)ctStar(L,32+i*3,40+i%2*6,v<2.15?2:0)}if(at(v,2.8,3.3))ctStar(L,66,10,(v*12|0)%3);
  if(run){for(let i=0;i<3;i++){const t=(v*1.4+i*.33)%1,x=[14,40,62][i],y=[18,12,22][i];for(let g=0;g<8;g++)L.line(x+Math.cos(g*.785)*t*7,y+Math.sin(g*.785)*t*7,x+Math.cos(g*.785)*t*10,y+Math.sin(g*.785)*t*10,1-t*.5)}}
  if(v>4.6){const q=ctU(v,4.7,5.1),T=hd(b)+hdOfK(b)+1,p=mv(v,18,T,[5.1,5.5,42,CF,12,1]);if(q<1){ctP(L,a,18,-10+(T+10)*q*q,{r:q*9})}else pt(L,a,{...p,y:p.y-(v>5.7?J(v,6,3):0)},{f:1});if(at(v,4.2,5.1)){const r=2+(v-4.2)*9;for(let i=0;i<30;i++)L.dot(Math.round(18+Math.cos(i*.21)*r),Math.round(CF+2+Math.sin(i*.21)*2))}}if(at(v,5.1,5.8))ctDiz(L,18,hd(b)-1,v);if(v>5.7)ctIt(L,'dc_star',58,CF-J(v,5,6));ctFin(L0,v-5.7)}},
{c:4.85,s:8.2,e:()=>[[18,CF,0],[60,CF,1]],q:[[.5,'ct_dn'],[.8,'ct_thump','鑽進地底了！！'],[1.4,'ct_pop','我在這裡～'],[2,'ct_pop','在這裡～'],[2.5,'ctm_e1','打地鼠開始！'],[2.9,'ct_bonk','沒打到'],[3.5,'ct_bonk','又沒打到'],[4,'ct_bonk'],[4.5,'ask','……怎麼三個洞都有？！'],[5.4,'ct_boing','後面！！'],[6.1,'ct_bam'],[6.5,'win','換你當地鼠！']],
 g(L0,v,[a,b]){const L=sh(L0,v,.8,2.9,3.5,4,6.1),H=[14,38,62],U=cl(L,(x,y)=>y<CF-1),W=Math.min(10,cw_(a)/2+1),hole=i=>{for(let j=-3;j<=3;j++){const w=Math.sqrt(1-(j/3.6)**2)*W;B(L,H[i]-w,CF+j,w*2,1,1)}for(const s of[-1,1])B(L,H[i]+s*W-2,CF-2,4,2,.5)};UP(L,v,a);
  if(at(v,.5,.8)){const q=ctU(v,.5,.8);ctP(L,a,14,-10+(CF+ch_(a)*.6+10)*q*q,{r:3.14})}for(let i=0;i<3;i++)if(v>[.8,2,1.4][i])hole(i);if(at(v,.8,1.1))dust(L,v,14);
  const pop=(i,t,d,o=a)=>{const q=Math.min(ezz((v-t)/.12),1-ezz((v-t-d)/.1));if(v>t&&q>0)ctP(U,o,H[i],CF+ch_(a)*(1-q*.85),{f:i>1?1:0});};pop(2,1.4,.45);pop(1,2,.45);pop(0,2.6,.2);pop(2,3.2,.2);pop(0,3.75,.17);if(at(v,4.5,5.4)){for(const i of[0,1,2])pop(i,4.5,.8)}
  const P=mv(v,38,CF,[1.2,1.35,38,CF,3],[2.1,2.3,26,CF,6],[3.1,3.35,50,CF,6],[3.65,3.85,26,CF,6],[4.2,4.4,26,CF],[5.4,6.1,38,CF+12,48,2]),hm=at(v,2.3,5.4),hi=[2.9,3.5,4].reduce((m,t)=>Math.max(m,v>t-.12&&v<t+.15?1:0),0),fd=at(v,3.1,3.6)?1:-1,tgt=at(v,3.1,3.6)?62:14;
  if(v<6.1)pt(L,b,P,{f:at(v,4.5,5.4)?(v*5|0)%2:v<1.9?0:fd<0?1:0});else{for(const s of[-1,1])L.line(38+s*3,CF,38+s*3+Math.sin(v*14+s)*3,CF-9);ctP(U,b,38,CF+ch_(b)*.5+Math.sin(v*14)*1.5,{r:3.14});}
  if(hm){const x=hi?tgt:P.x+fd*12,y=hi?CF:hd(b)+4;I(L,'l_hammer',x,y+(hi?0:3),{sx:1.6,sy:1.6,r:hi?fd*1.2:fd*.3})}for(const[t,x]of[[2.9,14],[3.5,62],[4,14]])if(at(v,t,t+.25))for(let i=0;i<6;i++)L.line(x+Math.cos(i*.63+3.14)*9,CF-4+Math.sin(i*.63+3.14)*9,x+Math.cos(i*.63+3.14)*14,CF-4+Math.sin(i*.63+3.14)*14);if(at(v,4.5,5.4))ex(L,P.x,hd(b)-3);
  if(v>5.35){const q=mv(v,14,CF+10,[5.5,5.9,14,CF,20]),h=v>6.5?J(v,6,4):0;pt(v<5.9?U:L,a,{...q,x:q.x+4,y:q.y-h},{f:0});if(v>6.3)I(L,'l_hammer',30,CF-10-h,{sx:1.5,sy:1.5,r:.4})}ctFin(L0,v-6.5)}}];

/* ---------- 一家人：前兩隻 a、b 是爸媽，後面 k 是寶寶（一隻或兩隻） ---------- */
const KX=k=>j=>k.length>1?(j?7:-7):0,
 fE=(x,X)=>([a,b,...k])=>[[x,CF,0],[X,CF,1],...k.map((o,j)=>[38+KX(k)(j),CF,j])],
 stand=(L,v,k,h=3,z={})=>k.forEach((o,j)=>ctP(L,o,38+KX(k)(j),CF-J(v+j*.2,8,h),{f:j,...z}));
/* 跳大繩：第 5.35 秒繩子甩到停不下來 */
const RA=a=>Math.max(9,cw_(a)/2+1),RB=b=>76-Math.max(9,cw_(b)/2+1),
 rope=(L,x0,x1,c,v=1,hy=CF-9,tp=34)=>{const m=c>0?c*(CF-hy):c*tp;let p;for(let q=0;q<=24;q++){const w=q/24,s=[x0+(x1-x0)*w,hy+Math.min(CF-hy,m*4*w*(1-w)*1.02)];if(p)L.line(p[0],p[1],s[0],s[1],v);p=s}},
 fast=(L,v,a,b,k)=>{const ph=v*4.3,s=Math.sin(v*40)*1.2,x0=RA(a)+cw_(a)/2-2,x1=RB(b)-cw_(b)/2+2;for(let j=0;j<5;j++)rope(L,x0,x1,Math.cos(ph*6.283-j*.55),j?.5:1);ctP(L,a,RA(a)+s,CF);ctP(L,b,RB(b)-s,CF,{f:1});k.forEach((o,j)=>ctP(L,o,38+KX(k)(j),CF-J(v,17,7),{f:j}))},
 RE=([a,b,...k])=>[[RA(a),CF,0],[RB(b),CF,1],...k.map((o,j)=>[38+KX(k)(j),CF,j])],
 snake=(L,v,x,y,d,n=34,am=4,z=0)=>{for(let i=n;i>=0;i--){const X=x-d*i*1.1,Y=y-2+Math.sin(i*.45-v*14)*am*Math.min(1,i/6+.3);B(L,X,Y,2,3,1);if(i%4<2)L.dot(Math.round(X),Math.round(Y)+1,0)}B(L,x-3,y-7,8,7,1);B(L,x-2,y-6,6,5,0);z?[-1,3].forEach(q=>B(L,x+q,y-5,1,1)):[-1,3].forEach(q=>B(L,x+q,y-5,1,2));L.line(x+1,y-2,x+(d>0?6:-4),y-2);if((v*5|0)%2&&!z){L.line(x+d*5,y-2,x+d*8,y-2);L.dot(Math.round(x+d*9),Math.round(y-3));L.dot(Math.round(x+d*9),Math.round(y-1))}};
X.rope=[
{c:5.35,s:8,e:([a,b,...k])=>[[24,CF,0],[52,CF,1],...k.map((o,j)=>[38+KX(k)(j),CF,j])],q:[[.3,'ct_whirl','繩子變成螺旋槳了！！'],[1,'ct_up','飛起來了！！'],[1.9,'ctm_e3','寶寶機長：歡迎搭乘'],[3.3,0,'寶寶機長：請繫好安全帶'],[4.4,'ct_creak','……咦，誰會降落？'],[5.1,'ct_dn','沒有人會——！！'],[5.8,'ct_bam'],[6.5,'win','平安抵達，請給好評']],
 au:(v,i)=>at(v,.6,5.8)?{sy:1.06}:at(v,5.8,6.2)?{dy:-Math.sin(ctU(v,5.8,6.2)*3.14)*9}:0,
 g(L0,v,[a,b,...k]){const L=sh(L0,v,5.8);if(v<.3)return fast(L,v,a,b,k);const up=ezz((v-1)/.9)*(1-ctU(v,5.1,5.8)**2),in_=ezz((v-.3)/.5),y=CF-up*13+(at(v,1.9,5.1)?Math.sin(v*3)*2:0),t=at(v,4.3,5.3)?Math.sin(v*17)*.16:0,hm=Math.max(ch_(a),ch_(b)),ry=Math.max(7,y-hm-7),xa=RA(a)+(24-RA(a))*in_,xb=RB(b)+(52-RB(b))*in_;
  if(up>.05){for(let i=0;i<5;i++){const X=((i*23-v*30*(up))%96+96)%96-10;L.sp(i%2?'ct_cl1':'ct_cl2',Math.round(X),[50,6,62,30,20][i],{v:.5})}}
  if(v<5.8){L.line(38,ry,38,y-8);for(let j=0;j<4;j++){const w=Math.abs(Math.cos(v*(v>4.4&&v<5.3?9:31)+j*.5))*34;L.line(38-w,ry+j%2,38+w,ry-j%2,j?.5:1)}B(L,36,ry-2,5,3)}
  const sq=ctSq(v,.5,5.8,6),dz=at(v,5.8,6.4);ctP(L,a,xa,y,{r:t,sy:sq,z:dz});ctP(L,b,xb,y,{f:1,r:t,sy:sq,z:dz});k.forEach((o,j)=>{const x=38+KX(k)(j),Y=v<5.8?y-2:CF-J(v,8,v>6.5?4:0);ctP(L,o,x,Y,{f:j,sy:ctSq(v,.4,5.9)});if(v>1.7&&!j)ctIt(L,'l_pilot',x,Y-ch_(o)+hdOfK(o)+4)});
  if(at(v,4.4,5.8)){swt(L,v,xa,y-hm);swt(L,v,xb,y-hm)}puff(L,v,5.8,38,CF,1.5);if(at(v,5.8,6.5)){L.line(10,CF-1,66,CF-2);ctDiz(L,24,hd(a),v);ctDiz(L,52,hd(b),v)}ctFin(L0,v-6.5)}},
{c:5.35,s:8,e:RE,q:[[.7,'ct_snap','繩子：夠、了、沒！'],[1.5,'ask','……繩子會說話？'],[2.2,'mb_low','那不是繩子，是蛇！！'],[2.9,'ctm_e1','快跑！！！'],[5,'v_boo','寶寶：摸摸頭'],[5.7,'ct_ding','蛇：……好舒服'],[6.4,'win','蛇：那再跳一次吧']],
 au:(v)=>at(v,2.2,3)?{dy:-J(v,8,6)}:0,
 g(L,v,[a,b,...k]){if(v<.7)return fast(L,v,a,b,k);const xa=RA(a),xb=RB(b);
  if(v<2.9){const q=ezz((v-2.1)/.3);ctP(L,a,xa,CF-(v>2.2?J(v,16,5):0));ctP(L,b,xb,CF-(v>2.2?J(v+.1,16,5):0),{f:1});stand(L,v,k,v>2.2?5:0);if(v<2.2){const x0=xa+cw_(a)/2;snake(L,v*.1,xb-cw_(b)/2-6,CF-1,1,Math.round((xb-cw_(b)/2-6-x0)/1.1),1.2,v<1.3);if(v<1.5)ctDiz(L,xb-cw_(b)/2-5,CF-9,v);else{qu(L,xa,hd(a)-3);qu(L,xb,hd(b)-3)}}else snake(L,v,46,CF-8*q,-1,26,3);return}
  if(v<4.9){const t=v-2.9,R=t<1,x0=R?t*125:92-(t-1)*165,d=R?1:-1;[a,b,...k].forEach((o,i)=>{const X=(R?-10+x0+38-i*13:x0-10+i*13+24);if(R&&v<3.05&&i<0)return;ctP(L,o,X,CF-J(v+i*.13,17,5),{f:d<0?1:0});if(i<2)swt(L,v,X,CF-ch_(o)-2)});snake(L,v,R?x0-38:x0+62,CF,d,34,4);return}
  const e=ezz((v-4.9)/.4),hp=v>6.4?J(v,6,3):0;ctP(L,a,xa-20*(1-e),CF-hp,{f:0});ctP(L,b,xb+20*(1-e),CF-hp,{f:1});const sx=54+30*(1-e);
  if(v<6.4){k.forEach((o,j)=>ctP(L,o,(k.length>1?31:36)-j*(-0)+(j?-9:0)+(j?0:3)+1,CF-(j?0:J(v,7,v>5?2:0)),{f:0}));snake(L,v>5.3?v*.25:v,sx-4,CF-(J(v,3,1)),-1,18,3,v>5.6);if(v>5.3)for(let i=0;i<2;i++)hrt(L,v,sx-4,CF-10,i)}
  else{const c=-Math.cos(v*6);if(c<.2)rope(L,xa+cw_(a)/2-2,xb-cw_(b)/2+2,c);stand(L,v,k,7);if(c>=.2)rope(L,xa+cw_(a)/2-2,xb-cw_(b)/2+2,c);const Y=c>0?CF-9+c*8:CF-9+c*34;B(L,35,Y-3,7,6);B(L,36,Y-2,5,4,0);L.dot(37,Math.round(Y-1));L.dot(39,Math.round(Y-1))}ctFin(L,v-6.4)}},
{c:5.35,s:8.2,e:RE,q:[[.5,'ct_creak','甩太用力，地板挖出洞了'],[1.5,'mb_low','……什麼聲音？'],[2.2,'ct_up','溫泉噴出來了！！'],[3.2,'ct_spl'],[3.5,'ctm_heart','全家一起泡～'],[5,0,'有東西漂過來了…'],[6,'bad','……那是便便！！'],[6.3,'ct_spl'],[6.7,'win','快逃啊！！']],
 au:(v)=>at(v,3.4,6.3)?{dy:7}:at(v,2.2,3)?{dy:-J(v,9,6)}:0,
 g(L0,v,[a,b,...k]){const L=sh(L0,v,.5,2.2,2.5),xa=RA(a),xb=RB(b),n=ezz((v-.3)/1),W=28*n,pool=()=>{for(let j=-3;j<=7;j++){const w=Math.sqrt(1-((j-1)/6.5)**2)*W;B(L,38-w,CF+j,w*2,1,v>2.6?(j<-1||j>6?1:(j+(v*5|0))%3?0:.35):1)}for(let i=0;i<10;i++){const g=i/9*3.14;ctCirc(L,Math.round(38-Math.cos(g)*(W+1)),Math.round(CF+1+Math.sin(g)*6),2,1,.35)}};
  if(v<1.3){dust(L,v,38,26);if(v<.5)return fast(L,v,a,b,k);pool();ctP(L,a,xa,CF);ctP(L,b,xb,CF,{f:1});for(let j=0;j<4;j++)rope(L,xa+5,xb-5,Math.cos(v*27-j*.5),.5);stand(L,v,k,12);return}
  const T=6.3;if(v<3.3){pool();ctP(L,a,xa,CF-(v>2.2?J(v,12,3):0));ctP(L,b,xb,CF-(v>2.2?J(v,12,3):0),{f:1});const g=ctU(v,2.2,2.4)*(1-ctU(v,3,3.3)),H=44*g;if(g>0){for(let y=CF-H;y<CF;y++)for(let x=-6;x<=6;x++)L.dot(Math.round(38+x+Math.sin(y*.4+v*20)),Math.round(y),(x*3+y+(v*50|0))%5<2?1:Math.abs(x)>4?1:0);for(let i=0;i<16;i++){const q=(v*2+i*.06)%1,s=i%2?1:-1;B(L,38+s*(4+q*26),CF-H-Math.sin(q*3.14)*7+q*22,2,2)}}k.forEach((o,j)=>ctP(L,o,38+KX(k)(j),CF-H-(g>0?Math.sin(v*16)*2:0)+(v<2.2?0:0),{f:j,r:g>0?Math.sin(v*9+j)*.3:0}));if(at(v,1.5,2.2)){for(const x of[xa,xb])qu(L,x,30);for(let i=0;i<4;i++)B(L,32+i*4,CF-3-(v*14+i*3|0)%6,2,2)}return}
  const U=cl(L,(x,y)=>y<CF+1),out=v>T,sk=(o)=>ch_(o)*.3;
  if(!out){pool();const M=[[a,20,0],[b,56,1],...k.map((o,j)=>[o,38+KX(k)(j),j])];for(const[o,x,f]of M){const q=ctU(v,3.3,3.6),Y=CF+1+sk(o)*q-Math.sin(q*3.14)*10+Math.sin(v*2+x)*.7;ctP(U,o,x,Y,{f:v>5.9?(x<38?0:1):f,z:at(v,3.7,5)});if(v>3.6&&v<6)ctIt(U,'l_h6_towel',x,Y-ch_(o)+hdOfK(o))}for(let i=0;i<6;i++){const q=(v*.5+i*.17)%1;for(let j=0;j<4;j++)L.dot(Math.round(12+i*10+Math.sin(q*9+j*.8)*2),Math.round(40-q*26-j),.6)}
   if(v>4.8){const x=82-(v-4.8)*26;I(L,'poo',Math.max(48,x),CF+2+Math.sin(v*5),{sx:1.5,sy:1.5})}if(v>6)for(const x of[20,56])ex(L,x,26);return}
  pool();const q=ctU(v,T,T+.45);I(L,'poo',48-10*ezz((v-6.5)/.5),CF+2+Math.sin(v*5),{sx:1.5,sy:1.5});for(let i=0;i<14;i++)if(v<T+.5)B(L,38+(i-7)*(v-T)*36,CF-Math.sin((v-T)*6.3)*(14+i%4*6),2,2);const s=Math.sin(q*3.14)*26;ctP(L,a,20+(xa-20)*q,CF-s-(q==1?J(v,14,3):0),{f:0});ctP(L,b,56+(xb-56)*q,CF-s-(q==1?J(v,14,3):0),{f:1});k.forEach((o,j)=>{const t=j&&k.length>1?[xb,b]:[xa,a],Y=hd(t[1])+hdOfK(t[1])+1,z=ezz((v-7.9)/.3);ctP(L,o,38+KX(k)(j)+(t[0]-38-KX(k)(j))*q*(1-z),CF+(Y-CF)*q*(1-z)-s*.5,{f:j})});ctFin(L0,v-6.7)}},
{c:5.35,s:8,e:([a,b,...k])=>[[26,CF,0],[50,CF,1],...k.map((o,j)=>[j?68:8,CF,j])],q:[[.5,'turn','換爸爸媽媽跳！'],[1.4,'jump'],[1.9,'jump'],[2.35,'jump','寶寶越甩越快！'],[2.75,'jump'],[3.1,'jump'],[3.4,'jump','等、等一下…'],[3.65,'jump'],[3.9,'jump','腰…腰不行了…'],[4.5,'ct_bam','倒了。'],[5.1,0,'寶寶：……'],[5.8,'no','寶寶：才 8 下耶'],[6.4,'win','明天繼續練！']],
 au:(v,i)=>at(v,4.6,6)?{sy:.94}:0,
 g(L0,v,[a,b,...k]){const L=sh(L0,v,4.5);if(v<.4)return fast(L,v,a,b,k);const Jt=[1.4,1.9,2.35,2.75,3.1,3.4,3.65,3.9,4.15],e=ezz((v-.4)/.6),xa=RA(a)+(26-RA(a))*e,xb=RB(b)+(50-RB(b))*e,kk=k.length>1?k:[k[0]];
  kk.forEach((o,j)=>ctP(L,o,38+KX(k)(j)+((j?68:8)-38-KX(k)(j))*e,CF-(v>6.4?J(v,7,4):Math.sin(e*3.14)*18+J(v,at(v,1,4.5)?10:0,2)),{f:j}));if(kk.length<2&&e>=1){B(L,67,CF-16,3,16);B(L,65,CF-18,7,3)}
  let i=0;while(i<Jt.length-1&&v>=Jt[i+1])i++;const ph=v<1.4?-(1.4-v)/.5:i+Math.min(1,(v-Jt[i])/((Jt[i+1]||4.5)-Jt[i])),c=Math.cos(ph*6.283),bk=Math.sin(ph*6.283)<0,hp=CF-Math.max(6,ch_(kk[0])*.5),on=at(v,1,4.5),x0=8+cw_(kk[0])/2-2,x1=kk[1]?68-cw_(kk[1])/2+2:67;if(on&&bk)rope(L,x0,x1,c,c<.5?.5:1,hp,42);
  const jp=Math.max(...Jt.map((t,n)=>{const q=v-t+.17;return q>0&&q<.38?Math.sin(q/.38*3.14)*(9-n*.6):0})),f=ctU(v,4.35,4.55),tr=Math.max(0,(v-2.3)/2);for(const[o,x,s]of[[a,xa,0],[b,xb,1]]){ctP(L,o,x+(f?0:Math.sin(v*30)*tr*.6),CF-(f?0:jp),{f:s,sy:f?1-.62*f:1-(jp<1?.12*tr:0),sx:1+.45*f,z:v>3.4});if(at(v,2.6,4.5))swt(L,v,x,hd(o)-1);if(v>4.6)ctDiz(L,x,CF-ch_(o)*.38-3,v)}
  if(on&&!bk)rope(L,x0,x1,c,1,hp,42);if(v>=4.5)rope(L,x0,x1,1,1,hp);if(at(v,5,5.8))for(let i=0;i<=(v*4|0)%3;i++)B(L,4+i*4,CF-ch_(kk[0])-6,2,2);for(let q=0;q<Math.min(8,Jt.filter(t=>v>t).length);q++)ctStar(L,17+q*6,9,1);ctFin(L0,v-6.4)}},
{c:5.35,s:7.8,e:([a,b,...k])=>[[38-cw_(a)/2,CF,0],[38+cw_(b)/2,CF,1],...k.map((o,j)=>[38+KX(k)(j),CF-Math.min(ch_(a)-hdOfK(a),ch_(b)-hdOfK(b))+1,j])],q:[[.6,0,'……聞起來好香？'],[1.3,'en_chomp','繩子是麵條！！'],[1.9,'en_slurp','吸～～～'],[2.4,'en_slurp','簌簌簌簌——'],[2.9,'en_slurp'],[3.3,'en_slurp','寶寶：等一下，我在中間！'],[3.9,'ct_pop','啾！'],[4.6,'find','……親到了'],[5.5,'ct_bonk'],[6,'win','寶寶：我也要吃麵！']],
 au:(v)=>at(v,3.9,5)?{dy:-J(v,8,4)}:0,
 g(L,v,[a,b,...k]){if(v<.5)return fast(L,v,a,b,k);const q=ezz((v-1.9)/2),wa=cw_(a)/2,wb=cw_(b)/2,xa=RA(a)+(38-wa-RA(a))*q,xb=RB(b)+(38+wb-RB(b))*q,top=Math.min(ch_(a)-hdOfK(a),ch_(b)-hdOfK(b))-1,pp=ctU(v,3.5,4),sl=at(v,1.9,3.9)?Math.sin(v*40)*.06:0,hy=CF-Math.min(ch_(a),ch_(b))*.38,hp=v>6?J(v,6,2):0;
  const x0=xa+wa-2,x1=xb-wb+2;if(x1-x0>1){let p;for(let i=0;i<=24;i++){const w=i/24,s=[x0+(x1-x0)*w,hy+4*w*(1-w)*(CF-hy-1)*(1-q*.8)+Math.sin(w*30+v*(v>1.9?30:0))*(v>1.9?1.5:0)];if(p){L.line(p[0],p[1],s[0],s[1]);L.line(p[0],p[1]+2,s[0],s[1]+2,.6)}p=s}}
  ctP(L,a,xa,CF-hp,{f:0,sx:1+sl,sy:1-sl,z:v>3.8&&v<5.5});ctP(L,b,xb,CF-hp,{f:1,sx:1+sl,sy:1-sl,z:v>3.8&&v<5.5});
  k.forEach((o,j)=>ctP(L,o,38+KX(k)(j)*(1-.3*ctU(v,3,3.5)),CF-top*pp-Math.sin(pp*3.14)*14-hp,{f:v<3.5?(v*(v>2?5:1.5)|0)%2:j,sx:v<3.5?1-.3*ctU(v,2.9,3.5):1,sy:v<3.5?1+.15*ctU(v,2.9,3.5):ctSq(v,.3,5.5)}));
  if(at(v,.6,1.3)){for(const x of[xa,xb])for(let i=0;i<3;i++)L.dot(Math.round(x+8+i*2),Math.round(hy-4-(v*8+i*2)%6));}if(v>3.9&&v<5.4){for(let i=0;i<5;i++)hrt(L,v,18+i*10,34,i);for(const[x,s]of[[38,0]])HT(L,38,Math.max(9,CF-top-ch_(k[0])-10),.3+.06*Math.sin(v*9))}
  if(v>5.1){const t=ctU(v,5.1,5.5),Y=CF-top-ch_(k[0])+hdOfK(k[0])-hp;ctIt(L,'l_sn_ramen',38+(k.length>1?-5:0),-4+(Y+4)*t*t+1)}ctFin(L,v-6)}}];

/* 坐旋轉木馬：第 5.2 秒轉得正快。CR(L,轉到幾度,離心多少,誰坐,高度) 畫整座 */
const AL=11.8,CR=(L,al,sp,P,o={})=>CTA.circle.g(L,o.u??4.9,P,{al,sp,fy:0,np:o.np?1:0}),
 CE=CTA.circle.e;
X.circle=[
{c:5.2,s:8.2,dr:0,e:P=>P.map((o,i)=>[12+i*(52/(P.length-1)),CF,i?1:0]),q:[[.5,'ct_snap','馬……馬跑掉了！！'],[1.3,'en_bell','變成賽馬了！'],[1.9,'ctm_e1','各就各位，衝啊！'],[3.2,0,'誰會贏呢…'],[4.4,0,'等等，後面那是什麼？'],[5.1,'ct_whirl','便便騎烏龜追上來了！！'],[6.1,'ct_snap'],[6.4,'win','冠軍：便便！']],
 au:(v,i)=>at(v,1.3,6.4)?{dy:-J(v+i*.2,10,4)}:0,
 g(L,v,P){if(v<.9){CR(ctSh(L,-Math.round(ctU(v,.5,.9)**2*90)),AL+v*11,1,P,{np:v>.5});if(v<.5)return}
  const n=P.length,run=v>1.7&&v<6.5,fl=78-(v-5.3)*52+0,lane=i=>CF-15+i*(15/(n-1)),lx=i=>{const t=Math.max(0,Math.min(v,6.1)-1.7);return 36+Math.cos(t*1.15+i*6.283/n+1)*23};
  if(v<6.5){for(let i=0;i<8;i++){const x=((i*17-v*(run?90:0))%90+90)%90-6;L.line(x,CF+3,x+6,CF+3,.6);L.line(x+4,CF-26,x+9,CF-26,.35)}}
  const fx=v<5.5?99:Math.max(46,99-(v-5.5)*90);if(fx<80)for(let y=CF-22;y<CF+2;y++)for(let j=0;j<4;j++)L.dot(Math.round(fx)+j,y,(y+j>>1)%2?1:0);
  P.forEach((o,i)=>{const e=ctU(v,.5,1.2),g=run?J(v+i*.17,14,4):0,X0=38+Math.cos(i*1.6)*23,x=v<6.1?X0+(lx(i)-X0)*e:lx(i)+(12+i*(52/(n-1))-lx(i))*ezz((v-6.5)/.5),y=CF+(lane(i)-CF)*e+(v>6.5?(CF-lane(i))*ezz((v-6.5)/.5):0)-g;const hr=v<6.6,S=.8;if(hr){I(L,'mt_horse',x,y,{f:0,r:run?Math.sin(v*14+i)*.1:0})}ctP(L,o,x-1,y-(hr?8:0),{f:v>6.5?(x<38?0:1):0,sx:hr?S:1,sy:hr?S:1,r:0});if(at(v,1,1.7)&&i==0)L.line(6,CF-28,6,CF,.6)});
  if(v>4.3){const x=v<6.4?mv(v,-14,0,[4.3,5,8,0],[5,6.1,64,0,0,0,2]).x:mv(v,64,0,[6.4,6.8,38,0]).x,y=CF+2-(v<6.4?J(v,24,2):J(v,6,4)),S=1.1;if(v<6.8)I(L,'mt_turtle',x,y,{sx:S,sy:S});I(L,'poo',x,y-(v<6.8?8:0)-(v>6.8?12:0),{sx:1.6,sy:1.6});if(v<6.4&&v>5)for(let i=0;i<4;i++)L.line(x-14-i*3,y-4-i*4,x-24-i*3,y-4-i*4);if(v>6.8){B(L,30,CF-10,17,10);B(L,31,CF-9,15,9,0);B(L,38,CF-7,2,5)}if(v>6.5)ctIt(L,'l_troph',x+13,y-8)}ctFin(L,v-6.4)}},
{c:5.2,s:8.2,e:CE,q:[[.5,'ct_whirl','轉太快，時間倒退了…'],[1.3,'ct_pop','大家都變回蛋了！！'],[2.5,0,'快轉回來！快！'],[2.7,'ct_up'],[3.5,'ct_pop','……轉過頭，變老了'],[4.6,'ct_creak','唉呦，我的腰'],[5.5,'ct_ding','再轉回來一點點…'],[6.2,'ct_pop'],[6.5,'win','剛剛好！']],
 au:(v,i)=>at(v,1.3,2)||at(v,3.5,4.2)?{dy:-J(v,9,4)}:0,
 g(L,v,P){const E=['EG_dot','EG_star','EG_heart','EG_wave'],egg=at(v,1.3,3.5),old=at(v,3.5,6.2);
  // 角度：往前、停、倒轉、往前，最後停在原本結束的地方
  const a1=AL+Math.min(v,1.3)*9-Math.max(0,Math.min(v,1.7)-1.3)*3,a2=a1+(v>2.6?-Math.min(v-2.6,.9)*13:0)-Math.max(0,Math.min(v,5.5)-3.5)*.5,A5=AL+11.7-1.2-11.7-1,En=ctAl(99),tgt=En+Math.ceil((A5-En)/6.283)*6.283,al=v<5.5?a2:A5+(tgt-A5)*ezz((v-5.5)/.9),sp=at(v,.0,1.2)?1-.5*ctU(v,.6,1.2):at(v,2.6,3.5)?Math.sin(ctU(v,2.6,3.5)*3.14):0;
  const Q=egg?P.map((o,i)=>({id:'e'+i,k:E[i%4]})):P;CR(L,al,Math.max(0,sp),Q,{u:v});
  const pf=[1.3,3.5,6.2].find(t=>at(v,t,t+.35));P.forEach((o,i)=>{const g=al-En+Math.PI/2+(i-2)*6.283/P.length,x=38+Math.cos(g)*(23+Math.max(0,sp)*5),y=CF-7+Math.sin(g)*5-Math.max(0,sp)*12+Math.sin(v*4.2+i*2)*3;if(pf!=null)ctCirc(L,Math.round(x),Math.round(y-8),Math.max(1,Math.round(9-(v-pf)*22)),1,0);else if(old){const e=hdAt(o.k),f=Math.sin(g)>0?0:1,X=f?x+cw_(o)/2-e.x:x-cw_(o)/2+e.x;if(Math.sin(g)>-.3)ctIt(L,'l_fc_beard',X,y-ch_(o)+e.e+8)}else if(egg&&v<2.6&&(v*3+i|0)%3==0)L.sp('drop' in SP?'drop':'en_q',Math.round(x+7),Math.round(y-15))});ctFin(L,v-6.5)}},
{c:5.2,s:8.4,dr:0,e:P=>P.map((o,i)=>[12+i*(52/(P.length-1)),CF,i>1?1:0]),q:[[.5,'ct_ding','歡迎光臨～'],[.9,'ctm_e4','變成迴轉壽司了！！'],[2.4,'ct_dn','客人要夾了…'],[3,'ct_snap','夾走了！！'],[3.9,0,'客人：……牠在瞪我'],[4.5,'land','客人：放回去好了'],[5.2,'ct_dn','那換這隻…'],[5.8,'ct_snap'],[6.3,'find','客人：太可愛，捨不得吃'],[7,'win','今天也是平安的一天']],
 au:(v)=>0,
 g(L,v,P){if(v<.5){CR(L,AL+v*9,1,P);return}const[a,b,...k]=P,n=P.length,IT=['l_sn_sushi','l_sn_egg','l_sn_maca','l_sn_pudding'],by=CF-7;if(v<.8)puff(L,v,.5,38,40,2);
  B(L,0,by,76,2);B(L,0,by+2,76,7,0);B(L,0,by+8,76,1);for(let i=0;i<10;i++){const x=((i*9-v*14)%90+90)%90-7;L.line(x+3,by+2,x,by+8,.6)}for(const x of[10,38,66]){ctCirc(L,x,8,4,1,.35);L.line(x,0,x,4)}
  const M=n*2*17,pos=i=>((i*17-v*14+20)%M+M)%M-15,frz=(i)=>0;const vt=b,vb=k[0];
  const pick=(o,i,t0,t1,x)=>{if(v<t0||v>t1)return 0;const d=ctU(v,t0,t0+.5),u=ezz((v-t0-.6)/.4)*(1-ezz((v-t1+.5)/.4));return{d,u}};
  const P1=pick(b,2,2.5,5),P2=pick(k[0],4,5.3,7.2),cr={1:P1,2:P2};
  // 夾的時候輸送帶上那隻停在中間
  for(let i=0;i<n*2;i++){const pet=i%2==0?i/2:-1,o=pet>=0?P[pet]:0;let x=pos(i);const pk=pet>0?cr[pet]:0;const hide=pk&&v<8;if(!hide){B(L,x-9,by-2,18,1);B(L,x-7,by-1,14,1);if(o)ctP(L,o,x,by-2,{f:1,sx:.85,sy:.85});else ctIt(L,IT[(i>>1)%4],x,by-2)}}
  for(const q of[1,2]){const c=cr[q];if(!c)continue;const o=P[q],y=by-2-c.u*20,h=ch_(o)*.85,X=38,w=cw_(o)*.42,t=q==1?2.5:5.3,t1=q==1?5:7.2,away=ctU(v,t1-.25,t1),yy=-20+(y-h*.45+20)*c.d-away*50;B(L,X-9,by-2,18,1);ctP(L,o,X+(c.u>0&&q==1?Math.sin(v*36):0),y,{f:q==1?0:1,sx:.85,sy:.85,z:q==2&&c.u>0});const gp=w+(c.d<1||away?5:0);for(const s of[-1,1])for(const e of[0,1])L.line(X+s*gp+e,yy,X+s*(gp+9)+12+e,yy-50);if(q==2&&c.u>.5)for(let i=0;i<3;i++)hrt(L,v,X,y-h,i);if(q==1&&at(v,3.8,4.5))for(const s of[-1,1])L.line(X+s*7,y-h-4,X+s*3,y-h-1)}
  ctFin(L,v-7)}},
{c:5.2,s:8.4,e:P=>P.map((o,i)=>[9+i*11,CF,0]),q:[[.35,'ct_bam','怎麼突然停了！！'],[1.3,0,'旋轉木馬：時間到'],[2,'ask','旋轉木馬：請投幣'],[2.7,'find','寶寶：我有一塊餅乾！'],[3.5,'coin','匡啷！'],[4,'ctm_circle','開動了！'],[4.6,0,'……咦，上面坐的是誰？'],[5.5,'yes','被觀眾搶先坐走了！！'],[6.6,'win','下次要先坐好再投幣']],
 au:(v,i)=>v>3.2&&i<4?{hide:1}:0,
 g(L0,v,P){const L=sh(L0,v,.35),n=P.length,w=(R.ct?.w||[]).slice(0,4),Q=w.length>1?w:[0,1,2].map(i=>({id:'z'+i,k:i%2?'pig2':'baby'})),al=v<.35?AL+v*9:v<4?AL+3.15:AL+3.15-(v-4)*(v<5?4:7)*-1;
  if(v<.35)return CR(L,al,1,P);const C=ctSh(L,0);CR(C,al,0,v>3.2?Q:P,{u:v<4?4:v,np:v<=3.2});
  P.forEach((o,i)=>{const s=i-(n-1)/2,X=9+i*11,A=38+Math.cos(i*1.57)*23,p=mv(v,A,CF-8,[.35,.75,70,30+i*7,6,2],[1,1.5,66-i*3,CF,0,0,2],[2.1,2.6,X,CF,8]),b=i>1,sp=at(v,.75,1);pt(L,o,{...p,y:p.y-(v>4.6?J(v+i*.1,10,v<6.6?4:2):0)},{f:v>2.6?0:1,sx:sp?.45:1,sy:sp?1.2:at(v,1.5,1.9)?.6:1,z:at(v,.75,2)})});
  if(at(v,.75,1))for(let i=0;i<5;i++)L.line(75,10+i*11,69,13+i*11);if(at(v,1.2,3.9)){B(L,30,26,17,14);B(L,31,27,15,12,0);B(L,35,30,7,2);if((v*3|0)%2)L.sp('en_ck',36,33)}
  if(v>2.6&&v<3.5){const q=ctU(v,3,3.5),x0=9+22+3,y0=CF-ch_(P[2])-3;ctIt(L,'cookie',x0+(38-x0)*q,y0+(34-y0)*q-Math.sin(q*3.14)*12)}if(at(v,4.6,6.6))P.slice(0,2).forEach((o,i)=>ex(L,9+i*11,CF-ch_(o)-3));ctFin(L0,v-6.6)}},
{c:5.2,s:8.4,e:CE,q:[[.5,'ct_dn','咦，越轉越慢…'],[1.4,'ct_creak','沒電了嗎？'],[1.9,'ct_creak','打開來看看…'],[2.5,'v_boo','原來是小豬在裡面跑！！'],[3.5,0,'小豬：呼…呼…跑不動了'],[4.2,'eat','給牠一塊餅乾'],[5,'ct_up','充滿力氣！！！'],[5.8,'ct_whirl','太有力氣了啦！！'],[6.9,'win','小豬：明天也要餅乾喔']],
 au:(v,i)=>at(v,2,5.7)?{hide:1}:at(v,5.8,6.9)?{dx:Math.sin(v*36+i)}:0,
 g(L0,v,P){const L=sh(L0,v,5.8,6.1,6.4),En=ctAl(99),A1=AL+5,tgt=En+Math.ceil((A1+12-En)/6.283)*6.283;
  if(v<2||v>5.7){const al=v<2?AL+5*(1-(1-ctU(v,0,1.7))**2):A1+(tgt+12.566-A1)*(1-(1-ctU(v,5.7,7.2))**1.6),sp=v<2?1-ctU(v,0,1.2):Math.sin(ctU(v,5.7,7.1)*3.14);CR(L,al,Math.max(0,sp),P,{u:v<2?4:v});if(at(v,1.3,2)){B(L,36,34,6,12,1);B(L,37,35,(1-ctU(v,1.6,1.9))*4,10,0);qu(L,48,42)}if(v>5.8){I(L,'pig2',38,CF+3-J(v,8,v>6.9?3:1),{sx:1,sy:1})}return ctFin(L0,v-6.9)}
  fill(L,0);for(let y=0;y<72;y+=4)for(const x of[0,70])B(L,x,y,6,3,.5);B(L,6,0,1,72);B(L,69,0,1,72);B(L,6,62,64,2);const tired=v<4.3,sp=tired?(v<3.3?3:0):ctU(v,4.8,5.2)*26,cy=38;ctCirc(L,38,cy,23,1,0);ctCirc(L,38,cy,21,1);for(let i=0;i<10;i++){const g=i*.628+(tired?Math.min(v,3.3)*3:v*sp*.7);L.line(38+Math.cos(g)*21,cy+Math.sin(g)*21,38+Math.cos(g)*23,cy+Math.sin(g)*23);if(sp>8)L.dot(Math.round(38+Math.cos(g)*17),Math.round(cy+Math.sin(g)*17),.6)}L.line(38,cy+23,28,62);L.line(38,cy+23,48,62);
  const ly=at(v,3.3,4.7),q=ctU(v,4,4.4);if(!ly)for(const s of[-7,-2,3,8])B(L,38+s+Math.sin(v*(sp>8?34:10)+s*1.3)*3,cy+15,2,6);I(L,'pig2',38,cy+20-(ly?0:3+J(v,sp>8?30:9,2)),{sx:2*(ly?1.12:1),sy:2*(ly?.8:1)*(v>4.4&&v<4.9?1+.1*Math.sin(v*30):1),f:0});if(v<4.3)swt(L,v,38,cy);if(v>3.9&&v<4.5)ctIt(L,'cookie',38+4,-4+(cy+12)*q);if(v>4.9){for(let i=0;i<5;i++)ctStar(L,[14,62,12,64,38][i],[14,12,50,52,8][i],(v*10+i|0)%3);for(let i=0;i<4;i++)L.line(20,34+i*6,12,34+i*6)}}}];

/* 飛高高：第 4.85 秒寶寶被丟上天，爸媽在中間抬頭看 */
const PX=(a,b)=>({wa:cw_(a)/2,wb:cw_(b)/2,ax:39-cw_(a)/2,bx:37+cw_(b)/2,Ta:CF-ch_(a)+hdOfK(a),Tb:CF-ch_(b)+hdOfK(b)}),
 PE=CTA.pile.e,
 PU=(L,v,a,b,k)=>{const p=PX(a,b);if(v<.4)k.forEach((o,j)=>{const X=j?p.ax:p.bx,Y=j?p.Ta:p.Tb,e=v/.4;ctP(L,o,X+(38-X)*e,Y-e*90)})},
 PP=(L,a,b,o={},q={})=>{const p=PX(a,b);ctP(L,a,p.ax,CF,{f:0,...o});ctP(L,b,p.bx,CF,{f:1,...o,...q})},
 PT=(a,b,k,j)=>{const p=PX(a,b);return k.length>1?j?[p.bx,p.Tb]:[p.ax,p.Ta]:[38,Math.min(CF-10,Math.max(p.Ta,p.Tb)-1)]};
X.pile=[
{c:4.85,s:8,e:PE,q:[[.6,0,'……怎麼還不下來？'],[1.6,'mb_low','影子好像有點大…'],[2.5,'ct_bam','寶寶變好大！！！'],[3.5,'ask','寶寶：爸爸媽媽呢？'],[4.3,0,'寶寶：……在屁股底下'],[5.1,'en_hic','嗝！'],[5.3,'ct_air','縮回來了——'],[6.6,'ct_pop'],[6.9,'win','外太空的伙食太好了']],
 au:(v)=>at(v,2.5,3)?{dy:-Math.sin(ctU(v,2.5,3)*3.14)*12}:0,
 g(L0,v,[a,b,...k]){const L=sh(L0,v,2.5,2.65);PU(L,v,a,b,k);const o=k[0],S=Math.min(3.2,52/ch_(o),60/cw_(o)),f=v<2.5?1:v<5.2?.28:Math.min(1,.28+ctU(v,5.2,5.6)),p=PX(a,b);
  if(at(v,1.4,2.5)){const r=(v-1.4)*26;for(let j=-3;j<=4;j++){const w=Math.sqrt(1-(j/4.5)**2)*r;for(let x=-w;x<w;x++)if((Math.round(x)+j)%2)L.dot(Math.round(38+x),CF+j,.6)}}
  const sp=v>2.5&&v<5.3?9:v>=5.3?9*(1-ctU(v,5.3,5.7)):0;const sh2=at(v,1.7,2.5)?Math.sin(v*40):0;ctP(L,a,p.ax-sp+sh2,CF,{f:0,sy:f,sx:1+(1-f)*.6,z:f<1&&(v*1.2%1)<.4});ctP(L,b,p.bx+sp+sh2,CF,{f:1,sy:f,sx:1+(1-f)*.6,z:f<1&&(v*1.2%1)<.4});
  if(v>2.1&&v<5.3){const q=ctU(v,2.1,2.5),hc=at(v,5.1,5.3)?.1:0;ctP(L,o,38,-10+(CF-4+10)*q*q,{sx:S*(1+hc),sy:S*ctSq(v,.3,2.5,2.8)*(1+hc),f:at(v,3.4,4.3)?(v*2|0)%2:0});if(k[1]&&q>=1)ctP(L,k[1],38,CF-4-ch_(o)*S*.92,{})}
  else if(v>=5.3){const t=ctU(v,5.3,6.6),s=1+(S-1)*(1-t),T=PT(a,b,k,0),x=38+Math.sin((v-5.3)*10)*28*(1-t)+(T[0]-38)*t,y=T[1]-Math.abs(Math.sin((v-5.3)*7))*30*(1-t)-(v>6.9?J(v,6,3):0);for(let j=1;j<6;j++)if(t<1)ctCirc(L,Math.round(38+Math.sin((v-5.3-j*.05)*10)*28),Math.round(y-6+j*2),1,.6);ctP(L,o,x,y,{sx:s,sy:s,r:t<1?(v-5.3)*14:0});if(k[1]){const Z=PT(a,b,k,1),q=ctU(v,5.3,5.8);ctP(L,k[1],38+(Z[0]-38)*q,16+(Z[1]-16)*q*q,{f:1})}}
  if(at(v,.5,1.6))for(let i=0;i<=(v*4|0)%3;i++)B(L,33+i*5,22,2,2);if(at(v,1.7,2.5))ex(L,38,Math.min(p.Ta,p.Tb)-4);puff(L,v,2.5,38,CF,1.8);if(at(v,4.3,5.1)){for(const s of[-1,1])swt(L,v,38+s*26,CF-14)}ctFin(L0,v-6.9)}},
{c:4.85,s:8.2,e:PE,q:[[.7,0,'……'],[1.3,'v_budgie','送子鳥：包裹來囉～'],[2.4,'step','送子鳥：是一個寶寶'],[3.1,0,'快接！'],[3.4,'no','送子鳥：貨到付款！'],[4.2,'coin','……給你餅乾啦'],[4.9,'ct_dn'],[5.2,'ct_boing','接到了！！'],[6,'ct_bonk','送子鳥：今天買一送一'],[6.6,'ct_pop'],[6.8,'win','多了一隻！']],
 g(L,v,[a,b,...k]){PU(L,v,a,b,k);const p=PX(a,b),wn=at(v,3.4,4.2),lk=at(v,3.5,4.1);ctP(L,a,p.ax,CF-(at(v,3.1,3.4)||v>6.8?J(v,9,3):0),{f:lk?(v*4|0)%2:0,sy:ctSq(v,.25,5.2)});ctP(L,b,p.bx,CF-(at(v,3.1,3.4)||v>6.8?J(v,9,3):0),{f:lk?(v*4+1|0)%2:1,sy:ctSq(v,.25,5.2)});if(wn){swt(L,v,p.ax,p.Ta-4);swt(L,v,p.bx,p.Tb-4)}
  const bp=mv(v,-16,10,[1.2,2.3,38,12],[6.3,7.2,96,2]),by=bp.y+Math.sin(v*7)*1.5-(v>5.2&&v<5.6?3:0),w=(v*9|0)%2,S=2.1;if(v>1.2&&v<7.2){I(L,w?'bd_u':'bd_d',bp.x,by+4,{sx:S,sy:S,f:0});if(v<4.9){const sw=Math.sin(v*4)*1.5;k.forEach((o,j)=>{const x=bp.x+sw+KX(k)(j)*.8,y=by+13+ch_(o)*.8;L.line(bp.x+3,by+2,x-5,y-7,.6);L.line(bp.x+3,by+2,x+5,y-7,.6);ctP(L,o,x,y,{f:j,sx:.8,sy:.8});for(let i=-6;i<=6;i++)B(L,x+i,y-5+Math.abs(i)*-.3,1,5-Math.abs(i)*.3,i%2?1:0);L.line(x-6,y-6,x+6,y-5)})}}
  if(at(v,4.2,4.8))for(let i=0;i<3;i++){const q=ctU(v,4.2+i*.1,4.5+i*.1);if(q>0&&q<1)ctIt(L,'cookie',p.ax+(bp.x-p.ax)*q+i*2,p.Ta+(by-p.Ta)*q)}
  if(v>=4.9)k.forEach((o,j)=>{const T=PT(a,b,k,j),q=ctU(v,4.9,5.2),y=24+(T[1]-24)*q*q;ctP(L,o,38+KX(k)(j)*.8+(T[0]-38-KX(k)(j)*.8)*q,y-arc(v,5.2,.4,7)-(v>6.8?J(v,9,3):0),{f:j})});
  if(v>5.6){const q=ctU(v,5.6,6),X=68,cr=v>6.6;if(!cr)I(L,'EG_heart',X,-12+(CF+12)*q*q,{r:at(v,6,6.6)?Math.sin(v*40)*.15:0});else{I(L,'baby',X,CF-J(v,8,3),{sx:.8,sy:.8,f:1});if(v<7)for(const s of[-1,1])B(L,X+s*(v-6.6)*36-2,CF-8-Math.sin((v-6.6)*7)*9,4,3)}}ctFin(L,v-6.8)}},
{c:4.85,s:8.2,e:PE,q:[[.7,0,'……'],[1.3,'ctm_e3','那是什麼光？'],[2.3,0,'寶寶：我交到新朋友了！'],[3.2,'ct_up','咦、咦咦？！'],[3.7,'ct_whirl','爸媽也被吸上去了！！'],[4.5,'ct_ding','走囉！'],[5,0,'……'],[5.7,'ct_dn','玩夠了，送回來'],[6.1,'ct_bam'],[6.6,'win','全家都長出天線了']],
 au:(v)=>at(v,1.3,4.8)?{sy:.88}:0,
 g(L0,v,[a,b,...k]){const L=sh(L0,v,6.1),p=PX(a,b);PU(L,v,a,b,k);const U=mv(v,38,-24,[1.2,2.2,38,19],[4.4,4.8,110,-20,0,0,2],[4.81,4.82,-40,10],[5.2,5.7,38,16],[6.2,6.8,120,-10,0,0,2]),ux=U.x+(at(v,2.2,4.4)?Math.sin(v*2)*2:0),bm=at(v,2.8,4.4)||at(v,5.7,6.1);
  if(bm)for(let y=Math.round(U.y)+1;y<CF+2;y++){const w=7+(y-U.y)*.55;for(let x=-w;x<=w;x++)if((y+(v*24|0))%5<2||Math.abs(x)>w-1)L.dot(Math.round(ux+x),y,.4)}
  const up=ctU(v,3.2,4.4),back=ctU(v,5.7,6.1);if(v<4.4||v>=5.7){for(const[o,x,f,i]of[[a,p.ax,0,0],[b,p.bx,1,1]]){const q=v<5.7?up:1-back,y=CF-q*q*38,s=1-q*.75;if(q<.98)ctP(L,o,x+(38-x)*q,y-(v>6.6?J(v,6,2):0),{f,r:v<5.7?q*(i?-1:1)*5:0,sx:s,sy:s*ctSq(v,.4,6.1)})}}
  if(v>1.2&&v<7){const S=1.9;if(v<5.7)k.forEach((o,j)=>ctP(L,o,ux+(j?8:-8),U.y-8+Math.sin(v*5+j),{f:j,sx:.8,sy:.8}));if(v<5.7)I(L,'slime',ux+(k.length>1?0:8),U.y-8+Math.sin(v*5+2),{sx:.8,sy:.8});I(L,'mt_ufo',ux,U.y+4,{sx:S,sy:S});for(let i=0;i<5;i++)B(L,ux-14+i*7,U.y+1,2,2,(i+(v*8|0))%2)}
  if(v>=5.7)k.forEach((o,j)=>{const T=PT(a,b,k,j);ctP(L,o,38+(T[0]-38)*back,18+(T[1]-18)*back*back-(v>6.6?J(v,6,2):0),{f:j})});
  if(v>6.1)[[a,p.ax,CF],[b,p.bx,CF],...k.map((o,j)=>[o,...PT(a,b,k,j)])].forEach(([o,x,y])=>{const h=v>6.6?J(v,6,2):0,T=Math.round(y-ch_(o)+hdOfK(o)-h);for(const s of[-1,1]){L.line(x+s*2,T,x+s*4,T-5);B(L,x+s*4-1,T-7+((v*6+s|0)%2),3,3)}});if(at(v,4.9,5.5))for(let i=0;i<=(v*4|0)%3;i++)B(L,33+i*5,38,2,2);ctFin(L0,v-6.6)}},
{c:4.85,s:8.4,e:([a,b,...k])=>[[14,CF,0],[62,CF,1],...k.map((o,j)=>[38+KX(k)(j),CF,j])],q:[[.5,'ct_dn'],[.9,'land','接到了！'],[1.5,'turn','寶寶：換我丟你們！'],[2.3,0,'蛤？你怎麼可能…'],[2.8,'ct_creak','！！！'],[3.5,'ct_up','飛高高——！！'],[4.3,0,'寶寶：啦啦啦～'],[5.2,'ct_dn'],[5.6,'ct_bam','單手接住！！'],[6.3,'ct_up','再一次！'],[7,'ct_bonk'],[7.1,'win','以後誰還敢叫牠寶寶']],
 au:(v)=>at(v,2.8,7)?{sy:1.05}:0,
 g(L0,v,[a,b,...k]){const L=sh(L0,v,5.6,2.9),p=PX(a,b);PU(L,v,a,b,k);const o=k[0],top=CF-ch_(o)+1,kx=j=>38+KX(k)(j),e=ezz((v-1.5)/.5);
  // 爸媽：旁邊 → 被舉起來 → 飛走 → 接住
  const A=mv(v,p.ax,CF,[1.5,1.9,14,CF],[2.6,3.2,38-p.wa+1,top,6],[3.5,4,24,-30,0,0,3],[5.2,5.6,38-p.wa+1,top,0,0,2],[6.3,6.6,20,2,0,0,3],[6.6,7,14,CF,0,0,2]),C=mv(v,p.bx,CF,[1.5,1.9,62,CF],[2.6,3.2,38+p.wb-1,top,6],[3.5,4,52,-30,0,0,3],[5.2,5.6,38+p.wb-1,top,0,0,2],[6.3,6.6,56,2,0,0,3],[6.6,7,62,CF,0,0,2]),sk=at(v,3,3.5)||at(v,5.6,6.3)?Math.sin(v*34)*.8:0,sq=ctSq(v,.45,7),h=v>7.1?J(v,6,3):0;
  pt(L,a,{...A,x:A.x+sk,y:A.y-h},{f:0,sy:sq,r:at(v,3.5,5.6)?v*7:at(v,6.3,7)?v*6:0});pt(L,b,{...C,x:C.x+sk,y:C.y-h},{f:1,sy:sq,r:at(v,3.5,5.6)?-v*7:at(v,6.3,7)?-v*6:0});
  if(v>.5)k.forEach((z,j)=>{const T=PT(a,b,k,j),q=mv(v,T[0],-20,[.5,.9,T[0],T[1],0,0,2],[1.5,1.9,kx(j),CF,10]);pt(L,z,{...q,y:q.y-(at(v,4,5.2)?J(v+j*.2,7,2):0)},{f:at(v,4,5.2)?(v*1.5|0)%2:j,sy:ctSq(v,.3,3.1,5.6)*(at(v,3.4,3.55)?1.15:1)})});
  if(at(v,2.8,3.5)||at(v,5.6,6.3))for(const s of[-1,1])for(let i=0;i<2;i++)L.line(38+s*(10+i*3),CF-3-i*4,38+s*(14+i*3),CF-5-i*4);if(at(v,2,2.6)){qu(L,14,hd(a)-3);qu(L,62,hd(b)-3)}if(at(v,4,5.2))for(let i=0;i<2;i++)ctNote(L,v,30+i*16,36,i);puff(L,v,5.6,38);ctFin(L0,v-7.1)}},
{c:4.85,s:8.2,e:PE,q:[[.35,'ct_bonk','叩！'],[1,'ask','……寶寶卡在螢幕上了！'],[2,'jump','拉不到…'],[2.5,'jump'],[3.1,'ct_boing','抓到了！'],[3.5,'ct_creak','拔～～～'],[4,'ct_creak','再用力～～～'],[4.6,'ct_pop','啵！'],[5,'ct_bam'],[5.6,'ct_snap','……好像還有東西掉下來'],[6.2,'ct_bonk'],[6.6,'win','把螢幕角角也拔下來了']],
 au:(v)=>at(v,3.5,4.6)?{dx:Math.sin(v*20)*1}:0,
 g(L0,v,[a,b,...k]){const L=sh(L0,v,.35,5),p=PX(a,b),PD=at(v,3.5,4.6)?ezz((v-3.5)/1):0,st=PD*5+(PD?Math.sin(v*30):0);if(v<.35)PU(L,v,a,b,k);
  if(v>.35){for(const[g,l]of[[.2,18],[.8,14],[1.5,20],[2.2,15],[2.9,19]]){L.line(38,1,38+Math.cos(g)*l*.5,1+Math.sin(g+.2)*l*.4);L.line(38+Math.cos(g)*l*.5,1+Math.sin(g+.2)*l*.4,38+Math.cos(g)*l*1.3,1+Math.sin(g)*l*.7)}}
  if(at(v,.35,4.6))k.forEach((o,j)=>{const h=ch_(o);ctP(L,o,38+KX(k)(j),h*.45+st+Math.sin(v*(v<1?0:16)+j)*.8,{f:j,r:Math.sin(v*9+j*2)*(v<3.5?.18:.05),sy:1+PD*.25})});
  const F=ctU(v,4.6,5),hg=at(v,3.1,4.6),yy=CF-Math.max(0,CF-Math.max(ch_(a),ch_(b))-ch_(k[0])*.5)*.0;
  const jp=at(v,2,2.4)?Math.sin(ctU(v,2,2.4)*3.14)*9:at(v,2.5,2.9)?Math.sin(ctU(v,2.5,2.9)*3.14)*13:0,ht=ctU(v,2.95,3.1),by=x=>ch_(k[0])*.45+st+ch_(x)-3,ly=(o)=>Math.min(CF,by(o));
  const fy=o=>v<2.95?CF-jp:v<4.6?CF+(ly(o)-CF)*ht:ly(o)+(CF-ly(o))*F*F,sq=ctSq(v,.5,5)*ctSq(v,.25,6.2);
  ctP(L,a,p.ax,fy(a)-(v>6.6?J(v,6,2):0),{f:0,sy:sq*(hg?1+PD*.12:1),z:at(v,5,5.6),r:hg?Math.sin(v*12)*.06:0});ctP(L,b,p.bx,fy(b)-(v>6.6?J(v,6,2):0),{f:1,sy:sq*(hg?1+PD*.12:1),z:at(v,5,5.6),r:hg?-Math.sin(v*12)*.06:0});
  if(hg)for(const s of[-1,1])L.line(38+s*4,Math.max(0,by(a)-ch_(a)),38+s*2,by(a)-ch_(a)+4);
  if(v>=4.6)k.forEach((o,j)=>{const T=PT(a,b,k,j),q=ctU(v,4.6,5.1);ctP(L,o,38+KX(k)(j)+(T[0]-38-KX(k)(j))*q,ch_(o)*.45+(T[1]-ch_(o)*.45)*q*q-(v>6.6?J(v,6,2):0),{f:j,sy:ctSq(v,.35,6.2)})});
  if(v>4.6){for(let j=0;j<5;j++)B(L,31+j,j,14-j*2,1,1);const q=ctU(v,5.75,6.2),T=PT(a,b,k,0),Y=T[1]-ch_(k[0])+hdOfK(k[0])+1-(v>6.6?J(v,6,2):0),y=-6+(Y+6)*q*q;if(v>5.7)for(let j=0;j<6;j++)B(L,T[0]-7+j,y-6+j,14-j*2,1,1);if(v>5.7)B(L,T[0]-4,y-5,6,1,0)}puff(L,v,5,38);ctFin(L0,v-6.6)}}];
return X};
