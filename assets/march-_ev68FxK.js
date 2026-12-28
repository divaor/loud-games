import{t as e}from"./offline-C20w--Br.js";var m=Math.PI*2,P=(e,t,n)=>e<t?e/t:Math.exp(-(e-t)/n),oe=()=>Math.random()*2-1,i=e=>{let t=0;return n=>t+=(oe()-t)*(typeof e==`number`?e:e(n))},a=(e,t,n)=>{let r=0;return(i,a)=>r+=m*(t+(e-t)*Math.exp(-i/n))/a},o=[0,1,4,5,7,8,10],s=(e,t=o)=>{let n=t.length;return t[(e%n+n)%n]+12*Math.floor(e/n)},c={beach:{tempo:116,finale:130,scale:o,root:0,lead:`lyre`,bass:`0.....0.0.....z.`,drum:`T.....t.T...t...`,rim:`....r.......r.r.`,shake:`s.s.s.s.s.s.s.s.`,tune:[`0..1..2...1.0...`,`2..3..4...3.2.1.`,`4..5..4...3.2...`,`1..2..1...z.0...`]},river:{tempo:120,finale:134,scale:[0,2,3,5,7,9,10],root:0,lead:`harp`,bass:`0.......4.......`,drum:`T..t..T...t.T...`,rim:`..r...r...r...r.`,shake:`ssssssssssssssss`,tune:[`0.2.4.2.7.4.2.4.`,`1.3.5.3.8.5.3.5.`,`2.4.6.4.9.6.4.6.`,`4.3.2.1.0.z.0...`]},city:{tempo:122,finale:136,scale:[0,1,3,5,7,8,11],root:-2,lead:`pipe`,bass:`0...0...5...4...`,drum:`T...T.t.T...T.tt`,rim:`....r.......r...`,shake:`..s...s...s...s.`,tune:[`0.....4.....3...`,`2...3...2...1...`,`0.....5.....4...`,`6...5...4.......`]},wheat:{tempo:136,finale:148,scale:[0,2,3,6,7,9,10],root:2,lead:`pipe`,bass:`0..00..00..04..4`,drum:`T..tT..tT..tT.tt`,rim:`..r...r...r...r.`,shake:`s.sss.sss.sss.ss`,tune:[`4...4.543...2...`,`2.3.4...7...4...`,`4...4.543...1...`,`2.1.0...z.0.....`]},dawn:{tempo:108,finale:124,scale:[0,2,4,7,9],root:-1,lead:`harp`,bass:`0.....0...2.....`,drum:`T..t..t.T.t..t..`,rim:`r..r..r.r..r..r.`,shake:`s.ss.ss.s.ss.ss.`,tune:[`5..4..3.2..3..4.`,`5..7..5.4..3....`,`3..4..3.2..1..2.`,`3..2..1.0.......`]},night:{tempo:100,finale:140,scale:[0,1,3,5,7,8,10],root:-3,lead:`lyre`,bass:`0.......0..0....`,drum:`T.........T.....`,rim:`....r.......r...`,shake:`......s.......s.`,tune:[`0.4.0.4.0.5.0.4.`,`0.4.0.7.0.5.0.4.`,`1.5.1.5.1.4.1.3.`,`0.4.0.2.0.1.0...`]},marathon:{tempo:132,finale:146,scale:[0,2,4,5,7,9,10],root:0,lead:`pipe`,bass:`0.....0.4.......`,drum:`T..t..t.T..t..t.`,rim:`....r.......r..r`,shake:`s.ss.ss.s.ss.ss.`,tune:[`4..4..5.4...2...`,`4..5..7.....5...`,`7..7..8.7..5..4.`,`5..4..2.0.......`]},pass:{tempo:98,finale:120,scale:[0,1,4,5,7,8,10],root:-3,lead:`pipe`,bass:`0.......0...z...`,drum:`T.t.T...T.t.T...`,rim:`......r.......r.`,shake:`....s.......s...`,tune:[`0.1.2.....1.0...`,`2.3.4.....3.2...`,`4.5.4...3.2.1...`,`1.2.1...z.0.....`]},strait:{tempo:118,finale:140,scale:[0,2,3,5,7,9,10],root:2,lead:`harp`,bass:`0.....0.3.....4.`,drum:`T.....t.T...t.t.`,rim:`...r.......r....`,shake:`s..s..s.s..s..s.`,tune:[`7..4..2.0..2..4.`,`8..5..3.1..3..5.`,`7..4..2.4..7..9.`,`8..7..4.2.......`]},plataea:{tempo:126,finale:142,scale:[0,2,3,6,7,8,11],root:-1,lead:`harp`,bass:`0.......4.....5.`,drum:`T..t..t.T..t..tt`,rim:`..r...r...r...r.`,shake:`s.s.s.s.s.s.s.ss`,tune:[`0...4...3.2.0...`,`2...5...4.3.2...`,`4...7...6.5.4...`,`3.2.1...z.0.....`]}},l=[[0,1],[7,2],[7,3],[4,1],[5,1],[7,1],[5,3],[4,2],[5,1],[7,1],[5,2],[4,1],[2,1],[0,1],[2,1],[-2,2],[0,1],[4,1],[7,1],[5,1],[4,1],[5,1],[4,1],[0,1],[2,1],[-2,3],[0,1],[4,1],[2,1],[5,1],[7,1],[4,1],[0,1],[0,1],[0,1],[-3,1],[-5,2]],u=[[0,0,3],[3,4,3],[6,0,3],[9,-3,3],[12,0,3],[15,2,3],[18,-3,3],[21,-5,3],[24,0,3],[27,2,3],[30,-3,3],[33,-5,3],[36,-3,3],[39,0,3],[42,4,3],[45,2,4],[49,0,4]],d=[{tune:.62,answer:null,ripple:!1},{tune:.3,answer:`pipe`,ripple:!1},{tune:0,answer:`pipe`,ripple:!0},{tune:.36,answer:`harp`,ripple:!0}],f=48e3,p=[`tap`,`lyre`,`harp`,`taiko`,`rim`,`pipe`,`sling`,`bow`,`hit`,`kill`,`tom`,`shake`,`pop`,`tick`,`smash`,`clang`],t=class{ctx=null;out;fx;music;bank=new Map;jobs=[];last=new Map;timer=0;beat=0;nextAt=0;mood=`off`;heat=0;score=c.beach;soundOn=!0;musicOn=!0;wake(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.ctx=new e({latencyHint:`interactive`});this.out=t.createGain();let n=t.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=6,n.attack.value=.004,n.release.value=.16,this.out.gain.value=.85,this.out.connect(n).connect(t.destination),this.fx=t.createGain(),this.music=t.createGain(),this.fx.connect(this.out),this.music.connect(this.out),this.levels(),this.prepare(),this.timer=window.setInterval(()=>this.compose(),60)}levels(){this.ctx&&(this.fx.gain.value=this.soundOn?.9:0,this.music.gain.value=this.musicOn?.5:0)}pause(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}stop(){clearInterval(this.timer)}buffer(e,t,n,r=.8){let i=Math.floor(t*f),a=new AudioBuffer({length:i,sampleRate:f,numberOfChannels:1}),o=p.findIndex(t=>e.startsWith(t));this.jobs.push({name:e,out:a,make:n(f),level:r,i:0,top:1e-6,rank:o<0?p.length:o})}prepare(){if(this.jobs.length||this.bank.size||typeof AudioBuffer>`u`)return;this.render(),this.jobs.sort((e,t)=>e.rank-t.rank);let e=()=>{let t=performance.now()+4;for(;this.jobs.length&&performance.now()<t;)this.cook(this.jobs[0]);this.jobs.length&&setTimeout(e,10)};setTimeout(e,200)}cook(e){let t=e.out.getChannelData(0),n=t.length;for(let r=Math.min(n,e.i+1024);e.i<r;e.i++)t[e.i]=e.make(e.i/f,e.i),e.top=Math.max(e.top,Math.abs(t[e.i]));if(e.i<n)return;let r=Math.min(n,Math.floor(f*.012));for(let i=0;i<n;i++)t[i]*=e.level/e.top*(i>n-r?(n-i)/r:1);this.bank.set(e.name,e.out),this.jobs.shift()}render(){let e=(e,t)=>n=>{let r=a(e*1.5,e,.012),o=i(.5);return e=>{let i=r(e,n);return(Math.sin(i)+.5*Math.sin(i*2.01)+.25*Math.sin(i*3.02))*P(e,.001,t)*.7+o(e)*P(e,.001,.012)+o(e)*P(e,.02,.03)*.35}};this.buffer(`sling`,.12,()=>{let e=i(e=>.12+e*3);return t=>e(t)*Math.sin(Math.min(1,t/.1)*Math.PI)**2}),this.buffer(`javelin`,.18,()=>{let e=i(e=>.32-e);return t=>e(t)*Math.sin(Math.min(1,t/.17)*Math.PI)}),this.buffer(`bow`,.13,e(210,.03)),this.buffer(`twin`,.13,e(265,.026)),this.buffer(`fire`,.2,t=>{let n=e(170,.03)(t),r=i(.16);return(e,t)=>n(e,t)*.6+r(e)*P(e,.02,.05)*1.6}),this.buffer(`hero`,.24,t=>{let n=e(330,.05)(t);return(e,t)=>n(e,t)+Math.sin(m*1320*e)*P(e,.002,.05)*.25}),this.buffer(`axe`,.24,()=>{let e=i(e=>.1+.3*Math.abs(Math.sin(e*40)));return t=>e(t)*Math.sin(Math.min(1,t/.23)*Math.PI)*(.5+.5*Math.sin(m*17*t))}),this.buffer(`longbow`,.2,e(138,.05)),this.buffer(`torch`,.3,()=>{let e=i(.14);return t=>e(t)*P(t,.07,.07)*2}),this.buffer(`lead`,.13,()=>{let e=i(e=>.2+e*4);return t=>(e(t)+Math.sin(m*(1500-3800*t)*t)*.12)*Math.sin(Math.min(1,t/.11)*Math.PI)**2}),this.buffer(`recurve`,.13,e(238,.028)),this.buffer(`dory`,.24,()=>{let e=i(e=>.24-e*.7);return t=>e(t)*Math.sin(Math.min(1,t/.23)*Math.PI)*1.3}),this.buffer(`pitch`,.32,()=>{let e=i(.12);return t=>e(t)*P(t,.08,.07)*2*(.7+.3*Math.sin(m*21*t))}),this.buffer(`oars`,.6,()=>{let e=i(.3),t=i(.06);return n=>t(n)*P(n,.05,.12)*2.4+e(n)*P(n,.08,.05)*.5+Math.sin(m*96*n)*P(n,.002,.03)*.7}),this.buffer(`patter`,.5,()=>{let e=Array.from({length:13},()=>Math.random()*.42),t=i(.5);return n=>e.reduce((e,t)=>n>t?e+Math.exp(-(n-t)/.008):e,0)*t(n)}),this.buffer(`hit`,.07,e=>{let t=a(420,130,.012),n=i(.5);return r=>Math.sin(t(r,e))*P(r,.001,.014)+n(r)*P(r,.001,.007)*.8}),this.buffer(`hitbig`,.12,e=>{let t=a(260,80,.02),n=i(.35);return r=>Math.sin(t(r,e))*P(r,.001,.03)+n(r)*P(r,.001,.012)+Math.sin(m*1730*r)*P(r,.001,.016)*.25}),this.buffer(`kill`,.12,e=>{let t=a(700,220,.022),n=i(.4);return r=>Math.sin(t(r,e))*P(r,.002,.026)+n(r)*P(r,.001,.01)*.7}),this.buffer(`pop`,.12,e=>{let t=a(320,760,.03);return n=>Math.sin(t(n,e))*P(n,.004,.026)}),this.buffer(`tick`,.06,()=>e=>(Math.sin(m*1180*e)+.4*Math.sin(m*2370*e))*P(e,.001,.012)),this.buffer(`oof`,.22,e=>{let t=a(230,95,.06),n=i(.12);return r=>{let i=t(r,e);return(Math.sin(i)+.5*Math.sin(2*i)+.3*Math.sin(3*i))*P(r,.006,.055)+n(r)*P(r,.004,.05)*1.6}}),this.buffer(`smash`,.55,()=>{let e=Array.from({length:20},(e,t)=>({at:t<5?t*.004:.02+Math.random()*.3,f:900+Math.random()*3600,d:.006+Math.random()*.03,g:t<5?.8:.4*Math.random()})),t=i(.6);return n=>t(n)*P(n,.001,.035)*1.6+e.reduce((e,t)=>n>t.at?e+Math.sin(m*t.f*(n-t.at))*Math.exp(-(n-t.at)/t.d)*t.g:e,0)}),this.buffer(`clang`,.4,()=>e=>[523,1187,1741,2603,3391].reduce((t,n,r)=>t+Math.sin(m*n*e)*P(e,.001,.13/(1+r*.6))*(1/(1+r*.5)),0));let t=(e,t,n)=>r=>{let o=a(e*2.6,e,.05),s=i(.06),c=i(.4);return e=>Math.sin(o(e,r))*P(e,.002,t)+s(e)*P(e,.002,t*.8)*n*4+c(e)*P(e,.001,.02)};this.buffer(`boom`,1,t(38,.24,.5),.95),this.buffer(`stomp`,.4,t(46,.09,.3)),this.buffer(`big`,.5,t(62,.11,.5)),this.buffer(`thunder`,1.3,()=>{let e=i(e=>.55*Math.exp(-e*6)+.03),t=1;return n=>(Math.random()<.004&&(t=.4+Math.random()),e(n)*P(n,.001,.3)*t*(1+n*3))},.9),this.buffer(`crack`,.8,e=>{let n=t(52,.18,.6)(e),r=i(.7);return(e,t)=>n(e,t)+r(e)*(P(e,.001,.02)+(e>.07?P(e-.07,.001,.016):0)+(e>.16?P(e-.16,.001,.03)*.6:0))*1.3},.95),this.buffer(`collapse`,3,()=>{let e=Array.from({length:26},()=>({at:Math.random()**1.3*2,f:34+Math.random()*60,g:.3+Math.random()})),t=i(.05),n=i(.3);return r=>t(r)*P(r,.05,.9)*5+n(r)*P(r,.02,.5)*.5+e.reduce((e,t)=>r>t.at?e+Math.sin(m*t.f*(r-t.at))*Math.exp(-(r-t.at)/.12)*t.g:e,0)*.6},.95),this.buffer(`whoosh`,.5,()=>{let e=i(e=>.04+.25*Math.sin(Math.min(1,e/.5)*Math.PI));return t=>e(t)*Math.sin(Math.min(1,t/.48)*Math.PI)}),this.buffer(`splash`,.7,()=>{let e=i(e=>.5*Math.exp(-e*4)+.08);return t=>e(t)*P(t,.012,.16)}),this.buffer(`wave`,1.3,()=>{let e=i(e=>.05+.22*Math.sin(Math.min(1,e/1.2)*Math.PI));return t=>e(t)*Math.sin(Math.min(1,t/1.28)*Math.PI)**1.5}),this.buffer(`burn`,.7,()=>{let e=i(.1),t=0;return n=>(t*=.995,Math.random()<.003&&(t=1),e(n)*P(n,.03,.2)*2+oe()*t*.25*P(n,.03,.3))}),this.buffer(`horn`,1.1,()=>e=>{let t=147*(1+.012*Math.sin(m*5*e)*Math.min(1,e*3)),n=0;for(let r=1;r<9;r++)n+=Math.sin(m*t*r*e)/r**(1.7-Math.min(.7,e*2.5));return n*Math.min(1,e/.09)*(e>.8?Math.exp(-(e-.8)/.08):1)});let n=(e,t)=>()=>{let n=i(t),r=0,a=f;return t=>{r+=e*(1+.35*Math.sin(Math.min(1,t/1.3)*Math.PI)+.05*Math.sin(m*23*t))/a;let i=r%1*2-1,o=.6+.4*Math.sin(m*31*t);return(Math.tanh(i*1.6)*.55*o+n(t)*2.2*o)*Math.min(1,t/.1)*Math.exp(-Math.max(0,t-.75)/.22)}};this.buffer(`cycnus`,1.7,n(58,.13),.95),this.buffer(`scamander`,1.7,()=>{let e=n(44,.08)(),t=i(.2);return(n,r)=>e(n,r)+t(n)*Math.sin(Math.min(1,n/1.6)*Math.PI)*1.4},.95),this.buffer(`apollo`,1.8,()=>e=>[1,1.5,2,2.52,3,4].reduce((t,n,r)=>t+Math.sin(m*146.8*n*e+Math.sin(m*4*e)*.4)/(1+r*.5),0)*Math.min(1,e/.25)*Math.exp(-Math.max(0,e-.8)/.4));let r=()=>{let e=0,t=i(.5),n=f;return r=>{e+=980*Math.exp(-r*1.1)*(1+.16*Math.sin(m*13*r))/n;let i=m*e;return((Math.sin(i)+.6*Math.sin(2*i)+.4*Math.sin(3*i))*(.6+.4*Math.sin(m*13*r))+t(r)*.6)*Math.min(1,r/.05)*Math.exp(-Math.max(0,r-.45)/.16)}};this.buffer(`neigh`,1.1,r),this.buffer(`penthesilea`,1.5,()=>{let e=r(),t=[1,1.5,2].map(e=>294*e);return(n,r)=>e(n,r)*.8+t.reduce((e,t,r)=>e+Math.sin(m*t*n+Math.sin(m*6*n)*.3)/(r+1),0)*Math.min(1,n/.12)*Math.exp(-Math.max(0,n-.9)/.15)*.9},.8),this.buffer(`memnon`,1.5,()=>{let e=0,t=i(.4),n=f;return r=>{e+=330*(1+.75*Math.sin(Math.min(1,r/.9)*Math.PI*.8))*(1+.02*Math.sin(m*38*r))/n;let i=m*e,a=0;for(let e=1;e<9;e++)a+=Math.sin(i*e)/e**.75;return(Math.tanh(a*.8)+t(r)*.5)*Math.min(1,r/.06)*Math.exp(-Math.max(0,r-.85)/.17)}},.8),this.buffer(`serpent`,1.6,()=>{let e=i(.85),t=n(70,.1)(),r=0;return(n,i)=>{let a=e(n),o=a-r;return r=a,(o*2.4*(.7+.3*Math.sin(m*27*n))+t(n,i)*.45)*Math.sin(Math.min(1,n/1.55)*Math.PI)**.6}},.85),this.buffer(`phantom`,1.8,()=>{let e=i(.12);return t=>([1,1.5,2.02].reduce((e,n,r)=>e+Math.sin(m*98*n*t+Math.sin(m*3.1*t)*.8)/(1+r),0)*.5+e(t)*1.6)*Math.sin(Math.min(1,t/1.75)*Math.PI)},.95),this.buffer(`manticore`,1.5,()=>{let e=n(74,.2)(),t=0;return(n,r)=>{t+=392*(1+.4*Math.sin(Math.min(1,n/.7)*Math.PI))/f;let i=0;for(let e=1;e<6;e++)i+=Math.sin(m*t*e)/e;return e(n,r)*.8+i*.4*P(n,.05,.35)}},.95),this.buffer(`ketos`,1.9,()=>{let e=n(40,.07)(),t=0;return(n,r)=>(t+=(170-60*n+40*Math.sin(m*1.3*n))/f,e(n,r)*.8+Math.sin(m*t)*.6*Math.sin(Math.min(1,n/1.8)*Math.PI))},.95),this.buffer(`lamassu`,1.8,()=>{let e=n(50,.1)();return(t,n)=>e(t,n)+[196,294,523].reduce((e,n,r)=>e+Math.sin(m*n*t)*P(t,.004,.5/(1+r))/(1.6+r),0)},.95),this.buffer(`growl`,.8,()=>{let e=n(66,.14)();return(t,n)=>e(t*1.6,n)*(.6+.4*Math.sin(m*19*t))*P(t,.05,.3)},.8),this.buffer(`gust`,1.7,()=>{let e=i(e=>.05+.16*(.5+.5*Math.sin(m*1.4*e)));return t=>e(t)*Math.sin(Math.min(1,t/1.65)*Math.PI)},.9),this.buffer(`hooves`,.62,e=>{let t=[0,.09,.2,.31,.4,.51],n=t.map(()=>a(170,70,.02)),r=i(.3);return i=>t.reduce((t,a,o)=>i>a?t+(Math.sin(n[o](i-a,e))+r(i)*.8)*P(i-a,.001,.03):t,0)}),this.buffer(`winch`,.6,()=>{let e=i(.7);return t=>{let n=t%.075/.075;return(e(t)+Math.sin(m*640*t)*.6)*Math.exp(-n*9)*(.5+t)}}),this.buffer(`creak`,.3,()=>{let e=0,t=f,n=i(.3);return r=>(e+=(92+60*r+14*Math.sin(m*7*r))/t,(Math.tanh((e%1*2-1)*2)*.4+n(r))*Math.sin(Math.min(1,r/.29)*Math.PI))});let o=(e,t)=>n=>{let r=Math.max(2,Math.round(n/e)),i=Float32Array.from({length:r},oe),a=0,o=0;return e=>{let n=i[a];return o=(n+i[(a+1)%r])*.4985,i[a]=o,a=(a+1)%r,n*P(e,.001,t)}};for(let e=-15;e<=27;e+=3){let t=293.66*2**(e/12);this.buffer(`lyre`+e,1.1,o(t,.4),.5),e<=18&&this.buffer(`harp`+e,1.6,e=>{let n=o(t,.8)(e),r=0;return(e,t)=>r+=(n(e,t)-r)*.35},.5),e<=18&&this.buffer(`pipe`+e,1.2,()=>{let e=i(.5);return n=>{let r=t*(1+.006*Math.sin(m*5.4*n)*Math.min(1,n*4)),i=0;for(let e=1;e<8;e++)i+=(Math.sin(m*r*e*n)+.7*Math.sin(m*r*1.004*e*n))/e**1.05*(e%2?1:.45);return(i+e(n)*.5)*Math.min(1,n/.035)}},.32)}let s=(e,t,n)=>r=>{let o=a(e*1.9,e,.028),s=i(.25);return e=>Math.sin(o(e,r))*P(e,.002,t)+s(e)*P(e,.001,.014)*n};this.buffer(`taiko`,.75,s(58,.17,1.2),.95),this.buffer(`tom`,.45,s(104,.1,1.2),.8),this.buffer(`rim`,.09,()=>{let e=i(.8);return t=>(Math.sin(m*820*t)*.6+e(t))*P(t,.001,.012)},.5),this.buffer(`shake`,.09,()=>{let e=0;return t=>{let n=oe(),r=n-e;return e=n,r*P(t,.012,.018)}},.35),this.buffer(`tap`,.07,e=>{let t=a(900,520,.02);return n=>Math.sin(t(n,e))*P(n,.002,.014)},.6)}play(e,t=1,n=1,r=0,i=0,a=`fx`,o=9){let s=this.ctx;if(!s||s.state!==`running`)return;let c=s.currentTime;if(r){if(c-(this.last.get(e)??-9)<r)return;this.last.set(e,c)}let l=this.bank.get(e);if(!l)return;let u=s.createBufferSource();u.buffer=l,u.playbackRate.value=n;let d=s.createGain();d.gain.value=t,u.connect(d).connect(a===`fx`?this.fx:this.music),u.start(c+i),o<9&&(d.gain.setValueAtTime(t,c+i+o),d.gain.linearRampToValueAtTime(0,c+i+o+.06),u.stop(c+i+o+.08))}any(e=.12){return 1-e+Math.random()*e*2}note(e,t,n,r=0,i=`fx`,a=9,o=1){for(;t>(e===`lyre`?28:19);)t-=12;for(;t<-16;)t+=12;let s=Math.round(t/3)*3;this.play(e+s,n,2**((t-s)/12)*o,0,r,i,a)}chord(e,t,n){e.forEach((e,r)=>this.note(`lyre`,s(e),n,r*t))}shoot(e,t){this.play(e,.13+.12*t,this.any(.1),.05)}hit(e){e?this.play(`hitbig`,.26,this.any(.15),.045):this.play(`hit`,.2,this.any(.18),.035)}kill(e){this.play(`kill`,.3,(.8+Math.min(.7,e*.006))*this.any(.06),.038)}big(){this.play(`big`,.8,this.any(.08),.06)}lose(e){this.play(`oof`,.3+.35*e,this.any(.14),.07)}gain(e){let t=Math.min(6,1+Math.floor(Math.log2(e+1)));for(let e=0;e<t;e++)this.play(`pop`,.28,.85+e*.12,0,e*.035)}gate(e){this.chord(e?[0,2,4,7,9,11]:[0,2,4,7],e?.045:.05,.6)}bad(){this.play(`oof`,.6,.7),this.note(`lyre`,-12,.6,0,`fx`,9,.75),this.note(`lyre`,-11,.5,.09,`fx`,9,.75)}tick(e){this.play(`tick`,.16,.8+.8*Math.max(0,Math.min(1,e)),.05)}smash(){this.play(`smash`,.7,this.any(.1),.05)}clang(){this.play(`clang`,.28,this.any(.1),.08)}weapon(){this.play(`clang`,.45,1.3),this.chord([4,7,9],.06,.55)}relic(){this.chord([0,2,4,7,9,11,13],.07,.7),this.play(`clang`,.3,1.7,0,.3)}god(e){this.chord([0,4,7,11],.05,.6),e===`zeus`?this.play(`thunder`,.7):e===`poseidon`?this.play(`wave`,.8):e===`hephaestus`?this.play(`burn`,.9):e===`athena`?this.play(`clang`,.5,.7):e===`hermes`?this.play(`whoosh`,.8,1.4):e===`sparta`?this.shove():e===`athens`?this.arrows():e===`aegina`?this.play(`clang`,.5,.55):e===`corinth`?this.chord([7,9,11,14],.05,.5):e===`plataea`?this.horn():this.gain(30)}shove(){this.play(`clang`,.32,.62*this.any(.08),.1),this.play(`big`,.75,.9*this.any(.06))}arrows(){for(let e=0;e<4;e++)this.play(`recurve`,.3,this.any(.15),0,e*.03);this.play(`whoosh`,.4,1.3,0,.1),this.play(`patter`,.55,1,0,.66)}rise(){this.note(`harp`,s(4),.4),this.note(`harp`,s(7),.45,.07)}breach(){this.play(`smash`,.45,.7,.1),this.play(`stomp`,.5,this.any(.1),.1)}sail(){this.play(`oars`,.7),this.play(`oars`,.7,1,0,.5),this.play(`rim`,.4,.7)}oars(){this.play(`oars`,.28,this.any(.06),.3)}ram(){this.play(`crack`,1,.85),this.play(`boom`,1,.9),this.play(`splash`,.5,.8,0,.05)}growl(){this.play(`growl`,.6,this.any(.08),.3)}gust(){this.play(`gust`,.9,1,.5)}patter(){this.play(`patter`,.22,this.any(.1),.34)}neigh(){this.play(`neigh`,.6,this.any(.1),.5)}hooves(e=1){this.play(`hooves`,.5*e,this.any(.08),.3)}trumpet(){this.play(`memnon`,.6,1.15*this.any(.08),.5)}winch(){this.play(`winch`,.75,this.any(.05)),this.play(`clang`,.5,.6,0,.4),this.play(`boom`,.6,1.3,0,.42)}creak(e){this.play(`creak`,.2+.2*e,.8+.5*e,.13)}thunder(e){this.play(`thunder`,.55*e,this.any(.2),.12)}wave(){this.play(`wave`,.8,1,.3)}splash(){this.play(`splash`,.5,this.any(.2),.08)}fire(){this.play(`burn`,.7,this.any(.1),.08),this.play(`smash`,.3,.8,.08)}boom(e=1){this.play(`boom`,.95*e,this.any(.08),.06)}stomp(){this.play(`stomp`,.55,this.any(.08),.1)}whoosh(){this.play(`whoosh`,.45,this.any(.15),.08)}warn(){this.play(`rim`,.5,.8,.1),this.play(`rim`,.5,1,0,.11)}horn(){this.play(`horn`,.5,1,.6)}finale(){this.play(`horn`,.7),this.play(`horn`,.7,1.5,0,.55),this.play(`boom`,.8)}roar(e){this.play(e,.85,this.any(.05),.4)}crack(){this.play(`crack`,.95,this.any(.08))}collapse(){this.play(`collapse`,1),this.play(`crack`,.8)}win(){this.mood=`off`,[[0,2,4],[3,5,7],[4,6,8],[7,9,11]].forEach((e,t)=>e.forEach((e,n)=>this.note(`lyre`,s(e),.65,.7+t*.26+n*.03))),[0,.26,.52,.78,.91,1.04].forEach(e=>this.play(`taiko`,.8,1,0,.7+e)),this.play(`horn`,.55,1,0,.7),this.play(`horn`,.55,1.5,0,1.45)}defeat(){this.mood=`off`,[4,3,1,0,-7].forEach((e,t)=>this.note(`lyre`,s(e),.6,.35+t*.24,`fx`,9,.75)),this.play(`taiko`,.8,.7,0,.3),this.play(`taiko`,.6,.6,0,1.3)}tap(){this.play(`tap`,.5)}star(e){this.play(`clang`,.4,1+e*.25),this.chord([e*2,e*2+2,e*2+4],.02,.5)}count(e){this.play(`tick`,.2,.8+e,.04)}setMood(e){e!==this.mood&&(this.mood=e,this.beat=0,this.nextAt=(this.ctx?.currentTime??0)+.12)}setHeat(e){this.heat+=(e-this.heat)*.05}setTheme(e){this.score=c[e]??c.beach}compose(){let e=this.ctx;if(!e||e.state!==`running`||this.mood===`off`||this.jobs.some(e=>e.rank<6))return;if(this.nextAt<e.currentTime-.3&&(this.nextAt=e.currentTime+.05),this.mood===`map`)return this.song(e);let t=this.score,n=this.mood===`finale`,r=60/(n?t.finale:t.tempo)/4;for(;this.nextAt<e.currentTime+.16;){let i=Math.max(0,this.nextAt-e.currentTime),a=this.beat%16,o=Math.floor(this.beat/16),c=n?1:this.heat,l=(e,t,n=1)=>this.play(e,t*this.any(.08),n,0,i,`music`),u=o%4==3&&a>11;(t.drum[a]===`T`||n&&a%8==6)&&l(`taiko`,a===0?1:.75),(t.drum[a]===`t`||u||c>.55&&a%8==7)&&l(`tom`,.6+.02*a,u?.9+(a-11)*.09:1),t.shake[a]===`s`&&(c>.15||a%4==0)&&l(`shake`,a%4==2?.8:.45),t.rim[a]===`r`&&c>.25&&l(`rim`,.4);let d=e=>{let t=`0123456789`.indexOf(e);return t>=0?t:-1-`zyxw`.indexOf(e)},f=Math.floor(o/4)%4,p=t.tune[f===3?3-o%4:o%4],m=[0,0,2,0][f],h=p[a];if(h!==`.`&&(c>.35||o%8<4)){let e=1;for(;a+e<16&&p[a+e]===`.`;)e++;let o=s(d(h)+m,t.scale)+t.root;this.note(t.lead,o,.4*(f===1?.7:1)*this.any(.06),i,`music`,t.lead===`pipe`?Math.min(1,e*r*.92):9),(n||c>.7)&&this.note(t.lead===`lyre`?`pipe`:`lyre`,o+(t.lead===`lyre`?0:12),t.lead===`lyre`?.36:.34,i,`music`,Math.min(1,e*r*.92))}let g=t.bass[a];g!==`.`&&this.note(`harp`,s(d(g),t.scale)+t.root-12,.85,i,`music`),this.beat++,this.nextAt+=r}}song(e){let t=l.reduce((e,t)=>e+t[1],0);for(;this.nextAt<e.currentTime+.16;){let n=Math.max(0,this.nextAt-e.currentTime),r=this.beat%(t+6),i=d[Math.floor(this.beat/(t+6))%d.length],a=0;if(i.tune)for(let[e,t]of l)a===r&&this.note(`lyre`,e-5,i.tune*this.any(.1),n,`music`),a+=t;for(let[e,t,a]of u)i.answer&&e===r&&(i.answer===`pipe`?this.note(`pipe`,t-5,.46,n,`music`,Math.min(1.1,a*.27*.95)):this.note(`harp`,t+7,.95,n,`music`));let o=u.findLast(e=>e[0]<=r);i.ripple&&o&&r<t&&this.note(`harp`,o[1]-5+[0,7,12][r%3],.4*this.any(.15),n,`music`),r%6==0&&(this.note(`harp`,-17+12*(r%12?1:0),.85,n,`music`),this.play(`taiko`,.38,.9,0,n,`music`)),r%6==3&&this.note(`harp`,-10,.6,n,`music`),r%6==4&&this.play(`rim`,.16,.9,0,n,`music`),this.beat++,this.nextAt+=.27}}},h=`loud-games.march-of-ages`,g=()=>({v:1,march:{day:0,today:{best:0,legs:0},free:{best:0,legs:0},daily:{best:0,legs:0}},trek:null,over:[],war:`troy`,battles:{},sound:!0,music:!0,buzz:!0,lang:navigator.language?.toLowerCase().startsWith(`es`)?`es`:`en`}),_=function(){try{let e=JSON.parse(localStorage.getItem(h)??`null`);if(e?.v===1)return{...g(),...e,over:e.over??(e.ended?[`troy`]:[])}}catch{}return g()}(),v=e=>_.battles[e]??={best:0,stars:0,medals:[!1,!1,!1],wins:0,tries:0,tier:-1},y=()=>{try{localStorage.setItem(h,JSON.stringify(_))}catch{}},b=3.6,x={sling:{damage:1,every:.62,speed:23,range:17,pierce:0,shots:1,splash:0,arc:.35},javelin:{damage:2.3,every:.98,speed:21,range:16.5,pierce:2,shots:1,splash:0,arc:.7},bow:{damage:1.75,every:.55,speed:32,range:21,pierce:0,shots:1,splash:0,arc:.5},twin:{damage:1.05,every:.56,speed:32,range:20,pierce:0,shots:2,splash:0,arc:.45},fire:{damage:1.5,every:.66,speed:28,range:20,pierce:0,shots:1,splash:.95,arc:.7},hero:{damage:2.6,every:.6,speed:38,range:23,pierce:3,shots:1,splash:0,arc:.25},axe:{damage:3.3,every:.95,speed:19,range:16.5,pierce:3,shots:1,splash:0,arc:.9},longbow:{damage:2.9,every:.6,speed:40,range:25,pierce:1,shots:1,splash:0,arc:.35},torch:{damage:1.95,every:.8,speed:19,range:16.5,pierce:0,shots:1,splash:1.3,arc:1.3},lead:{damage:1.6,every:.52,speed:36,range:19,pierce:0,shots:1,splash:0,arc:.2},recurve:{damage:1.7,every:.37,speed:40,range:21,pierce:0,shots:1,splash:0,arc:.4},dory:{damage:3.4,every:1,speed:26,range:17.5,pierce:3,shots:1,splash:0,arc:.5},pitch:{damage:2.6,every:.95,speed:18,range:17,pierce:0,shots:1,splash:1.6,arc:1.7}},S=e=>{let t=x[e];return t.damage*t.shots*(1+t.pierce*.28+t.splash*.75)/t.every},C=[{hp:2,speed:1.9,radius:.32,bite:1,score:10,steer:2},{hp:1.5,speed:4.4,radius:.3,bite:1,score:15,steer:3.2},{hp:11,speed:1.35,radius:.4,bite:2,score:30,steer:1.4},{hp:3,speed:1.6,radius:.32,bite:1,score:20,steer:1},{hp:90,speed:1.25,radius:.85,bite:5,score:250,steer:1.5,big:!0},{hp:46,speed:7.6,radius:.95,bite:8,score:180,steer:0,big:!0},{hp:6,speed:6.3,radius:.5,bite:2,score:35,steer:1.2},{hp:240,speed:1.8,radius:1.25,bite:8,score:400,steer:.5,big:!0}],w=[`zeus`,`hephaestus`,`hermes`,`athena`,`hera`,`poseidon`],T=[`sparta`,`athens`,`thespiae`,`aegina`,`corinth`,`plataea`],E=class{s;constructor(e){this.s=(e^0x9e3779b9)>>>0;for(let e=0;e<4;e++)this.next()}next(){this.s=this.s+0x6d2b79f5>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}shuffle(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(this.next()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}},D=(e,t)=>Math.sin(e.phase+t*e.speed)*e.reach,O=e=>e.mul?Math.floor(e.value*10+1e-6)/10:Math.floor(e.value),k=.56,A=(e,t)=>Math.min(t,Math.max(1,Math.ceil(e/4))),j=.262,M=1400,N=900,ee=36,te=[.04,.03,.1,.05,1,.3,.07,1.1],ne=5.5,re=14,ie=48,ae=class e{info;level;tier;events=[];time=0;phase=`march`;finaleTime=0;x=0;y=0;goal=0;wasY=0;men;best;weapon;rate=1;might=1;gods={};shield=0;shieldMax=0;shieldWait=0;boltWait=.5;waveWait=2;heraCount=0;shoveWait=0;cloudWait=1.5;clouds=[];down=0;downWait=0;flankCool=new Float32Array(10);offX=new Float32Array(80);offY=new Float32Array(80);cool=new Float32Array(80);heatOfFight=0;n=0;fx=new Float32Array(M);fy=new Float32Array(M);fvx=new Float32Array(M);fhp=new Float32Array(M);fmax=new Float32Array(M);fkind=new Uint8Array(M);fflash=new Float32Array(M);fclock=new Float32Array(M);fwake=new Float32Array(M);fid=new Int32Array(M);fdead=new Uint8Array(M);ids=1;sn=0;sx=new Float32Array(N);sy=new Float32Array(N);svx=new Float32Array(N);slife=new Float32Array(N);sfull=new Float32Array(N);sdmg=new Float32Array(N);spierce=new Int8Array(N);slast=new Int32Array(N);skind=Array(N);things;groups;marks=[];fires=[];targets=[];giant=null;runaways=[];serpents=[];wheels=[];lit=0;turned=0;turning=0;wall=1;wound=0;lunge=0;surge=0;ramX=0;rams=0;bestRams=0;taken=0;escaped=0;rows=0;clash=0;wind=0;rainWait=0;least=1;herdWave=0;herdHp=0;herdWait=0;arena;streamWait=0;volleyWait=2;potWait=[1.2,2.3];aliveBig=0;score=0;kills=0;streak=0;streakLeft=0;bestStreak=0;relic=!1;giantHits=0;drowned=0;trampled=0;before=0;gateFirst=!1;lost=0;rng;head=new Int32Array(672);next=new Int32Array(M);constructor(e,t,n,r){this.info=e,this.tier=t,this.level=function(e,t,n){let r=new E(n),i=r.pick(e.scripts),a=[],o=[],s=[],c=r.shuffle(e.weapons).slice(0,[...i].filter(e=>e===`j`).length).sort((e,t)=>S(e)-S(t)),l=r.shuffle(e.allies?T:w),u=1+t*.15,d=i.length,f=e.start.men,p=S(e.start.weapon),m=e.start.boost??1,h=17,g=[...i].filter(e=>`gjl`.includes(e)).length,_=()=>f*p*m*.7,v=()=>r.chance(.5)?1:-1,y=(e,t,n,r,i,a=C[e].hp,s=24)=>{t=Math.max(1,Math.round(t)),o.push({kind:e,n:t,x:n,hw:r,y:i,hp:a,wake:s,ref:_()});let c=Math.max(1,Math.floor(r*2/(k*(e===4?3.4:e===2?1.3:1))));return Math.ceil(t/c)*k},b=(e,t,n,r,i,a=240)=>{let o=C[e].hp,s=Math.min(a,t/o);return y(e,s,n,r,i,Math.max(o,t/Math.max(1,s)))};for(let t=0;t<d;t++){let n=(e.heat[0]+(e.heat[1]-e.heat[0])*(t/(d-1)))*u,x=i[t],w=f*Math.min(2.1,Math.max(e.endless?1.01:1.12,(e.end/f)**(1/Math.max(1,g))));`gjl`.includes(x)&&g--;let T=Math.max(2,w*(e.endless?1.01:1.08)-f);switch(x){case`g`:{let i=v(),o=t>1&&f>9&&r.chance(.36)&&!(e.endless&&f>120),s=_()*1.7/T,c=Math.round(T*r.range(.62,.8)),l=r.next();if(e.allies&&t>0&&o){a.push({type:`gate`,x:i*1.4,y:h,hw:2.7,mul:!0,value:1.1,gain:.5/(_()*3.2),cap:2,bump:0,done:!1}),b(0,_()*1.1*n,-i*3,1.4,h-3,50),f*=1.5,h+=13;break}let u=l<.45?-Math.round(f*r.range(.2,.4)+1):Math.max(1,Math.round(T*r.range(.2,.42)));if(e.allies&&t>0&&r.chance(.5)){let e=r.range(.95,1.3),t=r.range(0,6.28),n=n=>D({reach:3.1,speed:e,phase:t+n*Math.PI},0);a.push({type:`gate`,x:n(0),y:h,hw:1.6,mul:!1,value:c,gain:1.1/s,cap:c+Math.ceil(T*.9),bump:0,done:!1,slide:{reach:3.1,speed:e,phase:t}},{type:`gate`,x:n(1),y:h+2.6,hw:1.6,mul:!1,value:-Math.round(f*r.range(.15,.3)+1),gain:1.5/s,cap:Math.max(2,Math.round(T*.6)),bump:0,done:!1,slide:{reach:3.1,speed:e,phase:t+Math.PI}}),f=w,h+=14;break}a.push(o?{type:`gate`,x:i*2.5,y:h,hw:2.4,mul:!0,value:2,gain:0,cap:0,bump:0,done:!1}:{type:`gate`,x:i*2.5,y:h,hw:2.4,mul:!1,value:c,gain:1/s,cap:c+Math.ceil(T*.9),bump:0,done:!1},{type:`gate`,x:-i*2.5,y:h,hw:2.4,mul:!1,value:u,gain:1.35/s,cap:Math.max(2,Math.round(T*.9)),bump:0,done:!1}),o&&b(r.chance(.5)?2:0,_()*1.9*n,i*2.5,2.1,h-5,60),f=o?f*1.75:w,h+=13;break}case`j`:{let e=v(),i=t<3?1:r.int(2,3);for(let t=0;t<i;t++){let o,s=c[0];t===i-1&&s?(o={is:`weapon`,id:s},c.shift()):o=t===0?{is:`men`,n:Math.max(2,Math.round(T*.75))}:r.chance(.5)?{is:`rate`}:{is:`power`};let l=Math.max(4,Math.round(_()*(.75+.3*t)*(.8+n*.3)));a.push({type:`jar`,x:e*2.7,y:h+t*5.2,hw:.75,hp:l,max:l,reward:o,bump:0,done:!1}),o.is===`weapon`?p*=Math.max(1,S(o.id)/p)**.6:o.is!==`men`&&(m*=1.09)}b(0,_()*2.1*n,-e*2.4,2.2,h+1,160),f=w,h+=9+i*4.6;break}case`l`:{let e=v(),t=r.int(9,13),i=Math.max(1,Math.round(T*1.25/t));a.push({type:`fence`,x:e*1.1,y:h-1.5,y1:h+t*1.75+1,done:!1});for(let n=0;n<t;n++)a.push({type:`gate`,x:e*3.1,y:h+n*1.75,hw:1.75,mul:!1,value:i,gain:0,cap:i,bump:0,done:!1});let o=b(0,_()*3.6*n,-e*1.95,2.8,h+5,320);f=w,h+=Math.max(t*1.75,o)+9;break}case`f`:{let e=r.int(2,3);for(let t=0;t<e;t++)b(+!r.chance(.7),_()*3*n/e,r.range(-2.8,2.8),r.range(1.2,2),h+t*4.5,90);h+=7+e*3.6;break}case`h`:{let e=b(0,_()*4.6*n,0,4.6,h+2,460);n>.6&&b(2,_()*.9*n,0,3.2,h,16),f*=.95,h+=13+e*.75;break}case`a`:{let e=v();a.push({type:`stakes`,x:e*2.6,y:h+1,hw:1.7,done:!1},{type:`stakes`,x:-e*3.4,y:h+6,hw:.85,done:!1}),b(3,_()*1.5*n,e*2.5,2.2,h+5,26),b(0,_()*1.5*n,-e*1.6,1.8,h+9,90),h+=19;break}case`s`:{let e=v();a.push({type:`stakes`,x:e*3.2,y:h,hw:1.7,done:!1},{type:`stakes`,x:-e*2.4,y:h+6.5,hw:2.5,done:!1},{type:`stakes`,x:e*3,y:h+13,hw:1.7,done:!1}),b(1,_()*1.7*n,-e*1.5,2,h+9,70),b(1,_()*1.5*n,e*1.5,2,h+17,70),h+=20;break}case`c`:{let e=1+Math.min(3,Math.floor(n*2.6)),t=r.shuffle([-3.3,-1.1,1.1,3.3]);for(let r=0;r<e;r++)y(5,1,t[r],.1,h+12+r*7,Math.max(16,_()*1.15*n),31);b(0,_()*1.3*n,r.range(-2,2),2.2,h+4,80),h+=17+e*2;break}case`b`:{let t=e.lone?A(e.lone,3):n>.85&&r.chance(.6)?2:1,i=v();for(let e=0;e<t;e++)y(4,1,t>2?(e-1)*2.9:t>1?e?2.4:-2.4:i*r.range(0,2.4),.1,h+4+e*3,Math.max(30,_()*2.7*n/t));b(0,_()*1.5*n,-i*1.5,3,h+8,110),h+=17;break}case`r`:{let e=n>.55?3:2,t=v();for(let i=0;i<e;i++){let e=r.pick([6,6,10]),a=Math.max(C[6].hp,_()*1.15*n/e),o=t*r.range(1.4,2.9);for(let t=0,n=0;t<e;n++)for(let r=0;r<=n&&t<e;r++,t++)y(6,1,o+(r-n/2)*1.05,.1,h+9+i*10+n*1.25,a,32);t=-t}b(0,_()*1.2*n,v()*1.8,2.4,h+3,80),h+=15+e*5;break}case`e`:{let t=e.lone?A(e.lone,2):n>.66&&r.chance(.55)?2:1,i=v();for(let e=0;e<t;e++){let a=t>1?e?2.6:-2.6:i*r.range(.4,2.4);y(7,1,a,.1,h+6+e*3,Math.max(70,_()*3.1*n/t),27),b(0,_()*1.7*n/t,a*.8,2,h+12+e*3,70)}h+=20;break}case`z`:{let e=v();for(let t=0;t<3;t++){let i=(t%2?-e:e)*r.range(1.6,3);s.push({x:i,y:h+t*6});for(let e of[-1,1])b(t===1?2:0,_()*.62*n,i+e*1.05,.62,h+t*6-.7,14);for(let e of o.slice(-2))e.wake=9.5}h+=19;break}case`v`:{let t=v(),i=r.range(13,17);a.push({type:`rain`,x:t*2.5,y:h,y1:h+i,hw:2.45,home:t*2.5,drift:+!!e.hold,done:!1}),b(0,_()*1.7*n,-t*2.4,2.1,h+5,90),b(1,_()*.9*n,-t*2.4,2.1,h+11,40),h+=i+5;break}case`w`:{let e=v();b(2,_()*1.4*n,e*2.3,2.5,h+2,14),b(3,+_()*n,e*2.3,2.2,h+4.4,20),b(0,_()*1.4*n,-e*2.4,2,h+9,90),h+=17;break}case`i`:b(2,_()*2.5*n,v()*r.range(0,1.6),2.5,h+3,28),b(3,_()*.7*n,v()*2,1.8,h+8,14),h+=16;break;case`A`:{let e=v();a.push({type:`altar`,x:e*2.5,y:h,hw:2.4,god:l.pop(),done:!1},{type:`altar`,x:-e*2.5,y:h,hw:2.4,god:l.pop(),done:!1}),m*=1.1,h+=12;break}case`R`:{let t=v(),r=Math.round(_()*2.5*(e.gold??1));a.push({type:`jar`,x:t*3.2,y:h+6,hw:.8,hp:r,max:r,reward:{is:`relic`},bump:0,done:!1}),b(2,+_()*n,t*2.8,1.6,h+2,12),b(0,_()*2*n,-t*2.4,2.2,h+4,120),h+=16}}}return o.sort((e,t)=>e.y-t.y),a.sort((e,t)=>e.y-t.y),{things:a,groups:o,length:h+4,finale:e.finale,power:_(),finaleSeconds:e.finaleSeconds*(1+t*.08),start:e.start,camps:s}}(e,t,n),this.rng=new E(n+77),this.men=this.best=e.start.men,this.weapon=e.start.weapon,this.things=this.level.things,this.groups=this.level.groups,this.arena=this.level.length,r&&(this.men=this.best=r.men,this.best=r.best,this.weapon=r.weapon,this.rate=r.rate,this.might=r.might,this.gods={...r.gods},this.before=r.score,this.gods.athena&&(this.shield=this.shieldMax=Math.max(6,this.men*.29)));for(let e=0;e<80;e++){let t=j*Math.sqrt(e+.35),n=e*2.399963;this.offX[e]=Math.cos(n)*t,this.offY[e]=Math.sin(n)*t,this.cool[e]=this.rng.next()*.6}}get shown(){return Math.min(80,Math.ceil(this.men))}get veterans(){return this.men>80?Math.min(80,Math.ceil((this.men-80)/9)):0}get radius(){return j*Math.sqrt(this.shown)+.22}get weight(){return Math.max(1,this.men/Math.max(1,this.shown))}get dps(){let e=x[this.weapon];return this.men*e.damage*e.shots*this.might*this.rate/e.every}emit(e){this.events.push(e)}step(t){this.time+=t,this.phase===`won`||this.phase===`lost`?(this.moveShots(t),this.moveGiant(t),this.moveSerpents(t),this.runHome(t)):(this.crumble=Math.min(.1,this.crumble+t*e.CRUMBLE),this.moveArmy(t),this.wakeGroups(),this.moveFoes(t),this.grid(),this.spread(),this.fire(t),this.flanks(t),this.moveShots(t),this.meetThings(),this.rain(t),this.meetFoes(t),this.blessings(t),(this.info.allies||this.info.endless)&&this.friends(t),this.runMarks(t),this.runHome(t),this.phase===`finale`?this.runFinale(t):this.phase===`march`&&this.y>=this.arena&&this.startFinale(),this.sweep(),this.streakLeft>0&&(this.streakLeft-=t)<=0&&(this.streak=0),this.men<1&&this.phase!==`won`&&(this.men=0,this.phase=`lost`,this.emit({is:`end`,won:!1})))}bounds(){let e=Math.min(1.7,this.radius*.62),t=-5+e,n=5-e;for(let r of this.things)r.type!==`fence`||this.y<r.y-.4||this.y>r.y1||(this.x>r.x?t=Math.max(t,r.x+Math.min(e,1.2)+.2):n=Math.min(n,r.x-Math.min(e,1.2)-.2));return[t,n]}moveArmy(e){this.wasY=this.y;let[t,n]=this.bounds();this.wind&&(this.goal=Math.min(n,Math.max(t,this.goal+this.wind*e)));let r=Math.min(n,Math.max(t,this.goal)),i=15*(this.gods.hermes?1.35:1),a=(r-this.x)*Math.min(1,e*16);this.x+=Math.max(-i*e,Math.min(i*e,a)),this.x=Math.min(n,Math.max(t,this.x)),this.heatOfFight=Math.max(0,this.heatOfFight-e*2.2),this.phase===`march`&&(this.y=Math.min(this.arena,this.y+b*e*(1-.55*Math.min(1,this.heatOfFight))))}spawn(e,t,n,r,i){if(this.n>=M)return;let a=this.n++;this.fx[a]=t,this.fy[a]=n,this.fvx[a]=0,this.fhp[a]=this.fmax[a]=r,this.fkind[a]=e,this.fflash[a]=0,this.fclock[a]=this.rng.next(),this.fwake[a]=i,this.fid[a]=this.ids++,this.fdead[a]=0}wakeGroups(){for(;this.groups.length&&this.groups[0].y<this.y+ee;){let e=this.groups.shift(),t=e.hp*Math.min(this.info.endless?9:1.45,Math.max(this.info.endless?.3:.6,(this.dps*.7/e.ref)**(this.info.endless?.75:.4))),n=this.info.lone?this.dps*Math.min(ne,this.info.lone*te[e.kind]/(e.kind===4?A(this.info.lone,3):e.kind===7?A(this.info.lone,2):1)):1/0,r=.56*(e.kind===4?3.4:e.kind===2?1.3:1),i=Math.max(1,Math.floor(e.hw*2/r)),a=Math.ceil(e.n/i),o=e.n;for(let s=0;s<a;s++){let a=Math.min(i,o);o-=a;for(let i=0;i<a;i++){let o=e.x+(i-(a-1)/2)*r+s%2*.12+this.rng.range(-.07,.07);this.spawn(e.kind,Math.max(-4.8,Math.min(4.8,o)),e.y+s*r+this.rng.range(-.08,.08),Math.min(t,n),e.wake)}}}}moveFoes(t){let n=this.radius,r=1+this.tier*.03,i=0;for(let a=0;a<this.n;a++){let o=this.fkind[a],s=C[o];s.big&&i++,this.fflash[a]=Math.max(0,this.fflash[a]-t*7);let c=this.fy[a]-this.y;if(this.fwake[a]>0){if(c>this.fwake[a])continue;this.fwake[a]=0,o===5?this.mark({shape:`lane`,x:this.fx[a],y:this.fy[a],r:.95,t:0,time:1.5,kind:`wave`,force:0,fx:0,fy:0}):o===6&&this.phase===`march`&&!this.marks.some(e=>!e.force&&Math.abs(e.x-this.fx[a])<2.6)&&this.mark({shape:`lane`,x:this.fx[a],y:this.fy[a],r:1.45,t:0,time:1.7,kind:`wave`,force:0,fx:0,fy:0})}let l=s.speed*r;if(o===3&&c<14){if(l=0,this.fclock[a]+=t/2.7,this.fclock[a]>=1&&c>3){this.fclock[a]=this.rng.next()*.25;let e={shape:`circle`,x:this.x+this.rng.range(-1.1,1.1),y:this.y+b*.95*(this.phase===`march`)+this.rng.range(-.8,.8),r:.62,t:0,time:.95,kind:`arrow`,force:.45,fx:this.fx[a],fy:this.fy[a]};this.mark(e),this.emit({is:`loose`,x:this.fx[a],y:this.fy[a],mark:e})}}else o!==3&&(this.fclock[a]+=t);if(s.steer&&c<13&&c>-1.5){let e=this.x-this.fx[a],r=Math.min(1,Math.max(0,(13-c)/8)),i=Math.abs(e)>n*.55&&(!this.info.hold||Math.abs(e)<n+.5)?Math.sign(e)*s.steer*r:0;this.fvx[a]+=(i-this.fvx[a])*Math.min(1,t*5)}else this.fvx[a]*=1-Math.min(1,t*3);this.fy[a]-=l*t;let u=this.fx[a]+this.fvx[a]*t;for(let e of this.things){if(e.type!==`fence`||this.fy[a]<e.y||this.fy[a]>e.y1)continue;let t=this.fx[a]>e.x?1:-1;(u-e.x)*t<.45&&(u=e.x+.45*t)}if(this.phase===`finale`&&this.level.finale===`bridge`){let e=this.fy[a]-this.arena;e>5&&e<18.5&&(u=Math.max(-1.75,Math.min(1.75,u)))}this.fx[a]=Math.max(-4.85,Math.min(4.85,u)),this.info.hold?c<-e.WALL&&this.breach(a):c<-5&&(this.fdead[a]=2)}this.aliveBig=i}static CRUMBLE=.012;crumble=.1;static WALL=3.2;breach(t){this.fdead[t]=2;let n=C[this.fkind[t]].big,r=Math.min(n?.3:.1,this.fhp[t]/Math.max(1,this.dps*.7)/7);this.info.endless&&(this.crumble-=r=Math.min(r,this.crumble)),this.wall=Math.max(0,this.wall-r),this.emit({is:`breach`,x:this.fx[t],y:this.y-e.WALL,n:r}),this.wall<=0&&(this.men=0)}rain(e){if(!((this.rainWait-=e)>0)){this.rainWait=.35;for(let e of this.things){if(e.type!==`rain`||(e.drift&&(e.x=e.home*Math.cos(Math.max(0,this.y+14-e.y)*.16)),this.y<e.y||this.y>e.y1))continue;let t=this.inside(`lane`,e.x,0,e.hw);t&&this.bite(Math.max(1,t*this.weight*.036),e.x+Math.max(-1,Math.min(1,this.x-e.x))*1.5,this.y,`rain`)}}}grid(){this.head.fill(-1);for(let e=0;e<this.n;e++){let t=Math.floor(this.fy[e]-this.y+6);if(t<0||t>=ie)continue;let n=Math.max(0,Math.min(13,Math.floor(this.fx[e]+7))),r=t*re+n;this.next[e]=this.head[r],this.head[r]=e}}spread(){for(let e=0;e<this.n;e++){if(this.fwake[e]>0)continue;let t=Math.floor(this.fy[e]-this.y+6);if(t<0||t>=26)continue;let n=Math.max(0,Math.min(13,Math.floor(this.fx[e]+7))),r=C[this.fkind[e]].radius;for(let i=t;i<=t+1;i++)for(let t=Math.max(0,n-1);t<=Math.min(13,n+1);t++)for(let n=this.head[i*re+t];n>=0;n=this.next[n]){if(n<=e)continue;let t=(r+C[this.fkind[n]].radius)*.82,i=this.fx[n]-this.fx[e],a=this.fy[n]-this.fy[e],o=i*i+a*a;if(o>=t*t||o<1e-6)continue;let s=Math.sqrt(o),c=(t-s)/s*.32,l=+!C[this.fkind[e]].big,u=+!C[this.fkind[n]].big;this.fx[e]-=i*c*l,this.fy[e]-=a*c*l,this.fx[n]+=i*c*u,this.fy[n]+=a*c*u}}}hurt(e,t,n=1){if(this.fdead[e]||(this.fhp[e]-=t,this.fflash[e]=1,this.fwake[e]>0&&this.fwake[e]<12&&this.rouse(this.fx[e],this.fy[e]),this.fhp[e]>0))return;this.fdead[e]=1;let r=this.fkind[e];this.kills++,this.streak++,this.streakLeft=1.6,this.bestStreak=Math.max(this.bestStreak,this.streak),this.score+=C[r].score*this.multiplier,r===7?(this.runaways.push({x:this.fx[e],y:this.fy[e],t:0,big:!1}),this.emit({is:`panic`,x:this.fx[e],y:this.fy[e]})):this.emit({is:`kill`,x:this.fx[e],y:this.fy[e],kind:r,push:n});let i=this.gods.hera;i&&this.phase!==`won`&&++this.heraCount>=(this.phase===`finale`?34:24)/i&&(this.heraCount=0,this.gain(1,this.fx[e],this.fy[e]))}rouse(e,t){this.emit({is:`wake`,x:e,y:t});for(let n=0;n<this.n;n++)this.fwake[n]>0&&this.fwake[n]<12&&Math.hypot(this.fx[n]-e,this.fy[n]-t)<3&&(this.fwake[n]=0)}runHome(e){for(let t of this.runaways){if(t.t+=e,t.t<.45)continue;t.y+=e*(t.big?4:6.2),t.x+=Math.sin(t.t*2.4+t.y*.2)*e*1.3;let n=t.big?2:1.45;for(let e=0;e<this.n;e++)this.fdead[e]||C[this.fkind[e]].big||Math.abs(this.fx[e]-t.x)>n||Math.abs(this.fy[e]-t.y)>1.3||(this.trampled++,this.hurt(e,1e6,1.6))}this.runaways=this.runaways.filter(e=>e.t<6)}get carry(){return{men:this.men,best:this.best,weapon:this.weapon,rate:this.rate,might:this.might,gods:{...this.gods},score:this.before+this.score,kills:this.kills}}get multiplier(){return 1+Math.min(4,Math.floor(this.streak/25))*.5}sweep(){for(let e=this.n-1;e>=0;e--){if(!this.fdead[e])continue;let t=--this.n;if(e!==t)for(let n of[this.fx,this.fy,this.fvx,this.fhp,this.fmax,this.fkind,this.fflash,this.fclock,this.fwake,this.fid,this.fdead])n[e]=n[t]}this.things=this.things.filter(e=>(e.type===`fence`||e.type===`rain`?e.y1:e.y)>this.y-7&&!(e.type===`jar`&&e.done))}gain(e,t,n){this.men+=e,this.best=Math.max(this.best,this.men),this.emit({is:`gain`,n:e,x:t,y:n})}bite(e,t,n,r){if(!(e<=0||this.men<=0)){if(this.gods.aegina&&(r===`rain`||r===`fire`||r===`stakes`||r===`mark`)?e*=Math.max(.15,.4**this.gods.aegina):this.gods.aegina&&r===`foe`&&(e*=Math.max(.5,.78**this.gods.aegina)),this.shield>0&&r!==`gate`){let r=Math.min(this.shield,e);if(this.shield-=r,this.shieldWait=2.5,e-=r,this.emit({is:`saved`,x:t,y:n}),e<=0)return}this.info.endless&&r!==`gate`&&(e*=(this.men/(this.men+this.lost))**(2*Math.min(1,this.men/200))),e=Math.min(this.men,Math.ceil(e)),this.men-=e,this.lost+=e,this.gods.thespiae&&r!==`gate`&&(this.down+=e*(1-(this.info.endless?.8:.65)**this.gods.thespiae)),this.men<1&&(this.men=0),this.emit({is:`bite`,x:t,y:n,n:e,how:r})}}fire(e){let t=x[this.weapon],n=t.every/this.rate,r=this.shown,i=0,a=this.weight;for(let o=0;o<r;o++)if(this.cool[o]-=e/n,!(this.cool[o]>0)){this.cool[o]+=1,this.cool[o]<0&&(this.cool[o]=this.rng.next()),i++;for(let e=0;e<t.shots&&this.sn<N;e++){let n=this.sn++,r=Math.max(-5,Math.min(5,this.x+this.offX[o]));this.sx[n]=r,this.sy[n]=this.y+this.offY[o]+.35;let i=t.shots>1?(e-.5)*1.5:0;this.svx[n]=-this.offX[o]*.5+this.rng.range(-.55,.55)+i,this.slife[n]=this.sfull[n]=t.range/t.speed,this.sdmg[n]=t.damage*this.might*a,this.spierce[n]=t.pierce,this.slast[n]=0,this.skind[n]=this.weapon}}i&&this.emit({is:`shoot`,n:i})}flankX(e){let t=this.x+(e?1:-1)*(this.radius+1.25);return Math.max(-4.6,Math.min(4.6,t))}flanks(e){if(!this.gods.plataea)return;let t=x[this.weapon];for(let n=0;n<10;n++)if(this.flankCool[n]-=e/(t.every/this.rate),!(this.flankCool[n]>0)){this.flankCool[n]=Math.max(0,this.flankCool[n]+1),this.flankCool[n]||(this.flankCool[n]=this.rng.next());for(let e=0;e<t.shots&&this.sn<N;e++){let r=this.sn++;this.sx[r]=this.flankX(n<5?0:1)+(n%5-2)*.16,this.sy[r]=this.y+.5,this.svx[r]=this.rng.range(-.5,.5)+(t.shots>1?(e-.5)*1.2:0),this.slife[r]=this.sfull[r]=t.range/t.speed,this.sdmg[r]=t.damage*this.might*this.men*.1*this.gods.plataea/5,this.spierce[r]=t.pierce,this.slast[r]=0,this.skind[r]=this.weapon}}}moveShots(e){for(let t=this.sn-1;t>=0;t--){let n=x[this.skind[t]],r=this.sy[t];this.sx[t]+=this.svx[t]*e,this.sy[t]+=n.speed*e,this.slife[t]-=e;let i=this.slife[t]<=0;if(!i&&this.phase!==`won`&&this.phase!==`lost`&&(i=this.strike(t,r)),!i)continue;let a=--this.sn;t!==a&&(this.sx[t]=this.sx[a],this.sy[t]=this.sy[a],this.svx[t]=this.svx[a],this.slife[t]=this.slife[a],this.sfull[t]=this.sfull[a],this.sdmg[t]=this.sdmg[a],this.spierce[t]=this.spierce[a],this.slast[t]=this.slast[a],this.skind[t]=this.skind[a])}}strike(e,t){let n=this.sx[e],r=this.sy[e],i=this.sdmg[e];for(let e of this.things)if(!(e.done||e.type===`fence`||e.type===`altar`||e.type===`stakes`||e.type===`rain`)&&!(e.y<t-.1||e.y>r+.1||Math.abs(n-e.x)>e.hw)){if(e.type===`jar`)return e.hp-=i,e.bump=1,this.emit({is:`hit`,x:n,y:e.y-.4,big:!1}),e.hp<=0&&this.breakJar(e,!0),!0;if(e.gain&&e.value<e.cap){let t=O(e);return e.value=Math.min(e.cap,e.value+i*e.gain*(this.gods.corinth?1.6:1)),e.bump=1,O(e)!==t&&this.emit({is:`tick`,thing:e}),!0}}for(let e of this.targets){if(e.hp<=0||r<e.y||Math.abs(n-e.x)>e.hw)continue;let t=(e.part===`ship`||e.part===`hull`)&&(this.weapon===`fire`||this.weapon===`pitch`);return e.hp-=i*(e.part===`hull`?.6:1)*(t?1.35:1),e.bump=1,this.emit({is:`hit`,x:n,y:e.y-.3,big:!0}),e.hp<=0&&this.breakTarget(e),!0}for(let e of this.serpents)if(!(e.act===`hide`||e.act===`flee`||r<e.y-.6||r>e.y+1.6||Math.abs(n-e.x)>.95))return this.hurtSerpent(e,i),this.emit({is:`hit`,x:n,y:e.y-.5,big:!0}),!0;let a=this.giant;if(a&&this.canHurt&&r>a.y-.7&&r<a.y+2&&Math.abs(n-a.x)<(this.level.finale===`duel`?1.15:this.level.finale===`stand`?1.4:1.75))return this.hurtGiant(i),this.emit({is:`hit`,x:n,y:a.y-.7,big:!0}),!0;let o=Math.floor(r-this.y+6),s=Math.floor(n+7),c=this.slast[e];if(this.aliveBig)for(let t=0;t<this.n;t++){if(!C[this.fkind[t]].big||this.fdead[t]||this.fid[t]===c)continue;let a=C[this.fkind[t]].radius;if(Math.abs(n-this.fx[t])<a&&Math.abs(r-this.fy[t])<a)return this.land(e,t,i)}for(let t=Math.max(0,o-1);t<=Math.min(47,o+1);t++)for(let a=Math.max(0,s-1);a<=Math.min(13,s+1);a++)for(let o=this.head[t*re+a];o>=0;o=this.next[o]){if(this.fdead[o]||this.fid[o]===c||C[this.fkind[o]].big)continue;let t=C[this.fkind[o]].radius+.1,a=n-this.fx[o],s=r-this.fy[o];if(a*a+s*s<t*t)return this.land(e,o,i)}return!1}land(e,t,n){let r=this.fx[t],i=this.fy[t],a=x[this.skind[e]];this.slast[e]=this.fid[t],this.hurt(t,n,1),this.emit({is:`hit`,x:this.sx[e],y:this.sy[e],big:!1});let o=a.splash+(this.gods.hephaestus?.8+.15*this.gods.hephaestus:0);return o&&this.burst(r,i,o,n*(a.splash?.6:.65),t),this.fkind[t]===2||C[this.fkind[t]].big?!0:--this.spierce[e]<0}burst(e,t,n,r,i=-1){this.emit({is:`splash`,x:e,y:t,r:n});let a=Math.max(0,Math.floor(t-n-this.y+6)),o=Math.min(47,Math.floor(t+n-this.y+6)),s=Math.max(0,Math.floor(e-n+7)),c=Math.min(13,Math.floor(e+n+7));for(let l=a;l<=o;l++)for(let a=s;a<=c;a++)for(let o=this.head[l*re+a];o>=0;o=this.next[o]){if(o===i)continue;let a=this.fx[o]-e,s=this.fy[o]-t;a*a+s*s<n*n&&this.hurt(o,r,1.4)}}meetThings(){let e=this.radius;for(let t of this.things)if((t.type===`gate`||t.type===`jar`)&&(t.bump=Math.max(0,t.bump-.12)),!t.done){if(t.type===`gate`&&t.slide&&(t.x=D(t.slide,this.time)),t.type===`gate`&&this.y>=t.y){if(t.done=!0,Math.abs(this.x-t.x)>t.hw+.25)continue;let e=O(t),n=t.mul?Math.round(this.men*(e-1)):e;n>0&&this.gods.corinth&&(n=Math.ceil(n*(1+(this.info.endless?.1:.25)*this.gods.corinth))),this.emit({is:`gate`,thing:t,good:n>0,n}),n>0?this.gain(n,this.x,this.y):n<0&&this.bite(Math.min(-n,Math.max(0,this.men-1)),this.x,this.y,`gate`)}else if(t.type===`altar`&&this.y>=t.y){if(t.done=!0,Math.abs(this.x-t.x)>t.hw+.25)continue;this.bless(t.god),this.emit({is:`altar`,god:t.god,x:t.x,y:t.y})}else if(t.type===`jar`&&t.y-this.y<e+.3&&Math.abs(this.x-t.x)<t.hw+e*.85)this.bite(Math.max(1,Math.ceil(t.hp/t.max*Math.max(2,this.men*.12))),t.x,t.y,`jar`),this.breakJar(t,!1);else if(t.type===`stakes`&&t.y-this.y<e&&this.y-t.y<e){let e=0;for(let n=0;n<this.shown;n++)Math.abs(this.x+this.offX[n]-t.x)<t.hw&&this.wasY+this.offY[n]<t.y&&this.y+this.offY[n]>=t.y&&e++;e&&this.bite(e*this.weight*.55,this.x+(t.x-this.x)*.5,t.y,`stakes`)}}}breakJar(e,t){if(e.done=!0,this.emit({is:`jar`,thing:e,broken:t}),!t){let t=e.reward.is===`weapon`&&this.things.find(t=>t.type===`jar`&&!t.done&&t.y>e.y+8&&(t.reward.is===`rate`||t.reward.is===`power`));t&&t.type===`jar`&&(t.reward=e.reward);return}this.score+=50;let n=e.reward;n.is===`men`?this.gain(n.n,e.x,e.y):n.is===`weapon`?this.weapon=n.id:n.is===`rate`?this.rate=Math.max(this.rate,Math.min(2.6,this.rate*1.2)):n.is===`power`?this.might*=1.22:(this.relic=!0,this.score+=500),this.emit({is:`reward`,reward:n})}bless(e){this.info.endless&&this.gods[e]&&T.includes(e)?this.might*=1.12:(this.gods[e]=(this.gods[e]??0)+1,e===`hermes`&&(this.rate<3?this.rate*=1.42:this.might*=1.3),e===`hephaestus`&&(this.might*=1.15),e===`athena`&&(this.shieldMax=Math.max(6,this.men*.29),this.shield=this.shieldMax))}blessings(e){if(this.gods.athena&&(this.shieldMax=Math.max(this.shieldMax,this.men*.29),(this.shieldWait-=e)<=0&&(this.shield=Math.min(this.shieldMax,this.shield+this.shieldMax*.16*e))),this.gods.zeus&&(this.boltWait-=e)<=0){let e=-1,t=0;for(let n=0;n<this.n;n++){let r=this.fy[n]-this.y;if(r>20||r<0||this.fdead[n])continue;let i=this.fhp[n]*(1.3-r/40)+this.rng.next();i>t&&(t=i,e=n)}if(e>=0){this.boltWait=1.1;let t=this.fx[e],n=this.fy[e],r=this.dps*.42,i=[];this.hurt(e,r,2);for(let a=0;a<this.n&&i.length<5;a++)a===e||this.fdead[a]||Math.hypot(this.fx[a]-t,this.fy[a]-n)<2.4&&(i.push([this.fx[a],this.fy[a]]),this.hurt(a,r*.45,2));this.emit({is:`bolt`,x:t,y:n,to:i})}else if(this.giant&&this.canHurt)this.boltWait=1.1,this.hurtGiant(this.dps*.42),this.emit({is:`bolt`,x:this.giant.x,y:this.giant.y-.5,to:[]});else{let e=this.targets.find(e=>e.hp>0);this.boltWait=e?1.1:.3,e&&(e.hp-=this.dps*.42,e.bump=1,this.emit({is:`bolt`,x:e.x,y:e.y-.6,to:[]}),e.hp<=0&&this.breakTarget(e))}}if(this.gods.poseidon&&(this.waveWait-=e)<=0){let e=0;for(let t=0;t<this.n;t++)this.fy[t]-this.y<9&&this.fwake[t]<=0&&e++;if(e>3){this.waveWait=4.8,this.fires=[],this.marks=this.marks.filter(e=>e.kind!==`pot`),this.emit({is:`wave`,y:this.y});for(let e=0;e<this.n;e++){let t=this.fy[e]-this.y;t<-1||t>11||this.fkind[e]===5||(this.fy[e]+=(11-t)*(C[this.fkind[e]].big?.25:.55),this.hurt(e,this.dps*.11,1.5))}}else this.waveWait=.4}}friends(e){let{sparta:t,athens:n,thespiae:r}=this.gods;if(t&&(this.shoveWait-=e)<=0){let e=this.y+this.radius,n=0;for(let t=0;t<this.n;t++)this.fwake[t]<=0&&this.fy[t]>this.y-.5&&this.fy[t]<e+1.7&&Math.abs(this.fx[t]-this.x)<this.radius+1.6&&n++;if(n<2)this.shoveWait=.12;else{this.shoveWait=3.2/Math.sqrt(t),this.emit({is:`shove`,x:this.x,y:e});for(let t=0;t<this.n;t++)this.fdead[t]||this.fy[t]<this.y-.5||this.fy[t]>e+3||Math.abs(this.fx[t]-this.x)>this.radius+2.2||(this.fkind[t]!==5&&(this.fy[t]+=C[this.fkind[t]].big?1.2:4.4),this.hurt(t,this.dps*.16,2))}}if(n&&(this.cloudWait-=e)<=0){let e=-1,t=1.5;for(let n=0;n<this.n;n+=1+(this.n>>5)){let r=this.fy[n]-this.y;if(this.fdead[n]||r<4||r>20)continue;let i=0;for(let e=0;e<this.n;e++)Math.abs(this.fx[e]-this.fx[n])<2.1&&Math.abs(this.fy[e]-this.fy[n])<2.1&&(i+=C[this.fkind[e]].big?4:1);i>t&&(t=i,e=n)}let r=e<0?this.targets.find(e=>e.hp>0):void 0,i=e<0&&!r&&this.canHurt?this.giant:null;if(e<0&&!r&&!i)this.cloudWait=.3;else{this.cloudWait=4/Math.sqrt(n);let t=e>=0?{x:this.fx[e],y:this.fy[e]-.4}:{x:(r??i).x,y:(r??i).y};this.clouds.push({...t,t:.7}),this.emit({is:`volley`,...t,time:.7})}}for(let t of this.clouds){if((t.t-=e)>0)continue;this.emit({is:`volleyhit`,x:t.x,y:t.y});for(let e=0;e<this.n;e++)!this.fdead[e]&&Math.hypot(this.fx[e]-t.x,this.fy[e]-t.y)<2.3&&this.hurt(e,this.dps*.5,1);let n=this.targets.find(e=>e.hp>0&&Math.abs(e.x-t.x)<e.hw+.5&&Math.abs(e.y-t.y)<2);n?(n.hp-=this.dps*.9,n.bump=1,n.hp<=0&&this.breakTarget(n)):this.giant&&this.canHurt&&Math.hypot(this.giant.x-t.x,this.giant.y-t.y)<2.5&&this.hurtGiant(this.dps*.9)}if(this.clouds=this.clouds.filter(e=>e.t>0),r&&this.men>=1&&this.down>=1&&(this.downWait-=e)<=0){this.downWait=1.1;let e=Math.max(1,Math.floor(this.down*.5));this.down-=e,this.men+=e,this.best=Math.max(this.best,this.men),this.emit({is:`rise`,n:e})}}meetFoes(e){let t=this.radius;for(let n=0;n<this.n;n++){if(this.fdead[n])continue;let r=this.fkind[n],i=C[r],a=this.fx[n]-this.x,o=this.fy[n]-this.y;if(o>t+2.2||o<-t-1)continue;let s=Math.sqrt(a*a+o*o);if(r===4){if(s>t+1.5)continue;this.fy[n]+=C[4].speed*e*.9,this.fy[n]=Math.max(this.fy[n],this.y+t*.9),this.heatOfFight=1,this.fvx[n]*=.9,this.fwake[n]===0&&(this.fwake[n]=-.55),this.fwake[n]+=e,this.fwake[n]>=0&&(this.fwake[n]=-1.25,this.tire(n),this.bite(Math.min(Math.max(i.bite,this.men*.09),this.men*.3),this.x+a*.5,this.y+t*.6,`giant`));continue}if(r===7){if(s>t+.9||(this.heatOfFight=Math.min(1,this.heatOfFight+.4),this.fclock[n]+=e,this.fclock[n]<.75))continue;this.fclock[n]=0,this.tire(n),this.bite(Math.min(Math.max(i.bite,this.men*.12),this.men*.3),this.x+a*.5,this.y+o*.5,`giant`);continue}if(s>t+i.radius*.6)continue;this.heatOfFight=Math.min(1,this.heatOfFight+.25);let c=r===5?Math.min(Math.max(i.bite,this.men*.13),this.men*.29):i.bite*(this.info.endless?Math.max(1,this.weight)**.7:1);this.bite(c,this.fx[n],this.fy[n],`foe`),r===5?this.hurt(n,this.fmax[n],2):this.hurt(n,1e6,.6)}for(let t of this.fires){if(t.t-=e,t.bite-=e,t.bite>0)continue;t.bite=.45;let n=this.inside(`circle`,t.x,t.y,t.r);n&&this.bite(n*this.weight*.07,t.x,t.y,`fire`)}this.fires=this.fires.filter(e=>e.t>0)}tire(e){this.info.lone&&(this.fhp[e]=Math.min(this.fhp[e],this.dps*Math.min(2,1+this.info.lone*.1)))}inside(e,t,n,r){let i=0;for(let a=0;a<this.shown;a++){let o=this.x+this.offX[a]-t,s=this.y+this.lunge+this.offY[a]-n;(e===`lane`?Math.abs(o)<r:o*o+s*s<r*r)&&i++}return i}mark(e){this.marks.push(e),this.emit({is:`mark`,mark:e})}runMarks(e){if(this.marks.length){for(let t of this.marks){if(t.t+=e,t.t<t.time||!t.force)continue;let n=this.inside(t.shape,t.x,t.y,t.r),r=n?Math.max(1,n*this.weight*t.force):0;this.emit({is:`land`,mark:t,n:r});let i=n>this.shown*(t.kind===`charge`||t.kind===`pounce`?.1:0);(t.kind===`charge`||t.kind===`pounce`)&&(this.queenHit=i),r&&(i&&t.kind!==`arrow`&&t.kind!==`spear`&&t.kind!==`sting`&&this.giantHits++,this.bite(r,t.shape===`lane`?this.x:t.x,t.shape===`lane`?this.y:t.y,`mark`)),t.kind===`pot`&&this.fires.push({x:t.x,y:t.y,r:t.r*.8,t:1.3,bite:.45})}this.marks=this.marks.filter(e=>e.t<e.time)}}get pressure(){let e=this.level.power,t=Math.max(0,this.finaleTime-40),n=[`ships`,`ram`,`spara`].includes(this.level.finale)?Math.max(0,this.finaleTime-55):0;return e*Math.min(2,Math.max(.3,(this.dps*.7/e)**.6))*(this.info.fury??1)*(this.info.endless?1+t/25+(t/28)**2:1+n/25+(n/30)**2)}startFinale(){this.phase=`finale`,this.y=this.arena;let t=this.level.power*this.level.finaleSeconds*Math.min(2,Math.max(.5,(this.dps*.7/this.level.power)**.5)),n=this.info.lone?Math.min(t,this.dps*(10+1.5*this.info.lone)):t,r=(e,t,r,i,a,o=0)=>this.targets.push({part:e,x:t,y:this.arena+r,hw:i,hp:n*a,max:n*a,bump:0,row:o,t:0}),i=(e,t,n=1)=>({x:0,y:this.arena+e,hp:n,max:n,stage:0,act:t,t:0,time:1.6,flash:0,cool:1,struck:!1});if(this.level.finale===`giant`)this.giant=i(19,`enter`,n);else if(this.level.finale===`bridge`)for(let e of[-1,1])r(`pier`,e*3.25,8,1.15,.2,0),r(`pier`,e*3.25,13.5,1.15,.2,1);else if(this.level.finale===`duel`)this.giant=i(27,`enter`,n);else if(this.level.finale===`herd`)this.herdHp=n;else if(this.level.finale===`wheels`)this.wheels=[{x:-2.9},{x:2.9}],this.lit=this.x>0?0:1,this.turning=this.level.finaleSeconds,this.streamWait=1.2;else if(this.level.finale===`ships`){this.share=n/e.FLEET;for(let e of[0,1,2])this.moor(e,e*2.6)}else this.level.finale===`ram`?(r(`hull`,0,11.5,2.3,1),this.streamWait=.5):this.level.finale===`spara`?(this.share=n,this.rank(),this.giant=i(23,`idle`,n*.42)):this.level.finale===`stand`?(this.turning=this.level.finaleSeconds*1.6,this.herdHp=n,this.streamWait=.6):(r(`tower`,-3.75,14.2,1.3,.25,0),r(`tower`,3.75,14.2,1.3,.25,1),r(`gate`,0,14.6,2.3,.5,2));this.emit({is:`finale`})}runFinale(e){this.finaleTime+=e;for(let t of this.targets)t.bump=Math.max(0,t.bump-e*6);if(this.moveGiant(e),this.phase!==`finale`)return;if(this.level.finale===`ships`)return this.runShips(e);if(this.level.finale===`stand`)return this.runStand(e);if(this.level.finale===`ram`)return this.runRam(e);if(this.level.finale===`spara`)return this.runSpara(e);if(this.level.finale===`giant`)return;if(this.level.finale===`duel`)return this.runDuel(e);if(this.level.finale===`herd`)return this.runHerd(e);if(this.level.finale===`wheels`)return this.runWheels(e);let t=this.pressure,n=Math.min(1.7,1+this.finaleTime/55);if((this.streamWait-=e)<=0){if(this.level.finale===`bridge`){this.streamWait=.34;let e=Math.max(2,t/55),r=Math.max(1,Math.round(t*.52*this.streamWait*n/e));for(let t=0;t<r;t++)this.spawn(0,this.rng.range(-1.6,1.6),this.arena+24+this.rng.range(-.4,.4),e,0);this.rng.chance(.045)&&this.spawn(2,this.rng.range(-1,1),this.arena+24,e*5,0)}else{this.streamWait=4.6/n;let e=Math.max(1.5,t/70),r=Math.min(60,Math.round(t*1.05/e)),i=this.rng.chance(.5)?1:-1;for(let t=0;t<r;t++)this.spawn(+!!this.rng.chance(.55),i*this.rng.range(1.9,4.6),this.arena+13.4+this.rng.range(-.4,2.4),e,0)}}if(this.level.finale===`wall`&&(this.targets.filter(e=>e.part===`tower`).forEach((t,r)=>{if(t.hp<=0||(this.potWait[r]-=e)>0)return;this.potWait[r]=3.5/n;let i={shape:`circle`,x:this.x+this.rng.range(-.7,.7),y:this.arena+this.rng.range(-.4,.7),r:1.35,t:0,time:1.35,kind:`pot`,force:.36,fx:t.x,fy:t.y};this.mark(i),this.emit({is:`loose`,x:t.x,y:t.y,mark:i})}),(this.volleyWait-=e)<=0)){this.volleyWait=3.4/n;let e=this.x;for(let t=0;t<6;t++){let n={shape:`circle`,x:e+this.rng.range(-1.25,1.25),y:this.arena+this.rng.range(-1.2,1.2),r:.6,t:-t*.05,time:1.15,kind:`arrow`,force:.4,fx:this.rng.range(-4,4),fy:this.arena+14.6};this.mark(n),this.emit({is:`loose`,x:n.fx,y:n.fy,mark:n})}}}get canHurt(){let t=this.giant;return!t||t.act===`fall`?!1:this.level.finale===`stand`?t.act!==`charge`:this.level.finale===`spara`?this.rows>=e.ROWS:this.level.finale===`giant`||this.level.finale===`duel`||this.level.finale===`herd`}get finaleLeft(){let t=this.giant,n=this.level.finale;if(n===`ships`)return 1-this.taken/e.FLEET;if(n===`stand`)return Math.max(0,Math.min(1-this.finaleTime/Math.max(1,this.turning),this.least));if(n===`spara`){let n=Math.max(0,1-this.targets.filter(e=>e.hp<=0).length/3);return this.rows<e.ROWS?.45+.55*(e.ROWS-1-this.rows+n)/e.ROWS:t?.45*Math.max(0,t.hp)/t.max:0}if(n===`giant`||n===`duel`)return t?Math.max(0,t.hp/t.max):1;if(n===`wheels`)return 1-this.turned;if(n===`herd`){if(t)return Math.max(0,t.hp)/t.max*.55;let e=0;for(let t=0;t<this.n;t++)this.fkind[t]===7&&(e+=this.fhp[t]);return .55+Math.max(0,[5,3,0][this.herdWave]*.09)+Math.min(.27,e/Math.max(1,this.herdHp))}return this.targets.reduce((e,t)=>e+Math.max(0,t.hp),0)/Math.max(1,this.targets.reduce((e,t)=>e+t.max,0))}send(e,t,n,r,i,a=60,o=C[e].hp*.8){let s=Math.max(o,t/a),c=Math.max(1,Math.round(t/s));for(let t=0;t<c;t++)this.spawn(e,Math.max(-4.7,Math.min(4.7,n+this.rng.range(-r,r))),this.arena+i+this.rng.range(0,2.6),s,0)}runDuel(e){this.finaleTime<3||(this.streamWait-=e)>0||(this.streamWait=4.4,this.send(+!this.rng.chance(.6),this.pressure*1.7*Math.min(1.9,1+this.finaleTime/45),this.rng.range(-2.4,2.4),2,23))}moveQueen(e,t,n,r){let i=this.arena,a=i+12.5,o=t.act;if(t.act===`enter`)t.y=Math.max(a,t.y-e*9.5),n&&this.act(`call`,1.3);else if(t.act===`ride`){if(t.cool-=e*r,t.x=3.1*Math.sin((this.finaleTime+1)*1.25*r),t.y+=(a+Math.sin(this.finaleTime*2.3)*.8-t.y)*Math.min(1,e*2),t.cool>0)return;let n=this.rng.next();n<.62?this.act(`ready`,.55/r):n<.9?this.act(`throw`,1.15/r):this.act(`call`,1.3)}else if(t.act===`ready`){if(t.x+=Math.max(-9*e,Math.min(9*e,Math.max(-3.5,Math.min(3.5,this.x))-t.x)),!n)return;let a=.62/r+(t.y-i)/17;this.act(`charge`,a),this.mark({shape:`lane`,x:t.x,y:i,r:1.3,t:0,time:a,kind:`charge`,force:.62,fx:t.x,fy:t.y})}else if(t.act===`charge`){if(t.time-t.t<(a-i)/17&&(t.y=Math.max(i-9,t.y-e*17)),!n)return;this.queenHit?(t.act=`back`,t.t=0,t.time=1.5,t.y=i+24,t.cool=1):(t.y=i+3.6,this.act(`rear`,1.75/Math.sqrt(r))),this.queenHit=!1}else if(t.act===`throw`&&!t.struck&&t.t>t.time*.5){t.struck=!0;let e=3+t.stage;for(let n=0;n<e;n++){let r={shape:`circle`,x:Math.max(-4.4,Math.min(4.4,this.x+(n-(e-1)/2)*1.75+this.rng.range(-.3,.3))),y:i+this.rng.range(-.5,.5),r:.85,t:-n*.1,time:1,kind:`spear`,force:.55,fx:t.x,fy:t.y};this.mark(r),this.emit({is:`loose`,x:t.x,y:t.y,mark:r})}}else if(t.act===`call`&&!t.struck&&t.t>t.time*.45){t.struck=!0;let e=5+2*t.stage,n=this.rng.chance(.5)?1:-1;for(let t=0;t<e;t++)this.spawn(6,n*(1+t%3*1.1),i+25+Math.floor(t/3)*1.5,Math.max(4,this.pressure*1.25/e),0)}else if(t.act===`back`){let n=t.y>a+3?10:9.5;t.y+=Math.max(-n*e,Math.min(n*e,a-t.y))}n&&t.act===o&&(o===`rear`?this.act(`back`,1):o!==`ride`&&o!==`charge`&&o!==`ready`&&(this.act(`ride`,1e9),t.cool=1.5))}queenHit=!1;runHerd(e){let t=Math.min(1.7,1+this.finaleTime/60);if(!this.giant){let t=0;for(let e=0;e<this.n;e++)this.fkind[e]===7&&!this.fdead[e]&&t++;if((this.herdWait-=e)<=0||!t){let e=e=>e.forEach((e,t)=>{this.spawn(7,e,this.arena+21+t%2*2.5,this.herdHp*.09,0),this.send(0,this.pressure*.38,e,1,26,26)});this.herdWave===0?e([-2.4,2.4]):this.herdWave===1&&e([-3.4,0,3.4]),this.herdWave<2?(this.herdWave++,this.herdWait=11.5,this.emit({is:`giant`,act:`call`})):(this.giant={x:0,y:this.arena+27,hp:this.herdHp*.55,max:this.herdHp*.55,stage:0,act:`enter`,t:0,time:3.2,flash:0,cool:1.2,struck:!1},this.emit({is:`giant`,act:`enter`}))}}(this.streamWait-=e)>0||(this.streamWait=4.8/t,this.send(this.rng.chance(.75)?0:3,this.pressure*(this.giant?.75:.5),this.rng.range(-3,3),1.6,25,50))}moveMemnon(e,t,n,r){let i=this.arena,a=t.act;if(t.act===`enter`)t.y-=e*3.4,n&&this.act(`call`,1.6);else if(t.act===`walk`){if(t.y=Math.max(i+7.6,t.y-e*.95*r),t.x+=Math.max(-e,Math.min(e,this.x*.7-t.x))*r,t.cool-=e*r,t.cool>0)return;let n=this.rng.next();if(n<.36)this.act(`slam`,2/r),this.mark({shape:`circle`,x:this.x,y:i+.2,r:2.05,t:0,time:1.2/r,kind:`slam`,force:.58,fx:t.x,fy:t.y});else if(n<.68){let e=this.x>.4?1:this.x<-.4?-1:this.rng.chance(.5)?1:-1;this.act(`sweep`,2.3/r),t.cool=e,this.mark({shape:`lane`,x:e*2.75,y:i,r:2.3,t:0,time:1.45/r,kind:`sweep`,force:.46,fx:t.x,fy:t.y})}else n<.9?this.act(`throw`,1.5/r):this.act(`call`,1.6)}else if(t.act===`throw`&&!t.struck&&t.t>t.time*.45){t.struck=!0;for(let e=0;e<4+t.stage;e++){let n={shape:`circle`,x:Math.max(-4.4,Math.min(4.4,this.x+this.rng.range(-.35,.35)+(e%3-1)*1.9)),y:i+this.rng.range(-.4,.4),r:.9,t:-e*.24,time:1,kind:`spear`,force:.45,fx:t.x,fy:t.y};this.mark(n),this.emit({is:`loose`,x:t.x,y:t.y,mark:n})}}else t.act===`call`&&!t.struck&&t.t>t.time*.4&&(t.struck=!0,this.send(0,this.pressure*.9,0,4.2,22,60),t.stage&&this.spawn(7,this.x>0?-3.2:3.2,i+23,Math.min(this.pressure*1.4,this.dps*(this.info.lone??1/0)),0));n&&t.act===a&&a!==`walk`&&(this.act(`walk`,1e9),t.cool=1.1)}static TURNS=6;runWheels(t){let n=Math.min(1.8,1+this.finaleTime/50),r=this.wheels[this.lit],i=Math.max(0,Math.min(1,1.35-Math.abs(this.x-r.x)/1.15)),a=Math.floor(this.turned*e.TURNS+1e-6);this.turned=Math.min(1,this.turned+i*t/this.turning);let o=Math.floor(this.turned*e.TURNS+1e-6);if(o>a){if(this.lit=1-this.lit,this.score+=250,this.emit({is:`turn`,done:o}),this.turned>=.999){this.emit({is:`collapse`}),this.win();return}o%2==0&&this.gain(Math.max(2,Math.round(this.men*.05)),0,this.arena+5),(o===1||o===2)&&this.serpents.push({side:this.lit?1:-1,x:0,y:0,hp:1,max:1,act:`hide`,t:0,time:.2,flash:0,cool:0,tx:0,ty:0,bites:0})}if((this.streamWait-=t)<=0){this.streamWait=3.9/n;let e=this.rng.chance(.65)?this.lit?1:-1:this.rng.chance(.5)?1:-1;this.send(+!this.rng.chance(.6),this.pressure*2,e*3.6,1.1,10.5),this.rng.chance(.4*n)&&this.send(2,this.pressure*.45,-e*3,1,12,5)}this.moveSerpents(t)}moveSerpents(e){for(let t of this.serpents){t.t+=e,t.flash=Math.max(0,t.flash-e*7);let n=(e,n)=>{t.act=e,t.t=0,t.time=n,this.emit({is:`serpent`,act:e,side:t.side})},r=this.phase!==`finale`;r&&t.act!==`flee`&&t.act!==`hide`&&n(`flee`,1.2);let i=t.side*3.6,a=this.arena+6.2;if(t.act===`hide`){if(t.t<t.time||r)continue;t.x=t.side*5,t.y=a,t.hp=t.max=this.pressure*2.5,t.bites=0,n(`rise`,1.3)}else if(t.act===`rise`)t.x+=(i-t.x)*Math.min(1,e*3),t.t>=t.time&&(n(`sway`,1e9),t.cool=.9);else if(t.act===`sway`){if(t.x+=(i+Math.sin(t.t*1.7)*.5-t.x)*Math.min(1,e*3),t.y+=(a-t.y)*Math.min(1,e*3),(t.cool-=e)>0)continue;t.tx=Math.max(-4,Math.min(4,this.x)),t.ty=this.arena+.3,n(`strike`,1.75),this.mark({shape:`circle`,x:t.tx,y:t.ty,r:1.55,t:0,time:1.05,kind:`fang`,force:.58,fx:t.x,fy:t.y})}else t.act===`strike`&&t.t>=t.time?++t.bites>=4?n(`flee`,1.2):(n(`sway`,1e9),t.cool=1.5):t.act===`flee`&&t.t>=t.time&&(t.act=`hide`,t.t=0,t.time=6)}}hurtSerpent(e,t){e.hp-=t,e.flash=1,e.hp>0||(this.score+=400,this.marks=this.marks.filter(t=>t.kind!==`fang`||Math.abs(t.x-e.tx)>.01),e.act=`flee`,e.t=0,e.time=1.2,this.emit({is:`serpent`,act:`flee`,side:e.side}))}static FLEET=7;share=1;moor(e,t=0){this.targets.push({part:`ship`,x:(e-1)*3.35,y:this.arena+11.5,hw:1.3,hp:this.share,max:this.share,bump:0,row:e,t:-t})}runShips(e){let t=Math.min(1.7,1+this.finaleTime/70);for(let t of this.targets){if(t.t+=e,t.hp<=0||t.gone)continue;let n=9.5-this.tier*.2;t.t>=n&&t.t-e<n&&this.emit({is:`sail`,target:t}),t.t>n&&(t.y+=e*Math.min(2.2,(t.t-n)*.55)),t.y<this.arena+21||(t.gone=!0,this.escaped++,this.emit({is:`escape`,target:t}))}for(let e of[...this.targets])(e.gone||e.hp<=0)&&e.row>=0&&(this.moor(e.row,1.6),e.row=-1);if((this.streamWait-=e)<=0){this.streamWait=3.6/t;let e=this.targets.filter(e=>!e.gone&&e.hp>0&&e.t<9),n=e.length?this.rng.pick(e):null;this.send(+!this.rng.chance(.7),this.pressure*1.35,n?.x??0,1.1,10,50),this.rng.chance(.3*t)&&this.send(2,this.pressure*.4,-(n?.x??0),1,10.5,6)}this.volley(e,3.6/t,5,12)}volley(e,t,n,r){if((this.volleyWait-=e)>0)return;this.volleyWait=t;let i=this.x;for(let e=0;e<n;e++){let t={shape:`circle`,x:i+this.rng.range(-1.25,1.25),y:this.arena+this.rng.range(-1.2,1.2),r:.6,t:-e*.05,time:1.15,kind:`arrow`,force:.36,fx:this.rng.range(-4,4),fy:this.arena+r};this.mark(t),this.emit({is:`loose`,x:t.fx,y:t.fy,mark:t})}}runStand(e){let t=Math.min(1.9,1+this.finaleTime/45);if(!this.giant&&this.finaleTime>5&&(this.giant={x:0,y:this.arena+24,hp:this.herdHp*.78,max:this.herdHp*.78,stage:0,act:`enter`,t:0,time:1.7,flash:0,cool:1,struck:!1},this.emit({is:`giant`,act:`enter`})),this.finaleTime>=this.turning){this.emit({is:`collapse`}),this.win();return}if((this.streamWait-=e)>0)return;this.streamWait=3.5/t;let n=this.rng.next();n<.3?this.send(2,this.pressure*1.5,-3.7,.8,9.5,9):this.send(n<.75?0:1,this.pressure*2.1,this.rng.range(-2.6,2.6),1.9,22,60),this.rng.chance(.45)&&this.send(3,this.pressure*.4,this.rng.range(-3,3),1,20,6)}moveManticore(e,t,n,r){let i=this.arena,a=i+11.5,o=t.act;if(t.act===`enter`)t.y=Math.max(a,t.y-e*8),n&&this.act(`call`,1.3);else if(t.act===`ride`){t.cool-=e*r;let n=3.3*Math.sin(this.finaleTime*.95*r);if(t.x+=Math.max(-5*e,Math.min(5*e,n-t.x)),t.y+=(a-t.y)*Math.min(1,e*2),t.cool>0)return;let i=this.rng.next();i<.45?this.act(`ready`,.7/r):i<.88?this.act(`throw`,1.3/r):this.act(`call`,1.3)}else if(t.act===`ready`){if(!n)return;let e=1.05/Math.sqrt(r);this.act(`charge`,e),this.mark({shape:`circle`,x:Math.max(-3.6,Math.min(3.6,this.x)),y:i+.2,r:1.95,t:0,time:e,kind:`pounce`,force:.52,fx:t.x,fy:t.y}),t.cool=Math.max(-3.6,Math.min(3.6,this.x))}else if(t.act===`charge`){let a=Math.max(e,t.time-t.t+e);if(t.x+=(t.cool-t.x)*Math.min(1,e/a),t.y+=(i+3.4-t.y)*Math.min(1,e/a),!n)return;this.act(this.queenHit?`back`:`rear`,this.queenHit?1.1:1.7/Math.sqrt(r)),this.queenHit=!1}else if(t.act===`throw`&&!t.struck&&t.t>t.time*.45){t.struck=!0;let e=5+t.stage*2,n=this.rng.chance(.5)?1:-1;for(let r=0;r<e;r++){let a={shape:`circle`,x:Math.max(-4.5,Math.min(4.5,n*(-4.3+8.6*r/(e-1)))),y:i+this.rng.range(-.3,.3),r:.92,t:-r*.16,time:1,kind:`sting`,force:.4,fx:t.x,fy:t.y};this.mark(a),this.emit({is:`loose`,x:t.x,y:t.y,mark:a})}}else t.act===`call`&&!t.struck&&t.t>t.time*.4?(t.struck=!0,this.send(1,this.pressure*1.1,0,4,22,40)):t.act===`back`&&(t.y+=Math.max(-10*e,Math.min(10*e,a-t.y)));n&&t.act===o&&(o===`rear`?this.act(`back`,.9):o!==`ride`&&o!==`charge`&&o!==`ready`&&(this.act(`ride`,1e9),t.cool=1.4))}get ramWide(){return this.radius+.45}runRam(e){let t=Math.min(1.8,1+this.finaleTime/50),n=this.targets[0],r=n.hp<=n.max*.34?2:+(n.hp<=n.max*.67);if(n.x=2.5*Math.sin(this.finaleTime*(.62+.14*r+.03*this.tier)),r>n.row){n.row=r,this.score+=500,this.emit({is:`break`,stage:r});let e=this.x>0?1:-1;this.serpents.push({side:r===1?e:-(this.serpents[0]?.side??e),x:0,y:0,hp:1,max:1,act:`hide`,t:0,time:.3,flash:0,cool:0,tx:0,ty:0,bites:0})}if(this.surge>0){let t=this.surge;if(this.surge+=e,this.surge<.42){this.lunge=8.4*(this.surge/.42)**2;for(let e=0;e<this.n;e++){let t=this.fy[e]-this.y;this.fdead[e]||t>this.lunge+2.2||t<-1||Math.abs(this.fx[e]-this.ramX)>this.ramWide||(C[this.fkind[e]].big?t>this.lunge+1.2&&this.hurt(e,this.dps*.12,1):this.hurt(e,1e6,1.6))}}else if(t<.42){let e=Math.abs(this.ramX-n.x)<n.hw+.35;if(this.rams=e?this.rams+1:0,this.bestRams=Math.max(this.bestRams,this.rams),this.emit({is:`ram`,hit:e,x:this.ramX}),e&&(this.score+=200,n.bump=1,n.hp-=n.max*.1,n.hp<=0&&this.breakTarget(n),this.phase!==`finale`))return}else this.lunge=8.4*Math.max(0,1-(this.surge-.42)/.95)**1.5;this.surge>1.4&&(this.surge=this.lunge=0)}else this.wound=Math.min(1,this.wound+e/(3.3-.25*r)),this.wound>=1&&(this.wound=0,this.surge=1e-6,this.ramX=this.x);if(this.moveSerpents(e),(this.streamWait-=e)<=0){this.streamWait=3.3/t;let e=this.rng.chance(.5)?1:-1;this.send(+!this.rng.chance(.65),this.pressure*2,e*this.rng.range(1,3.4),1.3,15,50),this.rng.chance(.3*t)&&this.send(2,this.pressure*.5,-e*2.6,1.2,16,5)}if((this.potWait[0]-=e)>0)return;this.potWait[0]=4.2/t;let i={shape:`circle`,x:this.x+this.rng.range(-.6,.6),y:this.arena+this.rng.range(-.3,.5),r:1.35,t:0,time:1.35,kind:`pot`,force:.34,fx:n.x,fy:n.y};this.mark(i),this.emit({is:`loose`,x:n.x,y:n.y,mark:i})}static ROWS=3;rank(){let e=this.share*(.17+.04*this.rows)/3.6;this.targets=[0,1,2,3,4,5].map(t=>({part:`shield`,x:(t-2.5)*1.67,y:this.arena+17.5,hw:.835,hp:e,max:e,bump:0,row:this.rows,t:0}))}runSpara(t){let n=Math.min(1.8,1+this.finaleTime/55),r=this.targets;if(r.length){let e=r[0].y,n=this.arena+this.radius+.9,i=Math.min(t*(.95+.1*this.rows+.04*this.tier),e-n);for(let e of r)e.t+=t,e.y-=Math.max(0,i);if(r[0].y<=n+.05&&(this.clash-=t)<=0){this.clash=1;let e=r.filter(e=>e.hp>0&&Math.abs(e.x-this.x)<this.radius+e.hw).length,t=Math.max(1,this.men*.05*e);this.emit({is:`clash`,y:r[0].y,n:t}),e&&this.bite(t,this.x,r[0].y,`foe`);for(let e of r)e.y+=1.3}}else this.rows<e.ROWS&&(this.clash-=t)<=0&&this.rank();if((this.streamWait-=t)<=0){this.streamWait=4/n;let e=r.filter(e=>e.hp<=0),t=e.length?this.rng.pick(e).x:this.rng.range(-3,3);this.send(+!this.rng.chance(.65),this.pressure*(r.length?.85:1.6),t,1.4,21,50)}r.length&&this.volley(t,3.3/n,6,19)}rout(){let t=this.targets[0].y;if(this.rows++,this.score+=600,this.emit({is:`rout`,y:t}),this.targets=[],this.clash=1.5,this.rows<e.ROWS)return;let n=this.giant;this.act(`enter`,1.6),n.y=this.arena+23}moveLamassu(e,t,n,r){let i=this.arena,a=t.act;if(this.wind=0,t.act===`enter`)t.y-=e*6.2,n&&this.act(`call`,1.4);else if(t.act===`walk`){if(t.y+=Math.max(-1.1*e,Math.min(4*e,i+9.5-t.y))*r,t.x+=Math.max(-1.5*e,Math.min(1.5*e,this.x*.8-t.x))*r,t.cool-=e*r,t.cool>0)return;let n=this.rng.next();n<.34?this.act(`ready`,.6/r):n<.64?(this.act(`slam`,1.9/r),this.mark({shape:`circle`,x:this.x,y:i+.2,r:2,t:0,time:1.2/r,kind:`slam`,force:.55,fx:t.x,fy:t.y})):n<.9?(this.act(`gust`,2.3),t.cool=this.x>.5?1:this.x<-.5?-1:this.rng.chance(.5)?1:-1,this.mark({shape:`lane`,x:t.cool*3.05,y:i,r:1.95,t:0,time:2,kind:`sweep`,force:.45,fx:t.x,fy:t.y})):this.act(`call`,1.4)}else if(t.act===`gust`)t.t>.35&&t.t<1.9&&(this.wind=t.cool*(2.6+.6*t.stage));else if(t.act===`ready`){if(t.x+=Math.max(-9*e,Math.min(9*e,Math.max(-3.4,Math.min(3.4,this.x))-t.x)),!n)return;let a=.75/r+(t.y-i)/15;this.act(`charge`,a),this.mark({shape:`lane`,x:t.x,y:i,r:1.4,t:0,time:a,kind:`charge`,force:.58,fx:t.x,fy:t.y})}else if(t.act===`charge`){if(t.time-t.t<(t.y-i-3.4)/15+.02&&(t.y=Math.max(i+3.4,t.y-e*15)),!n)return;this.act(this.queenHit?`back`:`rear`,this.queenHit?1.3:1.8/Math.sqrt(r)),this.queenHit=!1}else t.act===`back`?t.y+=Math.max(-9*e,Math.min(9*e,i+11-t.y)):t.act===`call`&&!t.struck&&t.t>t.time*.4&&(t.struck=!0,this.send(0,+this.pressure,0,4.2,22,60));n&&t.act===a&&(a===`rear`?this.act(`back`,1.1):a!==`walk`&&a!==`charge`&&a!==`ready`&&(this.act(`walk`,1e9),t.cool=1.1))}act(e,t){let n=this.giant;n.act=e,n.t=0,n.time=t,n.struck=!1,this.emit({is:`giant`,act:e})}moveGiant(t){let n=this.giant;if(!n||(n.t+=t,n.flash=Math.max(0,n.flash-t*7),n.act===`fall`))return;let r=n.t>=n.time,i=1+n.stage*.22+this.tier*.05;if(this.phase!==`finale`)this.wind=0,r&&this.act(`idle`,2);else{if(this.level.finale===`stand`)return this.moveManticore(t,n,r,i);if(this.level.finale===`spara`)return this.rows<e.ROWS?void 0:this.moveLamassu(t,n,r,i);if(this.level.finale===`duel`)return this.moveQueen(t,n,r,i);if(this.level.finale===`herd`)return this.moveMemnon(t,n,r,i);if(this.level.finale===`giant`){let e=this.arena+6.6,a=n.act;if(n.act===`enter`)n.y-=t*2.6,r&&this.act(`roar`,1.4);else if(n.act===`walk`){if(n.y=Math.max(e,n.y-t*1.05*i),n.x+=Math.max(-1.3*t,Math.min(1.3*t,this.x-n.x))*i,n.cool-=t*i,n.cool<=0){let e=this.rng.next();e<.5?(this.act(`slam`,2/i),this.mark({shape:`circle`,x:this.x,y:this.arena+.2,r:1.95,t:0,time:1.2/i,kind:`slam`,force:.62,fx:n.x,fy:n.y})):e<.8?this.act(`hurl`,1.75/i):this.act(`roar`,1.4)}}else if(n.act===`hurl`&&!n.struck&&n.t>n.time*.5){n.struck=!0;for(let e=0;e<2+n.stage;e++){let t={shape:`circle`,x:Math.max(-4.2,Math.min(4.2,this.x+(e-(1+n.stage)/2)*2.3+this.rng.range(-.4,.4))),y:this.arena+this.rng.range(-.5,.5),r:1.15,t:-e*.22,time:1,kind:`rock`,force:.55,fx:n.x-1.6,fy:n.y};this.mark(t),this.emit({is:`loose`,x:t.fx,y:t.fy,mark:t})}}else if(n.act===`roar`&&!n.struck&&n.t>n.time*.35){n.struck=!0;let e=Math.max(2,this.pressure/45),t=Math.round(this.pressure*(.9+.35*n.stage)/e);for(let n=0;n<t;n++)this.spawn(+!this.rng.chance(.75),this.rng.range(-4.5,4.5),this.arena+19+this.rng.range(0,3),e,0)}r&&n.act===a&&a!==`walk`&&(this.act(`walk`,1e9),n.cool=1.15)}else if(n.act===`enter`||n.act===`idle`){if(!r)return;if(this.level.finale===`bridge`){this.act(`surge`,2.4/i);let e=this.x>1.3?1:this.x<-1.3?-1:this.rng.chance(.5)?1:-1;n.x=e*5.6,this.mark({shape:`lane`,x:e*3.2,y:this.arena,r:1.85,t:0,time:1.44/i,kind:`wave`,force:.5,fx:n.x,fy:n.y})}else if(this.level.finale===`ships`){let e=Math.max(-3.9,Math.min(3.9,this.x));this.act(`aim`,2.1/i),n.x=e,this.mark({shape:`lane`,x:e,y:this.arena,r:1.05,t:0,time:1.3/i,kind:`thrust`,force:.5,fx:e,fy:n.y})}else this.act(`aim`,2.2/i),this.mark({shape:`lane`,x:this.x,y:this.arena,r:.95,t:0,time:1.36/i,kind:`beam`,force:.5,fx:n.x,fy:n.y})}else r&&this.act(`idle`,2.5/i)}}hurtGiant(e){let t=this.giant;t.act===`enter`&&(e*=.25),t.act===`rear`&&(e*=1.7),t.hp-=e,t.flash=1,this.least=Math.min(this.least,Math.max(0,t.hp/t.max));let n=t.hp<=t.max*.34?2:+(t.hp<=t.max*.67);t.hp<=0?(this.score+=2e3,this.act(`fall`,2.2),this.win()):n>t.stage&&(t.stage=n,this.wind=0,this.level.finale!==`duel`&&(t.y=Math.min(this.arena+15,t.y+2.2)),this.marks=this.marks.filter(e=>![`slam`,`sweep`,`charge`,`pounce`].includes(e.kind)),this.score+=500,this.act(`reel`,1.3),this.emit({is:`break`,stage:n}))}breakTarget(t){if(t.hp=0,this.score+=t.part===`gate`||t.part===`hull`?1500:t.part===`shield`?150:500,this.emit({is:`target`,target:t}),t.part===`hull`)return this.emit({is:`collapse`}),this.win();if(t.part===`shield`){this.targets.filter(e=>e.hp<=0).length>=3&&this.rout();return}if(t.part===`ship`){this.taken++,this.taken>=e.FLEET?(this.emit({is:`collapse`}),this.win()):this.taken>=2&&!this.giant?(this.giant={x:0,y:this.arena+17,hp:1,max:1,stage:0,act:`enter`,t:0,time:1.9,flash:0,cool:0,struck:!1},this.emit({is:`giant`,act:`enter`})):this.giant&&this.taken===5&&(this.giant.stage=1);return}let n=this.targets.filter(e=>e.hp>0);if(this.level.finale===`bridge`){if(this.giant?this.giant.stage++:(this.giant={x:Math.sign(t.x)*5.6,y:this.arena+12.5,hp:1,max:1,stage:0,act:`enter`,t:0,time:1.9,flash:0,cool:0,struck:!1},this.emit({is:`giant`,act:`enter`})),this.drown(t.y-1.2,t.y+1.2),n.length)return;this.emit({is:`collapse`}),this.drown(this.arena+4.5,this.arena+19),this.win()}else t.part===`gate`?(this.gateFirst=n.length>0,this.emit({is:`collapse`}),this.win()):this.giant?this.giant.stage++:(this.giant={x:0,y:this.arena+19.5,hp:1,max:1,stage:0,act:`enter`,t:0,time:1.8,flash:0,cool:0,struck:!1},this.emit({is:`giant`,act:`enter`}))}drown(e,t){for(let n=0;n<this.n;n++)this.fy[n]<e||this.fy[n]>t||this.fdead[n]||(this.drowned++,this.hurt(n,1e6,0))}win(){this.phase=`won`,this.marks=[],this.fires=[];for(let e=0;e<this.n;e++)!this.fdead[e]&&this.fy[e]<this.y+30&&this.hurt(e,1e6,1.2);this.sweep(),this.score+=Math.round(this.men)*20+Math.max(0,Math.round((60-this.finaleTime)*25)),this.score=Math.round(this.score*(1+this.tier*.25)/10)*10,this.emit({is:`end`,won:!0})}earned(e){return e.is===`relic`?this.relic:this.phase===`won`?e.is===`men`?this.men>=e.n:e.is===`unhurt`?this.giantHits===0:e.is===`swift`?this.finaleTime<=e.n:e.is===`drowned`?this.drowned>=e.n:e.is===`trampled`?this.trampled>=e.n:e.is===`fleet`?this.escaped===0:e.is===`wall`?this.wall*100>=e.n:e.is===`rams`?this.bestRams>=e.n:!this.gateFirst:!1}},n=[{id:`landing`,start:{men:5,weapon:`sling`},end:85,scripts:[`gfjghAjfgRlhg`,`gfjfgAhjgfRlg`,`gjfghAfjgRhlg`],weapons:[`javelin`,`bow`],heat:[.34,.66],finale:`giant`,finaleSeconds:19,medals:[{is:`men`,n:100},{is:`relic`},{is:`unhurt`}],relic:`relic_helmet`,giant:`cycnus`,theme:`beach`,stars:[15e3,19e3]},{id:`scamander`,start:{men:7,weapon:`sling`},end:120,scripts:[`gfjsgAhajgbRslhg`,`gjfagAsjhgRblfg`,`gfjagAhsjgbRlhg`],weapons:[`bow`,`javelin`,`fire`,`twin`],heat:[.46,.8],finale:`bridge`,finaleSeconds:24,medals:[{is:`men`,n:140},{is:`relic`},{is:`drowned`,n:40}],relic:`relic_shield`,giant:`scamander`,theme:`river`,stars:[54e3,63e3]},{id:`walls`,start:{men:10,weapon:`bow`},end:170,scripts:[`gfjcgAhbjgaRclhbg`,`gjfcgAbajghRslcbg`,`gfjbgAchajgRblhcg`],weapons:[`twin`,`fire`,`hero`],heat:[.43,.82],gold:.8,finale:`wall`,finaleSeconds:23,medals:[{is:`men`,n:190},{is:`relic`},{is:`towers`}],relic:`relic_mask`,giant:`apollo`,theme:`city`,stars:[54500,59500]},{id:`amazons`,start:{men:9,weapon:`bow`},end:170,scripts:[`gfjrgAhrjgbRrlg`,`gjfrgArjhgRbrlg`,`gfjrgAhjrgfRlrg`],weapons:[`twin`,`fire`,`axe`],heat:[.45,.82],gold:.9,finale:`duel`,finaleSeconds:15,medals:[{is:`men`,n:180},{is:`relic`},{is:`unhurt`}],relic:`relic_belt`,giant:`penthesilea`,theme:`wheat`,look:{0:`amazon`,3:`amazon_archer`},stars:[47e3,54e3]},{id:`memnon`,start:{men:11,weapon:`bow`},end:200,scripts:[`gfjegAhajgeRclhg`,`gjfegAehjgaRblhg`,`gfjagAehjgbRelhg`],weapons:[`fire`,`longbow`,`axe`],heat:[.45,.84],gold:.8,finale:`herd`,finaleSeconds:22,medals:[{is:`men`,n:200},{is:`relic`},{is:`trampled`,n:220}],relic:`relic_armor`,giant:`memnon`,theme:`dawn`,army:`myrmidon`,look:{0:`aethiop`,2:`aethiop_guard`,3:`aethiop_archer`,1:`aethiop_runner`},stars:[73e3,81e3]},{id:`horse`,start:{men:11,weapon:`bow`},end:210,scripts:[`zgjzgAhcjgbRclhg`,`zgjzgAchjgaRblcg`,`zjgzgAhbjgcRlahg`],weapons:[`torch`,`axe`,`hero`],heat:[.4,.72],gold:.55,finale:`wheels`,finaleSeconds:21,medals:[{is:`men`,n:200},{is:`relic`},{is:`swift`,n:32}],relic:`relic_palladium`,giant:`serpent`,theme:`night`,army:`raider`,look:{0:`watchman`,5:`firecart`},stars:[65e3,71500]}],r={0:`persian`,1:`saka`,2:`immortal`,3:`persian_archer`,4:`persian_brute`,5:`scythed`,6:`persian_rider`},F=[{id:`troy`,battles:n,packs:[`amazons`,`dawn`,`night`]},{id:`persia`,battles:[{id:`marathon`,start:{men:8,weapon:`lead`},end:150,scripts:[`gfjvgAhwjgbRvlg`,`gjfvgAwjhgRrvlg`,`gfjwgAvhjgfRlvg`],weapons:[`recurve`,`fire`,`dory`],heat:[.36,.6],finale:`ships`,finaleSeconds:16,medals:[{is:`men`,n:160},{is:`relic`},{is:`fleet`}],relic:`relic_miltiades`,giant:`phantom`,theme:`marathon`,army:`hoplite`,look:r,allies:!0,stars:[38500,44e3]},{id:`thermopylae`,start:{men:10,weapon:`lead`},end:170,scripts:[`gfjhgAvwjgbRhig`,`gjfvgAhjigRwbhg`,`gfjwgAhvjgiRhbg`],weapons:[`recurve`,`dory`,`pitch`],heat:[.35,.58],gold:.72,finale:`stand`,finaleSeconds:24,hold:!0,medals:[{is:`men`,n:170},{is:`relic`},{is:`wall`,n:80}],relic:`relic_lion`,giant:`manticore`,theme:`pass`,army:`spartan`,look:r,allies:!0,stars:[61500,67500]},{id:`salamis`,start:{men:10,weapon:`lead`},end:180,scripts:[`gfjcgAhsjgbRclhg`,`gjfsgAchjgaRblcg`,`gfjcgAhajgsRblhg`],weapons:[`recurve`,`fire`,`pitch`],heat:[.36,.58],gold:.72,finale:`ram`,finaleSeconds:22,afloat:!0,medals:[{is:`men`,n:180},{is:`relic`},{is:`rams`,n:4}],relic:`relic_throne`,giant:`ketos`,theme:`strait`,army:`hoplite`,look:{0:`boat_persian`,1:`boat_saka`,2:`boat_immortal`,3:`boat_archer`,4:`boat_brute`,5:`galley`},allies:!0,stars:[56e3,67e3]},{id:`plataea`,start:{men:12,weapon:`lead`},end:210,scripts:[`gfjrgAvwjgbRcrlg`,`gjfwgArjhgcRbvig`,`gfjvgAcrjgwRblhg`],weapons:[`recurve`,`dory`,`pitch`,`fire`],heat:[.36,.56],gold:.72,finale:`spara`,finaleSeconds:24,medals:[{is:`men`,n:210},{is:`relic`},{is:`unhurt`}],relic:`relic_column`,giant:`lamassu`,theme:`plataea`,army:`spartan`,look:r,allies:!0,stars:[58e3,69500]}],packs:[`persia`,`monsters`,`greece`]}].slice(0,2),se=F.flatMap(e=>e.battles),ce={landing:[`gfjbg`,`jgfbg`,`gjfrg`],scamander:[`gjsAhg`,`jsgAfg`,`gsjAlg`],walls:[`gjcaAg`,`jgacAl`,`gcjaAg`],amazons:[`gjrArg`,`jrgArg`,`grjArl`],memnon:[`gjeAhg`,`jegAfg`,`gejAel`],horse:[`zgjcAg`,`zjgcAl`,`zjzAgg`],marathon:[`gvjwAg`,`jwgAvl`,`gjvAhg`],thermopylae:[`gwjiAg`,`jigAwl`,`gjvAig`],salamis:[`gcjsAg`,`jcgAcl`,`gjcAhg`],plataea:[`grjwAg`,`jwgArl`,`gjvAcg`]},le=[`javelin`,`bow`,`twin`,`fire`,`torch`,`axe`,`longbow`,`hero`,`recurve`,`dory`,`pitch`],ue=e=>1+.5*e+.05*e**2+.006*e**3,de=(e=new Date)=>e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate(),fe={cycnus:`Cycnus`,penthesilea:`Penthesilea`,lamassu:`the winged bull`},pe={cycnus:`Cicno`,penthesilea:`Pentesilea`,lamassu:`el toro alado`},me={greeks:`Greeks`,legend:`The legend`,real:`What we know`,ours:`Our twist`,play:`Play`,pause:`Pause`,resume:`Resume`,retry:`Play again`,map:`War map`,next:`Next battle`,close:`Close`,settings:`Settings`,story:`The story`,sound:`Sounds`,music:`Music`,buzz:`Vibration`,language:`Language`,locked:`Win the battle before this one first`,soon:`Coming later`,score:`Score`,best:`Best`,tier:`Difficulty`,hall:`Relic hall`,march:`The Long March`,daily:`Today's road, the same for everyone`,free:`A new road every time`,goOn:`Carry on with your march`,legs:e=>`${e} ${e===1?`battle`:`battles`} won`,missing:`Hidden in a golden jar`,wars:{troy:{name:`The Trojan War`,foe:`Trojans`,ending:`Troy has fallen`,endingText:[`The Greeks burned the city and sailed for home. Few had an easy journey: Odysseus took ten years to reach Ithaca.`,`Around 1200 BC the great palaces of Greece fell too, and writing was forgotten there for some 400 years. The story survived because singers passed it on by heart until someone wrote it down.`]},persia:{name:`The Persian Wars`,foe:`Persians`,ending:`Greece stays free`,endingText:[`Persia never invaded Greece again. Athens built the Parthenon where the invaders had burned its temples, and it still stands.`,`About 150 years later Alexander led an army the other way and burned the palace of the Persian kings at Persepolis.`]}},relics:{relic_helmet:{name:`Boar-tusk helmet`,note:`Slices of tusk from dozens of boars, sewn onto leather. Homer describes one, and real ones have been found in graves.`},relic_shield:{name:`The shield of Achilles`,note:`Homer spends more than a hundred lines on the pictures the god Hephaestus worked into it: cities, vineyards, a dance and the stars.`},relic_mask:{name:`Golden mask`,note:`Found at Mycenae in 1876 and named after King Agamemnon. It is really more than 300 years older than this war.`},relic_belt:{name:`Belt of the Amazon queen`,note:`Fetching it was one of the twelve labours of Heracles. The queen who wore it was Hippolyta, Penthesilea's sister.`},relic_armor:{name:`Memnon's armour`,note:`Hephaestus made it, as he did for Achilles. The poem that told this story is lost: only a summary is left.`},relic_palladium:{name:`The Palladium`,note:`A small wooden statue of Athena. Troy could not fall while it stood there, so Odysseus and Diomedes crept in and stole it.`},relic_miltiades:{name:`Helmet of Miltiades`,note:`It was dug up at Olympia, with his name cut into the rim: Miltiades gave this to Zeus. He may well have worn it at Marathon.`},relic_lion:{name:`The lion of Leonidas`,note:`Herodotus says a stone lion stood on the hill where the last of the Spartans died, in honour of their king.`},relic_throne:{name:`Xerxes' chair`,note:`He sat on a hillside to watch his fleet win at Salamis. Ancient writers say his silver-footed chair ended up in Athens, among the treasures of the Acropolis.`},relic_column:{name:`The Serpent Column`,note:`Three bronze snakes twisted into one, with the names of the 31 Greek cities that fought. It stood at Delphi. What is left of it is now in Istanbul.`}},medal:(e,t)=>e.is===`men`?`Win with ${e.n} soldiers or more`:e.is===`relic`?`Break the golden jar`:e.is===`unhurt`?`Win without ${fe[t]??`the champion`} hitting you`:e.is===`drowned`?`Send ${e.n} enemies into the river`:e.is===`trampled`?`Let fleeing elephants crush ${e.n} enemies`:e.is===`towers`?`Bring down both towers before the gate`:e.is===`fleet`?`Let no ship get away`:e.is===`wall`?`Keep ${e.n}% of the wall standing`:e.is===`rams`?`Ram the flagship ${e.n} times in a row without missing`:`Win the last fight in ${e.n} seconds`,stories:{landing:{name:`The Landing`,when:`About 1200 BC`,winner:`greeks`,legend:`An oracle said the first Greek ashore would die. Protesilaus jumped anyway, and Hector killed him. Then Achilles met Cycnus, a son of Poseidon whom no blade could cut, and strangled him with the straps of his own helmet.`,real:`Nobody can prove this landing happened. The gear is real, though: helmets sewn from boar tusks have been found in Greek graves of the period, and slings and javelins were everyday weapons.`,ours:`Cycnus was no giant, and he fought alone.`},scamander:{name:`The Scamander`,when:`About 1200 BC`,winner:`greeks`,legend:`Achilles filled the river with so many dead that its god rose against him and tried to drown him. The gods had to send fire to boil the water before the river would let go.`,real:`The river is still there, in Turkey, where it is called the Karamenderes. Its mud has filled the bay beside Troy, so the ruins now stand several kilometres from the sea.`,ours:`Homer mentions no wooden bridge. We built one so you could bring it down.`},walls:{name:`The Walls of Troy`,when:`About 1200 BC`,winner:`foe`,legend:`Patroclus tried to climb the wall three times, and three times Apollo threw him back. The walls never fell to an attack: it took a wooden horse to get inside.`,real:`You can still visit the walls. One of the cities on the site burned around 1180 BC, and arrowheads and sling stones were found in the ruins. Hittite letters of the time name a city, Wilusa, that is probably Troy.`,ours:`Here you can do what the Greeks never managed, and break down the gate.`},amazons:{name:`The Amazon Queen`,when:`About 1200 BC`,winner:`greeks`,legend:`After Hector died, Penthesilea brought her Amazons to help Troy and drove the Greeks back to their ships. Achilles killed her, and the story says he fell in love with her as she died.`,real:`Amazons were long thought to be pure invention. Then archaeologists opened graves of the Scythians, riders from the plains north of the Black Sea, and found women buried with bows, spears and old battle wounds. They lived some centuries after this war.`,ours:`In 1200 BC armies used chariots. Cavalry that charged like hers came a few centuries later.`},memnon:{name:`Memnon, Son of the Dawn`,when:`About 1200 BC`,winner:`greeks`,legend:`Memnon, king of the Ethiopians, marched to Troy with a great army and armour made by the god Hephaestus. Achilles killed him in single combat. His mother was the Dawn, and the morning dew is said to be her tears.`,real:`Nothing proves this march, but Nubia, south of Egypt, was famous for its archers: the Egyptians called it the Land of the Bow. Two giant statues that the Greeks named after Memnon still stand in Egypt. They really show the pharaoh Amenhotep III.`,ours:`The legend has no elephants. Some did live in Syria back then, and Egyptian kings hunted them.`},horse:{name:`The Wooden Horse`,when:`About 1180 BC`,winner:`greeks`,legend:`The Greeks pretended to sail home and left a great wooden horse. The priest Laocoön warned Troy not to trust it, and two serpents came out of the sea and killed him. The Trojans pulled the horse inside and feasted. That night the soldiers hidden in it opened the gates.`,real:`No trace of a horse has ever been found. Some think it was a machine for attacking walls, others that it stands for an earthquake, because Poseidon was the god of both horses and earthquakes.`,ours:`The serpents came only for Laocoön and his sons. Here they come back to guard the gate.`},marathon:{name:`Marathon`,when:`490 BC`,winner:`greeks`,legend:`In the middle of the fight a Greek called Epizelus went blind, though nothing had touched him. He said a giant soldier had come at him, with a beard that covered his whole shield, and had killed the man at his side.`,real:`The Athenians were outnumbered and attacked anyway. Herodotus counts 192 of them dead against some 6,400 Persians, and seven ships captured on the beach. The runner who brought the news and dropped dead only appears in books written centuries later.`,ours:`The giant walked past Epizelus and was never seen again. Here he stays to guard the ships.`},thermopylae:{name:`Thermopylae`,when:`480 BC`,winner:`foe`,legend:`King Leonidas held a narrow pass with a few thousand Greeks, 300 of them Spartans. When someone said the Persian arrows would hide the sun, a Spartan named Dienekes answered that they would fight in the shade.`,real:`The pass ran between the mountain and the sea, with an old wall across it. It held for two days, until a local man showed the Persians a path around the back. Persian arrowheads have been dug up on the hill of the last stand.`,ours:`The manticore was not there. A Greek doctor at the Persian court wrote about it: a lion with a man's face and a stinging tail.`},salamis:{name:`Salamis`,when:`480 BC`,winner:`greeks`,legend:`Themistocles sent Xerxes a false message to lure his huge fleet into a narrow strait. The king had his chair set on a hillside to watch his ships win, and saw them crash into each other and sink.`,real:`A Greek warship, the trireme, had 170 rowers and a bronze ram, and sank its enemies by hitting them in the side. Aeschylus, who probably fought here, wrote a play about it, and it is the oldest one we still have.`,ours:`No sea monster took part. The Greeks did have a word for one, ketos, and scientists still call whales cetaceans because of it.`},plataea:{name:`Plataea`,when:`479 BC`,winner:`greeks`,legend:`Nothing could wound Masistius, who led the Persian cavalry. Under his red tunic he wore a coat of golden scales, until someone noticed and struck him in the face.`,real:`This battle ended the invasion. The Persians shot from behind a wall of wicker shields planted in the ground, and once the Spartans broke through it they could not hold.`,ours:`Winged bulls with human faces guarded the gates of Persian palaces, but only in stone. The chariots with blades came some 80 years later.`}}},he={greeks:`Griegos`,legend:`La leyenda`,real:`Lo que sabemos`,ours:`Nuestra versión`,play:`Jugar`,pause:`Pausa`,resume:`Seguir`,retry:`Jugar otra vez`,map:`Mapa de la guerra`,next:`Siguiente batalla`,close:`Cerrar`,settings:`Ajustes`,story:`La historia`,sound:`Sonidos`,music:`Música`,buzz:`Vibración`,language:`Idioma`,locked:`Primero gana la batalla anterior`,soon:`Llegará más adelante`,score:`Puntos`,best:`Récord`,tier:`Dificultad`,hall:`Sala de reliquias`,march:`La larga marcha`,daily:`El camino de hoy, igual para todos`,free:`Un camino nuevo cada vez`,goOn:`Sigue con tu marcha`,legs:e=>`${e} ${e===1?`batalla ganada`:`batallas ganadas`}`,missing:`Está en una vasija de oro`,wars:{troy:{name:`La guerra de Troya`,foe:`Troyanos`,ending:`Troya ha caído`,endingText:[`Los griegos quemaron la ciudad y pusieron rumbo a casa. Pocos tuvieron un viaje fácil: Odiseo tardó diez años en llegar a Ítaca.`,`Hacia 1200 a. C. también cayeron los grandes palacios de Grecia, y allí se olvidó la escritura durante unos 400 años. La historia sobrevivió porque los cantores la pasaron de memoria hasta que alguien la escribió.`]},persia:{name:`Las guerras médicas`,foe:`Persas`,ending:`Grecia sigue libre`,endingText:[`Persia no volvió a invadir Grecia. Atenas levantó el Partenón donde los invasores habían quemado sus templos, y todavía sigue en pie.`,`Unos 150 años después, Alejandro llevó un ejército en sentido contrario y quemó el palacio de los reyes persas en Persépolis.`]}},relics:{relic_helmet:{name:`Casco de colmillos`,note:`Láminas de colmillo de decenas de jabalíes, cosidas sobre cuero. Homero describe uno, y en las tumbas han aparecido cascos de verdad.`},relic_shield:{name:`El escudo de Aquiles`,note:`Homero dedica más de cien versos a las escenas que el dios Hefesto grabó en él: ciudades, viñedos, un baile y las estrellas.`},relic_mask:{name:`Máscara de oro`,note:`Apareció en Micenas en 1876 y le pusieron el nombre del rey Agamenón. En realidad es más de 300 años anterior a esta guerra.`},relic_belt:{name:`Cinturón de la reina amazona`,note:`Conseguirlo fue uno de los doce trabajos de Heracles. Lo llevaba la reina Hipólita, hermana de Pentesilea.`},relic_armor:{name:`La armadura de Memnón`,note:`La hizo Hefesto, igual que la de Aquiles. El poema que contaba esta historia se perdió: solo queda un resumen.`},relic_palladium:{name:`El Paladio`,note:`Una pequeña estatua de Atenea, de madera. Mientras estuviera en Troya la ciudad no podía caer, así que Odiseo y Diomedes entraron a robarla.`},relic_miltiades:{name:`El casco de Milcíades`,note:`Apareció en Olimpia con su nombre grabado en el borde: Milcíades se lo ofreció a Zeus. Es muy posible que lo llevara en Maratón.`},relic_lion:{name:`El león de Leónidas`,note:`Heródoto cuenta que un león de piedra honraba al rey en la colina donde murieron los últimos espartanos.`},relic_throne:{name:`La silla de Jerjes`,note:`Se sentó en una ladera para ver ganar a su flota en Salamina. Los autores antiguos dicen que su silla de patas de plata acabó en Atenas, entre los tesoros de la Acrópolis.`},relic_column:{name:`La Columna de las Serpientes`,note:`Tres serpientes de bronce enroscadas, con los nombres de las 31 ciudades griegas que lucharon. Estaba en Delfos. Lo que queda de ella está hoy en Estambul.`}},medal:(e,t)=>e.is===`men`?`Gana con ${e.n} soldados o más`:e.is===`relic`?`Rompe la vasija de oro`:e.is===`unhurt`?`Gana sin que ${pe[t]??`el campeón`} te golpee`:e.is===`drowned`?`Tira a ${e.n} enemigos al río`:e.is===`trampled`?`Haz que los elefantes en fuga aplasten a ${e.n} enemigos`:e.is===`towers`?`Derriba las dos torres antes que la puerta`:e.is===`fleet`?`Que no escape ninguna nave`:e.is===`wall`?`Conserva en pie el ${e.n} % del muro`:e.is===`rams`?`Embiste la nave insignia ${e.n} veces seguidas sin fallar`:`Gana el combate final en ${e.n} segundos`,stories:{landing:{name:`El desembarco`,when:`Hacia 1200 a. C.`,winner:`greeks`,legend:`Un oráculo dijo que el primer griego en pisar la playa moriría. Protesilao saltó de todos modos y Héctor lo mató. Después Aquiles se enfrentó a Cicno, un hijo de Poseidón al que ningún filo podía cortar, y lo estranguló con las correas de su propio casco.`,real:`Nadie puede demostrar que este desembarco ocurriera. El equipo sí es real: en tumbas griegas de la época se han encontrado cascos hechos con colmillos de jabalí, y las hondas y jabalinas eran armas corrientes.`,ours:`Cicno no era un gigante, y peleó solo.`},scamander:{name:`El Escamandro`,when:`Hacia 1200 a. C.`,winner:`greeks`,legend:`Aquiles llenó el río de tantos muertos que su dios se alzó contra él e intentó ahogarlo. Los dioses tuvieron que mandar fuego para hervir el agua antes de que el río lo soltara.`,real:`El río sigue ahí, en Turquía, donde se llama Karamenderes. Su barro ha rellenado la bahía junto a Troya, así que las ruinas están hoy a varios kilómetros del mar.`,ours:`Homero no menciona ningún puente de madera. Lo construimos para que puedas derribarlo.`},walls:{name:`Las murallas de Troya`,when:`Hacia 1200 a. C.`,winner:`foe`,legend:`Patroclo intentó escalar la muralla tres veces, y tres veces Apolo lo echó atrás. Las murallas nunca cayeron en un ataque: hizo falta un caballo de madera para entrar.`,real:`Las murallas todavía se pueden visitar. Una de las ciudades del lugar ardió hacia 1180 a. C., y entre las ruinas aparecieron puntas de flecha y piedras de honda. Cartas hititas de la época nombran una ciudad, Wilusa, que probablemente es Troya.`,ours:`Aquí puedes hacer lo que los griegos nunca lograron: echar abajo la puerta.`},amazons:{name:`La reina de las amazonas`,when:`Hacia 1200 a. C.`,winner:`greeks`,legend:`Tras la muerte de Héctor, Pentesilea llevó a sus amazonas a ayudar a Troya e hizo retroceder a los griegos hasta sus naves. Aquiles la mató, y cuenta la historia que se enamoró de ella mientras moría.`,real:`Durante mucho tiempo se creyó que las amazonas eran pura invención. Luego se abrieron tumbas de los escitas, jinetes de las llanuras al norte del mar Negro, y aparecieron mujeres enterradas con arcos, lanzas y viejas heridas de guerra. Vivieron unos siglos después de esta guerra.`,ours:`En 1200 a. C. los ejércitos usaban carros. Una caballería que cargara como la suya llegó unos siglos más tarde.`},memnon:{name:`Memnón, hijo de la Aurora`,when:`Hacia 1200 a. C.`,winner:`greeks`,legend:`Memnón, rey de los etíopes, marchó a Troya con un gran ejército y una armadura hecha por el dios Hefesto. Aquiles lo mató en combate singular. Su madre era la Aurora, y dicen que el rocío de la mañana son sus lágrimas.`,real:`Nada prueba esta marcha, pero Nubia, al sur de Egipto, era famosa por sus arqueros: los egipcios la llamaban la Tierra del Arco. En Egipto siguen en pie dos estatuas gigantes a las que los griegos dieron el nombre de Memnón. En realidad representan al faraón Amenhotep III.`,ours:`En la leyenda no hay elefantes. Algunos sí vivían entonces en Siria, y los reyes egipcios los cazaban.`},horse:{name:`El caballo de madera`,when:`Hacia 1180 a. C.`,winner:`greeks`,legend:`Los griegos fingieron volver a casa y dejaron un gran caballo de madera. El sacerdote Laocoonte avisó a Troya de que no se fiara, y dos serpientes salieron del mar y lo mataron. Los troyanos metieron el caballo en la ciudad y lo celebraron. Esa noche, los soldados escondidos dentro abrieron las puertas.`,real:`Nunca se ha encontrado rastro de un caballo. Unos creen que era una máquina para atacar murallas; otros, que representa un terremoto, porque Poseidón era el dios de los caballos y también de los terremotos.`,ours:`Las serpientes vinieron solo a por Laocoonte y sus hijos. Aquí vuelven para guardar la puerta.`},marathon:{name:`Maratón`,when:`490 a. C.`,winner:`greeks`,legend:`En plena batalla, un griego llamado Epicelo se quedó ciego sin que nada lo tocara. Contó que se le había echado encima un soldado gigante, con una barba que le cubría todo el escudo, y que había matado al hombre de al lado.`,real:`Los atenienses eran menos y atacaron de todos modos. Heródoto cuenta 192 muertos suyos frente a unos 6400 persas, y siete naves capturadas en la playa. El corredor que llevó la noticia y cayó muerto solo aparece en libros escritos siglos después.`,ours:`El gigante pasó junto a Epicelo y nadie volvió a verlo. Aquí se queda a guardar las naves.`},thermopylae:{name:`Las Termópilas`,when:`480 a. C.`,winner:`foe`,legend:`El rey Leónidas defendió un paso estrecho con unos miles de griegos, 300 de ellos espartanos. Cuando alguien dijo que las flechas persas taparían el sol, un espartano llamado Diéneces respondió que lucharían a la sombra.`,real:`El paso iba entre la montaña y el mar, y lo cruzaba un viejo muro. Aguantó dos días, hasta que un hombre de la zona enseñó a los persas un sendero para rodearlo. En la colina de la última resistencia se han encontrado puntas de flecha persas.`,ours:`La mantícora no estuvo allí. La describió un médico griego de la corte persa: un león con cara de hombre y una cola con aguijón.`},salamis:{name:`Salamina`,when:`480 a. C.`,winner:`greeks`,legend:`Temístocles envió a Jerjes un mensaje falso para atraer su enorme flota a un estrecho. El rey mandó poner su silla en una ladera para ver ganar a sus naves, y las vio chocar unas con otras y hundirse.`,real:`La nave de guerra griega, el trirreme, llevaba 170 remeros y un espolón de bronce, y hundía a sus enemigos golpeándolos de costado. Esquilo, que probablemente luchó aquí, escribió una obra sobre la batalla, y es la más antigua que conservamos.`,ours:`No participó ningún monstruo marino. Los griegos sí tenían una palabra para ellos, ketos, y de ahí viene que a las ballenas las llamemos cetáceos.`},plataea:{name:`Platea`,when:`479 a. C.`,winner:`greeks`,legend:`Nada podía herir a Masistio, el jefe de la caballería persa. Bajo la túnica roja llevaba una coraza de escamas de oro, hasta que alguien se dio cuenta y lo golpeó en la cara.`,real:`Esta batalla acabó con la invasión. Los persas disparaban detrás de un muro de escudos de mimbre clavados en el suelo, y cuando los espartanos lo rompieron ya no pudieron resistir.`,ours:`Los toros alados con cara humana guardaban las puertas de los palacios persas, pero solo en piedra. Los carros con cuchillas llegaron unos 80 años después.`}}},ge=()=>_.lang===`es`?he:me,_e=1e3,ve=1001,ye=1002,be=1003,xe=1004,Se=1005,Ce=1006,we=1007,Te=1008,Ee=1009,I=1010,et=1011,tt=1012,nt=1013,rt=1014,it=1015,at=1016,ot=1017,st=1018,ct=1020,L=35902,lt=35899,R=1021,z=1022,ut=1023,dt=1026,ft=1027,pt=1028,mt=1029,ht=1030,gt=1031,_t=1033,vt=33776,yt=33777,bt=33778,xt=33779,St=35840,Ct=35841,wt=35842,Tt=35843,Et=36196,en=37492,tn=37496,nn=37488,rn=37489,an=37490,on=37491,sn=37808,cn=37809,ln=37810,un=37811,dn=37812,fn=37813,pn=37814,mn=37815,hn=37816,gn=37817,_n=37818,vn=37819,yn=37820,bn=37821,xn=36492,Sn=36494,Cn=36495,wn=36283,Tn=36284,En=36285,er=36286,tr=2300,nr=2301,rr=2302,ir=2303,ar=2400,or=2401,sr=2402,cr=3200,lr=`srgb`,ur=`srgb-linear`,dr=`linear`,fr=`srgb`,pr=7680,mr=35044,hr=35048,gr=`300 es`,_r=2e3;function vr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var yr={};function br(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function xr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=xr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=xr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Sr(...e){let t=e.join(` `);t in yr||(yr[t]=!0,B(...e))}var Cr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},wr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Tr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Er=1234567,ei=Math.PI/180,ti=180/Math.PI;function ni(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Tr[e&255]+Tr[e>>8&255]+Tr[e>>16&255]+Tr[e>>24&255]+`-`+Tr[t&255]+Tr[t>>8&255]+`-`+Tr[t>>16&15|64]+Tr[t>>24&255]+`-`+Tr[n&63|128]+Tr[n>>8&255]+`-`+Tr[n>>16&255]+Tr[n>>24&255]+Tr[r&255]+Tr[r>>8&255]+Tr[r>>16&255]+Tr[r>>24&255]).toLowerCase()}function ri(e,t,n){return Math.max(t,Math.min(n,e))}function ii(e,t){return(e%t+t)%t}function ai(e,t,n){return(1-n)*e+n*t}function oi(e){return 2**Math.floor(Math.log2(e))}function si(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ci(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=si(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function li(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=si(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ui={DEG2RAD:ei,RAD2DEG:ti,generateUUID:ni,clamp:ri,euclideanModulo:ii,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ai,damp:function(e,t,n,r){return ai(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ii(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Er=e);let t=Er+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ei},radToDeg:function(e){return e*ti},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:oi,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:li,denormalize:ci},di=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ri(this.x,e.x,t.x),this.y=ri(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ri(this.x,e,t),this.y=ri(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ri(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ri(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ri(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ri(this.x,e.x,t.x),this.y=ri(this.y,e.y,t.y),this.z=ri(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ri(this.x,e,t),this.y=ri(this.y,e,t),this.z=ri(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ri(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pi.copy(this).projectOnVector(e),this.sub(pi)}reflect(e){return this.sub(pi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ri(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pi=new H,mi=new fi,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Sr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hi.makeScale(e,t)),this}rotate(e){return Sr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hi.makeRotation(-e)),this}translate(e,t){return Sr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hi=new U,gi=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_i=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vi=function(){let e={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yi(e.r),e.g=yi(e.g),e.b=yi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bi(e.r),e.g=bi(e.g),e.b=bi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?dr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ur]:{primaries:t,whitePoint:r,transfer:dr,toXYZ:gi,fromXYZ:_i,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:lr},outputColorSpaceConfig:{drawingBufferColorSpace:lr}},[lr]:{primaries:t,whitePoint:r,transfer:fr,toXYZ:gi,fromXYZ:_i,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:lr}}}),e}();function yi(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xi,Si=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xi===void 0&&(xi=vr(`canvas`)),xi.width=e.width,xi.height=e.height;let t=xi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yi(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yi(t[e]/255)*255):t[e]=yi(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ci=0,wi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ci++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ti(r[t].image)):e.push(Ti(r[t]))}else e=Ti(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ti(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Si.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Ei=0,ea=new H,ta=class e extends wr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ve,i=ve,a=Ce,o=Te,s=ut,c=Ee,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=ni(),this.name=``,this.source=new wi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new di(0,0),this.repeat=new di(1,1),this.center=new di(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _e:e.x-=Math.floor(e.x);break;case ve:e.x=e.x<0?0:1;break;case ye:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case _e:e.y-=Math.floor(e.y);break;case ve:e.y=e.y<0?0:1;break;case ye:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ta.DEFAULT_IMAGE=null,ta.DEFAULT_MAPPING=300,ta.DEFAULT_ANISOTROPY=1;var na=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ri(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ri(this.x,e.x,t.x),this.y=ri(this.y,e.y,t.y),this.z=ri(this.z,e.z,t.z),this.w=ri(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ri(this.x,e,t),this.y=ri(this.y,e,t),this.z=ri(this.z,e,t),this.w=ri(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ri(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends wr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new na(0,0,e,t),this.scissorTest=!1,this.viewport=new na(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ta({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ia=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends ta{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=be,this.minFilter=be,this.wrapR=ve,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},oa=class extends ta{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=be,this.minFilter=be,this.wrapR=ve,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sa=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ca.setFromMatrixColumn(e,0).length(),i=1/ca.setFromMatrixColumn(e,1).length(),a=1/ca.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ua,e,da)}lookAt(e,t,n){let r=this.elements;return ma.subVectors(e,t),ma.lengthSq()===0&&(ma.z=1),ma.normalize(),fa.crossVectors(n,ma),fa.lengthSq()===0&&(Math.abs(n.z)===1?ma.x+=1e-4:ma.z+=1e-4,ma.normalize(),fa.crossVectors(n,ma)),fa.normalize(),pa.crossVectors(ma,fa),r[0]=fa.x,r[4]=pa.x,r[8]=ma.x,r[1]=fa.y,r[5]=pa.y,r[9]=ma.y,r[2]=fa.z,r[6]=pa.z,r[10]=ma.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ca.set(r[0],r[1],r[2]).length(),o=ca.set(r[4],r[5],r[6]).length(),s=ca.set(r[8],r[9],r[10]).length();i<0&&(a=-a),la.copy(this);let c=1/a,l=1/o,u=1/s;return la.elements[0]*=c,la.elements[1]*=c,la.elements[2]*=c,la.elements[4]*=l,la.elements[5]*=l,la.elements[6]*=l,la.elements[8]*=u,la.elements[9]*=u,la.elements[10]*=u,t.setFromRotationMatrix(la),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_r,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_r,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ca=new H,la=new sa,ua=new H(0,0,0),da=new H(1,1,1),fa=new H,pa=new H,ma=new H,ha=new sa,ga=new fi,_a=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ri(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ri(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ri(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ri(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ri(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ri(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ha.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ha,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ga.setFromEuler(this),this.setFromQuaternion(ga,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_a.DEFAULT_ORDER=`XYZ`;var va=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ya=0,ba=new H,xa=new fi,Sa=new sa,Ca=new H,wa=new H,Ta=new H,Ea=new fi,eo=new H(1,0,0),to=new H(0,1,0),no=new H(0,0,1),ro={type:`added`},io={type:`removed`},ao={type:`childadded`,child:null},oo={type:`childremoved`,child:null},so=!0,co=!0,lo=class e extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ya++}),this.uuid=ni(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new _a,r=new fi,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sa},normalMatrix:{value:new U}}),this.matrix=new sa,this.matrixWorld=new sa,this.matrixAutoUpdate=so,this.matrixWorldAutoUpdate=co,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.multiply(xa),this}rotateOnWorldAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.premultiply(xa),this}rotateX(e){return this.rotateOnAxis(eo,e)}rotateY(e){return this.rotateOnAxis(to,e)}rotateZ(e){return this.rotateOnAxis(no,e)}translateOnAxis(e,t){return ba.copy(e).applyQuaternion(this.quaternion),this.position.add(ba.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eo,e)}translateY(e){return this.translateOnAxis(to,e)}translateZ(e){return this.translateOnAxis(no,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sa.lookAt(wa,Ca,this.up):Sa.lookAt(Ca,wa,this.up),this.quaternion.setFromRotationMatrix(Sa),r&&(Sa.extractRotation(r.matrixWorld),xa.setFromRotationMatrix(Sa),this.quaternion.premultiply(xa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ro),ao.child=e,this.dispatchEvent(ao),ao.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(io),oo.child=e,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ro),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,Ta),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,Ea,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Sr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),so}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Sr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),so=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Sr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),co}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Sr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),co=e}};lo.DEFAULT_UP=new H(0,1,0);var uo=class extends lo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fo={type:`move`},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new uo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new uo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new uo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new uo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ho={h:0,s:0,l:0},go={h:0,s:0,l:0};function _o(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var vo=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vi.workingColorSpace){return this.r=e,this.g=t,this.b=n,vi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vi.workingColorSpace){if(e=ii(e,1),t=ri(t,0,1),n=ri(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_o(i,r,e+1/3),this.g=_o(i,r,e),this.b=_o(i,r,e-1/3)}return vi.colorSpaceToWorking(this,r),this}setStyle(e,t=lr){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lr){let n=mo[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lr){return vi.workingToColorSpace(yo.copy(this),e),Math.round(ri(yo.r*255,0,255))*65536+Math.round(ri(yo.g*255,0,255))*256+Math.round(ri(yo.b*255,0,255))}getHexString(e=lr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vi.workingColorSpace){vi.workingToColorSpace(yo.copy(this),t);let n=yo.r,r=yo.g,i=yo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vi.workingColorSpace){return vi.workingToColorSpace(yo.copy(this),t),e.r=yo.r,e.g=yo.g,e.b=yo.b,e}getStyle(e=lr){vi.workingToColorSpace(yo.copy(this),e);let t=yo.r,n=yo.g,r=yo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ho),this.setHSL(ho.h+e,ho.s+t,ho.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ho),e.getHSL(go),ho.s===0&&(ho.h=go.h),go.s===0&&(go.h=ho.h);let n=ai(ho.h,go.h,t),r=ai(ho.s,go.s,t),i=ai(ho.l,go.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yo=new vo;vo.NAMES=mo;var bo=class extends lo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _a,this.environmentIntensity=1,this.environmentRotation=new _a,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xo=new H,So=new H,Co=new H,wo=new H,To=new H,Eo=new H,es=new H,ts=new H,ns=new H,rs=new H,is=new na,as=new na,os=new na,ss=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xo.subVectors(e,t),r.cross(xo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xo.subVectors(r,t),So.subVectors(n,t),Co.subVectors(e,t);let a=xo.dot(xo),o=xo.dot(So),s=xo.dot(Co),c=So.dot(So),l=So.dot(Co),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wo)!==null&&wo.x>=0&&wo.y>=0&&wo.x+wo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wo.x),s.addScaledVector(a,wo.y),s.addScaledVector(o,wo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return is.setScalar(0),as.setScalar(0),os.setScalar(0),is.fromBufferAttribute(e,t),as.fromBufferAttribute(e,n),os.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(is,i.x),a.addScaledVector(as,i.y),a.addScaledVector(os,i.z),a}static isFrontFacing(e,t,n,r){return xo.subVectors(n,t),So.subVectors(e,t),xo.cross(So).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xo.subVectors(this.c,this.b),So.subVectors(this.a,this.b),xo.cross(So).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;To.subVectors(r,n),Eo.subVectors(i,n),ts.subVectors(e,n);let s=To.dot(ts),c=Eo.dot(ts);if(s<=0&&c<=0)return t.copy(n);ns.subVectors(e,r);let l=To.dot(ns),u=Eo.dot(ns);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(To,a);rs.subVectors(e,i);let f=To.dot(rs),p=Eo.dot(rs);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Eo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return es.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(es,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(To,a).addScaledVector(Eo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cs=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(us.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(us.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=us.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,us):us.fromBufferAttribute(r,t),us.applyMatrix4(e.matrixWorld),this.expandByPoint(us);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ds.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ds.copy(e.boundingBox)),ds.applyMatrix4(e.matrixWorld),this.union(ds)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,us),us.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(vs),ys.subVectors(this.max,vs),fs.subVectors(e.a,vs),ps.subVectors(e.b,vs),ms.subVectors(e.c,vs),!Cs(Ss,fs,ps,ms,ys)))return!1;hs.subVectors(ps,fs),gs.subVectors(ms,ps),_s.subVectors(fs,ms);let t=[0,-hs.z,hs.y,0,-gs.z,gs.y,0,-_s.z,_s.y,hs.z,0,-hs.x,gs.z,0,-gs.x,_s.z,0,-_s.x,-hs.y,hs.x,0,-gs.y,gs.x,0,-_s.y,_s.x,0];return Cs(t,fs,ps,ms,ys)?(bs.crossVectors(hs,gs),t=[bs.x,bs.y,bs.z],Cs(t,fs,ps,ms,ys)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,us).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(us).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new H,new H,new H,new H,new H,new H,new H,new H],us=new H,ds=new cs,fs=new H,ps=new H,ms=new H,hs=new H,gs=new H,_s=new H,vs=new H,ys=new H,bs=new H,xs=new H,Ss=[1,0,0,0,1,0,0,0,1];function Cs(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xs.fromArray(e,a);let o=i.x*Math.abs(xs.x)+i.y*Math.abs(xs.y)+i.z*Math.abs(xs.z),s=t.dot(xs),c=n.dot(xs),l=r.dot(xs);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ws=new H,Ts=new di,Es=0,ec=class extends wr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Es++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=mr,this.updateRanges=[],this.gpuType=it,this.version=0,this._normalizationScale=e===void 0?void 0:si(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ts.fromBufferAttribute(this,t),Ts.applyMatrix3(e),this.setXY(t,Ts.x,Ts.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.applyMatrix3(e),this.setXYZ(t,ws.x,ws.y,ws.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.applyMatrix4(e),this.setXYZ(t,ws.x,ws.y,ws.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.applyNormalMatrix(e),this.setXYZ(t,ws.x,ws.y,ws.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.transformDirection(e),this.setXYZ(t,ws.x,ws.y,ws.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ci(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?li(e,this.array):Math.round(e*t)}},tc=class extends ec{constructor(e,t,n){super(new Uint16Array(e),t,n)}},nc=class extends ec{constructor(e,t,n){super(new Uint32Array(e),t,n)}},rc=class extends ec{constructor(e,t,n){super(new Float32Array(e),t,n)}},ic=new cs,ac=new H,oc=new H,sc=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ic.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ac.subVectors(e,this.center);let t=ac.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ac,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ac.copy(e.center).add(oc)),this.expandByPoint(ac.copy(e.center).sub(oc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cc=0,lc=new sa,uc=new lo,dc=new H,fc=new cs,pc=new cs,mc=new H,hc=new H,gc=new H,_c=class e extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cc++}),this.uuid=ni(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?nc:tc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lc.makeRotationFromQuaternion(e),this.applyMatrix4(lc),this}rotateX(e){return lc.makeRotationX(e),this.applyMatrix4(lc),this}rotateY(e){return lc.makeRotationY(e),this.applyMatrix4(lc),this}rotateZ(e){return lc.makeRotationZ(e),this.applyMatrix4(lc),this}translate(e,t,n){return lc.makeTranslation(e,t,n),this.applyMatrix4(lc),this}scale(e,t,n){return lc.makeScale(e,t,n),this.applyMatrix4(lc),this}lookAt(e){return uc.lookAt(e),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dc).negate(),this.translate(dc.x,dc.y,dc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new rc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fc.setFromBufferAttribute(n),this.morphTargetsRelative?(hc.addVectors(this.boundingBox.min,fc.min),gc.addVectors(this.boundingBox.max,fc.max),this.boundingBox.expandByPoint(hc),this.boundingBox.expandByPoint(gc)):(this.boundingBox.expandByPoint(fc.min),this.boundingBox.expandByPoint(fc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(fc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pc.setFromBufferAttribute(n),this.morphTargetsRelative?(hc.addVectors(fc.min,pc.min),gc.addVectors(fc.max,pc.max),fc.expandByPoint(hc),fc.expandByPoint(gc)):(fc.expandByPoint(pc.min),fc.expandByPoint(pc.max))}fc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mc.fromBufferAttribute(a,t),o&&(dc.fromBufferAttribute(e,t),mc.add(dc)),r=Math.max(r,n.distanceToSquared(mc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ec(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new di,p=new di,m=new di,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ec(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mc.fromBufferAttribute(e,t),mc.normalize(),e.setXYZ(t,mc.x,mc.y,mc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ec(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=mr,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ni()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var bc=new H,xc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:si(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix4(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyNormalMatrix(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.transformDirection(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){br(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ec(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){br(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ci(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?li(e,this.data.array):Math.round(e*t)}},Sc=new H,Cc=new H,wc=new U,Tc=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Sc.subVectors(n,t).cross(Cc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Sc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wc.getNormalMatrix(e),r=this.coplanarPoint(Sc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ec=0,el=class extends wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=ni(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vo(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vo().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Tc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new di().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new di().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},tl=new H,nl=new H,rl=new H,il=new H,al=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tl.copy(this.origin).addScaledVector(this.direction,t),tl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){nl.copy(e).add(t).multiplyScalar(.5),rl.copy(t).sub(e).normalize(),il.copy(this.origin).sub(nl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(rl),o=il.dot(this.direction),s=-il.dot(rl),c=il.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(nl).addScaledVector(rl,d),f}intersectSphere(e,t){if(e.radius<0)return null;tl.subVectors(e.center,this.origin);let n=tl.dot(this.direction),r=tl.dot(tl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,tl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,P=k-te*A,oe=j-ee*N,F=M-te*N,se=oe*P-F*ae,ce=re*F-ie*oe,le=ae*ie-P*re;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=ne*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ol=class extends el{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new vo(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sl=new sa,cl=new al,ll=new sc,ul=new H,dl=new H,fl=new H,pl=new H,ml=new H,hl=new H,gl=new H,_l=new di,vl=new di,yl=new di,bl=new na,xl=new na,Sl=new H,Cl=new H,wl=class extends lo{constructor(e=new _c,t=new ol){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){xl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(bl.fromBufferAttribute(a[e],t),o?xl.addScaledVector(bl,r):xl.addScaledVector(bl.sub(n),r))}n.add(xl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(i),cl.copy(e.ray).recast(e.near),ll.containsPoint(cl.origin)===!1&&(cl.intersectSphere(ll,ul)===null||cl.origin.distanceToSquared(ul)>(e.far-e.near)**2)||(sl.copy(i).invert(),cl.copy(e.ray).applyMatrix4(sl),(n.boundingBox===null||cl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,cl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Tl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Tl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Tl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Tl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Tl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,dl),e.getVertexAttribute(`position`,c,fl),e.getVertexAttribute(`position`,l,pl);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Cl.copy(s),Cl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Cl);return c<n.near||c>n.far?null:{distance:c,point:Cl.clone(),object:e}}(e,t,n,r,dl,fl,pl,Sl);if(u){let t=new H;ss.getBarycoord(Sl,dl,fl,pl,t),i&&(e.getVertexAttribute(`uv`,s,_l),e.getVertexAttribute(`uv`,c,vl),e.getVertexAttribute(`uv`,l,yl),u.uv=new di().addScaledVector(_l,t.x).addScaledVector(vl,t.y).addScaledVector(yl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,_l),e.getVertexAttribute(`uv1`,c,vl),e.getVertexAttribute(`uv1`,l,yl),u.uv1=new di().addScaledVector(_l,t.x).addScaledVector(vl,t.y).addScaledVector(yl,t.z)),o&&(e.getVertexAttribute(`normal`,s,ml),e.getVertexAttribute(`normal`,c,hl),e.getVertexAttribute(`normal`,l,gl),u.normal=new H().addScaledVector(ml,t.x).addScaledVector(hl,t.y).addScaledVector(gl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};ss.getNormal(dl,fl,pl,n.normal),u.face=n,u.barycoord=t}return u}var El=class extends ta{constructor(e=null,t=1,n=1,r,i,a,o,s,c=be,l=be,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eu=new sc,tu=new di(.5,.5),nu=new H,ru=class{constructor(e=new Tc,t=new Tc,n=new Tc,r=new Tc,i=new Tc,a=new Tc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_r,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),eu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),eu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(eu)}intersectsSprite(e){return eu.center.set(0,0,0),eu.radius=.7071067811865476+tu.distanceTo(e.center),eu.applyMatrix4(e.matrixWorld),this.intersectsSphere(eu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nu.x=r.normal.x>0?e.max.x:e.min.x,nu.y=r.normal.y>0?e.max.y:e.min.y,nu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},iu=new sa,au=class e{constructor(){this.coordinateSystem=_r,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ru),n[e].setFromProjectionMatrix(iu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ru),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ou=class extends ta{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},su=class extends ta{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cu=class extends ta{constructor(e,t,n=rt,r,i,a,o=be,s=be,c,l=dt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lu=class extends cu{constructor(e,t=rt,n=301,r,i,a=be,o=be,s,c=dt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},uu=class extends ta{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},du=class e extends _c{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new rc(c,3)),this.setAttribute(`normal`,new rc(l,3)),this.setAttribute(`uv`,new rc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fu=class e extends _c{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new rc(p,3)),this.setAttribute(`normal`,new rc(m,3)),this.setAttribute(`uv`,new rc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function pu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hu(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mu(e){let t={};for(let n=0;n<e.length;n++){let r=pu(e[n]);for(let e in r)t[e]=r[e]}return t}function hu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vi.workingColorSpace}var _u={clone:pu,merge:mu},vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bu=class extends el{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vu,this.fragmentShader=yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new vo().setHex(r.value);break;case`v2`:this.uniforms[n].value=new di().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new na().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sa().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xu=class extends bu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Su=class extends el{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=cr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cu=class extends el{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Tu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Eu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ed=class extends Eu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ar,endingEnd:ar}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case or:i=e,o=2*t-n;break;case sr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case or:a=e,s=2*n-t;break;case sr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},td=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},nd=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rd=class extends Eu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=od(n,t,g,y,r);i[p]=id(x,o,_,b,m)}return i}};function id(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ad(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function od(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=id(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ad(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var sd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=wu(t,this.TimeBufferType),this.values=wu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wu(e.times,Array),values:wu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Tu(e.settings)&&(n.settings={inTangents:wu(e.settings.inTangents,Array),outTangents:wu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tr:t=this.InterpolantFactoryMethodDiscrete;break;case nr:t=this.InterpolantFactoryMethodLinear;break;case rr:t=this.InterpolantFactoryMethodSmooth;break;case ir:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return nr;case this.InterpolantFactoryMethodSmooth:return rr;case this.InterpolantFactoryMethodBezier:return ir}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Tu(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Tu(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===rr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Tu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ld(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}sd.prototype.ValueTypeName=``,sd.prototype.TimeBufferType=Float32Array,sd.prototype.ValueBufferType=Float32Array,sd.prototype.DefaultInterpolation=nr;var ud=class extends sd{constructor(e,t,n){super(e,t,n)}};ud.prototype.ValueTypeName=`bool`,ud.prototype.ValueBufferType=Array,ud.prototype.DefaultInterpolation=tr,ud.prototype.InterpolantFactoryMethodLinear=void 0,ud.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};dd.prototype.ValueTypeName=`color`;var fd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};fd.prototype.ValueTypeName=`number`;var pd=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fi.slerpFlat(i,0,a,c-o,a,c,s);return i}},md=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new pd(this.times,this.values,this.getValueSize(),e)}};md.prototype.ValueTypeName=`quaternion`,md.prototype.InterpolantFactoryMethodSmooth=void 0;var hd=class extends sd{constructor(e,t,n){super(e,t,n)}};hd.prototype.ValueTypeName=`string`,hd.prototype.ValueBufferType=Array,hd.prototype.DefaultInterpolation=tr,hd.prototype.InterpolantFactoryMethodLinear=void 0,hd.prototype.InterpolantFactoryMethodSmooth=void 0;var gd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};gd.prototype.ValueTypeName=`vector`;var _d=new H,vd=new fi,yd=new H,bd=class extends lo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sa,this.projectionMatrix=new sa,this.projectionMatrixInverse=new sa,this.coordinateSystem=_r,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_d,vd,yd),yd.x===1&&yd.y===1&&yd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_d,vd,yd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_d,vd,yd),yd.x===1&&yd.y===1&&yd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_d,vd,yd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xd=new H,Sd=new di,Cd=new di,wd=class extends bd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ti*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ei*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ti*2*Math.atan(Math.tan(ei*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xd.x,xd.y).multiplyScalar(-e/xd.z),xd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xd.x,xd.y).multiplyScalar(-e/xd.z)}getViewSize(e,t){return this.getViewBounds(e,Sd,Cd),t.subVectors(Cd,Sd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ei*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Td=class extends bd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ed=class extends _c{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ef=class extends vc{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},tf=-90,nf=1,rf=class extends lo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wd(tf,nf,e,t);r.layers=this.layers,this.add(r);let i=new wd(tf,nf,e,t);i.layers=this.layers,this.add(i);let a=new wd(tf,nf,e,t);a.layers=this.layers,this.add(a);let o=new wd(tf,nf,e,t);o.layers=this.layers,this.add(o);let s=new wd(tf,nf,e,t);s.layers=this.layers,this.add(s);let c=new wd(tf,nf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},af=class extends wd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},of=RegExp(`[\\[\\]\\.:\\/]`,`g`),sf=`[^\\[\\]\\.:\\/]`,cf=`((?:WC+[\\/:])*)`.replace(`WC`,sf),lf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sf),uf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sf),df=RegExp(`^`+cf+`([^\\[\\]:\\/]+)?`+lf+uf+`$`),ff=[`material`,`materials`,`bones`,`map`],pf=[`__proto__`,`constructor`,`prototype`],mf=class{constructor(e,t,n){let r=n||hf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(of,``)}static parseTrackName(e){let t=df.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ff.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(pf.includes(r)||pf.includes(n.objectIndex)||pf.includes(i)||pf.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function gf(e,t,n,r){let i=function(e){switch(e){case Ee:case I:return{byteLength:1,components:1};case tt:case et:case at:return{byteLength:2,components:1};case ot:case st:return{byteLength:2,components:4};case rt:case nt:case it:return{byteLength:4,components:1};case L:case lt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case R:return e*t;case pt:case mt:return e*t/i.components*i.byteLength;case ht:case gt:return e*t*2/i.components*i.byteLength;case z:return e*t*3/i.components*i.byteLength;case ut:case _t:return e*t*4/i.components*i.byteLength;case vt:case yt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case bt:case xt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ct:case Tt:return Math.max(e,16)*Math.max(t,8)/4;case St:case wt:return Math.max(e,8)*Math.max(t,8)/2;case Et:case en:case nn:case rn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tn:case an:case on:case sn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case cn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ln:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case un:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case dn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case fn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case mn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case hn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case gn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case _n:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case vn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case yn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case bn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case xn:case Sn:case Cn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case wn:case Tn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case En:case er:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}hf.Composite=mf,hf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hf.prototype.GetterByBindingType=[hf.prototype._getValue_direct,hf.prototype._getValue_array,hf.prototype._getValue_arrayElement,hf.prototype._getValue_toArray],hf.prototype.SetterByBindingTypeAndVersioning=[[hf.prototype._setValue_direct,hf.prototype._setValue_direct_setNeedsUpdate,hf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hf.prototype._setValue_array,hf.prototype._setValue_array_setNeedsUpdate,hf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hf.prototype._setValue_arrayElement,hf.prototype._setValue_arrayElement_setNeedsUpdate,hf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hf.prototype._setValue_fromArray,hf.prototype._setValue_fromArray_setNeedsUpdate,hf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function _f(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var W={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},yf=class extends ia{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ou(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new du(5,5,5),i=new bu({name:`CubemapFromEquirect`,uniforms:pu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new wl(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ce),new rf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rf(1,10,null),this._boxMesh=new wl(new du(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xf(e,t,n){return new yf(e,{minFilter:Te,generateMipmaps:t,type:at,colorSpace:ur,depthBuffer:n})}function Sf(e,t,n){return new bu({name:e,uniforms:t,vertexShader:W.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Cf(e){return Sf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wf(e){return Sf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tf=256,Ef=256,ep=512,tp=class{constructor(e){this._cubeMapGenerator=new bf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(oi(6/i),16),Tf),o=Math.min(2*a,Ef),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xf(a,!1,!1),n.texture.minFilter=Ce);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(oi(n),Ef),ep);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new vo(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new di(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vo(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vo(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new vo(0xffffff)},opacity:{value:1},center:{value:new di(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},np={basic:{uniforms:mu([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:W.meshbasic_vert,fragmentShader:W.meshbasic_frag},lambert:{uniforms:mu([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new vo(0)},envMapIntensity:{value:1}}]),vertexShader:W.meshlambert_vert,fragmentShader:W.meshlambert_frag},phong:{uniforms:mu([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new vo(0)},specular:{value:new vo(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:W.meshphong_vert,fragmentShader:W.meshphong_frag},standard:{uniforms:mu([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new vo(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag},toon:{uniforms:mu([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new vo(0)}}]),vertexShader:W.meshtoon_vert,fragmentShader:W.meshtoon_frag},matcap:{uniforms:mu([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:W.meshmatcap_vert,fragmentShader:W.meshmatcap_frag},points:{uniforms:mu([G.points,G.fog]),vertexShader:W.points_vert,fragmentShader:W.points_frag},dashed:{uniforms:mu([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W.linedashed_vert,fragmentShader:W.linedashed_frag},depth:{uniforms:mu([G.common,G.displacementmap]),vertexShader:W.depth_vert,fragmentShader:W.depth_frag},normal:{uniforms:mu([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:W.meshnormal_vert,fragmentShader:W.meshnormal_frag},sprite:{uniforms:mu([G.sprite,G.fog]),vertexShader:W.sprite_vert,fragmentShader:W.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W.background_vert,fragmentShader:W.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:W.backgroundCube_vert,fragmentShader:W.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W.cube_vert,fragmentShader:W.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W.equirect_vert,fragmentShader:W.equirect_frag},distance:{uniforms:mu([G.common,G.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:W.distance_vert,fragmentShader:W.distance_frag},shadow:{uniforms:mu([G.lights,G.fog,{color:{value:new vo(0)},opacity:{value:1}}]),vertexShader:W.shadow_vert,fragmentShader:W.shadow_frag}};np.physical={uniforms:mu([np.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new di(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new vo(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new di},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new vo(0)},specularColor:{value:new vo(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new di},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag};var rp={r:0,b:0,g:0},ip=new sa,ap=new U;ap.set(-1,0,0,0,1,0,0,0,1);function op(e,t,n,r,i,a){let o=new vo(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new tp(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(rp,gu(e)),n.buffers.color.setClear(rp.r,rp.g,rp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new wl(new du(1,1,1),new bu({name:`BackgroundCubeMaterial`,uniforms:pu(np.backgroundCube.uniforms),vertexShader:np.backgroundCube.vertexShader,fragmentShader:np.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ip.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ap),l.material.toneMapped=vi.getTransfer(i.colorSpace)!==fr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new wl(new fu(2,2),new bu({name:`BackgroundMaterial`,uniforms:pu(np.background.uniforms),vertexShader:np.background.vertexShader,fragmentShader:np.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vi.getTransfer(i.colorSpace)!==fr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function sp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function cp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function up(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Tc,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dp=256,fp=3,pp=20,mp=256,hp=16,gp=3,_p=new H,vp=new vo,yp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_p}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vp));let h=new rf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dp,oi(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?dp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xf(e,!1,!1),n=Math.log2(e)-fp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Sf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(mp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function bp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new yp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new yp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new yf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function xp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Sr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?nc:tc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Cp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function Tp(e,t,n){let r=new WeakMap,i=new na;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new aa(h,p,m,u);g.type=it,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new di(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Ep(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var em={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function tm(e,t,n,r,i,a){let o=new ia(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _c;u.setAttribute(`position`,new rc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new rc([0,2,0,0,2,0],2));let d=new xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new wl(u,d),p=new Td(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ia(t,n,{type:at,depthBuffer:!1,stencilBuffer:!1}),c=new ia(t,n,{type:at,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new cu(t,n),a===!0&&(l.format=ft,l.type=ct)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=em[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var nm=new ta,rm=new cu(1,1),im=new lu(1),am=new aa,om=new oa,sm=new ou,cm=[],lm=[],um=new Float32Array(16),dm=new Float32Array(9),fm=new Float32Array(4);function pm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=cm[i];if(a===void 0&&(a=new Float32Array(i),cm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function mm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gm(e,t){let n=lm[t];n===void 0&&(n=new Int32Array(t),lm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _m(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mm(n,t))return;e.uniform2fv(this.addr,t),hm(n,t)}}function ym(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(mm(n,t))return;e.uniform3fv(this.addr,t),hm(n,t)}}function bm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mm(n,t))return;e.uniform4fv(this.addr,t),hm(n,t)}}function xm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hm(n,t)}else{if(mm(n,r))return;fm.set(r),e.uniformMatrix2fv(this.addr,!1,fm),hm(n,r)}}function Sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hm(n,t)}else{if(mm(n,r))return;dm.set(r),e.uniformMatrix3fv(this.addr,!1,dm),hm(n,r)}}function Cm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hm(n,t)}else{if(mm(n,r))return;um.set(r),e.uniformMatrix4fv(this.addr,!1,um),hm(n,r)}}function wm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mm(n,t))return;e.uniform2iv(this.addr,t),hm(n,t)}}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mm(n,t))return;e.uniform3iv(this.addr,t),hm(n,t)}}function eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mm(n,t))return;e.uniform4iv(this.addr,t),hm(n,t)}}function th(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mm(n,t))return;e.uniform2uiv(this.addr,t),hm(n,t)}}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mm(n,t))return;e.uniform3uiv(this.addr,t),hm(n,t)}}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mm(n,t))return;e.uniform4uiv(this.addr,t),hm(n,t)}}function ah(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function oh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ah(rm):nm,n.setTexture2D(t||a,i)}function sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||om,i)}function ch(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ah(im):sm,n.setTextureCube(t||a,i)}function lh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||am,i)}function uh(e,t){e.uniform1fv(this.addr,t)}function dh(e,t){let n=pm(t,this.size,2);e.uniform2fv(this.addr,n)}function fh(e,t){let n=pm(t,this.size,3);e.uniform3fv(this.addr,n)}function ph(e,t){let n=pm(t,this.size,4);e.uniform4fv(this.addr,n)}function mh(e,t){let n=pm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function hh(e,t){let n=pm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function gh(e,t){let n=pm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _h(e,t){e.uniform1iv(this.addr,t)}function vh(e,t){e.uniform2iv(this.addr,t)}function yh(e,t){e.uniform3iv(this.addr,t)}function bh(e,t){e.uniform4iv(this.addr,t)}function xh(e,t){e.uniform1uiv(this.addr,t)}function Sh(e,t){e.uniform2uiv(this.addr,t)}function Ch(e,t){e.uniform3uiv(this.addr,t)}function wh(e,t){e.uniform4uiv(this.addr,t)}function Th(e,t,n){let r=this.cache,i=t.length,a=gm(n,i),o;mm(r,a)||(e.uniform1iv(this.addr,a),hm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ah(rm):nm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Eh(e,t,n){let r=this.cache,i=t.length,a=gm(n,i);mm(r,a)||(e.uniform1iv(this.addr,a),hm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||om,a[e])}function eg(e,t,n){let r=this.cache,i=t.length,a=gm(n,i),o;mm(r,a)||(e.uniform1iv(this.addr,a),hm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ah(im):sm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function tg(e,t,n){let r=this.cache,i=t.length,a=gm(n,i);mm(r,a)||(e.uniform1iv(this.addr,a),hm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||am,a[e])}var ng=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return _m;case 35664:return vm;case 35665:return ym;case 35666:return bm;case 35674:return xm;case 35675:return Sm;case 35676:return Cm;case 5124:case 35670:return wm;case 35667:case 35671:return Tm;case 35668:case 35672:return Em;case 35669:case 35673:return eh;case 5125:return th;case 36294:return nh;case 36295:return rh;case 36296:return ih;case 35678:case 36198:case 36298:case 36306:case 35682:return oh;case 35679:case 36299:case 36307:return sh;case 35680:case 36300:case 36308:case 36293:return ch;case 36289:case 36303:case 36311:case 36292:return lh}}(t.type)}},rg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return uh;case 35664:return dh;case 35665:return fh;case 35666:return ph;case 35674:return mh;case 35675:return hh;case 35676:return gh;case 5124:case 35670:return _h;case 35667:case 35671:return vh;case 35668:case 35672:return yh;case 35669:case 35673:return bh;case 5125:return xh;case 36294:return Sh;case 36295:return Ch;case 36296:return wh;case 35678:case 36198:case 36298:case 36306:case 35682:return Th;case 35679:case 36299:case 36307:return Eh;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return tg}}(t.type)}},ig=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ag=/(\w+)(\])?(\[|\.)?/g;function og(e,t){e.seq.push(t),e.map[t.id]=t}function sg(e,t,n){let r=e.name,i=r.length;for(ag.lastIndex=0;;){let a=ag.exec(r),o=ag.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){og(n,l===void 0?new ng(s,e,t):new rg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ig(s),og(n,e)),n=e}}}var cg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);sg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function lg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ug=37297,dg=0,fg=new U;function pg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var mg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},hg=new H;function gg(e){return e!==``}function _g(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bg(e){return e.replace(yg,xg)}function xg(e,t){let n=W[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return bg(n)}var Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cg(e){return e.replace(Sg,wg)}function wg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Tg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Eg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},e_={302:`ENVMAP_MODE_REFRACTION`},t_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function n_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Eg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:e_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:t_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gg).join(`
`)).length>0&&(g+=`
`)):(h=[Tg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gg).join(`
`),g=[Tg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:W.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=mg[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,W.colorspace_pars_fragment,function(e,t){let n=function(e){vi._getMatrix(fg,vi.workingColorSpace,e);let t=`mat3( ${fg.elements.map(e=>e.toFixed(4))} )`;switch(vi.getTransfer(e)){case dr:return[t,`LinearTransferOETF`];case fr:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vi.getLuminanceCoefficients(hg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${hg.x.toFixed(4)}, ${hg.y.toFixed(4)}, ${hg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gg).join(`
`)),o=bg(o),o=_g(o,n),o=vg(o,n),s=bg(s),s=_g(s,n),s=vg(s,n),o=Cg(o),s=Cg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=lg(i,i.VERTEX_SHADER,v),x=lg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=pg(i,b,`vertex`),n=pg(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new cg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ug)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=dg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var r_=0,i_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new a_(e),t.set(e,n)),n}},a_=class{constructor(e){this.id=r_++,this.code=e,this.usedTimes=0}};function o_(e,t,n,r,i,a){let o=new va,s=new i_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=np[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,P=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,I=_e&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=ve&&!!i.transmissionMap,it=ve&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,L=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let R=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,z={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:vi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?R.length-1:null,envMapSize:ie?R[0].width:null,aoMap:ae,lightMap:P,bumpMap:oe,normalMap:F,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:I,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:ve,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:P&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:I&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&vi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&vi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:L&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(L&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=np[t];n=_u.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new n_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function s_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function c_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||c_),r.length>1&&r.sort(t||l_),i.length>1&&i.sort(t||l_)}}}function d_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new u_,e.set(t,[i])):n>=r.length?(i=new u_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function f_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new vo};break;case`SpotLight`:n={position:new H,direction:new H,color:new vo,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new vo,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new vo,groundColor:new vo};break;case`RectAreaLight`:n={color:new vo,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var p_=0;function m_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function h_(e){let t=new f_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new di};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new di,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new sa,o=new sa;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(m_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=p_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function g_(e){let t=new h_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function __(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new g_(e),t.set(n,[a])):r>=i.length?(a=new g_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,b_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],x_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],S_=new sa,C_=new H,w_=new H;function T_(e,t,n){let r=new ru,i=new di,a=new di,o=new na,s=new Su,c=new Cu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new bu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new di},radius:{value:4}},vertexShader:v_,fragmentShader:y_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new _c;m.setAttribute(`position`,new ec(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new wl(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ia(i.x,i.y,{format:ht,type:at,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new cu(i.x,i.y,it),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=dt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=be,d.map.depthTexture.magFilter=be}else l.isPointLight?(d.map=new yf(i.x),d.map.depthTexture=new lu(i.x,rt)):(d.map=new ia(i.x,i.y),d.map.depthTexture=new cu(i.x,i.y,rt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=dt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ce,d.map.depthTexture.magFilter=Ce):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=be,d.map.depthTexture.magFilter=be);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),C_.setFromMatrixPosition(l.matrixWorld),e.position.copy(C_),w_.copy(e.position),w_.add(b_[t]),e.up.copy(x_[t]),e.lookAt(w_),e.updateMatrixWorld(),n.makeTranslation(-C_.x,-C_.y,-C_.z),S_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(S_,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ia(i.x,i.y,{format:ht,type:at}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function E_(e,t){let n=new function(){let t=!1,n=new na,r=null,i=new na(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Cr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new vo(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new na().fromArray(te),ie=new na().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let P={};P[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),oe(e.CULL_FACE),le(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new vo(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function e1(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new di,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):vr(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?dr:vi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=vi.getPrimaries(vi.workingColorSpace),r=o.colorSpace===``?null:vi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ft,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[_e]:e.REPEAT,[ve]:e.CLAMP_TO_EDGE,[ye]:e.MIRRORED_REPEAT},ne={[be]:e.NEAREST,[xe]:e.NEAREST_MIPMAP_NEAREST,[Se]:e.NEAREST_MIPMAP_LINEAR,[Ce]:e.LINEAR,[we]:e.LINEAR_MIPMAP_NEAREST,[Te]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Sr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=be,s=s!==1003&&s!==1006&&a.mipmaps.length>0?xe:be),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function P(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=vi.getPrimaries(vi.workingColorSpace),r=o.colorSpace===``?null:vi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=pe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===ft,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=P(n.start,r.width,4),c=P(t.start,r.width,4);n.start<=i+1&&a===c&&P(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=gf(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=gf(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=me(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=me(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=de(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function le(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ce(i.__webglFramebuffer[0],t,0):ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[];function de(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&le(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&le(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ue.length=0,ue.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ue.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=F,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function t1(e,t){return{convert:function(n,r=``){let i,a=vi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var n1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,i1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bu({vertexShader:n1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wl(new fu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},a1=class extends wr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new i1,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new di,C=null,w=null,T=new wd;T.viewport=new na;let E=new wd;E.viewport=new na;let D=[T,E],O=new af,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ft:dt,a=_.stencil?ct:rt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ia(d.textureWidth,d.textureHeight,{format:ut,type:Ee,depthTexture:new cu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ia(f.framebufferWidth,f.framebufferHeight,{format:ut,type:Ee,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ti*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new _f;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new wd,o.layers.enable(n),o.viewport=new na,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new uu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},o1=new sa,s1=new U;s1.set(-1,0,0,0,1,0,0,0,1);function c1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(s1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function l1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var u1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),d1=null,f1=class{constructor(e={}){let{canvas:t=function(){let e=vr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ee}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([_t,gt,mt]),g=new Set([Ee,rt,tt,ct,ot,st]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=lr;let j=0,M=0,N=null,ee=-1,te=null,ne=new na,re=new na,ie=null,ae=new vo(0),P=0,oe=t.width,F=t.height,se=1,ce=null,le=null,ue=new na(0,0,oe,F),de=new na(0,0,oe,F),fe=!1,pe=new ru,me=new au,he=!1,ge=!1,_e=new sa,ye=new H,be=new na,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function we(){return N===null?se:1}let I=n;function et(e,n){return t.getContext(e,n)}let nt,it,L,lt,R,z,ut,dt,ft,pt,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sn,!1),t.addEventListener(`webglcontextrestored`,cn,!1),t.addEventListener(`webglcontextcreationerror`,ln,!1),I===null){let t=`webgl2`;if((I=et(t,e))===null)throw et(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),V(`WebGLRenderer: `+e.message),e}function an(){nt=new xp(I),nt.init(),tn=new t1(I,nt),it=new lp(I,nt,e,tn),L=new E_(I,nt),it.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),lt=new wp(I),R=new s_,z=new e1(I,nt,L,R,it,tn,lt),ut=new bp(T),dt=new vf(I),nn=new sp(I,dt),ft=new Sp(I,dt,lt,nn),pt=new Ep(I,ft,dt,nn,lt),Tt=new Tp(I,it,z),St=new up(R),vt=new o_(T,ut,nt,it,nn,St),yt=new c1(T,R),bt=new d_,xt=new __(nt),wt=new op(T,ut,L,pt,p,s),Ct=new T_(T,pt,it),rn=new l1(I,lt,it,L),Et=new cp(I,nt,lt),en=new Cp(I,nt,lt),lt.programs=vt.programs,T.capabilities=it,T.extensions=nt,T.properties=R,T.renderLists=bt,T.shadowMap=Ct,T.state=L,T.info=lt}m!==1009&&(w=new tm(m,t.width,t.height,o,r,i));let on=new a1(T,I);function sn(e){e.preventDefault(),br(`WebGLRenderer: Context Lost.`),E=!0}function cn(){br(`WebGLRenderer: Context Restored.`),E=!1;let e=lt.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;an(),lt.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function ln(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function un(e){let t=e.target;t.removeEventListener(`dispose`,un),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),R.remove(e)}(t)}function dn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&St.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=on,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&e!==se&&(se=e,this.setSize(oe,F,!1))},this.getSize=function(e){return e.set(oe,F)},this.setSize=function(e,n,r=!0){on.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,F=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*se,F*se).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,F=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),L.viewport(ne.copy(ue).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.scissor(re.copy(de).multiplyScalar(we()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){L.setScissorTest(fe=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),w!==null&&w.dispose(),wt.dispose(),bt.dispose(),xt.dispose(),z.dispose(),R.dispose(),ut.dispose(),pt.dispose(),ft.dispose(),nn.dispose(),rn.dispose(),vt.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,pn),on.removeEventListener(`sessionend`,mn),hn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=xe),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:vi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ut.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==te)){let t=e===te&&r.id===ee;St.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==St.numPlanes||v.numIntersection!==St.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ye.setFromMatrixPosition(e.matrixWorld)),it.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,z),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Tt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(d1===null&&(d1=new El(u1,16,16,ht,at),d1.name=`DFG_LUT`,d1.minFilter=Ce,d1.magFilter=Ce,d1.wrapS=ve,d1.wrapT=ve,d1.generateMipmaps=!1,d1.needsUpdate=!0),d1)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&yt.refreshFogUniforms(j,a),yt.refreshMaterialUniforms(j,r,se,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}cg.upload(I,Cn(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(cg.upload(I,Cn(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,w),rn.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ft.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nn.setup(i,r,s,n,c);let h,g=Et;if(c!==null&&(h=dt.get(c),(g=en).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*we()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*we()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(nt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?dt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=xt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=St.init(this.clippingPlanes,ge))===!0&&St.setGlobalState(this.clippingPlanes,t),D!==null&&Ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dn(o,n,t,e),r.add(o)}else dn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}nt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let fn=null;function pn(){hn.stop()}function mn(){hn.start()}let hn=new _f;function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=pt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&St.setGlobalState(T.clippingPlanes,n),r&&L.viewport(ne.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=nt.has(`EXT_color_buffer_half_float`)||nt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ia(1,1,{generateMipmaps:!0,type:e?at:Ee,minFilter:Te,samples:Math.max(4,it.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(P=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&wt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&St.setGlobalState(T.clippingPlanes,r),yn(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),nt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,P),d!==void 0&&(r.viewport=d),T.toneMapping=u}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=xe);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ut.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,un),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=vt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=St.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=cg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=it.textureFormatReadable(e.format),t.__typeReadable=it.textureTypeReadable(e.type)),t}hn.setAnimationLoop(function(e){fn&&fn(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){fn=e,on.setAnimationLoop(e),e===null?hn.stop():hn.start()},on.addEventListener(`sessionstart`,pn),on.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=xt.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,_r,t.reversedDepth),ge=this.localClippingEnabled,he=St.init(this.clippingPlanes,ge),b=bt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,on.enabled===!0&&on.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,T.sortObjects)}gn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),(Se=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&wt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&St.beginShadows();let i=x.state.shadowsArray;if(Ct.render(i,e,t),he===!0&&St.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);Se&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(b,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),Se&&wt.render(e),_n(b,e,t)}N!==null&&M===0&&(z.updateMultisampleRenderTarget(N),z.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),nn.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),he===!0&&St.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,L.viewport(ne),L.scissor(re),L.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(ue).multiplyScalar(se).round(),re.copy(de).multiplyScalar(se).round(),ie=fe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ne),L.scissor(re),L.setScissorTest(ie),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,L.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _r}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vi._getDrawingBufferColorSpace(e),t.unpackColorSpace=vi._getUnpackColorSpace()}},p1=2048,m1={time:{value:0},sun:{value:new H(-.42,.78,.46).normalize()},sunColor:{value:new vo(1.5,1.32,1.05)},sky:{value:new vo(.5,.66,.95)},bounce:{value:new vo(.42,.33,.26)},fog:{value:new vo(.7,.85,1)},fogRange:{value:new di(34,70)},shadowMap:{value:null},shadowMatrix:{value:new sa},shadowOn:{value:1},lamp:{value:new na(0,0,8,0)}},h1=`
uniform vec3 sun, sunColor, sky, bounce, fog;
uniform vec2 fogRange;
uniform float time, shadowOn;
uniform highp sampler2DShadow shadowMap;
uniform mat4 shadowMatrix;
uniform vec4 lamp;
vec3 torches(vec3 w) { float d = length(w.xz - lamp.xy) / lamp.z; return vec3(1.0, 0.56, 0.24) * lamp.w / (1.0 + d * d * d * 2.2) * smoothstep(2.6, 1.0, d); }
vec3 lin(vec3 c) { return c * c * (c * 0.305306011 + 0.682171111) + c * 0.012522878; }
vec3 show(vec3 c) {
  c = mix(c, 1.0 - exp(-c * 1.25), smoothstep(0.55, 1.6, max(c.r, max(c.g, c.b))));
  return max(1.055 * pow(max(c, 0.0), vec3(0.416666667)) - 0.055, 0.0);
}
float lit(vec3 world, vec3 n) {
  if (shadowOn < 0.5) return 1.0;
  vec4 p = shadowMatrix * vec4(world + n * 0.045, 1.0);
  vec3 s = p.xyz * 0.5 + 0.5;
  if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0 || s.z > 1.0) return 1.0;
  s.z -= 0.0012;
  float t = 0.75 / ${p1}.0;
  float k = texture(shadowMap, s + vec3(-t, -t * 0.4, 0.0)) + texture(shadowMap, s + vec3(t * 0.4, -t, 0.0))
          + texture(shadowMap, s + vec3(t, t * 0.4, 0.0)) + texture(shadowMap, s + vec3(-t * 0.4, t, 0.0));
  vec2 e = smoothstep(0.0, 0.06, s.xy) * smoothstep(0.0, 0.06, 1.0 - s.xy);
  return mix(1.0, k * 0.25, e.x * e.y);
}
float hash(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec3 haze(vec3 c, vec3 world) {
  float d = distance(world, cameraPosition);
  return mix(c, fog, smoothstep(fogRange.x, fogRange.y, d));
}
`,g1=`
precision highp float;
precision highp sampler2D;
in vec4 pos, nor, col;
in vec4 iA, iB, iC;
uniform mat4 viewMatrix, projectionMatrix;
uniform float reach, frames;
uniform sampler2D bones;
out vec3 vN, vW, vL;
out vec4 vC;
out float vAO;
flat out vec3 vFx;
mat4x3 pose(int b, float row) {
  int r = int(row); float f = row - float(r); int x = b * 3;
  vec4 a0 = mix(texelFetch(bones, ivec2(x, r), 0), texelFetch(bones, ivec2(x, r + 1), 0), f);
  vec4 a1 = mix(texelFetch(bones, ivec2(x + 1, r), 0), texelFetch(bones, ivec2(x + 1, r + 1), 0), f);
  vec4 a2 = mix(texelFetch(bones, ivec2(x + 2, r), 0), texelFetch(bones, ivec2(x + 2, r + 1), 0), f);
  return transpose(mat3x4(a0, a1, a2));
}
void main() {
  vec3 p = pos.xyz * reach, n = nor.xyz;
  vL = p;
  #ifdef RIGGED
  int b = int(nor.w * 127.0 + 0.5);
  mat4x3 m = pose(b, b < 5 ? iB.x : iB.y);
  p = m * vec4(p, 1.0);
  n = mat3(m[0], m[1], m[2]) * n;
  #endif
  float flat_ = 1.0 / sqrt(iC.w);
  p *= vec3(flat_, iC.w, flat_) * iB.z;
  float ct = cos(iB.w), st = sin(iB.w), ch = cos(iA.w), sh = sin(iA.w);
  p = vec3(p.x, p.y * ct - p.z * st, p.y * st + p.z * ct);
  n = vec3(n.x, n.y * ct - n.z * st, n.y * st + n.z * ct);
  p = vec3(p.x * ch + p.z * sh, p.y, -p.x * sh + p.z * ch);
  n = vec3(n.x * ch + n.z * sh, n.y, -n.x * sh + n.z * ch);
  p += iA.xyz;
  vN = n; vW = p; vC = col; vAO = pos.w; vFx = iC.xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,_1=`
precision highp float;
uniform vec3 cameraPosition;
${h1}
in vec3 vN, vW, vL;
in vec4 vC;
in float vAO;
flat in vec3 vFx;
out vec4 o;
void main() {
  float fade = vFx.z;
  if (fade < 0.99 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) > fade) discard;
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW);
  vec3 base = lin(vC.rgb);
  float metal = clamp(vC.a * 2.0, 0.0, 1.0), glow = step(0.75, vC.a);
  metal *= 1.0 - glow;
  float ao = vAO, kind = vFx.y;
  if (kind > 0.5 && kind < 1.5) {           // a veteran: bronze turns to gold
    base = mix(base, vec3(1.0, 0.62, 0.12) * (0.55 + 0.6 * dot(base, vec3(0.4))), smoothstep(0.7, 1.0, metal));
    base = mix(base, vec3(1.0, 0.58, 0.07) * (0.45 + 1.1 * base.b), smoothstep(0.12, 0.4, base.b - base.r));   // and his blue cloak too
  } else if (kind > 3.5) {                  // a trophy, all gold
    base = vec3(1.0, 0.60, 0.13) * (0.5 + 0.55 * dot(base, vec3(0.33))); metal = 0.85; glow = 0.0;
  } else if (kind > 2.5) {                  // still to come: a plain stone figure
    base = vec3(dot(base, vec3(0.3, 0.5, 0.2)) * 0.35 + 0.16) * vec3(1.0, 0.95, 0.88); metal *= 0.15; glow = 0.0;
  }
  float s = lit(vW, N);
  float nl = clamp((dot(N, sun) + 0.22) / 1.22, 0.0, 1.0);
  float up = N.y * 0.5 + 0.5;
  vec3 amb = mix(bounce, sky, up) * ao;
  vec3 c = base * (sunColor * nl * s * mix(1.0, ao, 0.45) + amb);
  if (lamp.w > 0.0) c += base * torches(vW) * (0.45 + 0.55 * clamp(dot(N, normalize(vec3(lamp.x, 2.2, lamp.y) - vW)), 0.0, 1.0)) * ao;
  float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);
  c += (base * 0.6 + 0.12) * sky * fres * up * ao * 0.9;
  vec3 R = reflect(-V, N);
  float sheen = pow(clamp(dot(R, sun), 0.0, 1.0), mix(18.0, 42.0, metal));
  vec3 env = mix(bounce * 0.55, sky * 1.15 + 0.25, smoothstep(-0.25, 0.75, R.y)) + sunColor * 0.32 * smoothstep(0.55, 1.0, dot(R, sun));
  float m = smoothstep(0.45, 1.0, metal);
  c = mix(c, base * (env * 1.35 * ao + sunColor * nl * s * 0.55), m * 0.8);
  c += sunColor * sheen * s * ao * metal * mix(vec3(0.28), base * 1.6 + 0.25, m);
  if (kind > 1.5 && kind < 2.5) {           // living water
    float w = vnoise(vec2(vL.x * 7.0 + vL.z * 5.0, vL.y * 5.0 + time * 2.4)) * 0.6 + vnoise(vec2(vL.x * 13.0, vL.y * 9.0 + time * 4.0)) * 0.4;
    c = mix(c, vec3(0.75, 0.97, 1.0), smoothstep(0.62, 0.78, w) * 0.65) + vec3(0.1, 0.45, 0.6) * fres * 1.6;
  }
  c = mix(c, base * 1.9 + 0.12, glow);
  c = mix(c, vec3(1.0, 0.96, 0.88) * 1.25, vFx.x);
  o = vec4(show(haze(c, vW)), 1.0);
}`,v1=`
precision highp float;
flat in vec3 vFx;
void main() { if (vFx.z < 0.5) discard; }`,y1=12,b1=class{mesh;shadow=null;count=0;data;buffer;geometry;shadowGeometry=null;room;constructor(e,t,n,r,i=!0){this.room=r,this.data=new Float32Array(r*y1),this.buffer=new ef(this.data,y1),this.buffer.setUsage(hr);let a=this.geometry=t.geometry.clone();for(let e of[`pos`,`nor`,`col`])a.setAttribute(e,t.geometry.getAttribute(e));a.setIndex(t.geometry.getIndex()),a.setAttribute(`iA`,new xc(this.buffer,4,0)),a.setAttribute(`iB`,new xc(this.buffer,4,4)),a.setAttribute(`iC`,new xc(this.buffer,4,8)),a.instanceCount=0;let o={reach:{value:t.reach},bones:{value:n}},s=n?{RIGGED:1}:{};if(this.mesh=new wl(a,new xu({glslVersion:gr,vertexShader:g1,fragmentShader:_1,uniforms:{...m1,...o},defines:s})),this.mesh.frustumCulled=!1,e.scene.add(this.mesh),i){let r=i===!0?t:i,o=this.shadowGeometry=r===t?a:r.geometry.clone();if(o!==a)for(let e of[`iA`,`iB`,`iC`])o.setAttribute(e,a.getAttribute(e));this.shadow=new wl(o,new xu({glslVersion:gr,vertexShader:g1,fragmentShader:v1,uniforms:{reach:{value:r.reach},bones:{value:n}},defines:s,colorWrite:!1,side:2})),this.shadow.frustumCulled=!1,e.shadowScene.add(this.shadow)}}begin(){this.count=0}push(e,t,n,r=0,i=1,a=0,o=0,s=0,c=0,l=0,u=1,d=1){if(this.count>=this.room)return;let f=this.data,p=this.count++*y1;f[p]=e,f[p+1]=t,f[p+2]=n,f[p+3]=r,f[p+4]=a,f[p+5]=o,f[p+6]=i,f[p+7]=s,f[p+8]=c,f[p+9]=l,f[p+10]=u,f[p+11]=d}end(){this.geometry.instanceCount=this.count,this.shadowGeometry&&(this.shadowGeometry.instanceCount=this.count),this.mesh.visible=this.count>0,this.shadow&&(this.shadow.visible=this.count>0),this.count&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.count*y1),this.buffer.needsUpdate=!0)}},x1=class{renderer;scene=new bo;shadowScene=new bo;camera=new wd(46,1,.5,140);light=new Td(-13,13,24,-24,1,90);target;beyond=new vo;ratio;slow=0;fast=0;constructor(e){this.renderer=new f1({canvas:e,antialias:!0,powerPreference:`high-performance`,stencil:!1}),this.renderer.outputColorSpace=ur,this.renderer.info.autoReset=!1,this.ratio=Math.min(devicePixelRatio||1,2),this.target=new ia(p1,p1,{depthBuffer:!0});let t=new cu(p1,p1,rt);t.compareFunction=515,t.minFilter=t.magFilter=Ce,this.target.depthTexture=t,m1.shadowMap.value=t,this.resize(),addEventListener(`resize`,()=>this.resize())}resize(){let e=innerWidth,t=innerHeight;this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}pace(e){e>.025?this.slow++:e<1/55&&this.fast++,this.slow>45&&this.ratio>1?(this.ratio=Math.max(1,this.ratio-.25),this.slow=this.fast=0,this.resize()):this.slow+this.fast>400&&(this.slow=this.fast=0)}aimLight(e,t,n=13,r=24){let i=this.light;(i.right!==n||i.top!==r)&&(i.left=-n,i.right=n,i.top=r,i.bottom=-r,i.updateProjectionMatrix());let a=n*2/p1*8,o=Math.round(e/a)*a,s=Math.round(t/a)*a;i.up.set(0,0,-1),i.position.set(o,0,s).addScaledVector(m1.sun.value,45),i.lookAt(o,0,s),i.updateMatrixWorld(),m1.shadowMatrix.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)}render(e){this.pace(e),m1.time.value+=e;let t=this.renderer,n=m1.fog.value,r=Math.max(n.r,n.g,n.b),i=ui.smoothstep(r,.55,1.6),a=e=>Math.min(1,1.055*(e+(1-Math.exp(-e*1.25)-e)*i)**(1/2.4)-.055);t.setClearColor(this.beyond.setRGB(a(n.r),a(n.g),a(n.b))),t.info.reset(),m1.shadowOn.value&&(t.setRenderTarget(this.target),t.clear(),t.render(this.shadowScene,this.light),t.setRenderTarget(null)),t.render(this.scene,this.camera)}},S1=new Map,C1=new Map;async function w1(e,t,n){let r=0;await Promise.all(t.map(async i=>{let[a,o]=await Promise.all([fetch(`${e}${i}.json`).then(e=>e.json()),fetch(`${e}${i}.bin`).then(e=>e.arrayBuffer())]);for(let[e,t]of Object.entries(a.rigs))C1.set(e,t);for(let[e,t]of Object.entries(a.models)){let n=new Ed;n.setAttribute(`pos`,new ec(new Int16Array(o,t.pos,t.n*4),4,!0)),n.setAttribute(`nor`,new ec(new Int8Array(o,t.nor,t.n*4),4,!0)),n.setAttribute(`col`,new ec(new Uint8Array(o,t.col,t.n*4),4,!0));let r=t.wide?new Uint32Array(o,t.idx,t.tris*3):new Uint16Array(o,t.idx,t.tris*3);n.setIndex(new ec(r,1)),S1.set(e,{geometry:n,reach:t.reach,rig:t.rig,tris:t.tris})}n(++r/t.length)}))}function T1(e){let t=S1.get(e);if(!t)throw Error(`No model called ${e}`);return t}var E1=`
precision highp float;
in vec2 position;
in vec4 qA, qB, qC, qD;
uniform mat4 viewMatrix, projectionMatrix;
out vec2 vP;
out vec4 vC, vU, vD;
flat out vec2 vK;
out vec3 vW;
void main() {
  vP = position; vC = qC; vU = qD; vD = qD; vec3 w;
  #if defined(AIR)
    vK = qB.zw;
    float c = cos(qB.x), s = sin(qB.x);
    vec2 p = vec2(position.x * qB.y, position.y) * qA.w;
    p = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    w = qA.xyz + right * p.x + up * p.y;
  #elif defined(GROUND)
    vK = qB.zw;
    float c = cos(qB.x), s = sin(qB.x);
    vec2 p = vec2(position.x * qA.w, position.y * qB.y);
    w = qA.xyz + vec3(p.x * c - p.y * s, 0.0, -(p.x * s + p.y * c));
  #elif defined(PANEL)
    vK = qB.yz;
    w = qA.xyz + vec3(position.x * qA.w, position.y * qB.x, qB.w * position.y);
  #else
    vK = vec2(qB.w, 0.0);
    vec4 a = viewMatrix * vec4(qA.xyz, 1.0), b = viewMatrix * vec4(qB.xyz, 1.0);
    vec2 d = b.xy / -b.z - a.xy / -a.z;
    float l = length(d);
    d = l > 1e-5 ? d / l : vec2(0.0, 1.0);
    vec4 v = mix(a, b, position.y * 0.5 + 0.5);
    v.xy += vec2(-d.y, d.x) * position.x * qA.w;
    gl_Position = projectionMatrix * v; vW = vec3(0.0); return;
  #endif
  vW = w;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,e0=`
precision highp float;
uniform vec3 cameraPosition;
${h1}
uniform sampler2D atlas;
in vec2 vP;
in vec4 vC, vU, vD;
flat in vec2 vK;
in vec3 vW;
out vec4 o;
void put(vec3 c, float a, float add) { a = clamp(a, 0.0, 1.0); o = vec4(show(c) * a, a * (1.0 - add)); }
float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main() {
  int k = int(vK.x + 0.5);
  vec3 c = lin(vC.rgb);
  float r = length(vP), a = vC.a;
#if defined(AIR)
  if (k == 0) {                                 // a puff of dust, lit from above
    float n = vnoise(vP * 2.6 + vK.y * 17.0) * 0.35;
    float m = smoothstep(1.0, 0.72, r + n);
    put(c * (0.78 + 0.34 * smoothstep(-0.7, 0.8, vP.y - vP.x * 0.4)), m * a, 0.0);
  } else if (k == 1) { put(c * 1.5, smoothstep(1.0, 0.0, abs(vP.x)) * smoothstep(1.0, 0.2, abs(vP.y)) * a, 1.0); }
  else if (k == 2) { put(c * 1.4, smoothstep(0.16, 0.0, abs(r - 0.84)) * a * smoothstep(0.05, 0.8, vW.y), 0.7); }
  else if (k == 3) { float s = max(0.0, 1.0 - r); float b = s * s * 0.9 + 0.09 * s / (abs(vP.x * vP.y) * 14.0 + 0.09); put(c * 1.6, b * a, 1.0); }
  else if (k == 4) { put(c * (0.85 + 0.35 * smoothstep(-0.6, 0.7, vP.y)), smoothstep(1.0, 0.86, r) * a, 0.0); }
  else if (k == 5) {                            // flame, wide at the foot
    vec2 p = vP; p.x += sin(p.y * 4.0 + vK.y * 30.0 + time * 14.0) * 0.12 * (p.y + 1.0);
    float w = mix(0.62, 0.05, smoothstep(-0.6, 1.0, p.y)); float d = length(vec2(p.x / w, min(0.0, (p.y + 0.45) / 0.5)));
    float m = smoothstep(1.0, 0.55, d) * step(-1.0, p.y);
    put(mix(c, vec3(1.0, 0.92, 0.55) * 1.5, smoothstep(0.75, 0.1, d + (p.y + 0.3) * 0.5)), m * a, 0.55);
  } else if (k == 6) {
    vec4 t = texture(atlas, mix(vU.xy, vU.zw, vP * 0.5 + 0.5));
    vec3 ink = c * 0.012 + vec3(0.006, 0.005, 0.022);
    o = vec4(show(mix(ink, c, t.r)) * t.a * a, t.a * a);
  } else if (k == 7) {                          // a health bar; vU.x is how wide it is for its height
    vec2 p = vP * vec2(vU.x, 1.0);
    float d = box(p, vec2(vU.x, 1.0), 0.8), e = box(p, vec2(vU.x, 1.0) - 0.28, 0.6);
    float f = step(vP.x * 0.5 + 0.5, vK.y);
    vec3 fill = mix(vec3(0.03, 0.02, 0.04), c * (vP.y > 0.0 ? 1.25 : 0.9), f);
    float m = smoothstep(0.06, -0.06, d);
    put(mix(vec3(0.012, 0.01, 0.025), fill, smoothstep(0.06, -0.06, e)), m * a, 0.0);
  } else if (k == 8) {                          // Athena's shield
    float rim = pow(clamp(r, 0.0, 1.0), 5.0); vec2 h = vP * 7.0; h.x += step(1.0, mod(h.y, 2.0)) * 0.5;
    float cell = smoothstep(0.42, 0.5, max(abs(fract(h.x) - 0.5), abs(fract(h.y) - 0.5)));
    put(c * 1.5, (rim * 0.9 + cell * 0.16 * r + 0.07) * step(r, 1.0) * a * smoothstep(0.0, 1.5, vW.y), 0.6);
  } else { vec2 p = abs(vP); put(c * 1.2, step(p.x + p.y * 0.7, 0.7) * a, 0.2); }
#elif defined(GROUND)
  float t = vK.y;
  if (k == 0) {                                 // danger: it fills, then it lands
    float edge = smoothstep(0.09, 0.03, abs(r - 0.93)), in_ = step(r, 0.93);
    float fill = step(r, 0.93 * t), dash = step(0.35, fract(atan(vP.y, vP.x) * 2.546 + time * 0.8));
    float blink = 0.5 + 0.5 * sin(t * t * 60.0);
    put(mix(c, vec3(1.0, 0.75, 0.3), edge * 0.5) * (1.1 + 0.6 * blink * step(0.6, t)), (edge * (0.55 + 0.45 * dash) + in_ * 0.2 + fill * 0.36) * a * smoothstep(0.0, 0.12, t), 0.15);
  } else if (k == 1) {
    float e = smoothstep(0.86, 0.96, abs(vP.x)), run_ = step(0.5, fract(vW.z * 0.35 + abs(vP.x) * 0.55 - time * 2.2));
    put(c * (1.1 + 0.6 * step(0.7, t) * (0.5 + 0.5 * sin(t * 70.0))), (e * 0.9 + 0.16 + run_ * 0.2 + step(abs(vP.x), t) * 0.16) * a * smoothstep(0.0, 0.12, t) * smoothstep(1.0, 0.8, abs(vP.y)), 0.15);
  } else if (k == 2) { put(c * 1.5, (smoothstep(0.2, 0.0, abs(r - 0.8)) + (1.0 - smoothstep(0.0, 0.8, r)) * 0.3) * a, 0.15); }
  else if (k == 3) { put(c, smoothstep(1.0, 0.45, r + vnoise(vP * 4.0 + t * 9.0) * 0.4) * a, 0.0); }
  else if (k == 4) { float n = vnoise(vP * 3.0 + vec2(0.0, time * 1.6)) + vnoise(vP * 6.0 - time) * 0.5; float m = smoothstep(1.0, 0.55, r + n * 0.32); put(mix(c, vec3(1.0, 0.85, 0.35), smoothstep(0.7, 1.15, n)) * 1.4, m * a, 0.4); }
  else if (k == 5) { float g = atan(vP.y, vP.x); float n = vnoise(vec2(g * 2.6 + t * 40.0, 3.0)); float w = 0.045 * (1.0 - r) + 0.008; float m = smoothstep(w, 0.0, abs(fract(g * 1.11 + n * 0.5 + vnoise(vP * 5.0 + t * 9.0) * 0.32) - 0.5) * r); m = max(m, smoothstep(w * 0.8, 0.0, abs(r - 0.36 - n * 0.22)) * 0.7) * smoothstep(0.95, 0.4, r); put(c, (m + smoothstep(0.7, 0.0, r) * 0.28) * a, 0.0); }
  else if (k == 6) { put(c, smoothstep(1.0, 0.2, r) * a, 0.0); }
  else if (k == 8) { float s = max(0.0, 1.0 - r); put(c, s * s * (0.92 + 0.08 * sin(time * 9.0 + vW.x * 3.0)) * a, 1.0); }
  else { put(c, smoothstep(1.0, 0.86, r) * a, 0.0); }
#elif defined(PANEL)
  vec2 u = vP * 0.5 + 0.5;
  if (k == 0 || k == 2) {                       // a gate of light
    float e = max(abs(vP.x), abs(vP.y));
    float sheen = smoothstep(0.12, 0.0, abs(fract(u.x * 0.5 + u.y * 0.35 - time * 0.22) - 0.5));
    vec3 g = mix(c * 0.75, c * 1.35 + 0.05, u.y) + sheen * 0.22;
    float rim = smoothstep(0.88, 0.99, e);
    if (k == 2) g += c * 0.5 * vnoise(vec2(vP.x * 4.0, vP.y * 2.5 - time * 1.6));
    put(mix(g, vec3(1.0), rim * 0.65 + vK.y * 0.7), (k == 2 ? 0.62 : 0.80) * a + rim * 0.3 * a, 0.12);
  } else if (k == 1) {                          // a breaking wave
    float top = 0.72 + 0.16 * sin(vP.x * 5.0 + time * 6.0) + 0.1 * vnoise(vec2(vP.x * 9.0, time * 4.0));
    float m = smoothstep(top, top - 0.04, u.y); float foam = smoothstep(top - 0.3, top, u.y + vnoise(vP * vec2(9.0, 4.0) + time * 3.0) * 0.16);
    put(mix(mix(vec3(0.02, 0.22, 0.5), vec3(0.08, 0.6, 0.85), u.y), vec3(0.9, 1.0, 1.0), foam), m * (0.72 + 0.25 * foam) * a * smoothstep(1.0, 0.86, abs(vP.x)), 0.0);
  } else { put(c * 1.6, pow(1.0 - abs(vP.x), 1.5) * (0.35 + 0.65 * smoothstep(1.0, 0.0, u.y)) * a, 1.0); }
#else
  float side = 1.0 - abs(vP.x), along = vP.y * 0.5 + 0.5;
  if (k == 0) put(mix(c, vec3(1.0), smoothstep(0.6, 1.0, side * along) * 0.8) * 1.15, smoothstep(0.0, 0.7, side) * along * a, 0.35);
  else if (k == 1) put(mix(c, vec3(1.0), smoothstep(0.4, 0.8, side)) * 1.8, smoothstep(0.0, 0.5, side) * a, 0.9);
  else put(c, smoothstep(0.0, 0.3, side) * a, 0.0);
#endif
}`,t0=16,n0=class{mesh;count=0;data;buffer;geometry;room;constructor(e,t,n,r,i=null,a=!1){this.room=n,this.data=new Float32Array(n*t0),this.buffer=new ef(this.data,t0),this.buffer.setUsage(hr);let o=this.geometry=new Ed;o.setAttribute(`position`,new ec(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),o.setIndex([0,1,2,0,2,3]),[`qA`,`qB`,`qC`,`qD`].forEach((e,t)=>o.setAttribute(e,new xc(this.buffer,4,t*4))),this.mesh=new wl(o,new xu({glslVersion:gr,vertexShader:E1,fragmentShader:e0,uniforms:{...m1,atlas:{value:i}},defines:{[t]:1},transparent:!0,depthWrite:!1,depthTest:!a,side:2,blending:5,blendSrc:201,blendDst:205,blendEquation:100,premultipliedAlpha:!0})),o.boundingSphere=new sc(new H,1e6),this.mesh.frustumCulled=!1,this.mesh.renderOrder=r,e.add(this.mesh)}begin(){this.count=0}push(...e){this.count>=this.room||this.data.set(e,this.count++*t0)}end(){this.geometry.instanceCount=this.count,this.mesh.visible=this.count>0,this.count&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.count*t0),this.buffer.needsUpdate=!0)}},r0={zeus:`M58 4 20 56h24L34 96l44-56H54z`,hephaestus:`M50 4c6 20 30 30 30 58a30 30 0 0 1-60 2c0-14 8-20 12-32 6 6 8 10 9 16C48 36 52 22 50 4z`,hermes:`M8 62c10-4 16-14 18-26l16 6c4 12 14 20 30 22 12 2 20 6 20 16v6H10zM30 30C44 30 60 22 70 6c2 12-2 20-8 26 8-1 14-4 20-10-1 14-10 22-22 24 5 2 9 2 14 1-8 8-24 8-32-4z`,athena:`M50 4 88 16v32c0 24-16 40-38 48C28 88 12 72 12 48V16z`,hera:`M36 26a14 14 0 1 1 28 0 14 14 0 0 1-28 0zM20 92c0-28 10-46 30-46s30 18 30 46zM72 20h8V8h10v12h10v10H90v12H80V30h-8z`,poseidon:`M44 96V62C24 60 14 46 14 22l-6 6-4-6 16-18 14 18-5 6-4-6c0 14 6 22 19 25V22l-7 7-5-6L50 4l18 19-5 6-7-7v25c13-3 19-11 19-25l-4 6-5-6L80 4l16 18-4 6-6-6c0 24-10 38-30 40v34z`,sparta:`M50 4a46 46 0 1 1 0 92 46 46 0 0 1 0-92zM50 20 22 80h14l14-32 14 32h14z`,athens:`M14 8c10 8 22 8 36 8s26 0 36-8c4 16 4 28-2 38 2 26-10 46-34 50C26 92 14 72 16 46 10 36 10 24 14 8zM34 26a11 11 0 1 0 0 22 11 11 0 0 0 0-22zM66 26a11 11 0 1 0 0 22 11 11 0 0 0 0-22zM50 46 43 56l7 10 7-10z`,thespiae:`M50 2a13 13 0 1 1 0 26 13 13 0 0 1 0-26zM12 28 24 16 40 34h20L76 16l12 12-22 28v40H54V72h-8v24H34V56z`,aegina:`M50 22c20 0 30 14 30 32S70 88 50 88 20 72 20 54s10-32 30-32zM50 2a11 12 0 1 1 0 24 11 12 0 0 1 0-24zM22 24l8 12-10 8-12-8zM78 24l14 12-12 8-10-8zM18 70l12 10-8 12-12-10zM82 70l8 12-12 10-8-12zM50 38 36 46v16l14 8 14-8V46z`,corinth:`M4 6h92v18H84v72H68V24H32v72H16V24H4zM45 42h10v12h12v10H55v12H45V64H33V54h12z`,plataea:`M50 4 70 32H59v60H41V32H30zM16 38 32 60h-8v34H8V60H0zM84 38l16 22h-8v34H76V60h-8z`,rate:`M8 46 50 8l42 38-10 11-32-29-32 29zM8 74l42-38 42 38-10 11-32-29-32 29z`,power:`M50 4 61 36l33 1-26 20 9 32-27-19-27 19 9-32L6 37l33-1z`},i0=class{texture;at=new Map;constructor(){let e=1024,t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`);n.textAlign=`center`,n.textBaseline=`alphabetic`,n.lineJoin=`round`,[...`0123456789+−×K.`,...Object.keys(r0)].forEach((t,r)=>{let i=r%8*128,a=Math.floor(r/8)*128;n.save(),n.translate(i+64,a+64);let o=1;if(r0[t]){let e=new Path2D(r0[t]);n.scale(.94,.94),n.translate(-50,-50),n.lineWidth=17,n.strokeStyle=`#000`,n.stroke(e),n.fillStyle=`#f00`,n.fill(e)}else n.font=`100px "Lilita One"`,o=n.measureText(t).width/100,n.lineWidth=21,n.strokeStyle=`#000`,n.strokeText(t,0,36),n.lineWidth=3,n.fillStyle=`#f00`,n.fillText(t,0,36);n.restore(),this.at.set(t,[(i+1)/e,1-(a+128-1)/e,(i+128-1)/e,1-(a+1)/e,o])}),this.texture=new su(t),this.texture.colorSpace=``,this.texture.premultiplyAlpha=!1,this.texture.generateMipmaps=!0,this.texture.minFilter=Te,this.texture.anisotropy=4}write(e,t,n,r,i,a,o,s=1){let c=a*1.36,l=0;for(let e of t)l+=(this.at.get(e)?.[4]??.4)+.05;let u=-l/2*c;for(let a of t){let t=this.at.get(a);if(!t)continue;let l=(t[4]+.05)*c;e.push(n+u+l/2,r,i,c*.64,0,1,6,0,o[0],o[1],o[2],s,t[0],t[1],t[2],t[3]),u+=l}}sign(e,t,n,r,i,a,o,s=1,c=0){let l=this.at.get(t);e.push(n,r,i,a,c,1,6,0,o[0],o[1],o[2],s,l[0],l[1],l[2],l[3])}},a0=e=>{let t=Math.floor(Math.abs(e));return t<1e4?String(t):t<1e5?`${(t/1e3).toFixed(1)}K`:`${Math.round(t/1e3)}K`},o0=17,s0=class{d;n=0;room;constructor(e){this.room=e,this.d=new Float32Array(e*o0)}move(e){for(let t=0;t<this.n;t++)this.d[t*o0+2]+=e}add(e){let t=(this.n<this.room?this.n++:Math.floor(Math.random()*this.room))*o0,n=this.d;n[t]=e.x,n[t+1]=e.y,n[t+2]=e.z,n[t+3]=e.vx??0,n[t+4]=e.vy??0,n[t+5]=e.vz??0,n[t+6]=e.size,n[t+7]=e.grow??0,n[t+8]=n[t+9]=e.life,n[t+10]=e.shape+(e.aim?100:0),n[t+11]=e.color[0],n[t+12]=e.color[1],n[t+13]=e.color[2],n[t+14]=e.alpha??1,n[t+15]=(e.weight??0)+(e.drag??0)*1e3,n[t+16]=(e.aspect??1)+Math.round((e.spin??0)*10)*100}run(e,t){let n=this.d;for(let r=this.n-1;r>=0;r--){let i=r*o0;if(n[i+8]-=e,n[i+8]<=0){let e=--this.n*o0;i!==e&&n.copyWithin(i,e,e+o0);continue}let a=Math.round(n[i+15]/1e3),o=n[i+15]-a*1e3,s=Math.max(0,1-a*e);n[i+3]*=s,n[i+4]=n[i+4]*s-o*e,n[i+5]*=s,n[i]+=n[i+3]*e,n[i+1]+=n[i+4]*e,n[i+2]+=n[i+5]*e,o>0&&n[i+1]<.04&&n[i+4]<0&&(n[i+1]=.04,n[i+4]*=-.35,n[i+3]*=.6,n[i+5]*=.6);let c=1-n[i+8]/n[i+9],l=n[i+6]*(1+(n[i+7]-1)*(1-(1-c)*(1-c))),u=n[i+10]>=100,d=Math.round(n[i+16]/100)/10,f=n[i+16]-Math.round(n[i+16]/100)*100,p=u?Math.atan2(-n[i+3],n[i+4]*.7-n[i+5]*.72):d*(n[i+9]-n[i+8])+r;t.push(n[i],n[i+1],n[i+2],l,u||d?p:0,f,n[i+10]%100,r%32/32,n[i+11],n[i+12],n[i+13],n[i+14]*(c>.55?(1-c)/.45:1),0,0,0,0)}}clear(){this.n=0}},c0={beach:{sun:[-.46,.78,.42],sunColor:[1.55,1.38,1.1],sky:[.5,.68,.98],bounce:[.5,.4,.3],fog:[.62,.84,.98]},river:{sun:[.44,.8,.4],sunColor:[1.5,1.38,1.08],sky:[.5,.7,.92],bounce:[.34,.4,.24],fog:[.72,.9,.92]},city:{sun:[-.6,.62,.5],sunColor:[1.75,1.28,.86],sky:[.56,.6,.9],bounce:[.48,.34,.26],fog:[.99,.82,.64]},wheat:{sun:[.5,.74,.44],sunColor:[1.7,1.42,.98],sky:[.52,.66,.95],bounce:[.5,.4,.22],fog:[.98,.9,.7]},dawn:{sun:[.74,.46,.42],sunColor:[1.95,1.12,.78],sky:[.66,.56,.98],bounce:[.52,.32,.36],fog:[1,.74,.7]},night:{sun:[-.42,.8,.4],sunColor:[.2,.36,.86],sky:[.13,.19,.5],bounce:[.1,.09,.2],fog:[.035,.05,.16],lamp:.85},marathon:{sun:[.5,.7,.5],sunColor:[1.62,1.42,1.06],sky:[.5,.7,1],bounce:[.4,.42,.24],fog:[.74,.9,.98]},pass:{sun:[.55,.62,.45],sunColor:[1.85,1.32,.84],sky:[.56,.62,.95],bounce:[.52,.38,.28],fog:[1,.86,.68]},strait:{sun:[-.42,.8,.42],sunColor:[1.6,1.46,1.2],sky:[.48,.72,1.05],bounce:[.16,.42,.5],fog:[.66,.9,.98]},plataea:{sun:[-.5,.72,.46],sunColor:[1.74,1.4,.98],sky:[.6,.6,.98],bounce:[.46,.36,.36],fog:[.9,.82,.94]}},l0={sun:[.72,.3,.45],sunColor:[1.7,.62,.36],sky:[.36,.32,.72],bounce:[.34,.2,.26],fog:[.66,.36,.46]},u0=[`beach`,`river`,`city`,`wheat`,`dawn`,`night`,`marathon`,`pass`,`strait`,`plataea`],d0=`
precision highp float;
in vec3 position;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
out vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,f0=`
precision highp float;
uniform vec3 cameraPosition;
${h1}
uniform float theme, road, still;
uniform vec2 cut;
in vec3 vW;
out vec4 o;
float shore(float y) { return -7.6 + sin(y * 0.16) * 0.9 + sin(y * 0.41 + 1.0) * 0.4; }
void main() {
  vec2 p = vec2(vW.x, -vW.z - still);
  float big = vnoise(p * 0.22), mid = vnoise(p * 0.9 + 7.0), fine = vnoise(p * 4.5);
  float side = abs(p.x) + (mid - 0.5) * 0.9 + (fine - 0.5) * 0.25;
  vec3 c; float ao = 1.0;
  if (vW.y < -0.02) {                       // the cut face of a river bank
    c = mix(vec3(0.20, 0.13, 0.08), vec3(0.42, 0.30, 0.17), smoothstep(-1.4, 0.0, vW.y) + (fine - 0.5) * 0.4);
    o = vec4(show(haze(c * (sunColor * 0.45 + sky * 0.5), vW)), 1.0); return;
  }
  if (theme > 5.5 && theme < 6.5) {         // the sea at the end of the plain
    if (cut.y > cut.x && p.y > cut.x + 0.5 + sin(p.x * 0.5) * 0.4) discard;
  } else if (cut.y > cut.x) {               // a river across the road
    float w = (mid - 0.5) * 0.7 * smoothstep(2.2, 3.4, abs(p.x));
    if (p.y > cut.x + w && p.y < cut.y + w) discard;
    ao *= smoothstep(0.0, 0.5, min(abs(p.y - cut.x - w), abs(p.y - cut.y - w))) * 0.35 + 0.65;
  }
  if (theme < 0.5) {                        // the beach below Troy
    float s = shore(p.y);
    if (p.x < s - 0.5) discard;
    vec3 sand = mix(vec3(0.80, 0.60, 0.36), vec3(0.93, 0.74, 0.47), big * 0.7 + mid * 0.3);
    float ripple = sin(p.y * 5.0 + mid * 7.0 + p.x * 1.5) * 0.5 + 0.5;
    sand *= 0.95 + 0.07 * ripple * smoothstep(4.4, 6.0, side);
    vec3 track = mix(sand * vec3(0.90, 0.85, 0.80), sand, 0.35);
    c = mix(track, sand, smoothstep(4.3, 5.3, side));
    float tide = smoothstep(2.6, 0.2, p.x - s + sin(time * 0.8 + p.y * 0.3) * 0.25);
    c = mix(c, c * vec3(0.55, 0.50, 0.46), tide);
    float grass = smoothstep(7.4, 9.0, p.x + (mid - 0.5) * 3.0 + (fine - 0.5));
    c = mix(c, mix(vec3(0.42, 0.52, 0.17), vec3(0.62, 0.66, 0.26), fine), grass);
  } else if (theme < 1.5) {                 // the river plain
    vec3 grass = mix(vec3(0.20, 0.44, 0.11), vec3(0.42, 0.62, 0.17), big * 0.6 + fine * 0.4);
    float blade = smoothstep(0.62, 0.8, vnoise(p * vec2(9.0, 3.5)));
    grass *= 0.92 + 0.2 * blade;
    vec3 dirt = mix(vec3(0.58, 0.41, 0.24), vec3(0.74, 0.56, 0.34), mid * 0.6 + fine * 0.4);
    float e = smoothstep(4.5, 5.1, side);
    c = mix(dirt, grass, e); ao *= 1.0 - 0.22 * smoothstep(0.35, 0.0, abs(side - 4.85));
    float petal = step(0.965, hash(floor(p * 2.6))) * step(length(fract(p * 2.6) - 0.5), 0.17) * e;
    c = mix(c, hash(floor(p * 2.6) + 3.0) > 0.5 ? vec3(0.95, 0.85, 0.3) : vec3(0.95, 0.4, 0.35), petal);
  } else if (theme > 2.5 && theme < 3.5) {  // a track through ripe wheat
    vec3 dirt = mix(vec3(0.62, 0.45, 0.25), vec3(0.80, 0.61, 0.36), mid * 0.6 + fine * 0.4);
    float rut = smoothstep(0.34, 0.12, abs(abs(p.x + (big - 0.5) * 0.5) - 1.7)); dirt *= 1.0 - 0.14 * rut;
    float green = smoothstep(0.55, 0.8, vnoise(p * vec2(1.1, 0.5) + 3.0)) * smoothstep(1.0, 0.1, abs(p.x)); dirt = mix(dirt, vec3(0.66, 0.58, 0.28), green * (0.25 + 0.4 * fine));
    float rows = 0.5 + 0.5 * sin(p.x * 11.0 + mid * 2.0);
    vec3 crop = mix(vec3(0.74, 0.52, 0.15), vec3(0.95, 0.76, 0.30), rows * 0.45 + fine * 0.35 + big * 0.2);
    float e = smoothstep(4.6, 5.2, side);
    c = mix(dirt, crop, e); ao *= 1.0 - 0.28 * smoothstep(0.4, 0.0, abs(side - 4.95));
    float petal = step(0.95, hash(floor(p * 2.3))) * step(length(fract(p * 2.3) - 0.5), 0.17) * e;
    c = mix(c, vec3(0.95, 0.25, 0.12), petal);
  } else if (theme > 3.5 && theme < 4.5) {  // the plain at first light
    vec3 sand = mix(vec3(0.74, 0.50, 0.40), vec3(0.92, 0.70, 0.52), big * 0.6 + mid * 0.4);
    float ripple = 0.5 + 0.5 * sin(p.y * 7.0 + sin(p.x * 1.3 + big * 5.0) * 1.6); sand *= 0.965 + 0.05 * ripple * smoothstep(0.3, 0.7, mid);
    vec3 turf = mix(vec3(0.56, 0.44, 0.36), vec3(0.72, 0.58, 0.38), fine);
    float e = smoothstep(4.6, 5.4, side);
    c = mix(sand * 0.97, mix(sand * 0.9, turf, smoothstep(0.35, 0.6, mid)), e); ao *= 1.0 - 0.2 * smoothstep(0.5, 0.0, abs(side - 5.0));
    float foot = smoothstep(0.62, 0.7, vnoise(p * vec2(2.4, 1.7) + 9.0)) * (1.0 - e); c *= 1.0 - 0.07 * foot;
  } else if (theme > 5.5 && theme < 6.5) {  // Marathon: the field of fennel, then the beach
    vec3 dirt = mix(vec3(0.66, 0.52, 0.30), vec3(0.82, 0.68, 0.42), mid * 0.6 + fine * 0.4);
    float tuft = smoothstep(0.5, 0.72, vnoise(p * vec2(3.2, 2.0) + 4.0)) * (0.35 + 0.65 * smoothstep(1.5, 5.0, side));
    dirt = mix(dirt, vec3(0.50, 0.56, 0.22), tuft * 0.75);
    vec3 grass = mix(vec3(0.36, 0.52, 0.16), vec3(0.62, 0.70, 0.26), big * 0.55 + fine * 0.45);
    grass *= 0.92 + 0.18 * smoothstep(0.6, 0.8, vnoise(p * vec2(8.0, 3.0)));
    float e = smoothstep(4.4, 5.3, side);
    c = mix(dirt, grass, e); ao *= 1.0 - 0.18 * smoothstep(0.4, 0.0, abs(side - 4.9));
    float petal = step(0.94, hash(floor(p * 2.2))) * step(length(fract(p * 2.2) - 0.5), 0.2) * smoothstep(3.6, 5.0, side);
    c = mix(c, vec3(0.98, 0.86, 0.22), petal);
    if (cut.y > cut.x) {
      float k = smoothstep(-7.0, -3.5, p.y - cut.x + (mid - 0.5) * 2.0);
      vec3 sand = mix(vec3(0.82, 0.68, 0.46), vec3(0.95, 0.82, 0.58), big * 0.6 + mid * 0.4);
      sand *= 0.96 + 0.06 * (0.5 + 0.5 * sin(p.y * 5.5 + mid * 7.0));
      sand = mix(sand, sand * vec3(0.58, 0.54, 0.50), smoothstep(-1.8, 0.2, p.y - cut.x + sin(time * 0.8 + p.x * 0.4) * 0.25));
      c = mix(c, sand, k);
    }
  } else if (theme > 6.5 && theme < 7.5) {  // the pass: bare rock, the mountain on the left, the sea on the right
    float s = -shore(p.y + 40.0);
    if (p.x > s + 0.5) discard;
    float strata = vnoise(vec2(p.x * 0.7 + p.y * 0.5, p.y * 0.35 - p.x * 0.3) * 2.0);
    vec3 rock = mix(vec3(0.66, 0.50, 0.36), vec3(0.88, 0.72, 0.52), strata * 0.6 + fine * 0.25 + big * 0.15);
    float seam = smoothstep(0.035, 0.0, abs(vnoise(p * 0.8 + 3.0) - 0.5)); rock *= 1.0 - 0.22 * seam;
    vec3 trod = mix(vec3(0.80, 0.64, 0.44), vec3(0.91, 0.77, 0.56), mid * 0.6 + fine * 0.4);
    c = mix(trod, rock, smoothstep(3.4, 5.4, side) * 0.85 + 0.15);
    // Hot springs leave yellow behind.
    float salt = smoothstep(0.62, 0.8, vnoise(vec2(p.x * 0.5 - 2.0, p.y * 0.22))) * smoothstep(-2.0, -5.5, p.x);
    c = mix(c, vec3(0.93, 0.86, 0.50), salt * 0.7);
    float tide = smoothstep(2.4, 0.2, s - p.x + sin(time * 0.8 + p.y * 0.3) * 0.25); c = mix(c, c * vec3(0.55, 0.52, 0.50), tide);
    ao *= 1.0 - 0.35 * smoothstep(-5.6, -8.2, p.x);
  } else if (theme > 8.5) {                 // below Kithairon: stubble and heather, trampled for eleven days
    vec3 dirt = mix(vec3(0.60, 0.45, 0.36), vec3(0.78, 0.62, 0.48), mid * 0.55 + fine * 0.45);
    float foot = smoothstep(0.60, 0.70, vnoise(p * vec2(2.4, 1.7) + 9.0)); dirt *= 1.0 - 0.09 * foot;
    vec3 stubble = mix(vec3(0.68, 0.58, 0.28), vec3(0.86, 0.76, 0.42), 0.5 + 0.5 * sin(p.x * 9.0 + mid * 3.0) * 0.6 + fine * 0.3);
    vec3 heather = mix(vec3(0.52, 0.36, 0.52), vec3(0.74, 0.52, 0.68), fine);
    float e = smoothstep(4.5, 5.3, side);
    c = mix(mix(dirt, stubble, smoothstep(0.62, 0.78, vnoise(p * vec2(1.3, 0.6) + 5.0)) * 0.5), mix(stubble, heather, smoothstep(0.46, 0.62, big * 0.7 + mid * 0.3)), e);
    ao *= 1.0 - 0.22 * smoothstep(0.4, 0.0, abs(side - 4.9));
  } else {                                  // the paved road up to the city
    vec2 q = p * vec2(0.78, 1.02); float row = floor(q.y); q.x += mod(row, 2.0) * 0.5 + hash(vec2(row, 4.0)) * 0.3;
    vec2 id = floor(vec2(q.x, row)), f = abs(fract(q) - 0.5);
    float joint = smoothstep(0.40, 0.475, max(f.x * 1.0, f.y) + (fine - 0.5) * 0.05);
    vec3 slab = mix(vec3(0.72, 0.57, 0.40), vec3(0.90, 0.75, 0.55), hash(id) * 0.75 + mid * 0.25);
    float lightEdge = smoothstep(0.30, 0.42, fract(q.y)) * smoothstep(0.62, 0.92, fract(q.y));
    slab = slab * (0.96 + 0.1 * lightEdge);
    vec3 dust = mix(vec3(0.72, 0.52, 0.30), vec3(0.86, 0.66, 0.39), big * 0.6 + fine * 0.4);
    c = mix(slab, vec3(0.40, 0.29, 0.20), joint * 0.75);
    if (theme > 4.5) dust = mix(vec3(0.56, 0.44, 0.34), vec3(0.70, 0.56, 0.42), big * 0.6 + fine * 0.4);
    float e = smoothstep(4.8, 5.2, abs(p.x) + (fine - 0.5) * 0.3);
    vec3 dry = theme > 4.5 ? dust : mix(dust, vec3(0.56, 0.52, 0.22), smoothstep(0.5, 0.75, mid));
    c = mix(c, dry, e); ao *= 1.0 - 0.3 * smoothstep(0.5, 0.0, abs(abs(p.x) - 5.0));
  }
  float pebble = step(0.93, hash(floor(p * 1.7))) * smoothstep(0.13, 0.09, length(fract(p * 1.7) - 0.3 - 0.4 * hash(floor(p * 1.7) + 9.0)));
  c = mix(c, c * 0.72, pebble * 0.8);
  c = c * c * 1.12;                         // authored by eye, lit in linear light
  float s = lit(vW, vec3(0.0, 1.0, 0.0));
  float cloud = smoothstep(0.35, 0.75, vnoise(p * 0.045 + time * 0.018)) * 0.16;
  c *= (sunColor * sun.y * s * (1.0 - cloud) + sky * 0.62 * ao + torches(vW)) ;
  o = vec4(show(haze(c * ao, vW)), 1.0);
}`,p0=`
precision highp float;
uniform vec3 cameraPosition;
${h1}
uniform float theme, still;
uniform vec2 cut;
in vec3 vW;
out vec4 o;
float shore(float y) { return -7.6 + sin(y * 0.16) * 0.9 + sin(y * 0.41 + 1.0) * 0.4; }
void main() {
  vec2 p = vec2(vW.x, -vW.z - still);
  float river = step(0.5, theme) * step(theme, 5.5);
  vec2 flow = river > 0.5 ? vec2(-time * 1.1, sin(time * 0.3) * 0.1) : vec2(time * 0.16, -time * 0.10);
  float a = vnoise(p * vec2(0.55, 0.9) + flow), b = vnoise(p * vec2(1.3, 2.1) - flow * 1.4 + 5.0), n = a * 0.6 + b * 0.4;
  float depth = river > 0.5 ? min(p.y - cut.x, cut.y - p.y) : theme < 0.5 ? shore(p.y) - p.x : theme < 6.5 ? p.y - cut.x - sin(p.x * 0.5) * 0.4 : theme < 7.5 ? p.x + shore(p.y + 40.0) : 5.0 + 2.5 * vnoise(p * 0.16);
  vec3 c = mix(vec3(0.10, 0.62, 0.70), river > 0.5 ? vec3(0.02, 0.26, 0.46) : vec3(0.012, 0.19, 0.46), smoothstep(0.0, river > 0.5 ? 3.4 : 7.0, depth));
  c *= 0.86 + 0.34 * n;
  float cells = abs(vnoise(p * 1.5 + flow * 1.5) - vnoise(p * 1.5 - flow + 11.0));
  c += vec3(0.30, 0.42, 0.42) * smoothstep(0.07, 0.0, cells) * 0.42;
  float lap = sin(depth * 2.6 - time * 1.5 + a * 4.0);
  float foam = smoothstep(0.75, 1.0, lap) * smoothstep(2.6, 0.2, depth) + smoothstep(0.55, 0.05, depth + (b - 0.5) * 0.5);
  c = mix(c, vec3(0.92, 0.98, 1.0), clamp(foam, 0.0, 1.0) * 0.85);
  float s = lit(vW, vec3(0.0, 1.0, 0.0));
  c *= sunColor * sun.y * (0.45 + 0.55 * s) * 0.62 + sky * 0.42;
  c += sunColor * smoothstep(0.80, 0.93, vnoise(p * 5.0 + flow * 3.0)) * smoothstep(0.62, 0.85, a) * 0.55 * s;
  o = vec4(show(haze(c, vW)), 1.0);
}`,m0=class{land;water;bank;own={still:{value:0},theme:{value:0},road:{value:5},cut:{value:new di(0,-1)}};constructor(e){let t=(t,n)=>{let r=new wl(t,new xu({glslVersion:gr,vertexShader:d0,fragmentShader:n,uniforms:{...m1,...this.own}}));return r.frustumCulled=!1,e.scene.add(r),r},n=new fu(120,130).rotateX(-Math.PI/2);this.land=t(n,f0),this.water=t(n,p0),this.bank=t(new fu(120,1.4).translate(0,-.72,0),f0)}dusk(e){let t=c0.pass,n=n=>[0,1,2].map(r=>t[n][r]+(l0[n][r]-t[n][r])*e);m1.sun.value.set(...n(`sun`)).normalize(),m1.sunColor.value.setRGB(...n(`sunColor`)),m1.sky.value.setRGB(...n(`sky`)),m1.bounce.value.setRGB(...n(`bounce`)),m1.fog.value.setRGB(...n(`fog`))}set(e){let t=c0[e];this.own.theme.value=u0.indexOf(e),m1.lamp.value.set(0,0,6.2,t.lamp??0),m1.sun.value.set(...t.sun).normalize(),m1.sunColor.value.setRGB(...t.sunColor),m1.sky.value.setRGB(...t.sky),m1.bounce.value.setRGB(...t.bounce),m1.fog.value.setRGB(...t.fog),this.river(0,-1)}river(e,t){this.own.cut.value.set(e,t),this.bank.position.z=-t}follow(e,t=!0,n=0){let r=u0[this.own.theme.value],i=this.own.cut.value,a=i.y>i.x,o=a&&r!==`marathon`;this.own.still.value=n,this.land.visible=t&&r!==`strait`,this.water.visible=t&&([`beach`,`pass`,`strait`].includes(r)||a),this.bank.visible=t&&o,this.land.position.set(0,0,-e-25),this.water.position.set(0,o?-1:r===`strait`?0:-.16,-e-25)}},h0={cycnus:1.42,scamander:1.42,apollo:1.3,penthesilea:1.08,memnon:.56,serpent:.62,phantom:1.42,manticore:1,ketos:.62,lamassu:.95};function g0(e,t,n,r,i,a,o,s,c,l){let u=h0[t]*o,d=c*.16%1,f=l&&d<.22?d/.22:-1;if(t===`penthesilea`||t===`memnon`){let o=t===`memnon`?`elephant`:`rider`,d=l?f>=0?e.bones[o].row(t===`memnon`?`call`:`rear`,f*.99):e.bones[o].row(`stand`,c*.4):e.bones[o].row(t===`memnon`?`call`:`rear`,.5),p=t===`memnon`?[`memnon`,`memnon_tower`,`memnon_mask`]:[`penthesilea`,`penthesilea_shield`,`penthesilea_helmet`];for(let t of p)e.get(t).push(n,r,i,a,u,d,d,0,0,s);return}if(t===`manticore`||t===`lamassu`){let{beast:o}=e.bones,d=f>=0?o.row(`call`,f*.99):l?o.row(`stand`,c*.4):o.row(`call`,.5);for(let o of t===`lamassu`?[`lamassu`,`lamassu_plate`]:[`manticore`])e.get(o).push(n,r,i,a,u,d,d,0,0,s);return}if(t===`serpent`||t===`ketos`){let d=-Math.sin(a),p=-Math.cos(a),m=l?Math.sin(c*1.4)*.1:0,h=e=>{if(e<.6){let t=a+2.6+e/.6*5.6;return[n+Math.sin(t)*.62*o,r+(.2+e*.35)*o,i+Math.cos(t)*.62*o]}let t=(e-.6)/.4,s=a+2.6+5.6,c=(1-t)**2;return[n+Math.sin(s)*.62*o*c+d*t*.34*o+m*t,r+(.41+1.35*t-.12*t*t)*o,i+Math.cos(s)*.62*o*c+p*t*.34*o]},g=h(0);for(let n=1;n<=14;n++){let r=h(n/14),i=[r[0]-g[0],r[1]-g[1],r[2]-g[2]],a=Math.hypot(i[0],i[1],i[2]);e.get(t+`_body`).push((r[0]+g[0])/2,(r[1]+g[1])/2,(r[2]+g[2])/2,Math.atan2(-i[0],-i[2]),u*(.5+.16*Math.sin(n/14*Math.PI)),0,0,Math.asin(i[1]/a),0,s),g=r}let _=f>=0?Math.sin(f*Math.PI)*.5:l?.12:.35;e.get(t+`_head`).push(g[0],g[1],g[2],a,u*.92,0,0,_*.4,0,s),e.get(t+`_jaw`).push(g[0],g[1]-.12*o,g[2],a,u*.92,0,0,-_,0,s);return}let p=(t,n)=>e.bones.giant.row(t,n),m=f>=0?p(`roar`,f*.99):l?p(`loom`,c*.4):p(`roar`,.45),h=t===`cycnus`?[`cycnus`,`cycnus_shield`,`cycnus_helmet`]:t===`phantom`?[`phantom`,`phantom_shield`,`phantom_helmet`,`phantom_spear`]:[t];for(let t of h)e.get(t).push(n,r,i,a,u,p(`stand`,0),m,0,0,s)}var _0=[.72,1,.34],v0=[.6,.86,1],y0=3.2,b0=[4,0,3,1,2],x0=.74,S0=e=>{let t=Math.sin(e*127.1+11.7)*43758.5453;return t-Math.floor(t)},C0=class{v;ships=[];clouds=[];runners=[];down=[];first=[];ghostX=0;was={x:0,y:0,vx:0};walls=5;awake=0;stroke=0;constructor(e){this.v=e}start(){this.ships=[],this.clouds=[],this.runners=[],this.down=[],this.first=[],this.ghostX=0,this.was={x:0,y:0,vx:0},this.walls=5,this.awake=0,this.stroke=0}on(e){let{v:t}=this,n=t.b,r=t.sound,i=n.level.finale;switch(e.is){case`shove`:{let n=lv.sparta;t.heave=1,t.shock(e.x,e.y+.6,1.7,n,.45);for(let n=-3;n<=3;n++)t.dust(e.x+n*.6,e.y+.7-Math.abs(n)*.12,2,.6,q,4);return t.burst(e.x,.8,e.y+.5,12,n,8,.13),t.shake(.32),r.shove(),X(20),!0}case`volley`:return this.clouds.push({x:e.x,y:e.y,t:0,time:e.time}),r.arrows(),!0;case`volleyhit`:if(t.dust(e.x,e.y,9,.6,q,3),t.shock(e.x,e.y,1.1,lv.athens,.35),!t.afloat)for(let t=0;t<7;t++)this.stick(`p_arrow`,e.x+J(-1.7,1.7),e.y+J(-1.5,1.5),1.1,1.1);return!0;case`rise`:{let i=lv.thespiae,a=t.afloat?yv:0;for(let r=0;r<Math.min(16,5+e.n);r++)t.sparks.add({x:n.x+J(-n.radius,n.radius),y:a,z:-n.y+J(-n.radius,n.radius)*.8,vy:J(2,5),size:J(.08,.16),life:J(.4,.8),shape:1,color:i,aspect:.3,grow:.4});return t.say(`+`+a0(e.n),n.x-n.radius-.3,1.2+a,n.y,.5+Math.min(.35,e.n/60),i,.8),r.rise(),!0}case`breach`:{let i=Math.ceil(Y(n.wall,0,1)*5);if(t.toss(`chunk`,e.x,.5,e.y,5,5,1.1),t.dust(e.x,e.y,7,.8,q,3),t.ring(e.x,.7,e.y,.6,ov,.35,3),t.shake(.35),i<this.walls){for(let e of b0.slice(5-this.walls,5-i))t.toss(`chunk`,(e-2)*2,.5,n.y-y0,14,6,1.5),t.dust((e-2)*2,n.y-y0,14,1.1,q,4);this.walls=i,t.shake(.7),r.crack(),X(70)}else r.breach(),X(25);return!0}case`sail`:return r.sail(),t.splash(e.target.x,e.target.y+1,.7),!0;case`escape`:return r.bad(),t.ring(e.target.x,1,e.target.y,1,ov,.5,3),!0;case`target`:{let n=e.target;return n.part===`shield`?(t.broken.set(n,t.clock),this.down.push({x:n.x,y:n.y,t:0,turn:J(-.4,.4)}),t.toss(`splinter`,n.x,.8,n.y,12,6,1.1),t.dust(n.x,n.y,6,.7,q,3),t.shake(.35),r.smash(),X(30),!0):n.part!==`ship`&&n.part!==`hull`?!1:(t.broken.set(n,t.clock),t.toss(`splinter`,n.x,1.2,n.y+1,26,9,1.8),t.burst(n.x,1.4,n.y+.4,26,sv,11,.2),t.flare(n.x,1.4,n.y+.5,3,sv,.35),t.splash(n.x,n.y+2,1.1),t.say(`+`+(n.part===`hull`?1500:500),n.x,3,n.y,.8,K,1.1),t.shake(.8),t.slowDown(.4,.25),r.crack(),r.fire(),X(90),!0)}case`ram`:{let i=n.targets[0];return e.hit?(t.toss(`splinter`,e.x,.9,i.y-.8,26,9,1.7),t.burst(e.x,.8,i.y-1,26,K,12,.2),t.flare(e.x,.9,i.y-1,3,rv,.2),t.splash(e.x-.8,i.y-1,.8),t.splash(e.x+.8,i.y-1,.8),t.slowDown(.25,.3),t.shake(1.15),n.rams>1&&t.say(`×`+n.rams,e.x,3.2,i.y-1,1.1+.1*Math.min(4,n.rams),K,1),r.ram(),X(140)):(t.splash(e.x,n.y+11,1.4),t.shake(.3),r.bad()),!0}case`clash`:for(let n=-4;n<=4;n+=1)t.burst(n,.9,e.y-.3,3,K,6,.11),t.dust(n,e.y,2,.6,q,3);return t.shake(.5),r.shove(),!0;case`rout`:for(let t=0;t<16;t++)this.runners.push({x:(t%8-3.5)*1.2+J(-.3,.3),y:e.y+.6+Math.floor(t/8)*1.1,t:0,wait:J(0,.35)});for(let e of n.targets)e.hp>0&&this.down.push({x:e.x,y:e.y,t:0,turn:J(-.6,.6)});return t.say(`+600`,0,2.4,e.y,1,K,1.2),t.shock(0,e.y,2.6,K,.6),t.shake(.7),t.slowDown(.35,.3),r.crack(),r.horn(),X(90),!0;case`loose`:return e.mark.kind===`sting`&&(t.missiles.push({model:`p_sting`,mark:e.mark,h0:3,arc:2.2,size:1.7,color:_0,t0:e.mark.t}),r.whoosh(),!0);case`giant`:return this.giantDoes(e.act);case`break`:return this.breaks(e.stage);case`collapse`:if(![`ships`,`stand`,`ram`].includes(i))return!1;if(t.slowDown(.28,1),t.shake(1.2),X(220),i===`stand`)return t.flash=.5,t.shock(n.x,n.y,3.4,K,.9),r.horn(),!0;r.collapse();for(let e=0;e<6;e++)setTimeout(()=>{let e=J(-3.4,3.4);t.toss(`splinter`,e,J(.5,2),n.arena+12,10,8,2),t.splash(e,n.arena+12,1),t.flare(e,1.4,n.arena+12,2.6,sv,.35)},e*170);return!0;case`end`:{let a=n.giant;return!e.won||a?.act!==`fall`||![`stand`,`spara`].includes(i)?!1:(t.endClock=.001,t.slowDown(.25,1.3),t.shake(1),t.burst(a.x,2.6,a.y,50,K,14,.24),t.flash=.6,r.roar(n.info.giant),r.win(),!0)}}return!1}giantDoes(e){let{v:t}=this,n=t.b,r=t.sound,i=n.giant,a=n.info.giant;if(a===`phantom`)return e===`enter`?(r.roar(a),t.shake(.7),t.flash=.4,i&&t.splash(i.x,i.y,2),X(150)):e===`aim`&&r.whoosh(),!0;if(a!==`manticore`&&a!==`lamassu`)return!1;if(e===`enter`){if(a===`lamassu`){this.awake=t.clock,t.toss(`chunk`,0,1.6,n.arena+23,34,8,1.7);for(let e=0;e<5;e++)t.dust(J(-1.6,1.6),n.arena+23,9,1.4,[.86,.8,.74],5,J(.3,3));r.crack()}r.roar(a),t.shake(.95),X(150)}else e===`call`?(r.roar(a),t.shake(.35)):e===`ready`?r.growl():e===`charge`?a===`manticore`?r.whoosh():r.hooves(2):e===`gust`?r.gust():e===`throw`?r.growl():e===`rear`&&i&&(t.slowDown(.45,.25),t.dust(i.x,i.y-1,16,.9,q,5),t.shock(i.x,i.y,1.6,K,.6),r.growl());return!0}breaks(e){let{v:t}=this,n=t.b,r=n.giant,i=t.sound;if(n.level.finale===`ram`){let r=n.targets[0],a=x0;t.slowDown(.3,.45),t.shake(1),t.flash=.35,i.crack(),X(100),t.toss(`splinter`,r.x,1.6,r.y,28,9,2),t.burst(r.x,1.8,r.y-.5,26,sv,12,.2);let o=e===1;return t.flying.push({model:o?`flagship_castle`:`flagship_mast`,x:r.x+(o?3.1*a:0),y:1.15*a,z:-r.y,vx:o?4:-2.5,vy:8,vz:2,tilt:0,spin:o?5:2.4,turn:Math.PI/2,size:a,life:1.8,body:!0,still:!1,splash:!1}),!0}return!r||n.info.giant!==`manticore`&&n.info.giant!==`lamassu`?!1:(t.slowDown(.3,.45),t.shake(.9),t.flash=.35,i.crack(),X(90),t.toss(n.info.giant===`lamassu`?`gold_shard`:`splinter`,r.x,2.4,r.y,18,8,1.8),t.burst(r.x,2.4,r.y-.5,28,K,12,.2),t.ring(r.x,2.4,r.y-.5,1.2,K,.5,4),e===1&&n.info.giant===`lamassu`&&t.flying.push({model:`lamassu_plate`,x:r.x,y:.4,z:-r.y,vx:5,vy:9,vz:3,tilt:0,spin:7,turn:Math.PI,size:bv.lamassu,life:1.8,body:!1,still:!1,splash:!1}),!0)}land(e,t){let{v:n}=this,r=n.sound;if(e.kind===`sting`)return this.stick(`p_sting`,e.x,e.y,1.5,1.4),n.dust(e.x,e.y,4,.5,q,2.6),n.burst(e.x,.3,e.y,6,_0,5,.1),n.shake(.14),r.hit(!0),!0;if(e.kind===`pounce`)return n.shake(.95),n.dust(e.x,e.y,24,1,q,7),n.toss(`chunk`,e.x,.3,e.y,9,6,1),n.shock(e.x,e.y,1.7,rv,.5),n.stain(e.x,e.y,2.2,6,5,[.09,.06,.04],.85),r.boom(.9),X(t?130:60),!0;if(e.kind===`thrust`){n.shake(.85),n.shock(e.x,e.y+1,1.5,v0,.5);for(let t=-2;t<9;t+=1.2)n.dust(e.x,e.y+t,4,.7,q,3),n.burst(e.x,.4,e.y+t,3,v0,6,.12);return n.stain(e.x,e.y+1,1.8,5,5,[.09,.06,.04],.8),r.boom(.8),r.whoosh(),X(t?120:50),!0}return!1}stick(e,t,n,r,i){this.v.flying.push({model:e,x:t,y:.15,z:-n,vx:0,vy:0,vz:0,tilt:.95,spin:0,turn:Math.PI+J(-.3,.3),size:r,life:i,body:!1,still:!0,splash:!1})}scene(e){let{v:t}=this;t.hold&&this.pass(),t.afloat&&this.squadron(e),this.clouds=this.clouds.filter(t=>(t.t+=e)<t.time&&(this.cloud(t),!0)),this.down=this.down.filter(n=>{if((n.t+=e)>6)return!1;let r=Math.max(0,.9-n.t*4);return t.cast.get(`spara_down`).push(n.x,r,-n.y,Math.PI+n.turn,1,0,0,0,0,0,Y((6-n.t)*2,0,1)),!0}),this.runners=this.runners.filter(n=>{if((n.t+=e)>2.8)return!1;let r=Math.max(0,n.t-n.wait),i=n.y+r*6.2,a=t.clock*2.6+n.wait*9;return t.cast.get(`persian_archer_lo`).push(n.x+Math.sin(n.wait*30+r*3)*.3,Math.abs(Math.sin(a*Math.PI*2))*.09,-i,r?0:Math.PI,1,t.row(`human`,r?`dash`:`hop`,a),t.row(`human`,`flail`,a),0,0,0,Y((2.8-n.t)*2,0,1)),!0})}pass(){let{v:e}=this,t=e.b,n=t.y-y0;for(let t=0;t<5;t++){let r=b0.indexOf(t)>=5-this.walls;e.cast.get(r?`pass_wall`:`wall_heap`).push((t-2)*2,0,-n,t%2?Math.PI:0)}t.wall<.999&&t.phase!==`won`&&e.bar(0,1.15,n,5.4,.13,Y(t.wall,0,1),t.wall<.35?ov:K),t.phase!==`march`&&t.turning&&e.ground.dusk(Y(t.finaleTime/t.turning,0,1))}squadron(e){let{v:t}=this,n=t.b,r=n.phase===`lost`,i=Math.max(1,Math.ceil((2*n.radius+.4)/1.2));for(;this.ships.length<i;)this.ships.push({x:this.ships.length?.6*this.ships.length:0,y:-4});this.ships.length=i;let a=t.clock*(n.lunge>.1?2.4:.85),o=t.row(`galley`,`row`,a);for(let a=0;a<i;a++){let s=this.ships[a],c=Math.min(1,e*9),l=a-(i-1)/2;s.x+=(l*1.2-s.x)*c,s.y+=(-Math.abs(l)*.42-s.y)*c;let u=n.x+s.x,d=n.y+n.lunge+s.y,f=t.swell(u,d)-(r?t.endClock*.5:0),p=Math.sin(t.clock*1.5+a)*.012+(r?t.endClock*.1:0);if(t.cast.get(`trireme`).push(u,f,-d,0,1,0,0,p),a||t.cast.get(`oars_l`).push(u,f,-d,0,1,o,o),a===i-1&&t.cast.get(`oars_r`).push(u,f,-d,0,1,o,o),Math.random()<(n.lunge>.1?1:n.phase===`march`?.55:.25))for(let e of[-1,1])t.sparks.add({x:u+e*.25,y:.08,z:-d-3.1,vx:e*J(.6,1.6),vy:J(.4,1.4),vz:J(1,3),size:J(.12,.26),grow:1.8,life:J(.4,.8),shape:Math.random()<.5?4:0,color:rv,alpha:.8,weight:5})}let s=Math.floor(a);s!==this.stroke&&n.phase===`march`&&(this.stroke=s,t.sound.oars())}carry(e){if(e.type!==`gate`&&e.type!==`jar`&&e.type!==`altar`)return;let{v:t}=this,n=e.type===`gate`?e.hw*2:e.type===`altar`?4.4:1.7,r=Math.max(1,Math.round(n/1.7)),i=n/r/1.7;for(let n=0;n<r;n++){let a=e.x+(n-(r-1)/2)*1.7*i;t.afloat?t.cast.get(`raft`).push(a,-.15,-e.y,0,i):t.cast.get(`sled`).push(a,-.05,-e.y,0,i)}t.afloat&&Math.random()<.08&&t.sparks.add({x:e.x+J(-n,n)/2,y:.05,z:-e.y+.6,vz:.6,size:.2,grow:2,life:.7,shape:0,color:rv,alpha:.6})}rain(e){let{v:t}=this,n=t.b,r=Math.max(e.y,n.y-7),i=Math.min(e.y1,n.y+36);if(i<=r)return;let a=t.afloat?.12:.05,o=(i-r)/2;t.floor.push(e.x,a,-(r+o),e.hw+.25,0,o+.3,6,0,.1,.03,.14,.55,0,0,0,0),t.floor.push(e.x,a+.01,-(r+o),e.hw,0,o,1,1,.62,.2,.5,.5,0,0,0,0);let s=Math.min(64,Math.ceil(o*e.hw*2.6));for(let n=0;n<s;n++){let i=t.clock*1.7+S0(n)*5,a=Math.floor(i),s=i-a,c=e.x+(S0(n+a*71)*2-1)*e.hw,l=r+S0(n*3+a*37)*o*2,u=Math.max(.12,8.5*(1-s/.62));if(s<.62)t.streaks.push(c,u+1.5,-l-.7,.07,c,u,-l,0,1,.55,.6,.7,0,0,0,0);else if(t.afloat)continue;t.cast.get(`p_arrow`).push(c,u,-l,Math.PI,1.2,0,0,s<.62?-1.1:.95)}Math.random()<.3&&t.dust(e.x+J(-e.hw,e.hw),r+Math.random()*o*2,1,.35),Math.abs(n.x-e.x)<e.hw+2&&n.y>e.y-6&&n.y<e.y1&&t.sound.patter()}cloud(e){let{v:t}=this,n=e.t/e.time;t.floor.push(e.x,.06,-e.y,2.3,t.clock,2.3,2,0,...lv.athens,.25+.6*n,0,0,0,0);for(let r=0;r<16;r++){let i=e.x+(S0(r)*2-1)*1.8,a=e.y+(S0(r+40)*2-1)*1.6,o=Y(n*1.25-S0(r+80)*.25,0,1),s=9*(1-o)+.2,c=5*(1-o);t.cast.get(`p_arrow`).push(i,s,-(a-c),0,1.25,0,0,-1.05),t.streaks.push(i,s+1.7,-(a-c-1),.09,i,s,-(a-c),0,...lv.athens,.8,0,0,0,0)}}flanks(e){let{v:t}=this,n=t.b;if(!n.gods.plataea||n.phase===`lost`)return;let r=n.phase===`won`&&t.endClock>.9,i=t.army===`hoplite`?`spartan`:`hoplite`;for(let a of[0,1]){let o=n.flankX(a),s=t.afloat?yv*.9+t.swell(o,n.y):0;t.afloat&&t.cast.get(`trireme`).push(o,t.swell(o,n.y),-(n.y+n.lunge-.6),0,.82);for(let c=0;c<5;c++){let l=Y(o+(c%2-.5)*.46,-5,5),u=n.y+n.lunge+.7-c*.5,d=t.clock*1.75+c*.37+a*.2,f=t.row(`human`,r?`hop`:e?`run`:`stand`,d),p=t.row(`human`,r?`cheer`:t.clip,r?d:1-n.flankCool[a*5+c]),m=s+(r||e?Math.abs(Math.sin(d*Math.PI*2))*.08:0);t.cast.get(i+`_lo`).push(l,m,-u,r?Math.PI:0,1,f,p),t.cast.get(`w_`+n.weapon).push(l,m,-u,r?Math.PI:0,1,f,p)}t.floor.push(o,s+.035,-(n.y+n.lunge-.2),.75,0,1.5,2,0,...lv.plataea,.4,0,0,0,0)}}hint(e){let{v:t}=this,n=lv[e.god],r=(t.clock*.55+e.x*.1)%1,i=t.afloat||t.hold?.12:0,a=t.row(`human`,`stand`,0),o=(n,r,o,s=0,c=0,l=0,u=`rest`)=>t.cast.get(n).push(e.x+r,i+l,-(e.y-.7+o),s,.62,a,t.row(`human`,u,t.clock*.7+r),c);switch(e.god){case`sparta`:{let e=r<.35?0:r<.5?Math.sin((r-.35)/.15*Math.PI*.5):1-Cv((r-.5)/.5);for(let t of[-.5,0,.5])o(`spartan_lo`,t,-.5+e*.6,0,0,0,`hold`);for(let t of[-.3,.3])o(`persian_lo`,t,.2+e*1.1,Math.PI,0,e*.25,`march`);break}case`athens`:for(let n=0;n<5;n++){let a=(r*1.6+S0(n)*.4)%1;t.cast.get(`p_arrow`).push(e.x+(n-2)*.42,i+1.6*(1-a)+.1,-(e.y-.9+a*.4),0,.95,0,0,-1.05)}for(let e of[-.45,.45])o(`persian_lo`,e,0,Math.PI,r>.55?1.5*Cv(Y((r-.55)/.15,0,1)):0);break;case`thespiae`:{let e=Cv(Y((r-.35)/.3,0,1));o(t.army+`_lo`,0,0,0,1.5*(1-e),.05,e>.95?`cheer`:`rest`);break}case`aegina`:o(t.army+`_lo`,0,0),t.air.push(e.x,i+.45,-(e.y-.7),.95,0,1,8,0,...n,.9,0,0,0,0);for(let n=0;n<2;n++){let a=(r*2+n*.5)%1,o=n?1:-1,s=a<.6?1.7-a/.6:.7+(a-.6)*1.6;t.cast.get(`p_arrow`).push(e.x+o*s*.8,i+(a<.6?1.9-a*1.6:.95-(a-.6)*1.6),-(e.y-.6),o*1.5,.85,0,0,a<.6?-.8:t.clock*9)}break;case`corinth`:for(let n of[-1,1])t.cast.get(`gate_post`).push(e.x+n*.62,i,-(e.y-.8),0,.55);t.panels.push(e.x,i+.45,-(e.y-.8),.55,.36,0,.2,0,...iv,.95,0,0,0,0),t.letters.write(t.ink,`+`+(1+Math.floor(r*r*40)),e.x,i+.48,-(e.y-.9),.42+.12*r,rv);break;case`plataea`:{let e=t.army===`hoplite`?`spartan_lo`:`hoplite_lo`,n=1-Cv(Y(r*2,0,1));for(let e of[-.22,.22])o(t.army+`_lo`,e,0);for(let t of[-1,1])for(let r of[0,-.45])o(e,t*(.95+n*.6),r)}}}finale(e){switch(this.v.b.level.finale){case`ships`:return this.fleet(),this.phantom(e),!0;case`stand`:return this.manticore(e),!0;case`ram`:return this.flagship(),!0;case`spara`:return this.shields(),this.lamassu(e),!0}return!1}smoke(e,t,n){Math.random()<.3&&this.v.sparks.add({x:e+J(-.7,.7),y:t,z:-n,vx:.5,vy:1.7,size:J(.3,.6),grow:2,life:1.3,shape:0,color:[.4,.36,.4],alpha:.3})}fleet(){let{v:e}=this,t=e.b,n=t.arena;!this.first.length&&t.targets.length&&(this.first=t.targets.slice(0,3));let r=t.targets.length?t.targets:[-1,0,1].map(e=>({x:e*3.35,y:n+11.5,hp:1,max:1,bump:0,t:0}));for(let i of r){let r=i.hp<=0,a=r?e.clock-(e.broken.get(i)??e.clock):0;if(a>2.6||i.gone)continue;let o=this.first.includes(i)?0:Math.max(0,-i.t)*4.5,s=i.y+3.2+o,c=i.y>n+11.6,l=i.bump*.04*Math.sin(e.clock*60+i.x),u=-.08+Math.sin(e.clock*1.3+i.x)*.04-a*a*.42;e.cast.get(`persian_ship`).push(i.x+l,u,-s,l*.5,1,0,0,a*.16,e.blink(i.bump,.35),0,Y((n+21.5-i.y)/2,0,1)*Y((2.6-a)*2,0,1));let d=1-i.hp/i.max;if(r||d>.45)for(let t=0;t<(r?4:2);t++)e.flames(i.x+Math.sin(t*2.6)*.6,.95+u,s-2+t*1.2,r?.95:.35+d*.4);if(r&&this.smoke(i.x,1.8,s),(c||o>.1)&&Math.random()<.6)for(let t of[-1,1])e.sparks.add({x:i.x+t*1.1,y:0,z:-s+J(-1.5,1.5),vx:t,vy:J(.6,1.6),size:J(.15,.3),grow:1.8,life:.6,shape:0,color:w0(rv,cv),alpha:.8});if(r||t.phase!==`finale`||i.t<0)continue;let f=c&&Math.sin(e.clock*14)>-.2?sv:rv;e.letters.write(e.ink,a0(Math.ceil(i.hp)),i.x,1.75,-i.y+.9,.84*(1+i.bump*.18),f)}}phantom(e){let{v:t}=this,n=t.b,r=n.giant;if(!r)return;let i=Y(r.t/r.time,0,.999);this.ghostX+=(r.x-this.ghostX)*Math.min(1,e*7);let a=n.phase===`won`?t.endClock:0,o=r.act===`enter`?Cv(i):1,s=-5.4*(1-o)-.7-a*2.4;if(s<-6.5)return;let c=Math.abs(r.x-this.ghostX)>.15,l=t.row(`giant`,c?`walk`:`stand`,t.clock*1.1),u=r.act===`aim`?t.row(`giant`,`thrust`,i):t.row(`giant`,`loom`,t.clock*.4),d=.82-Y(a*.5,0,.8),f=Math.PI+Y((this.ghostX-n.x)*.06,-.3,.3);t.air.push(this.ghostX,s+5,-r.y-1.6,5,t.clock*.12,1,3,0,...v0,.4*o,0,0,0,0);for(let e of r.stage?[`phantom`,`phantom_helmet`,`phantom_spear`]:[`phantom`,`phantom_shield`,`phantom_helmet`,`phantom_spear`])t.cast.get(e).push(this.ghostX,s,-r.y,f,bv.phantom,l,u,0,.12+.06*Math.sin(t.clock*3),0,d);Math.random()<.35&&t.sparks.add({x:this.ghostX+J(-1.6,1.6),y:J(.2,5),z:-r.y+.6,vy:.8,size:J(.3,.8),grow:1.8,life:1,shape:0,color:v0,alpha:.35})}follow(e,t,n){return n>0&&(this.was.vx+=(Y((e-this.was.x)/n,-12,12)-this.was.vx)*Math.min(1,n*9)),this.was.x=e,this.was.y=t,this.was.vx}manticore(e){let{v:t}=this,n=t.b,r=n.giant;if(!r)return;let i=Y(r.t/r.time,0,.999),a=this.follow(r.x,r.y,e),o=`walk`,s=t.clock*1.3,c=r.y,l=0,u=Math.PI+Y((r.x-n.x)*.08,-.5,.5);if(n.phase===`won`&&r.act!==`fall`){if(o=`gallop`,s=t.clock*2,u=Math.PI*(1-Cv(Y(t.endClock*2,0,1))),(c+=Math.max(0,t.endClock-.3)*9)>n.arena+40)return}else r.act===`enter`||r.act===`back`?(o=`gallop`,s=t.clock*(r.act===`back`?-1.5:2)):r.act===`ride`?u+=Y(-a*.16,-.7,.7):r.act===`ready`?(o=`crouch`,s=i,t.floor.push(r.x,.05,-c,1.5,0,1.5,2,0,...ov,.5+.5*i,0,0,0,0)):r.act===`charge`?(o=`pounce`,s=i,l=9*i*(1-i),t.floor.push(r.x,.05,-c,1.4,0,1.4,6,0,0,0,0,.4,0,0,0,0)):r.act===`rear`?(o=`stuck`,s=t.clock*1.5,t.open(r.x,c,3.4)):r.act===`throw`?(o=`sting`,s=i):r.act===`call`||r.act===`reel`?(o=r.act,s=i):r.act===`fall`&&(o=`kneel`,s=i,this.drop(r,r.x,c,i));(o===`gallop`||Math.abs(a)>2)&&Math.random()<.6&&t.dust(r.x+J(-.6,.6),c,1,.7,q,2);let d=t.row(`beast`,o,s);t.cast.get(`manticore`).push(r.x,l,-c,u,bv.manticore,d,d,0,t.blink(r.flash,.18)),n.phase===`finale`&&t.bar(r.x,3.9+l,c,2.2,.11,Y(r.hp/r.max,0,1),ov)}lamassu(e){let{v:t}=this,n=t.b,r=n.giant,i=bv.lamassu;if(!this.awake){let e=t.row(`beast`,`stand`,0),r=n.phase===`finale`?.3+.2*n.rows+.2*Math.sin(t.clock*4):0;t.cast.get(`lamassu`).push(0,0,-(n.arena+23),Math.PI,i,e,e,0,0,3),t.cast.get(`lamassu_plate`).push(0,0,-(n.arena+23),Math.PI,i,e,e,0,0,3),r>0&&t.air.push(0,3.9,-(n.arena+23)+1.7,1.6,t.clock*.3,1,3,0,...K,r,0,0,0,0);return}if(!r)return;let a=Y(r.t/r.time,0,.999),o=this.follow(r.x,r.y,e),s=`walk`,c=t.clock*.9,l=Math.PI+Y((r.x-n.x)*.07,-.45,.45);if(r.act===`enter`||r.act===`charge`?(s=`gallop`,c=t.clock*1.9,l=Math.PI,r.act===`charge`&&t.floor.push(r.x,.05,-r.y,1.7,0,1.7,2,0,...ov,.8,0,0,0,0)):r.act===`walk`?l+=Y(-o*.1,-.3,.3):r.act===`back`?c=-t.clock*1.5:r.act===`ready`?(s=`crouch`,c=a):r.act===`rear`?(s=`stuck`,c=t.clock*1.4,t.open(r.x,r.y,4.6,1.2)):r.act===`fall`?(s=`kneel`,c=a,this.drop(r,r.x,r.y,a)):r.act===`gust`?(s=`gust`,c=t.clock*1.4,this.gust(n.wind||r.cool,n.wind?1:.3)):(r.act===`slam`||r.act===`call`||r.act===`reel`)&&(s=r.act,c=a),s===`walk`||s===`gallop`){let e=Math.floor(Math.abs(c)*2);e!==t.lastBeat&&(t.lastBeat=e,t.shake(.2),t.dust(r.x+(e%2?.7:-.7),r.y-.5,5,.8,q,3),t.sound.stomp())}let u=t.row(`beast`,s,c),d=Y((t.clock-this.awake)/.5,0,1),f=r.act===`fall`?Y((a-.7)*5,0,1):0,p=Math.max(1-d,t.blink(r.flash,.16),f>0?1-f:0);t.cast.get(`lamassu`).push(r.x,0,-r.y,l,i,u,u,0,p,f>0?3:0),r.stage<1&&t.cast.get(`lamassu_plate`).push(r.x,0,-r.y,l,i,u,u,0,p,f>0?3:0)}drop(e,t,n,r){let{v:i}=this;if(!(r<.7||i.broken.has(e))){i.broken.set(e,i.clock),i.shake(1);for(let e=-1;e<2;e++)i.dust(t+e,n-.6,10,1.3,q,6);i.stain(t,n,2.8,8,5,[.08,.06,.04],.85),i.sound.boom(),X(170)}}gust(e,t){let{v:n}=this,r=n.b,i=Math.sign(e);for(let e=0;e<18;e++){let a=(n.clock*(1.5+S0(e)*.7)+S0(e+9))%1,o=i*(-6.5+a*13),s=r.y-2+S0(e+20)*9,c=.3+S0(e+30)*1.7;n.streaks.push(o-i*2.3,c,-s,.06,o,c+.1,-s,0,1,1,1,.65*t*Math.sin(a*Math.PI),0,0,0,0)}t>.5&&n.dust(r.x+J(-3,3),r.y+J(-1,4),1,.7,q,3)}shields(){let{v:e}=this,t=e.b,n=t.arena,r=t.phase===`finale`,i=t.targets.length>0||t.phase===`march`;if(t.phase===`march`||r)for(let e=t.rows+ +!!i;e<ae.ROWS;e++)for(let r=0;r<6;r++)this.shield((r-2.5)*1.67,n+17.5+(e-t.rows)*1.75,0,r+e);if(t.phase===`march`)for(let e=0;e<6;e++)this.shield((e-2.5)*1.67,n+17.5,0,e);for(let[n,i]of t.targets.entries())i.hp<=0||!r||(this.shield(i.x,i.y,i.bump,n),e.letters.write(e.ink,i.hp>=1e3?`${(i.hp/1e3).toFixed(1)}K`:String(Math.ceil(i.hp)),i.x,1.05,-i.y+.75,.52*(1+i.bump*.2),rv))}shield(e,t,n,r){let{v:i}=this;i.cast.get(`spara`).push(e,0,-t,Math.PI,1.02,0,0,n*.05*Math.sin(i.clock*60+e),i.blink(n,.4)),i.cast.get(`persian_archer_lo`).push(e+(r%2-.5)*.4,0,-(t+.95),Math.PI,1.05,i.row(`human`,`stand`,0),i.row(`human`,`bow`,i.clock*.45+r*.37))}flagship(){let{v:e}=this,t=e.b,n=t.arena,r=t.targets[0],i=r?.x??0,a=r?.y??n+11.5,o=t.phase===`won`?e.endClock:0,s=e.swell(i,a)-.12-o*o*.32,c=(r?.bump??0)*.06*Math.sin(e.clock*50),l=r?.row??0,u=1.12*x0+s,d=e.blink(r?.bump??0,.3),f=(t,n,r,o=0)=>e.cast.get(t).push(i+n*x0+c,r,-a,Math.PI/2,x0,0,0,o,d);if(s>-4){f(`flagship`,0,s,o*.12),l<1&&(f(`flagship_castle`,3.1,u),e.flames(i+3.1*x0,u+1,a,.4)),l<2&&f(`flagship_mast`,0,u);for(let t=0;t<l*2+(o?3:0);t++)e.flames(i+(t-1.5)*1.3,u,a-.2,.7);l&&Math.random()<.6&&this.smoke(i+J(-1.4,1.4),2,a)}if(o&&o<2.5&&Math.random()<.12&&e.splash(i+J(-3,3),a,.8),t.phase===`finale`&&r&&(r.hp>0&&e.letters.write(e.ink,a0(Math.ceil(r.hp)),i,1.5,-a+1.7,1+r.bump*.18,rv),!t.lunge)){let n=Math.abs(t.x-i)<r.hw+.35,o=n?K:av;e.floor.push(t.x,.14,-(t.y+7),t.ramWide,0,4.6,1,t.wound,...o,.85,0,0,0,0),n&&t.wound>.6&&e.air.push(i,.9,-a+1.6,1.5+Math.sin(e.clock*20)*.2,e.clock*3,1,3,0,...K,(t.wound-.6)*2,0,0,0,0)}for(let n of t.serpents)e.drawSerpent(n)}},w0=(e,t)=>Math.random()<.5?e:t,T0={beach:{every:2.3,left:[[`rocks_a`,2,5.9,6.6,.4,.7],[`rocks_b`,1,6,6.8,.4,.6]],right:[[`rocks_a`,3,6.2,13,.7,1.5],[`rocks_b`,2,6.4,13,.7,1.5],[`bush`,4,6.4,14,.8,1.4],[`olive`,3,7.4,14,1.2,1.7],[`pine`,3,8,15,1.2,1.7],[`tent`,1.4,8.2,11,1.1,1.3],[`brazier`,1,5.8,6.2,1,1.1]]},river:{every:1.7,left:[[`olive`,4,6.8,14,1.2,1.8],[`cypress`,3,6.6,14,1.1,1.7],[`bush`,6,5.9,13,.7,1.3],[`rocks_b`,2,6,12,.6,1.2],[`reeds`,4,5.7,8,.8,1.3],[`pine`,2,8,14,1.2,1.7]],right:[[`olive`,4,6.8,14,1.2,1.8],[`cypress`,3,6.6,14,1.1,1.7],[`bush`,6,5.9,13,.7,1.3],[`rocks_b`,2,6,12,.6,1.2],[`reeds`,4,5.7,8,.8,1.3],[`pine`,2,8,14,1.2,1.7]]},city:{every:1.9,left:[[`cypress`,4,6.4,13,1.1,1.7],[`house_a`,2,7.6,12,1.5,2],[`house_b`,2,7.6,12,1.5,2],[`house_c`,2,7.6,12,1.5,2],[`bush`,4,6,12,.7,1.2],[`rocks_a`,2,6.2,12,.6,1.2],[`olive`,2,7,13,1.1,1.5]],right:[[`cypress`,4,6.4,13,1.1,1.7],[`house_a`,2,7.6,12,1.5,2],[`house_b`,2,7.6,12,1.5,2],[`house_c`,2,7.6,12,1.5,2],[`bush`,4,6,12,.7,1.2],[`rocks_a`,2,6.2,12,.6,1.2],[`olive`,2,7,13,1.1,1.5]]}},E0=[[`wheat`,15,5.7,12,1,1.35],[`poppies`,4,5.5,8,.9,1.3],[`haystack`,1.1,7.4,12,1.1,1.5],[`olive`,1,8,13,1.2,1.7],[`cypress`,.8,8,13,1.1,1.6],[`rocks_b`,.5,6.2,10,.5,.9]],ev=[[`tamarisk`,5,6.5,13,1,1.7],[`drygrass`,7,5.5,12,.9,1.5],[`rocks_a`,2.4,6.1,13,.6,1.5],[`rocks_b`,1.6,6.2,12,.6,1.3],[`tent`,.8,8.4,12,1.1,1.4],[`bush`,1.4,6.3,12,.7,1.1]];T0.wheat={every:.85,left:E0,right:E0},T0.dawn={every:1.6,left:ev,right:ev},T0.night={every:1,left:[],right:[]};var tv=[[`bush`,4,5.9,13,.7,1.2],[`olive`,3,7,14,1.2,1.8],[`poplar`,2.4,6.8,13,1.1,1.7],[`drygrass`,4,5.5,12,.9,1.4],[`rocks_b`,1.4,6,12,.5,1],[`pine`,1.6,8,14,1.2,1.7]];T0.marathon={every:1.5,left:tv,right:[...tv,[`marsh`,3,7.2,12,1.1,1.7],[`reeds`,4,6,10,.8,1.3]]},T0.pass={every:1.5,left:[[`rocks_a`,4,5.8,6.8,.5,1],[`rocks_b`,3,5.8,6.8,.5,.9],[`tamarisk`,1.6,5.9,6.7,.8,1.1],[`drygrass`,2,5.4,6.6,.8,1.2]],right:[[`rocks_a`,3,5.8,6.9,.4,.8],[`rocks_b`,2,5.8,6.9,.4,.7],[`drygrass`,2,5.4,6.4,.8,1.1]]},T0.strait={every:5.2,left:[],right:[]};var nv=[[`drygrass`,6,5.5,12,.9,1.5],[`poplar`,2.4,6.8,13,1.1,1.8],[`bush`,3,6,12,.7,1.2],[`rocks_a`,2,6.2,13,.6,1.4],[`rocks_b`,1.6,6.2,12,.6,1.2],[`olive`,1.6,7.4,13,1.2,1.6],[`cypress`,1.6,7,13,1.1,1.6]];T0.plataea={every:1.5,left:nv,right:nv};var rv=[1,1,1],iv=[.13,.5,1],av=[.45,.8,1],ov=[1,.2,.14],K=[1,.74,.16],q=[.86,.72,.5],sv=[1,.5,.12],cv=[.55,.88,1],lv={zeus:[1,.86,.2],hephaestus:[1,.42,.1],hermes:[.3,.92,.62],athena:[.95,.8,.5],hera:[.86,.4,.95],poseidon:[.2,.66,1],sparta:[1,.3,.3],athens:[.4,.68,1],thespiae:[.62,.95,.38],aegina:[.2,.88,.76],corinth:[1,.62,.2],plataea:[.8,.52,1]},uv={sling:[.85,.95,1],javelin:[1,.96,.8],bow:[.55,.85,1],twin:[.35,.95,1],fire:[1,.5,.1],hero:[.7,1,.3],axe:[1,.86,.5],longbow:[.86,.76,1],torch:[1,.56,.16],lead:[.86,.9,1],recurve:[1,.78,.42],dory:[1,.93,.72],pitch:[1,.5,.12]},dv={sling:`sling`,javelin:`javelin`,bow:`bow`,twin:`bow`,fire:`bow`,hero:`bow`,axe:`javelin`,longbow:`bow`,torch:`javelin`,lead:`sling`,recurve:`bow`,dory:`javelin`,pitch:`javelin`},fv={sling:`p_stone`,javelin:`p_javelin`,bow:`p_arrow`,twin:`p_arrow`,fire:`p_arrow`,hero:`p_arrow`,axe:`p_axe`,longbow:`p_arrow`,torch:`p_torch`,lead:`p_lead`,recurve:`p_arrow`,dory:`p_dory`,pitch:`p_pitch`},pv=[`trojan`,`runner`,`guard`,`archer`,`brute`,`chariot`,`rider`,`elephant`],mv=[`run`,`dash`,`walk`,`walk`,`walk`,`gallop`,`gallop`,`walk`],hv=[`march`,`blades`,`hold`,`bow`,`loom`,`gallop`,`gallop`,`walk`],gv=[1.55,2.1,1.15,1.3,.75,1.9,1.95,.62],_v=[1,.98,1.08,1,2.15,1.12,1.16,1.22],vv=[1.4,1.4,1.75,1.5,3.3,2.3,2.1,4],yv=.47,bv={cycnus:4.4,scamander:4.3,apollo:5.3,penthesilea:2.35,memnon:1.75,serpent:1,phantom:4.7,manticore:2.7,ketos:1,lamassu:2.9},xv=15.5,Sv=1.3,J=(e,t)=>e+Math.random()*(t-e),Cv=e=>1-(1-e)**3,wv=e=>e>=1?1:1+2.7*(e-1)**3+1.7*(e-1)**2,Y=(e,t,n)=>Math.min(n,Math.max(t,e)),Tv=class{all=new Map;stage;bones;constructor(e,t){this.stage=e,this.bones=t}get(e){let t=this.all.get(e);if(t)return t;let n=T1(e),r=e.endsWith(`_lo`)?1300:e===`trojan`?90:e.startsWith(`p_`)?900:/^(achaean|myrmidon|raider|hoplite|spartan|w_)/.test(e)?130:220,i=S1.has(e+`_lo`)?T1(e+`_lo`):null,a=!/^(p_|w_|i_|shard|gold_shard)/.test(e)&&e!==`cloud`;return t=new b1(this.stage,n,n.rig?this.bones[n.rig].texture:null,r,i??a),this.all.set(e,t),t}begin(){for(let e of this.all.values())e.begin()}end(){for(let e of this.all.values())e.end()}},Ev=class{cast;letters;ground;stage;sound;air;ink;floor;panels;streaks;sparks=new s0(1500);b;names=pv;rigs=[];army=`achaean`;persia;hold=!1;afloat=!1;wasY=0;dt=0;queen={x:0,y:0,turn:Math.PI,vx:0};wheelTurn=[0,0];turnedBefore=0;doors=0;props=[];flying=[];missiles=[];labels=[];bolts=[];stains=[];waves=[];px=new Float32Array(80);py=new Float32Array(80);born=new Float32Array(80);wasShown=0;lean=0;wasX=0;glow=0;hurt=0;heave=0;countPop=0;owed=0;owedWait=0;gainAt=0;shakeAmount=0;zoom=0;camX=0;camY=0;finaleBlend=0;look=new H;flash=0;calm=!1;get pain(){return this.hurt*.8}get perPixel(){let e=this.stage.camera,t=Math.hypot(e.position.y,e.position.z+this.b.y);return 2*Math.tan(e.fov/2*(Math.PI/180))*t/innerHeight}get centre(){return this.camX}get clip(){return dv[this.b.weapon]}slow=1;slowFor=0;clock=0;endClock=0;spans=[];broken=new Map;lastShot=0;stepClock=0;constructor(e,t,n,r){this.stage=e,this.cast=t,this.letters=n,this.sound=r,this.ground=new m0(e),this.persia=new C0(this),this.floor=new n0(e.scene,`GROUND`,260,1),this.panels=new n0(e.scene,`PANEL`,80,2),this.streaks=new n0(e.scene,`STREAK`,1300,3),this.air=new n0(e.scene,`AIR`,1800,4),this.ink=new n0(e.scene,`AIR`,420,5,n.texture,!0)}start(e,t){this.b=e;let n=e.info.theme;this.names=pv.map((t,n)=>e.info.look?.[n]??t),this.rigs=this.names.map(e=>S1.get(e)?.rig??`human`),this.army=e.info.army??`achaean`,this.hold=!!e.info.hold,this.afloat=!!e.info.afloat,this.wasY=e.y,this.persia.start(),this.queen={x:0,y:e.arena+27,turn:Math.PI,vx:0},this.wheelTurn=[0,0],this.turnedBefore=this.doors=0,this.ground.set(n),e.level.finale===`bridge`&&this.ground.river(e.arena+5.1,e.arena+18.9),e.level.finale===`ships`&&this.ground.river(e.arena+7.6,e.arena+400),this.props=function(e,t,n){let r=new E(n+5);if(e===`night`)return function(e,t){let n=[];for(let r of[-1,1]){let i=r>0?1.57:-1.57;for(let a=r<0?9:-12;a<e+14;a+=t.range(3.3,3.9)){if(a>e+7.4&&a<e+11.6)continue;let o=t.range(1.5,1.75);n.push({model:t.pick([`town_a`,`town_b`,`town_c`,`town_a`,`town_b`]),x:r*(7.05+t.range(0,.35)),y:a,h:0,turn:i+t.range(-.05,.05),size:o}),n.push({model:t.pick([`house_a`,`house_b`,`house_c`]),x:r*t.range(10.4,11.4),y:a+1.5,h:0,turn:i,size:t.range(2,2.4)})}for(let i=r<0?7:1;i<e+7;i+=t.range(6.5,8.5))n.push({model:`torch_post`,x:r*5.42,y:i,h:0,turn:0,size:1.1});for(let i=r<0?12:4;i<e+5;i+=t.range(9,15))n.push({model:t.pick([`feast`,`jar`,`jar`,`banner_red`]),x:r*5.65,y:i,h:0,turn:t.range(-.4,.4),size:t.range(.85,1.05)})}return n}(t,r).sort((e,t)=>e.y-t.y);if(e===`strait`)return function(e,t){let n=[];for(let r of[-1,1]){for(let i=-12;i<e+46;i+=t.range(6.5,10)){let e=r*t.range(11.5,14);n.push({model:t.pick([`cliff_a`,`cliff_b`]),x:e,y:i,h:0,turn:t.range(0,6.28),size:t.range(.8,1.15)}),t.chance(.6)&&n.push({model:t.pick([`pine`,`olive`,`cypress`]),x:e-r*t.range(1.6,2.2),y:i+t.range(-1,1),h:.35,turn:t.range(0,6),size:t.range(1,1.4)})}for(let i=-10;i<e+6;i+=t.range(5,9))n.push({model:t.pick([`rocks_a`,`rocks_b`,`wreck_a`,`wreck_b`,`wreck_a`]),x:r*t.range(6.6,8.6),y:i,h:-.05,turn:t.range(0,6.28),size:t.range(.7,1.15)})}return n.push({model:`throne_hill`,x:8.6,y:e+13.5,h:0,turn:Math.PI/2+.7,size:1.5}),n.push({model:`temple`,x:-11.4,y:e*.45,h:.2,turn:.9,size:1}),n}(t,r).sort((e,t)=>e.y-t.y);let i=[],a=T0[e],o=n=>e===`river`&&n>t+3.6&&n<t+20.5||e===`city`&&n>t+11.5||e===`marathon`&&n>t+5||e===`plataea`&&n>t+25,s=e=>{let t=r.next()*e.reduce((e,t)=>e+t[1],0);for(let n of e)if((t-=n[1])<=0)return n;return e[0]};for(let[e,n]of[[-1,a.left],[1,a.right]])for(let c=-14;c<t+48;c+=a.every*r.range(.6,1.4)){let t=s(n);o(c)||i.push({model:t[0],x:e*r.range(t[2],t[3]),y:c,h:0,turn:t[0].startsWith(`house`)?(e>0?1.57:-1.57)+r.range(-.2,.2):r.range(0,6.28),size:r.range(t[4],t[5])})}if(e===`beach`){for(let e=-7;e<t+30;e+=r.range(12,17))i.push({model:`ship`,x:-10.2+r.range(-.5,.4),y:e,h:-.12,turn:1.35+r.range(-.16,.16),size:1.05});for(let e=2;e<26;e+=7)i.push({model:`banner_blue`,x:5.9,y:e,h:0,turn:Math.PI,size:1})}if(e===`city`)for(let e=6;e<t+8;e+=11)for(let t of[-1,1])i.push({model:`banner_red`,x:t*5.75,y:e,h:0,turn:Math.PI,size:1.05},{model:`brazier`,x:t*5.6,y:e+5.5,h:0,turn:0,size:1});if(e===`dawn`)for(let e=7;e<t+22;e+=9.5)for(let t of[-1,1])i.push({model:`banner_sun`,x:t*5.8,y:e,h:0,turn:Math.PI,size:1.05});if(e===`river`)for(let e of[-1,1]){for(let n=3.4;n<13;n+=r.range(.7,1.3))i.push({model:`reeds`,x:e*n,y:t+4.7+r.range(-.5,.1),h:0,turn:r.range(0,6),size:r.range(.7,1.15)}),i.push({model:`reeds`,x:e*(n+.3),y:t+19.6+r.range(0,.6),h:0,turn:r.range(0,6),size:r.range(.8,1.3)});i.push({model:`banner_red`,x:e*2.9,y:t+20.2,h:0,turn:Math.PI,size:1.1})}if(e===`marathon`){for(let e=2;e<24;e+=7)i.push({model:`banner_owl`,x:5.9,y:e,h:0,turn:Math.PI,size:1});for(let e=t-34;e<t+3;e+=r.range(6,9))for(let t of[-1,1])r.chance(.7)&&i.push({model:r.pick([`pavilion_a`,`pavilion_b`,`banner_eagle`]),x:t*r.range(7.6,9.4),y:e+t,h:0,turn:t*1.57+r.range(-.2,.2),size:1.2})}if(e===`pass`){for(let e=-13;e<50;e+=r.range(3.4,4.4))i.push({model:r.pick([`cliff_a`,`cliff_b`]),x:-r.range(9.2,10),y:e,h:-.2,turn:r.range(-.5,.5),size:r.range(1.05,1.35)});for(let e of[4,21])i.push({model:`spring`,x:-6.5,y:e+r.range(-2,2),h:0,turn:r.range(0,6),size:r.range(1,1.2)});for(let e of[30,38,45])i.push({model:r.pick([`pavilion_a`,`pavilion_b`]),x:r.range(4.9,5.6),y:e,h:0,turn:Math.PI,size:1.05},{model:`banner_eagle`,x:-5.4,y:e-3,h:0,turn:Math.PI,size:1.1})}if(e===`plataea`){i.push({model:`temple_ruin`,x:9.4,y:t*r.range(.3,.6),h:0,turn:r.range(-.4,.4),size:1.25});for(let e=t-26;e<t+24;e+=r.range(5.5,8))for(let t of[-1,1])i.push({model:r.pick([`pavilion_a`,`pavilion_b`,`banner_eagle`,`pavilion_a`]),x:t*r.range(7.8,9.8),y:e+t,h:0,turn:t*1.57+r.range(-.2,.2),size:1.25});for(let e=-13;e<=13;e+=2)i.push({model:`palisade`,x:e,y:t+27.5-Math.abs(e)*.12,h:0,turn:Math.PI,size:1.06});for(let e of[-3,3,-9,9])i.push({model:`pavilion_b`,x:e,y:t+31.5,h:.3,turn:Math.PI,size:1.6})}return i.sort((e,t)=>e.y-t.y)}(n,this.hold?0:e.arena,t),this.flying=[],this.missiles=[],this.labels=[],this.bolts=[],this.stains=[],this.waves=[],this.sparks.clear(),this.broken.clear(),this.born.fill(0);for(let t=0;t<80;t++)this.px[t]=e.offX[t],this.py[t]=e.offY[t];this.wasShown=0,this.shakeAmount=this.zoom=this.finaleBlend=this.flash=this.hurt=this.heave=this.glow=this.owed=0,this.zoom=1,this.slow=1,this.slowFor=0,this.clock=this.endClock=0,this.camX=0,this.camY=0,this.spans=[0,1,2,3].map(t=>({y:e.arena+5.9+t*4,h:0,tilt:0,vy:0,spin:0,gone:!1}))}hide(){for(let e of[this.air,this.ink,this.floor,this.panels,this.streaks])e.begin(),e.end();this.ground.follow(0,!1)}shake(e){this.shakeAmount=Math.min(1.3,Math.max(this.shakeAmount,e))}slowDown(e,t){this.slow=e,this.slowFor=t}dust(e,t,n,r=.5,i=q,a=2,o=.15){if(this.afloat){if(i===q)for(let i=0;i<n;i++)this.sparks.add({x:e+J(-.3,.3),y:.05,z:-t+J(-.3,.3),vx:J(-1,1)*a*.6,vy:J(.8,2)*a*.8,vz:J(-1,1)*a*.6,size:r*J(.2,.5),grow:1.4,life:J(.3,.6),shape:i%3?4:0,color:i%2?rv:cv,alpha:.85,weight:11})}else for(let s=0;s<n;s++){let n=J(0,6.28),s=J(.3,1)*a;this.sparks.add({x:e+Math.cos(n)*.2,y:o,z:-t+Math.sin(n)*.2,vx:Math.cos(n)*s,vy:J(.4,1.4)*a*.5,vz:Math.sin(n)*s,size:r*J(.6,1.2),grow:1.9,life:J(.4,.85),shape:0,color:i,alpha:.75,drag:3})}}burst(e,t,n,r,i,a=6,o=.12,s=.28){for(let c=0;c<r;c++){let r=J(0,6.28),c=J(.4,1)*a;this.sparks.add({x:e,y:t,z:-n,vx:Math.cos(r)*c,vy:J(.1,1.1)*a,vz:Math.sin(r)*c,size:o*J(.7,1.4),grow:.3,life:J(.25,.55),shape:1,color:i,weight:14,aspect:s,aim:!0})}}flare(e,t,n,r,i,a=.22){this.sparks.add({x:e,y:t,z:-n,size:r,grow:1.5,life:a,shape:3,color:i,spin:.4})}ring(e,t,n,r,i,a=.35,o=3){this.sparks.add({x:e,y:t,z:-n,size:r,grow:o,life:a,shape:2,color:i})}toss(e,t,n,r,i,a,o=1,s=1){for(let c=0;c<i&&this.flying.length<190;c++){let i=J(0,6.28),c=J(.35,1)*a;this.flying.push({model:e,x:t+J(-.3,.3),y:n*J(.5,1.1),z:-r,vx:Math.cos(i)*c,vy:J(.6,1.25)*a*s,vz:Math.sin(i)*c*.8,tilt:J(0,6),spin:J(-13,13),turn:J(0,6),size:o*J(.7,1.3),life:J(1.1,1.8),body:!1,still:!1,splash:!1})}}stain(e,t,n,r,i=3,a=[.12,.08,.05],o=.55){this.afloat||(this.stains.length>40&&this.stains.shift(),this.stains.push({x:e,y:t,r:n,t:0,life:r,kind:i,color:a,alpha:o,seed:Math.random()}))}shock(e,t,n,r,i=.5){this.stains.push({x:e,y:t,r:n,t:0,life:i,kind:2,color:r,alpha:1,seed:0,grow:2.4})}say(e,t,n,r,i,a,o=.9,s=2){this.labels.length>26&&this.labels.shift(),this.labels.push({text:e,x:t,y:n,z:-r,t:0,life:o,size:i,color:a,rise:s})}lightning(e,t,n,r,i,a,o){let s=[e+(i?J(-1.5,1.5):0),i||.8,-t-(i?2:0)],c=[n,.5,-r],l=i?7:4;for(let e=1;e<=l;e++){let t=e/l,n=e===l?0:i?.55:.25,r=[s[0]+(c[0]-s[0])*(1/(l-e+1))+J(-n,n),s[1]+(c[1]-s[1])*(1/(l-e+1)),s[2]+(c[2]-s[2])*(1/(l-e+1))+J(-n,n)];this.bolts.push({a:s,b:r,t:.17+t*.03,color:o,wide:a}),s=r}}flingBody(e,t,n,r){let i=e<0,a=!i&&C[e].big;if(this.flying.length>(a?999:120))return;let o=a?.45:e===6?.75:1;this.flying.push({model:i?this.army:e===5?this.names[e]:this.names[e]+`_lo`,x:t,y:i&&this.afloat?yv:.1,z:-n,vx:J(-2.4,2.4)*o,vy:J(4,7)*(.6+r*.4)*o,vz:(i?J(1,4):-J(1.5,5.5)*r)*o,tilt:0,spin:J(5,11)*o,turn:i?J(-.5,.5):Math.PI+J(-.6,.6),size:i?1:_v[e],life:a?1.5:J(.75,1.05),body:!0,still:!1,splash:!1})}on(e){let t=this.b,n=this.sound;if(!this.persia.on(e))switch(e.is){case`shoot`:this.clock-this.lastShot>.045&&(this.lastShot=this.clock,n.shoot(t.weapon,Math.min(1,.3+e.n*.12)));break;case`hit`:{let r=uv[t.weapon];this.flare(e.x,.75,e.y,e.big?.75:.42,r,.13),Math.random()<(e.big?.8:.35)&&this.burst(e.x,.8,e.y,2,e.big?K:r,5,.1),n.hit(e.big);break}case`kill`:{let r=C[e.kind].big;this.flingBody(e.kind,e.x,e.y,e.push),r?(this.dust(e.x,e.y,12,.9,q,4),this.burst(e.x,1.4,e.y,18,K,9,.16),this.ring(e.x,.8,e.y,.8,K,.4,4),this.stain(e.x,e.y,1.4,5,5,[.1,.07,.05],.7),e.kind===5&&this.toss(`splinter`,e.x,.8,e.y,9,7),this.shake(.5),this.slowDown(.35,.09),this.say(`+`+C[e.kind].score,e.x,2.4,e.y,.6,K,.9),n.big(),X(25)):(Math.random()<.7&&this.dust(e.x,e.y,2,.42,q,1.6),e.kind===6&&this.dust(e.x,e.y,5,.6,q,3),this.sparks.add({x:e.x,y:.8,z:-e.y,size:.34,grow:1.7,life:.14,shape:4,color:rv,alpha:.85}),Math.random()<.3&&this.burst(e.x,.9,e.y,3,[1,.4,.3],5,.1),n.kill(t.streak));break}case`bite`:{this.owed+=e.n,this.hurt=Math.min(1,this.hurt+.3+e.n/Math.max(8,t.men)),this.countPop=1;let r=Math.min(9,Math.ceil(e.n));for(let n=0;n<r;n++)this.flingBody(-1,Y(e.x+J(-.5,.5),t.x-t.radius,t.x+t.radius),Y(e.y+J(-.4,.4),t.y-t.radius,t.y+t.radius),.8);this.dust(e.x,e.y,Math.min(6,1+r),.5,q,2),e.n>=4&&(this.shake(Math.min(.7,.22+e.n/Math.max(10,t.men)*1.4)),X(e.n>8?60:30)),e.how===`gate`?n.bad():n.lose(Math.min(1,e.n/8));break}case`saved`:this.ring(e.x,.9,e.y,.5,lv.athena,.25,2),n.clang();break;case`gain`:this.countPop=1,this.glow=1,this.gainAt=this.clock,this.say(`+`+a0(e.n),e.x,2.1,e.y+.4,.85+Math.min(.5,e.n/80),av,1),(e.n>2||Math.random()<.5)&&n.gain(e.n);break;case`gate`:{let r=e.thing,i=r.mul?K:e.good?iv:ov;for(let e=0;e<26;e++)this.sparks.add({x:r.x+J(-r.hw,r.hw),y:J(.1,1.6),z:-r.y,vx:J(-1.5,1.5),vy:J(1,5),vz:J(-4,1),size:J(.06,.16),life:J(.35,.8),shape:9,color:e%3?i:rv,weight:9,spin:6,grow:.4});this.shock(t.x,t.y,1.3,i,.5),e.good?(n.gate(r.mul),X(18),r.mul&&(this.shake(.3),this.flash=Math.max(this.flash,.25))):this.shake(.35);break}case`tick`:{let t=e.thing;n.tick(t.value/Math.max(1,t.cap));break}case`altar`:{let r=lv[e.god];this.flash=.4,this.shake(.4),this.glow=1.6,this.gainAt=this.clock;for(let e=0;e<46;e++){let e=J(0,6.28);this.sparks.add({x:t.x+Math.cos(e)*J(.3,2.4),y:J(0,.5),z:-t.y+Math.sin(e)*1.6,vy:J(3,9),vx:Math.cos(e),size:J(.08,.2),life:J(.5,1.1),shape:1,color:r,aspect:.3,grow:.4})}this.shock(t.x,t.y,1.8,r,.7),this.labels.push({text:e.god,x:t.x,y:2.6,z:-t.y,t:0,life:1.4,size:1.5,color:r,rise:2.2}),n.god(e.god),X(40);break}case`jar`:{let t=e.thing,r=t.reward.is===`relic`;this.toss(r?`gold_shard`:`shard`,t.x,1,t.y,r?22:15,5.5,1.4),this.dust(t.x,t.y,8,.7,[.9,.66,.46],3),this.burst(t.x,1,t.y,12,r?K:sv,7,.13),this.shake(e.broken?.28:.45),n.smash();break}case`reward`:{let r=e.reward;if(this.glow=1.3,this.gainAt=this.clock,r.is===`relic`)this.flash=.45,this.slowDown(.4,.5),this.labels.push({text:t.info.relic,x:t.x,y:3,z:-t.y-2,t:0,life:1.9,size:1.3,color:K,rise:1.5}),n.relic(),X(60);else if(r.is===`weapon`){n.weapon(),X(30),this.shock(t.x,t.y,1.4,uv[r.id],.6);for(let e=0;e<24;e++)this.sparks.add({x:t.x+J(-2,2),y:.6,z:-t.y+J(-1.5,1.5),vy:J(2,6),size:J(.08,.16),life:J(.4,.8),shape:1,color:uv[r.id],aspect:.3})}else r.is!==`men`&&(this.labels.push({text:r.is,x:t.x,y:2.4,z:-t.y,t:0,life:1.1,size:.95,color:K,rise:2}),n.weapon());break}case`splash`:this.sparks.add({x:e.x,y:.5,z:-e.y,size:e.r*.75,grow:1.5,life:.2,shape:3,color:sv});for(let t=0;t<2;t++)this.sparks.add({x:e.x+J(-.4,.4),y:.35,z:-e.y+J(-.4,.4),vy:J(.8,2),size:J(.3,.55),grow:.5,life:J(.25,.45),shape:5,color:sv});break;case`bolt`:this.lightning(e.x,e.y,e.x,e.y,11,.2,lv.zeus);for(let[t,n]of e.to)this.lightning(e.x,e.y,t,n,0,.1,lv.zeus);this.flare(e.x,.7,e.y,2,lv.zeus,.25),this.burst(e.x,.6,e.y,10,lv.zeus,8,.13),this.stain(e.x,e.y,.9,3),this.shake(.2),n.thunder(.6);break;case`wave`:this.waves.push({y:e.y,t:0,x:0,wide:5.6,back:!1}),n.wave();break;case`mark`:e.mark.kind===`wave`&&!e.mark.force?t.info.theme===`wheat`?n.hooves(1.4):n.horn():e.mark.kind!==`arrow`&&e.mark.kind!==`spear`&&n.warn();break;case`loose`:{let r=e.mark.kind,i=t.level.finale===`wall`&&t.phase===`finale`;r===`rock`?this.missiles.push({model:`boulder`,mark:e.mark,h0:5,arc:3,size:1.5,color:q,t0:e.mark.t}):r===`pot`?this.missiles.push({model:`firepot`,mark:e.mark,h0:5.8,arc:3.4,size:1.35,color:sv,t0:e.mark.t}):r===`spear`?this.missiles.push({model:`p_javelin`,mark:e.mark,h0:t.level.finale===`herd`?5:3,arc:2.6,size:2.1,color:[1,.5,.3],t0:e.mark.t}):this.missiles.push({model:`p_arrow`,mark:e.mark,h0:i?4:.9,arc:i?2:3,size:1.5,color:[1,.35,.3],t0:e.mark.t}),r!==`arrow`&&n.whoosh();break}case`land`:this.land(e.mark,e.n);break;case`finale`:n.finale(),X(80);break;case`giant`:e.act===`roar`?(n.roar(t.info.giant),this.shake(.55),X(120)):e.act===`enter`?(n.roar(t.info.giant),this.shake(.9),X(150),t.info.giant===`scamander`&&t.giant&&this.splash(t.giant.x,t.giant.y,2.4),t.info.giant===`apollo`&&(this.flash=.5)):e.act===`surge`&&t.giant?this.splash(t.giant.x,t.giant.y,1.6):e.act===`call`?(n.roar(t.info.giant),this.shake(.3)):e.act===`ready`?n.neigh():e.act===`charge`?n.hooves(2):e.act===`rear`?(n.neigh(),this.slowDown(.45,.25),t.giant&&(this.dust(t.giant.x,t.giant.y,16,.9,q,5),this.shock(t.giant.x,t.giant.y,1.6,K,.6))):e.act===`sweep`&&n.trumpet();break;case`panic`:n.trumpet(),this.dust(e.x,e.y,14,1,q,4),this.burst(e.x,2.4,e.y,16,K,9,.16),this.ring(e.x,1.4,e.y,1,K,.4,4),this.say(`+`+C[7].score,e.x,3.6,e.y,.75,K,1),this.shake(.45),this.slowDown(.4,.12),X(40);break;case`wake`:this.ring(e.x,1.3,e.y,.5,ov,.35,3),n.warn();break;case`turn`:{let e=t.wheels[1-t.lit];n.winch(),this.shake(.5),this.flash=Math.max(this.flash,.16),this.shock(e.x,t.arena,1.5,K,.6),this.burst(e.x,1.2,t.arena,22,K,9,.16);for(let e of[-1,0,1])this.dust(e*1.6,t.arena+xv-1,8,1.1,[.7,.62,.6],4);X(50);break}case`serpent`:if(e.act===`rise`)n.roar(this.afloat?`ketos`:`serpent`),this.shake(.6),X(90);else if(e.act===`flee`){n.roar(this.afloat?`ketos`:`serpent`);for(let n of t.serpents)n.side===e.side&&n.hp<=0&&(this.burst(n.x,2,n.y,26,[.35,1,.65],10,.18),this.say(`+400`,n.x,3.6,n.y,.75,K,1))}else e.act===`strike`&&n.whoosh();break;case`break`:{let r=t.giant;if(!r)break;let i=t.info.giant,a=bv[i],o={cycnus:[`cycnus_shield`,`cycnus_helmet`],penthesilea:[`penthesilea_shield`,`penthesilea_helmet`],memnon:[`memnon_tower`,`memnon_mask`]}[i]?.[e.stage-1];this.slowDown(.3,.45),this.shake(.9),this.flash=.35,n.crack(),X(90);let s=i===`cycnus`?e.stage===1?2.2:5:i===`memnon`?e.stage===1?4.2:3:2.6,c=r.x+(e.stage===1&&i===`cycnus`?2:0);this.toss(`gold_shard`,c,s,r.y,16,8,2),i===`memnon`&&e.stage===1&&this.toss(`splinter`,c,s,r.y,14,8,2),this.burst(c,s,r.y-.5,26,K,12,.2),this.ring(c,s,r.y-.5,1.2,K,.5,4),o&&this.flying.push({model:o,x:r.x,y:.5,z:-r.y,vx:e.stage===1?5:-3,vy:9,vz:3,tilt:0,spin:7,turn:Math.PI,size:a,life:1.8,body:!0,still:!1,splash:!1});break}case`target`:{let t=e.target;if(this.broken.set(t,this.clock),this.shake(.9),this.slowDown(.35,.4),n.crack(),X(100),t.part===`pier`){this.toss(`splinter`,t.x,1.4,t.y,22,8,1.7),this.splash(t.x,t.y,1.3);for(let e of this.spans)Math.abs(e.y-t.y)<3.2&&(e.tilt+=Math.sign(t.x)*.06)}else{this.toss(`chunk`,t.x,3,t.y,30,8,2.2);for(let e=0;e<4;e++)this.dust(t.x+J(-1.5,1.5),t.y-.6,9,1.5,[.9,.8,.64],5,J(.2,3));this.burst(t.x,3,t.y-.8,24,sv,11,.2)}break}case`collapse`:if(this.slowDown(.28,1.1),this.shake(1.3),n.collapse(),X(250),t.level.finale===`bridge`)this.spans.forEach((e,t)=>setTimeout(()=>{e.gone=!0,e.vy=1.2,e.spin=J(-.9,.9),this.splash(0,e.y,1.6),this.toss(`splinter`,0,.6,e.y,14,7,1.8)},t*230));else if(t.level.finale===`wheels`){for(let e=0;e<5;e++)this.dust(J(-3,3),t.arena+xv-1,10,1.7,[.66,.6,.66],6,J(.2,2));setTimeout(()=>n.horn(),500)}else for(let e=0;e<9;e++)setTimeout(()=>{let e=J(-5,5);this.toss(`chunk`,e,J(1,4),t.arena+14,9,8,2.4),this.dust(e,t.arena+13,10,1.9,[.92,.82,.66],6,J(.2,3)),this.shake(.8)},e*130);break;case`end`:if(this.endClock=.001,e.won){if([`giant`,`duel`,`herd`].includes(t.level.finale)){this.slowDown(.25,1.3),this.shake(1),n.roar(t.info.giant);let e=t.giant;this.burst(e.x,3.5,e.y,50,K,14,.24),this.flash=.6}n.win()}else this.slowDown(.35,1),n.defeat()}}splash(e,t,n){for(let r=0;r<22*n;r++){let i=J(0,6.28);this.sparks.add({x:e+Math.cos(i)*.8*n,y:-.6,z:-t+Math.sin(i)*.6*n,vx:Math.cos(i)*J(.5,3)*n,vy:J(4,10)*(.6+n*.4),vz:Math.sin(i)*J(.5,2)*n,size:J(.16,.42),grow:1.5,life:J(.5,1.1),shape:r%3?4:0,color:r%2?rv:cv,alpha:.9,weight:15})}this.sound.splash()}land(e,t){let n=this.sound;if(!this.persia.land(e,t)){if(e.kind===`arrow`)this.dust(e.x,e.y,2,.35),this.flying.push({model:`p_arrow`,x:e.x,y:.15,z:-e.y,vx:0,vy:0,vz:0,tilt:.95,spin:0,turn:Math.PI+J(-.3,.3),size:1.3,life:1,body:!1,still:!0,splash:!1});else if(e.kind===`spear`)this.dust(e.x,e.y,5,.5,q,2.6),this.shake(.16),this.flying.push({model:`p_javelin`,x:e.x,y:.35,z:-e.y,vx:0,vy:0,vz:0,tilt:-1.05,spin:0,turn:Math.PI+J(-.3,.3),size:1.9,life:1.6,body:!1,still:!0,splash:!1}),n.hit(!0);else if(e.kind===`charge`){this.shake(t?.95:.4);for(let t=-3;t<9;t+=1.6)this.dust(e.x,e.y+t,5,.9,q,3);n.hooves(2.4),t&&n.boom(.7),X(t?110:40)}else if(e.kind===`sweep`){this.shake(.9);for(let t=0;t<9;t++)this.dust(e.x+J(-e.r,e.r),e.y+J(-2,6),6,1.1,q,6);this.toss(`chunk`,e.x,.3,e.y+2,8,6,1),this.shock(e.x,e.y+.5,1.9,rv,.5),n.boom(.8),n.whoosh(),X(t?110:50)}else if(e.kind===`fang`)this.shake(.75),this.dust(e.x,e.y,18,.9,[.7,.62,.55],6),this.shock(e.x,e.y,1.4,[.35,1,.65],.5),this.stain(e.x,e.y,1.9,6,5,[.06,.05,.07],.85),n.boom(.8),n.smash(),X(t?110:50);else if(e.kind===`slam`)this.shake(.95),this.dust(e.x,e.y,26,1.1,q,7),this.toss(`chunk`,e.x,.3,e.y,12,6,1.1),this.shock(e.x,e.y,1.8,rv,.55),this.stain(e.x,e.y,2.5,7,5,[.09,.06,.04],.85),n.boom(),X(t?130:60);else if(e.kind===`rock`)this.shake(.5),this.shock(e.x,e.y,1,q),this.dust(e.x,e.y,14,.8,q,5),this.toss(`chunk`,e.x,.4,e.y,9,5.5,1.2),this.stain(e.x,e.y,1.4,5,5,[.1,.07,.04],.8),n.boom(.6),X(40);else if(e.kind===`pot`)this.shake(.4),this.flare(e.x,.6,e.y,2.4,sv,.3),this.shock(e.x,e.y,1.1,sv),this.toss(`shard`,e.x,.3,e.y,7,5),this.burst(e.x,.4,e.y,20,sv,8,.16),this.stain(e.x,e.y,1.5,5),n.fire(),X(35);else if(e.kind===`wave`){this.shake(.7),this.waves.push({y:this.b.arena+7,t:0,x:e.x,wide:e.r+.2,back:!0});for(let t=0;t<3;t++)this.splash(e.x+J(-1,1),this.b.arena+4-t*2.4,.9);X(70)}else{this.shake(.7),this.flash=Math.max(this.flash,.3);let t=this.b.giant;this.bolts.push({a:[t.x-2.2,7,-t.y+1.8],b:[e.x,.2,-e.y+1],t:.3,color:K,wide:.7});for(let t=-3;t<12;t+=1.1)this.flare(e.x,.4,e.y+t,1.5,K,.35),this.burst(e.x,.3,e.y+t,5,K,7,.14);this.stains.push({x:e.x,y:e.y+4,r:.9,t:0,life:3,kind:3,color:[.2,.1,.02],alpha:.4,seed:.3}),n.thunder(1),X(90)}}}timeScale(e){return this.slowFor>0?(this.slowFor-=e,this.slowFor<=0&&(this.slowFor=0)):this.slow+=(1-this.slow)*Math.min(1,e*5),this.slow}draw(e){let t=this.b;this.clock+=e,this.dt=e,m1.lamp.value.x=t.x,m1.lamp.value.y=-t.y-1.5,this.endClock&&(this.endClock+=e);for(let e of t.events)this.on(e);t.events.length=0,this.hold&&this.keepStill(t.y-this.wasY),this.wasY=t.y,this.cast.begin();for(let e of[this.air,this.ink,this.floor,this.panels,this.streaks])e.begin();this.drawProps(),this.persia.scene(e),this.drawThings(),this.drawFinale(e),this.drawFoes(),this.drawArmy(e),this.drawShots(),this.drawMarks(),this.drawFlying(e),this.drawExtras(e),this.sparks.run(e,this.air),this.drawLabels(e),this.cast.end();for(let e of[this.air,this.ink,this.floor,this.panels,this.streaks])e.end();return this.moveCamera(e),this.flash*(this.calm?.25:1)}keepStill(e){if(e){for(let t of this.flying)t.z-=e;for(let t of this.stains)t.y+=e;for(let t of this.labels)t.z-=e;for(let t of this.bolts)t.a[2]-=e,t.b[2]-=e;this.sparks.move(-e)}}bar(e,t,n,r,i,a,o){this.ink.push(e,t,-n,i,0,r/i,7,a,...o,1,r/i,0,0,0)}swell(e,t){return this.afloat?Math.sin(this.clock*1.5+e*.55+t*.25)*.05:0}wet(e,t){let n=this.b;return n.level.finale===`bridge`?t>n.arena+5.4&&t<n.arena+18.6&&(Math.abs(e)>2.2||n.phase===`won`):n.info.theme===`beach`?e<-7.4:n.info.theme===`marathon`?t>n.arena+8.2:n.info.theme===`pass`?e>7.7:this.afloat&&(Math.abs(e-n.x)>n.radius+.5||Math.abs(t-n.y-n.lunge)>2.8)}blink(e,t){return e*(Math.sin(this.clock*48)>.2?t:t*.12)}row(e,t,n){return this.cast.bones[e].row(t,n)}drawProps(){let e=this.b.y,t=this.hold?e:0;for(let n of this.props){let r=t?{...n,y:n.y+t}:n;if(!(r.y<e-13)){if(r.y>e+46)break;this.cast.get(r.model).push(r.x,r.h+(r.h<0?this.swell(r.x,r.y):0),-r.y,r.turn,r.size),r.model===`brazier`?this.flames(r.x,.95*r.size,r.y,.34):r.model===`torch_post`?(this.flames(r.x,1.95*r.size,r.y,.3),this.pool(r.x-Math.sign(r.x)*.9,r.y,2.6,.5)):this.b.turned>.3&&r.model.startsWith(`town`)&&Math.floor(r.y*7)%5/5<this.b.turned&&(this.flames(r.x-Math.sign(r.x)*.4,2.6*r.size,r.y,1),this.flames(r.x-Math.sign(r.x)*.9,1.3*r.size,r.y+.8,.6),Math.random()<.05&&this.sparks.add({x:r.x,y:5,z:-r.y,vy:1.6,vx:J(-.4,.4),size:J(.7,1.3),grow:2.2,life:1.8,shape:0,color:[.16,.12,.17],alpha:.5}))}}for(let t of this.b.level.camps)t.y<e-10||t.y>e+42||(this.cast.get(`campfire`).push(t.x,0,-t.y,t.x,1.15),this.flames(t.x,.24,t.y,.42),this.pool(t.x,t.y,3.2,.75));this.b.info.theme===`night`&&e<26&&(this.cast.get(`horse`).push(-5.15,0,-4.4,-.35,2),this.cast.get(`ladder`).push(-4.1,0,-4.1,-1.3,.9))}pool(e,t,n,r){this.b.info.theme===`night`&&this.floor.push(e,.03,-t,n,0,n,8,0,1,.5,.2,r,0,0,0,0)}flames(e,t,n,r,i=sv){let a=this.clock*1.7+e*3.1+n;for(let o=0;o<3;o++){let s=(a+o/3)%1;this.air.push(e+Math.sin(a*5+o*2)*.06,t+s*r*1.5,-n,r*(1.1-s*.7),0,1,5,(o*.31+e)%1,...i,.9*(1-s*s),0,0,0,0)}}drawThings(){let e=this.b;for(let t of e.things){let n=t.y-e.y;if(t.type===`fence`){for(let n=t.y;n<t.y1;n+=1)n>e.y-8&&n<e.y+42&&this.cast.get(this.afloat?`reef`:`fence`).push(t.x,0,-n-.5,Math.floor(n)%2?Math.PI:0);continue}if(t.type===`rain`){this.persia.rain(t);continue}if(n>42||t.done)continue;let r=-t.y;if((this.afloat||this.hold)&&this.persia.carry(t),t.type===`gate`){let e=t.value>0,i=t.mul?K:e?iv:ov,a=t.bump;for(let e of[-1,1])this.cast.get(`gate_post`).push(t.x+e*(t.hw-.12),0,r,0,1,0,0,0,a*.35);this.panels.push(t.x,.82,r,t.hw-.2,.66+a*.05,0,a*.4,0,...i,.92,0,0,0,0);let o=O(t),s=t.mul?`×`+(t.cap>t.value||o%1?o.toFixed(1):o):o>0?`+`+a0(o):o<0?`−`+a0(o):`0`,c=(t.hw>2?.92:.8)*(1+a*.22);n>-1&&this.letters.write(this.ink,s,t.x,.86,r+.1,c,rv)}else if(t.type===`altar`){let n=lv[t.god];this.cast.get(`altar_frame`).push(t.x,0,r,Math.PI,1.72),this.panels.push(t.x,1.65,r,1.78,1.62,2,0,0,...n,.85,0,0,0,0),e.info.allies&&this.persia.hint(t);let i=(e.info.allies?2.15:1.75)+Math.sin(this.clock*2.4+t.x)*.12;this.air.push(t.x,i,r+.15,1.9,this.clock*.3,1,3,0,...n,.5,0,0,0,0),this.letters.sign(this.ink,t.god,t.x,i,r+.2,1.05,[n[0]*.45+.55,n[1]*.45+.55,n[2]*.45+.55]),Math.random()<.3&&this.sparks.add({x:t.x+J(-1.7,1.7),y:.1,z:r,vy:J(1.5,3.5),size:J(.06,.12),life:.9,shape:1,color:n,aspect:.4})}else if(t.type===`stakes`){let e=Math.max(1,Math.round(t.hw*2/1.7));for(let n=0;n<e;n++)this.cast.get(this.afloat?`reef_spikes`:`stakes`).push(t.x+(n-(e-1)/2)*1.68,0,r,Math.PI,t.hw*2/e/1.7)}else{let e=t.reward.is===`relic`,n=1-t.hp/t.max,i=1.28*(e?1.12:1),a=t.bump*.13*Math.sin(this.clock*70);this.cast.get(e?`golden_jar`:`jar`).push(t.x+a*.4,0,r,t.x,i*(1+t.bump*.05),0,0,a*.6,this.blink(t.bump,.5)+n*.06,0,1,1-t.bump*.06),this.letters.write(this.ink,a0(Math.ceil(t.hp)),t.x,.78,r+.75,.62*(1+t.bump*.18),rv),this.prize(t,r,i)}}}prize(e,t,n){let r=1.2*n+.62+Math.sin(this.clock*2.6+e.y)*.09,i=e.reward,a=this.clock*1.4,o=i.is===`men`?av:i.is===`weapon`?uv[i.id]:K;if(this.air.push(e.x,r+.25,t,i.is===`relic`?1.9:1.35,this.clock*.4,1,3,0,...o,.55,0,0,0,0),i.is===`men`){let n=Math.min(3,i.n);for(let i=0;i<n;i++){let a=e.x+(i-(n-1)/2)*.52,o=t+i%2*.16;this.cast.get(this.army).push(a,r-.45,o,0,.8,this.row(`human`,`stand`,0),this.row(`human`,`rest`,this.clock*.6+i*.3),0,.12)}this.letters.write(this.ink,`+`+a0(i.n),e.x,r+.95,t,.5,av)}else if(i.is===`weapon`){let n=dv[i.id]===`javelin`&&i.id!==`pitch`;this.cast.get(`i_`+i.id).push(e.x,r+.3,t,n?.6:a,{sling:2.6,longbow:1.45,torch:2,axe:1.7,lead:2.6,recurve:1.6,dory:1.05,pitch:2.3}[i.id]??1.75,0,0,n?.9:.12,.15)}else i.is===`relic`?(this.cast.get(this.b.info.relic).push(e.x,r+.42,t,Math.PI+Math.sin(this.clock*1.5)*.7,1.05,0,0,0,.1),this.panels.push(e.x,3.2,t-.4,1.1,3.2,3,0,0,...K,.5,0,0,0,0),Math.random()<.25&&this.sparks.add({x:e.x+J(-.8,.8),y:J(.4,2.6),z:t+.5,vy:.6,size:J(.12,.3),life:.6,shape:3,color:K})):this.letters.sign(this.ink,i.is,e.x,r+.35,t,.52,K)}drawFoes(){let e=this.b,t=e.phase===`won`,n=0;for(let r=0;r<e.n;r++){let i=e.fy[r],a=i-e.y;if(a>37||a<-7||t&&a>30)continue;let o=e.fkind[r],s=e.fid[r],c=s*.618%1,l=e.fwake[r]>0,u=a<10&&n<70;u&&n++;let d=this.rigs[o],f=this.afloat&&d!==`galley`,p=d===`rider`||d===`elephant`||d===`chariot`||d===`galley`,m=l&&e.fwake[r]<12,h=this.clock*gv[o]+c*7,g=this.row(d,d===`galley`?`row`:f?`stand`:l&&o!==5?p||s%3?`stand`:`hop`:mv[o],h),_=p?g:this.row(d,f&&!l&&o<2?`paddle`:hv[o],h);l&&o===0&&(_=this.row(d,s%4?`rest`:`cheer`,h*.6)),m&&(g=this.row(d,`stand`,0),_=this.row(d,`rest`,h*.3)),o===3&&!l&&a<14&&(g=this.row(d,`stand`,0),_=this.row(d,`bow`,e.fclock[r])),o===4&&e.fwake[r]<0&&(g=this.row(d,`stand`,0),_=this.row(d,`slam`,.6+(e.fwake[r]+1.25)/1.25));let v=o===5||o===6?6:2,y=m?s*2.4:Math.atan2(-e.fvx[r],-v),b=this.afloat?this.swell(e.fx[r],i)+Math.sin(this.clock*2.6+c*9)*.04:l||o===7?0:Math.abs(Math.sin(h*Math.PI*2))*(o===2?.03:o===6?.12:.07)*_v[o],x=_v[o]*(.95+c*.1),S=e.fflash[r],C=e.level.finale===`bridge`&&a>0&&i>e.arena+4.6&&i<e.arena+19,w=m?.13+Math.sin(h*2)*.012:0;if(this.cast.get(this.names[o]+(o===5||u?``:`_lo`)).push(e.fx[r],b+(C?.06:0)+w,-i,y,x,g,_,m?1.5:this.afloat?Math.sin(this.clock*2.1+c*7)*.06:0,o>=2?this.blink(S,o===7?.14:.6):S*.75,0,1,1-S*(o===7?.02:.08)),o>=2&&o!==3&&o!==6&&e.fhp[r]<e.fmax[r]){let t=o===2?.42:o===7?1.15:.85;this.ink.push(e.fx[r],vv[o],-i,.09,0,t/.09,7,e.fhp[r]/e.fmax[r],...ov,1,t/.09,0,0,0)}l||(this.afloat?Math.random()<(o===5?.6:.05)&&this.dust(e.fx[r]+J(-.3,.3),i-.6,1,.5,q,1.6):(o===5&&(Math.random()<.5&&this.dust(e.fx[r]+J(-.5,.5),i+1,1,.6,q,1.5),this.names[o]===`firecart`&&(this.flames(e.fx[r],1.1,i-.1,.8),this.flames(e.fx[r]+.25,.95,i+.4,.6),this.pool(e.fx[r],i,2.6,.7),Math.random()<.4&&this.sparks.add({x:e.fx[r],y:1.4,z:-i,vy:1,vz:-2,size:J(.3,.5),grow:.4,life:.5,shape:5,color:sv}))),o===6&&Math.random()<.16&&this.dust(e.fx[r]+J(-.3,.3),i+.7,1,.45,q,1.2),o===6&&a<16&&Math.random()<.02&&this.sound.hooves(),o===4&&Math.random()<.05&&this.dust(e.fx[r],i,2,.5),o===7&&Math.floor(h*2)!==Math.floor((h-this.dt*gv[o])*2)&&(this.dust(e.fx[r]+J(-.6,.6),i-.5,4,.7,q,2.4),a<18&&(this.shake(.2),this.sound.stomp()))))}for(let t of e.runaways){if(t.y-e.y>40)continue;let n=Y(t.t/.45,0,1),r=this.row(`elephant`,n<1?`reel`:`panic`,n<1?n*.4:this.clock*1.5);this.cast.get(`elephant`).push(t.x,0,-t.y,Math.PI*(1-Cv(n)),_v[7],r,r,0,0,0,Y((6-t.t)*2,0,1)),Math.random()<.5&&this.dust(t.x+J(-.8,.8),t.y-1,1,.9,q,2),Math.random()<.06&&this.sound.stomp()}}drawArmy(e){let t=this.b,n=t.phase===`lost`?0:t.shown,r=t.veterans,i=e>0?(t.x-this.wasX)/e:0;this.wasX=t.x,this.lean+=(Y(i/9,-.7,.7)-this.lean)*Math.min(1,e*12);for(let e=this.wasShown;e<n;e++)this.born[e]=-Math.min(.35,(e-this.wasShown)*.012),this.px[e]=t.offX[e]*.4,this.py[e]=t.offY[e]*.4-.4;this.wasShown=n;let a=t.phase===`won`&&this.endClock>.9,o=t.phase===`march`,s=dv[t.weapon],c=this.cast.get(this.army),l=this.cast.get(`w_`+t.weapon),u=-this.lean,d=Math.max(0,1-(this.clock-this.gainAt)*3)*Math.min(1,this.glow)*.55,f=!this.afloat&&(o&&!this.hold||Math.abs(i)>1.2),p=this.afloat?yv+this.swell(t.x,t.y):0;this.hurt=Math.max(0,this.hurt-e*3),this.heave=Math.max(0,this.heave-e*3.4);let m=Math.sin(this.heave*Math.PI)*.9;this.persia.flanks(f);for(let o=0;o<n;o++){this.born[o]+=e*4;let n=t.offX[o],h=t.x+n;for(let e of t.things)e.type!==`fence`||t.y+t.offY[o]<e.y-.6||t.y+t.offY[o]>e.y1||(t.x>e.x&&h<e.x+.5&&(n=e.x+.5-t.x),t.x<e.x&&h>e.x-.5&&(n=e.x-.5-t.x));n=Y(t.x+n,-4.9,4.9)-t.x;let g=7+o*.618%1*9,_=1-Math.exp(-e*g);this.px[o]+=(n-this.px[o])*_-i*e*(.35*(1-_)),this.py[o]+=(t.offY[o]-this.py[o])*_;let v=wv(Y(this.born[o],0,1));if(v<=.02)continue;let y=t.x+this.px[o],b=t.y+t.lunge+this.py[o]+(m?m*Y(.6+this.py[o]/Math.max(.6,t.radius),.1,1.2):0);for(let e of t.wheels){let n=y-e.x,r=b-t.arena,i=Math.hypot(n,r)||.01;i<1.15&&(y=e.x+n/i*1.15,b=t.arena+r/i*1.15)}let x=o*.377%1,S=this.clock*1.75+x,C=o<r,w=this.row(`human`,a?`hop`:f?`run`:`stand`,a?this.clock*1.8+x:S),T=this.row(`human`,a?`cheer`:s,a?this.clock*1.3+x:1-t.cool[o]);this.clock<.5&&t.time===0&&(w=this.row(`human`,`stand`,0),T=this.row(`human`,`rest`,this.clock));let E=p+(a?Math.abs(Math.sin((this.clock*1.8+x)*Math.PI))*.4:f?Math.abs(Math.sin(S*Math.PI*2))*.075:0),D=t.cool[o]>.86&&!a?(t.cool[o]-.86)*.5:0,O=a?Math.PI*Y((this.endClock-.9-x*.4)*3,0,1):u,k=v*(C?1.13:1),A=Math.max(d*(.6+.4*Math.sin(this.clock*30+o)),this.hurt*.25);c.push(y,E,-b,O,k,w,T,0,A,+!!C,1,1-D),l.push(y,E,-b,O,k,w,T,0,A,+!!C,1,1-D)}if(f&&n&&(this.stepClock+=e)>.09){this.stepClock=0;let e=Math.floor(Math.random()*n);this.sparks.add({x:t.x+this.px[e],y:.1,z:-t.y-this.py[e]+.3,vy:.6,vz:.6,size:.2,grow:2,life:.4,shape:0,color:q,alpha:.5})}if(!n)return;let h=-t.y-t.lunge;this.floor.push(t.x,p+.03,h,t.radius+.55,0,t.radius+.5,2,0,...this.hurt>.3?ov:av,.32+d*.5,0,0,0,0),this.countPop=Math.max(0,this.countPop-e*5);let g=this.hurt>.35;a||this.letters.write(this.ink,a0(Math.ceil(t.men)),t.x,1.95+p,h-t.radius*.25,.82*(1+this.countPop*.32),g?[1,.45,.4]:rv),t.shield>0&&!a&&this.air.push(t.x,.7+p,h,t.radius+.75,0,1,8,0,...lv.athena,.35+.5*(t.shield/Math.max(1,t.shieldMax)),0,0,0,0),t.gods.aegina&&!a&&this.air.push(t.x,.7+p,h,t.radius+.7,0,1,8,0,...lv.aegina,.24+.05*Math.sin(this.clock*3),0,0,0,0),t.gods.hermes&&Math.random()<.3&&this.sparks.add({x:t.x+J(-t.radius,t.radius),y:J(.2,.9),z:-t.y+t.radius,vz:3,size:.09,life:.4,shape:1,color:lv.hermes,aspect:.3,aim:!0}),this.owedWait-=e,this.owed>=1&&this.owedWait<=0&&(this.say(`−`+a0(this.owed),t.x+J(-.6,.6),1.6,t.y-.6,.6+Math.min(.5,this.owed/40),ov,.75,-1.4),this.owed=0,this.owedWait=.28)}drawShots(){let e=this.b;for(let t=0;t<e.sn;t++){let n=e.skind[t],r=x[n],i=1-e.slife[t]/e.sfull[t],a=(this.afloat?yv:0)*(1-i)+.85-.3*i+r.arc*4*i*(1-i),o=(r.arc*4*(1-2*i)-.3)/r.range,s=e.sx[t],c=-e.sy[t],l=Math.atan2(-e.svx[t],r.speed),u=n===`axe`||n===`torch`||n===`pitch`,d=n===`sling`||n===`lead`,f=(n===`hero`||n===`longbow`?1.5:n===`axe`?1.45:n===`lead`?1.7:n===`dory`?1.3:1.15)*Math.min(1.5,e.sdmg[t]>8?1.25:1);this.cast.get(fv[n]).push(s,a,c,l,f,0,0,u?-i*16-t:o,d?.4:.25);let p=d?1.4:u?1.6:n===`javelin`?2.1:n===`dory`?2.6:n===`longbow`?3.6:2.7,m=e.svx[t]/r.speed*p,h=uv[n];this.streaks.push(s-m,a-o*p,c+p,n===`hero`||n===`fire`?.17:d?.1:.12,s,a,c,0,...h,d?.6:.8,0,0,0,0),n===`fire`||n===`torch`||n===`pitch`?(this.air.push(s,a,c,.3,0,1,3,0,...sv,.9,0,0,0,0),Math.random()<.12&&this.sparks.add({x:s,y:a,z:c,vy:.5,size:.16,grow:.3,life:.3,shape:5,color:sv})):n===`hero`&&this.air.push(s,a,c,.32,this.clock,1,3,0,...h,.7,0,0,0,0)}}drawMarks(){let e=this.b,t=this.afloat?.54:.045;for(let n of e.marks){if(n.t<0)continue;let r=n.t/n.time;n.shape===`circle`?this.floor.push(n.x,t,-n.y,n.r,0,n.r,0,r,...ov,n.kind===`arrow`?.75:1,0,0,0,0):n.force?this.floor.push(n.x,t,-(n.y+4.5),n.r,0,10,1,r,...n.kind===`beam`?K:n.kind===`wave`?[.1,.5,1]:ov,1,0,0,0,0):this.floor.push(n.x,t,-(e.y+13),n.r,0,17,1,r,...ov,.7,0,0,0,0)}for(let n of e.fires){this.floor.push(n.x,t+.01,-n.y,n.r*1.15,0,n.r*1.15,4,0,...sv,Math.min(1,n.t*1.5),0,0,0,0);for(let e=0;e<4;e++)this.flames(n.x+Math.sin(e*2.4)*n.r*.55,t+.08,n.y+Math.cos(e*2.4)*n.r*.55,.36*Math.min(1,n.t*1.5))}this.missiles=this.missiles.filter(t=>{let n=t.mark,r=Y((n.t-t.t0)/(n.time-t.t0),0,1);if(n.t>=n.time||!e.marks.includes(n))return!1;if(n.t<0&&t.t0<0&&r<=0)return!0;let i=e=>[n.fx+(n.x-n.fx)*e,t.h0*(1-e)+t.arc*4*e*(1-e)+.1,-(n.fy+(n.y-n.fy)*e)],[a,o,s]=i(r),[c,l,u]=i(Math.max(0,r-.12)),d=t.model.startsWith(`p_`);return this.cast.get(t.model).push(a,o,s,d?Math.atan2(-(n.x-n.fx),n.y-n.fy):this.clock*3,t.size,0,0,d?Math.atan2(o-l,Math.hypot(a-c,s-u)):this.clock*6),this.streaks.push(c,l,u,d?.08:.32,a,o,s,0,...t.color,.8,0,0,0,0),t.model===`firepot`&&(this.flames(a,o+.2,-s,.4),Math.random()<.5&&this.sparks.add({x:a,y:o,z:s,size:.3,grow:1.8,life:.5,shape:0,color:[.25,.2,.2],alpha:.5})),d||this.floor.push(n.x,.04,-n.y,.5+r*.5,0,.5+r*.5,6,0,0,0,0,.35*r,0,0,0,0),!0})}drawFlying(e){let t=this.b.level.finale===`bridge`||this.b.info.theme===`beach`?-.5:-.12;this.flying=this.flying.filter(n=>{if(n.life-=e,n.life<=0)return!1;if(!n.still){n.vy-=19*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.tilt+=n.spin*e;let r=-n.z,i=this.wet(n.x,r),a=this.afloat&&!i?yv:.08;if(i&&n.y<t){if(!n.splash){n.splash=!0;for(let e=0;e<5;e++)this.sparks.add({x:n.x,y:t,z:n.z,vx:J(-1,1),vy:J(2,5),vz:J(-1,1),size:J(.12,.26),life:.5,shape:4,color:rv,weight:12,alpha:.9})}n.life=Math.min(n.life,.12)}else!i&&n.y<a&&n.vy<0&&(n.y=a,n.body?(n.vy*=-.28,n.vx*=.5,n.vz*=.5,n.tilt%=Math.PI*2,n.spin=(Math.PI/2-n.tilt)*9,Math.abs(n.vy)<.8&&(n.still=!0,n.tilt=Math.PI/2)):(n.vy*=-.42,n.vx*=.6,n.vz*=.6,n.spin*=.5))}let r=Y(n.life/.3,0,1),i=this.cast.get(n.model),a=T1(n.model).rig;if(a===`rider`||a===`elephant`||a===`beast`){let e=this.row(a,n.body&&n.model.endsWith(`_lo`)?`reel`:`stand`,.3);i.push(n.x,n.y,n.z,n.turn,n.size,e,e,n.tilt,0,0,r)}else if(a===`galley`)i.push(n.x,n.y,n.z,n.turn,n.size,this.row(a,`row`,0),this.row(a,`row`,0),n.tilt*.4,0,0,r);else if(a===`chariot`)i.push(n.x,n.y,n.z,n.turn,n.size,this.row(a,`gallop`,0),this.row(a,`gallop`,0),n.tilt*.4,0,0,r);else if(a){let e=this.clock*2.4+n.turn;i.push(n.x,n.y,n.z,n.turn,n.size,this.row(a,`sprawl`,e),this.row(a,`flail`,e),n.tilt,0,0,r)}else i.push(n.x,n.y,n.z,n.turn,n.size,0,0,n.tilt,0,0,r);return!0})}drawExtras(e){if(this.stains=this.stains.filter(t=>{if(t.t+=e,t.t>t.life)return!1;let n=t.r*(1+(t.grow??0)*Cv(t.t/t.life)),r=t.grow?1-t.t/t.life:Math.min(1,(t.life-t.t)*.7);return this.floor.push(t.x,t.grow?.06:.025,-t.y,n,t.seed*6,n,t.kind,t.seed,...t.color,t.alpha*r,0,0,0,0),!0}),this.bolts=this.bolts.filter(t=>{if(t.t-=e,t.t<=0)return!1;let n=Math.min(1,t.t/.12);return this.streaks.push(...t.a,t.wide*(.4+n),...t.b,1,...t.color,n,0,0,0,0),!0}),this.waves=this.waves.filter(t=>{if(t.t+=e*(t.back?1.5:1.15),t.t>1)return!1;let n=t.back?t.y-Cv(t.t)*15:t.y+.6+Cv(t.t)*11,r=Math.min(1,(1-t.t)*2.5),i=1.5*Math.sin(Math.PI*Math.min(1,.25+t.t*.75));for(let e=0;e<3;e++)this.panels.push(t.x,i*(1-e*.22),-n+(t.back?1:-1)*-e*.5,t.wide,i*(1-e*.2),1,0,.3,1,1,1,r*(1-e*.2),0,0,0,0);for(let e=0;e<3;e++)this.sparks.add({x:t.x+J(-t.wide,t.wide),y:i*1.6,z:-n,vx:J(-1,1),vy:J(1,3),vz:t.back?3:-3,size:J(.12,.3),life:.5,shape:4,color:rv,weight:10,alpha:.9});return!0}),this.b.phase===`won`&&this.endClock>.9&&this.endClock<6.5&&Math.random()<.6){let e=[K,iv,rv,av,ov][Math.floor(Math.random()*5)];this.sparks.add({x:this.b.x+J(-5,5),y:J(5,8),z:-this.b.y+J(-7,3),vx:J(-1,1),vy:-1,size:J(.1,.17),life:2.2,shape:9,color:e,weight:1.2,drag:1,spin:J(-6,6),grow:1})}}drawLabels(e){this.labels=this.labels.filter(t=>{t.t+=e;let n=t.t/t.life;if(n>=1)return!1;let r=t.size*wv(Math.min(1,n*5)),i=t.y+t.rise*Cv(n),a=n>.7?(1-n)/.3:1,o=t.z-this.follow(t);return t.text.startsWith(`relic_`)?(this.air.push(this.b.x,i,-this.b.y-2,r*2.4,this.clock*.6,1,3,0,...K,.7*a,0,0,0,0),this.cast.get(t.text).push(this.b.x,i,-this.b.y-2,Math.PI+this.clock*2.5,r*1.3,0,0,0,.15)):t.text.length>3&&/^[a-z]/.test(t.text)?(this.air.push(this.b.x,i,o,r*1.8,this.clock*.6,1,3,0,...t.color,.6*a,0,0,0,0),this.letters.sign(this.ink,t.text,this.b.x,i,o,r*.62,t.color,a)):this.letters.write(this.ink,t.text,t.x,i,o,r,t.color,a),!0})}follow(e){return Math.abs(-e.z-this.b.y)<3&&this.b.phase===`march`&&e.color!==K?e.t*2.6:0}drawFinale(e){let t=this.b,n=t.arena;if(t.y<n-40)return;let r=t.giant;if(!this.persia.finale(e)){if(t.level.finale===`giant`)r?this.drawGiant(r.x,r.y,0):t.phase===`march`&&this.drawIdleGiant(n+24);else if(t.level.finale===`duel`)this.drawDuel();else if(t.level.finale===`herd`)this.drawMemnon();else if(t.level.finale===`wheels`)this.drawGate(e);else if(t.level.finale===`bridge`){for(let n of this.spans)n.gone&&(n.vy-=11*e,n.h+=n.vy*e,n.tilt+=n.spin*e),n.h<-4||this.cast.get(`bridge_span`).push(0,-.02+n.h,-n.y,0,1,0,0,n.gone?n.tilt:n.tilt*.5*Math.sin(this.clock*22)*Math.min(1,t.finaleTime),0);let i=t.targets.length?t.targets:[8,13.5].flatMap(e=>[-1,1].map(t=>({x:t*3.25,y:n+e,hp:1,max:1,bump:0})));for(let e of i)this.drawPier(e,t.targets.length>0);r&&this.drawGiant(r.x,r.y,0)}else{r&&this.drawGiant(r.x,r.y,1.6);let e=t.targets.length?t.targets:[{part:`tower`,x:-3.75,y:n+14.2,hp:1,max:1,bump:0},{part:`tower`,x:3.75,y:n+14.2,hp:1,max:1,bump:0},{part:`gate`,x:0,y:n+14.6,hp:1,max:1,bump:0}],i=t.phase===`won`?this.endClock:0,a=i*i*2.2;for(let e of[-1,1])for(let t=0;t<3;t++)this.cast.get(`wall_section`).push(e*(6.9+t*4),-Math.max(0,a-t*1.2)*.8,-(n+15.1),Math.PI,1,0,0,Math.min(.35,i*.1*!t));for(let n of e)this.drawStone(n,t.targets.length>0);for(let e=0;e<16;e++){let t=e%8,r=Math.floor(e/8);this.cast.get([`house_a`,`house_b`,`house_c`][e*7%3]).push(-10.5+t*3+r*1.4,.4+r*1.8,-(n+20.5+r*3.6+t%2),Math.PI+e*13%5*.08-.16,2)}if(t.phase!==`won`)for(let e=0;e<9;e++){let t=(e-4)*.98+(Math.abs(e-4)>2?Math.sign(e-4)*2.4:0),r=(this.clock*.42+e*.37)%1,i=Math.abs(t)<2.6;this.cast.get(`archer_lo`).push(t,i?4.42:3.62,-(n+15),Math.PI,.95,this.row(`human`,`stand`,0),this.row(`human`,`bow`,r))}}}}drawDuel(){let e=this.b,t=e.arena,n=e.giant,r=this.queen,i=e.phase===`won`;for(let e=0;e<8;e++){let n=(e-3.5)*1.35,r=t+28.5+Math.abs(e-3.5)*-.35+(i?Math.max(0,this.endClock-2-e%3*.2)*7:0),a=i&&this.endClock>2?this.row(`rider`,`gallop`,this.clock*1.8+e*.3):this.row(`rider`,`stand`,this.clock*.4+e*.37);this.cast.get(`rider_lo`).push(n,0,-r,i&&this.endClock>2?0:Math.PI,_v[6],a,a)}let a=bv.penthesilea,o=`stand`,s=this.clock*.4,c=0,l=t+25;if(n){let t=Y(n.t/n.time,0,.999),i=Math.max(.001,this.dt),a=(n.x-r.x)/i,u=(n.y-r.y)/i;this.dt&&(r.vx+=(Y(a,-14,14)-r.vx)*Math.min(1,this.dt*10)),c=n.x,l=n.y;let d=Math.atan2(-(e.x-c),e.y-l);n.act===`ride`||n.act===`back`?(o=`hunt`,s=this.clock*(n.act===`back`?2.3:1.7),d=Math.atan2(-r.vx,Y(u,-9,9)-1.4)):n.act===`enter`||n.act===`charge`?(o=`hunt`,s=this.clock*2.4,d=Math.PI):n.act===`ready`?(o=`paw`,s=this.clock*1.6):n.act===`fall`?(o=`kneel`,s=t):(n.act===`rear`||n.act===`throw`||n.act===`call`||n.act===`reel`)&&(o=n.act,s=t);let f=d-r.turn;f=Math.atan2(Math.sin(f),Math.cos(f)),r.turn+=f*Math.min(1,this.dt*9),r.x=n.x,r.y=n.y,[`ride`,`enter`,`charge`,`back`].includes(n.act)&&Math.random()<.7&&this.dust(c+J(-.5,.5),l+.4,1,.8,q,2),[`ride`,`charge`,`enter`].includes(n.act)&&Math.random()<.05&&this.sound.hooves(),n.act===`charge`&&this.floor.push(c,.05,-l,1.6,0,1.6,2,0,...ov,.8,0,0,0,0),n.act===`rear`&&this.open(c,l,4.1),n.act===`fall`&&t>.7&&!this.broken.has(n)&&(this.broken.set(n,this.clock),this.shake(.8),this.dust(c,l,20,1.2,q,5),this.sound.boom(.7))}let u=this.row(`rider`,o,s),d=n?this.blink(n.flash,.2):0,f=e=>this.cast.get(e).push(c,0,-l,r.turn,a,u,u,0,d);f(`penthesilea`),(n?.stage??0)<1&&f(`penthesilea_shield`),(n?.stage??0)<2&&f(`penthesilea_helmet`)}open(e,t,n,r=.95){let i=.5+.5*Math.sin(this.clock*16);this.floor.push(e,.05,-t,2.3+i*.35,0,2.3+i*.35,2,0,1,1,1,1,0,0,0,0);for(let i=0;i<3;i++){let a=this.clock*5+i*2.094;this.air.push(e+Math.cos(a)*r,n+Math.sin(a*2)*.08,-t+Math.sin(a)*.5,.62,this.clock*3+i,1,3,0,1,.95,.55,1,0,0,0,0)}}drawMemnon(){let e=this.b,t=e.giant,n=bv.memnon,r=t?.x??0,i=t?.y??e.arena+28,a=`stand`,o=this.clock*.3;if(t){let e=Y(t.t/t.time,0,.999);if(t.act===`enter`||t.act===`walk`){a=`walk`,o=this.clock*.55*(1+t.stage*.2);let e=Math.floor(o*2);e!==this.lastBeat&&(this.lastBeat=e,this.shake(.28),this.dust(r+(e%2?.9:-.9),i-.8,7,.9,q,3),this.sound.stomp())}else if(t.act===`fall`){if(a=`kneel`,o=e,e>.7&&!this.broken.has(t)){this.broken.set(t,this.clock),this.shake(1.2);for(let e=-1;e<2;e++)this.dust(r+e,i-1,10,1.4,q,6);this.sound.boom(),X(180)}}else a=t.act===`sweep`?t.cool>0?`sweepL`:`sweepR`:t.act,o=e,t.act===`sweep`&&e>.5&&e<.7&&this.dust(r+Math.sign(t.cool)*(e-.5)*18,i-3.4,3,.9,q,4)}else e.finaleTime>0&&this.clock%7<1.6&&(a=`call`,o=this.clock%7/1.6);let s=Math.PI+(t?Y((r-e.x)*.05,-.3,.3):0),c=this.row(`elephant`,a,o),l=t?this.blink(t.flash,.14):0;this.air.push(r,5.7,-i+.6,3.6,this.clock*.15,1,3,0,...K,.3,0,0,0,0);let u=e=>this.cast.get(e).push(r,0,-i,s,n,c,c,0,l);u(`memnon`),(t?.stage??0)<1&&u(`memnon_tower`),(t?.stage??0)<2&&u(`memnon_mask`)}drawGate(e){let t=this.b,n=t.arena,r=n+xv,i=t.phase===`won`;this.doors+=((i?2.05:t.turned*.95)-this.doors)*Math.min(1,e*(i?5:3));let a=Math.sin(this.clock*40)*.01*(t.turned===this.turnedBefore?0:1);this.cast.get(`gate_frame`).push(0,0,-r,Math.PI,Sv);for(let e of[-1,1]){this.cast.get(`gate_door`).push(e*2.08*Sv,0,-r+.2,e<0?-this.doors+a:Math.PI+this.doors+a,Sv),this.flames(e*2.75*Sv,2.3*Sv,r-1.35,.5),this.pool(e*3,r-2.4,3.4,.6);for(let t=0;t<3;t++)this.cast.get(`wall_section`).push(e*(6.35+t*4),0,-r,0,1.1)}this.doors>.1&&this.panels.push(0,2.6,-r-.6,2.2*Math.min(1,this.doors),2.6,3,0,0,.5,.7,1,.5,0,0,0,0);let o=i?Math.max(0,this.endClock-.35):0;for(let e=0;e<64;e++){let n=e*.618%1*2-1,a=r+(1.6+e*.2)-o*7.5;if(a<t.y-9)continue;let s=n*(2+Y((r-1-a)/5,0,1)*2.6),c=Y(1-Math.abs(a-t.y)/3.4,0,1);s+=Math.sign(s||1)*c*Math.max(0,t.radius+.9-Math.abs(s-t.x));let l=this.clock*1.7+e*.23,u=this.row(`human`,i?`run`:`hop`,l),d=this.row(`human`,i&&e%3?`march`:`cheer`,l);this.cast.get(`achaean_lo`).push(Y(s,-5,5),Math.abs(Math.sin(l*Math.PI*2))*.07,-a,Math.PI,1,u,d),this.cast.get(`w_javelin`).push(Y(s,-5,5),Math.abs(Math.sin(l*Math.PI*2))*.07,-a,Math.PI,1,u,d)}let s=t.phase===`finale`,c=t.turned-this.turnedBefore;this.turnedBefore=t.turned;for(let e=0;e<2;e++){let i=t.wheels[e]?.x??(e?2.9:-2.9),a=s&&t.lit===e;a&&c>0&&(this.wheelTurn[e]+=c*30,this.sound.creak(t.turned*ae.TURNS%1),Math.random()<.25&&this.sparks.add({x:i+J(-.8,.8),y:1.2,z:-n+J(-.8,.8),vy:J(1,3),size:J(.07,.14),life:.5,shape:1,color:K,aspect:.4}));let o=a&&c>0?1:0;this.cast.get(`winch_base`).push(i,0,-n,0,1.12),this.cast.get(`winch_drum`).push(i,0,-n,this.wheelTurn[e],1.12,0,0,0,a?.1+o*.1:0);let l=[i,1.1,-n],u=[Math.sign(i)*1.6*Sv,4.72*Sv,-r+1.2];if(this.streaks.push(...l,.045,...u,2,.75,.62,.4,.9,0,0,0,0),!a)continue;let d=.5+.5*Math.sin(this.clock*6);this.floor.push(i,.05,-n,1.75+d*.12,0,1.75+d*.12,2,0,...K,1,0,0,0,0),this.panels.push(i,3,-n-.2,1.3,3,3,0,0,...K,.35+d*.15,0,0,0,0);let f=t.turned*ae.TURNS%1;this.ink.push(i,.3,-n+3.02,.19,0,6,7,f,...K,1,6,0,0,0);for(let e=0;e<3;e++){let t=(this.clock*.9+e/3)%1;o&&this.air.push(l[0]+(u[0]-l[0])*t,l[1]+(u[1]-l[1])*t,l[2]+(u[2]-l[2])*t,.4,0,1,3,0,...K,.9,0,0,0,0)}}for(let e of t.serpents)this.drawSerpent(e)}drawSerpent(e){let t=this.b.arena,n=this.b.level.finale===`ram`?`ketos`:`serpent`;if(e.act===`hide`)return;let r=Y(e.t/e.time,0,1),i=this.clock,a=e.act===`rise`?Cv(r):e.act===`flee`?1-r*r:1,o=e.x,s=3.7+Math.sin(i*2.1+e.side)*.35,c=e.y,l=.25+.12*Math.sin(i*3);if(e.act===`strike`){let t=r<.6?(r/.6)**5:1-Cv(Y((r-.6-.12)/.28,0,1)),n=r<.6?Math.sin(r/.6*Math.PI)*.8:0;o+=(e.tx-o)*t,c+=(e.ty+1-c)*t+n,s+=(.55-s)*t+n*.7,l=r<.6?.3+r/.6*.65:.35}s=s*a-1.2*(1-a);let u=e.side*8.4,d=t+8.6,f=[u,-.7,d],p=[u-e.side*.4,5.6*a-.7,d+.6],m=[o+e.side*1.5,s+1.9*a,c+2.6],h=[o,s,c],g=e=>[0,1,2].map(t=>f[t]*(1-e)**3+3*p[t]*e*(1-e)**2+3*m[t]*e*e*(1-e)+h[t]*e**3),_=this.blink(e.flash,.3),v=g(0);for(let e=1;e<=15;e++){let t=e/15,r=g(t),a=Math.sin(i*3-t*7)*.16*(1-t),o=r[0]-v[0],s=r[1]-v[1],c=r[2]-v[2],l=Math.hypot(o,s,c)||.01;this.cast.get(n+`_body`).push((r[0]+v[0])/2+a,(r[1]+v[1])/2,-(r[2]+v[2])/2,Math.atan2(-o,c),Math.max(.9,l*1.35)*(1.12-.22*t),0,0,Math.asin(Y(s/l,-1,1)),_),v=r}let y=Math.atan2(-(this.b.x-o)*.6,-3),b=e.act===`strike`?-.5:-.25+Math.sin(i*1.6)*.08;this.cast.get(n+`_head`).push(o,s,-c,y,1.35,0,0,b+l*.35,_),this.cast.get(n+`_jaw`).push(o,s-.28,-c,y,1.35,0,0,b-l,_),e.act!==`rise`&&e.hp<e.max&&e.act!==`flee`&&this.ink.push(o,s+1.5,-c,.09,0,9,7,e.hp/e.max,...ov,1,9,0,0,0),e.act===`rise`&&Math.random()<.7&&this.dust(u-e.side,d,3,1.1,this.afloat?q:[.5,.44,.5],4)}drawPier(e,t){let n=e.hp<=0,r=n?this.clock-(this.broken.get(e)??this.clock):0;if(r<1.4){let t=e.bump*.05*Math.sin(this.clock*60+e.x);this.cast.get(`bridge_pier`).push(e.x+t,-1.35-r*r*3,-e.y,e.x,1.35,0,0,t+r*.8,this.blink(e.bump,.4))}this.floor.push(e.x,-.96,-e.y,1.2,this.clock*.3,1,2,0,1,1,1,.5,0,0,0,0),t&&!n&&this.letters.write(this.ink,a0(Math.ceil(e.hp)),e.x,1.75,-e.y+.9,.78*(1+e.bump*.2),rv)}drawStone(e,t){let n=e.part===`gate`,r=e.hp<=0,i=r?this.clock-(this.broken.get(e)??this.clock):0,a=e.bump*.035*Math.sin(this.clock*55+e.x),o=-(i**2)*5;o>-6&&this.cast.get(n?`city_gate`:`tower`).push(e.x+a,o,-e.y-.4,Math.PI,1,0,0,i*(n?.12:.18),this.blink(e.bump,.3)),r&&this.cast.get(`rubble`).push(e.x,Math.min(0,-.8+i*2),-e.y,e.x,n?1.35:1),!r&&!n&&this.flames(e.x,5.6,e.y+.4,.6);let s=1-e.hp/e.max;!r&&t&&Math.random()<s*.18&&this.sparks.add({x:e.x+J(-1.2,1.2),y:J(1,4.4),z:-e.y+1,vy:.8,size:J(.4,.8),grow:2,life:1,shape:0,color:s>.6?[.3,.26,.26]:[.9,.82,.68],alpha:.5}),t&&!r&&this.letters.write(this.ink,a0(Math.ceil(e.hp)),e.x,n?2.1:2.6,-e.y+1.3,(n?1.15:.82)*(1+e.bump*.16),rv)}drawIdleGiant(e){this.giantParts(0,e,0,this.row(`giant`,`stand`,0),this.row(`giant`,`loom`,this.clock*.35),0,0)}drawGiant(e,t,n){let r=this.b,i=r.giant,a=r.info.giant,o=Y(i.t/i.time,0,.999),s=1+i.stage*.25,c=this.clock*.62*s,l=this.row(`giant`,`stand`,0),u=this.row(`giant`,`loom`,this.clock*.4),d=0;if(i.act===`walk`||i.act===`enter`&&a===`cycnus`){l=this.row(`giant`,`walk`,c),u=this.row(`giant`,`loom`,c);let n=Math.floor(c*2);n!==this.lastBeat&&(this.lastBeat=n,this.shake(.26),this.dust(e+(n%2?.8:-.8),t-.4,7,.8,q,3),this.sound.stomp())}else if(i.act===`slam`||i.act===`hurl`||i.act===`roar`||i.act===`surge`||i.act===`aim`)u=this.row(`giant`,i.act,o);else if(i.act===`reel`)u=this.row(`giant`,`reel`,o);else if(i.act===`fall`){u=this.row(`giant`,`reel`,.3);let n=Y((i.t-.35)/.95,0,1);if(d=1.5*n*n,n>=1&&!this.broken.has(i)){this.broken.set(i,this.clock),this.shake(1.3);for(let n=0;n<6;n++)this.dust(e,t+n,9,1.4,q,6);this.stain(e,t+3,4,9,5,[.08,.06,.04],.9),this.sound.boom(),X(200)}}if(a===`scamander`){let a=i.act===`idle`?1-Cv(Y(o*1.6,0,1)):i.act===`surge`?Cv(Y(o*4,0,1)):Cv(o),s=r.phase===`won`?this.endClock*3:0;if(n=-7.6+a*5.4-s,this.floor.push(e,-.95,-t,3.2,this.clock,2.6,2,0,1,1,1,.7*a,0,0,0,0),a>.1&&Math.random()<.5&&this.sparks.add({x:e+J(-1.8,1.8),y:J(-.5,3.6),z:-t+1,vy:-1,size:J(.12,.3),life:.6,shape:4,color:cv,weight:8,alpha:.8}),n<-7.4)return}if(a===`apollo`){let a=i.act===`enter`?Cv(o):1;n=-6+a*7.4-(r.phase===`won`?this.endClock*3.4:0),this.air.push(e,n+6,-t-1.6,5.2,this.clock*.15,1,3,0,...K,.34*a,0,0,0,0),i.act===`aim`&&o>.2&&o<.62&&this.air.push(e-2.3,n+5.3,-t+1.8,.8+o*2.4,this.clock*4,1,3,0,1,.95,.6,1,0,0,0,0)}this.giantParts(e,t,n,l,u,d,this.blink(i.flash,.17))}lastBeat=0;giantParts(e,t,n,r,i,a,o){let s=this.b,c=s.info.giant,l=bv[c],u=s.giant?.stage??0,d=c===`scamander`?2:0,f=Math.PI+(s.giant&&c!==`cycnus`?Y((e-s.x)*.09,-.6,.6):0),p=s=>this.cast.get(s).push(e,n,-t,f,l,r,i,a,o,d);p(c),c===`cycnus`&&(u<1&&p(`cycnus_shield`),u<2&&p(`cycnus_helmet`))}moveCamera(e){let t=this.b,n=this.stage.camera;this.flash=Math.max(0,this.flash-e*1.6),this.shakeAmount=Math.max(0,this.shakeAmount-e*1.9),this.zoom=Math.max(0,this.zoom-e*.75),this.finaleBlend+=((t.phase===`march`?0:1)-this.finaleBlend)*Math.min(1,e*1.6);let r=this.finaleBlend,i=11.3/(2*Math.tan(n.fov/2*(Math.PI/180))*n.aspect),a=Cv(1-this.zoom),o=Y((27-i)/7,0,1),s=Math.max(19.5+4.5*r,i)*(.55+.45*a)*(1+.07*r),c=.88-(.1+.15*o)*r-(1-a)*.3,l=6.6+(1.6+2.2*o)*r-(1-a)*5.5;if(this.hold&&(l-=2.1*o,s+=1.6*o),t.phase===`won`){let e=Cv(Y((this.endClock-1.1)/1.6,0,1));s*=1-.34*e,l-=6.2*e,c-=.26*e}else t.phase===`lost`&&(s*=1-.1*Cv(Y(this.endClock/1.5,0,1)));this.camX+=(t.x*(t.phase===`won`?.6:.16)-this.camX)*Math.min(1,e*4),this.camY+=(t.y-this.camY)*Math.min(1,e*12);let u=this.shakeAmount**2*(this.calm?.15:1),d=this.clock*34,f=(Math.sin(d*1.1)+Math.sin(d*2.3+1))*.24*u,p=(Math.sin(d*1.4+2)+Math.sin(d*2.7))*.24*u;this.look.set(this.camX+f,p,-this.camY-l),n.position.set(this.camX+f,this.look.y+Math.sin(c)*s,this.look.z+Math.cos(c)*s),n.up.set(Math.sin(d)*.012*u,1,0),n.lookAt(this.look);let m=n.aspect>1?20:11.5;this.stage.aimLight(this.camX,-this.camY-10,m,25);let h=s+20;ey(h,h+26),this.ground.follow(this.camY,!0,this.hold?t.y:0)}},ey=(e,t)=>m1.fogRange.value.set(e,t),ty=!0,ny=e=>{ty=e},X=e=>{ty&&`vibrate`in navigator&&navigator.userActivation?.hasBeenActive&&navigator.vibrate(e)},ry={...r0,play:`M24 10c0-7 7-10 13-7l50 38c6 5 6 13 0 18L37 97c-6 3-13 0-13-7z`,pause:`M20 10h22v80H20zM58 10h22v80H58z`,close:`M20 6 50 36 80 6l14 14-30 30 30 30-14 14-30-30-30 30L6 80l30-30L6 20z`,retry:`M50 10a40 40 0 1 0 39 49H72a24 24 0 1 1-4-24L54 49h38V11L79 24A40 40 0 0 0 50 10z`,map:`M6 18 34 6l32 12L94 6v76L66 94 34 82 6 94zM36 22v50l28 11V33z`,next:`M12 12 52 50 12 88zM50 12 90 50 50 88z`,check:`M8 54 24 38l16 16L78 14l15 15-53 56z`,lock:`M26 44V32a24 24 0 0 1 48 0v12h8v48H18V44zM38 44h24V32a12 12 0 0 0-24 0z`,gear:`M42 4h16l3 13 9 4 12-7 11 11-7 12 4 9 13 3v16l-13 3-4 9 7 12-11 11-12-7-9 4-3 13H42l-3-13-9-4-12 7L7 89l7-12-4-9-13-3V49l13-3 4-9-7-12 11-11 12 7 9-4zM50 36a15 15 0 1 0 0 30 15 15 0 0 0 0-30z`,sound:`M6 34h18l26-24v80L24 66H6zM62 30c12 10 12 30 0 40l-6-8c6-6 6-18 0-24zM76 14c22 18 22 54 0 72l-6-9c16-14 16-40 0-54z`,music:`M34 10 90 2v66a15 13 0 1 1-10-12V26l-36 5v48a15 13 0 1 1-10-12z`,buzz:`M32 8h36v84H32zM39 18v58h22V18zM16 26h8v48h-8zM2 36h8v28H2zM76 26h8v48h-8zM90 36h8v28h-8z`,scroll:`M20 6h62c8 0 12 6 12 12v10H78v52c0 8-6 14-14 14H16C8 94 4 88 4 82V72h16zM32 26v8h34v-8zM32 42v8h34v-8zM32 58v8h22v-8z`,star:`M50 3 64 36l34 3-26 23 8 35-30-19-30 19 8-35L2 39l34-3z`,skull:`M50 4C22 4 8 24 8 46c0 14 6 23 15 28v18h13V80h9v12h10V80h9v12h13V74c9-5 15-14 15-28C92 24 78 4 50 4zM31 40a11 11 0 1 1 0 22 11 11 0 0 1 0-22zM69 40a11 11 0 1 1 0 22 11 11 0 0 1 0-22z`,olive:`M48 98C46 70 48 40 62 12l6 3C56 40 54 70 56 98zM44 78C26 80 12 70 8 54c18-2 32 8 36 24zM45 52C28 50 18 38 18 22c16 4 26 14 27 30zM60 66c4-16 16-24 32-24-2 16-14 26-32 24zM62 38c2-14 12-24 28-28 0 16-10 28-28 28z`,crown:`M6 24 28 46 50 10l22 36 22-22-8 60H14z`,ban:`M50 0a50 50 0 1 1 0 100A50 50 0 0 1 50 0zM50 9a41 41 0 0 0-32 67L76 18A41 41 0 0 0 50 9zM82 24 24 82a41 41 0 0 0 58-58z`,hand:`M37 96 17 64c-5-7 5-15 11-9l9 9V17c0-11 15-11 15 0v26c3-5 13-4 14 3 4-4 13-2 13 5 5-3 13 0 13 7v14c0 12-5 19-9 24z`,men:`M50 6a15 15 0 1 1 0 30 15 15 0 0 1 0-30zM22 18a11 11 0 1 1 0 22 11 11 0 0 1 0-22zM78 18a11 11 0 1 1 0 22 11 11 0 0 1 0-22zM28 90V60c0-12 8-20 22-20s22 8 22 20v30zM4 78V58c0-9 6-15 16-15 2 0 4 0 5 1-3 4-5 10-5 16v18zM96 78V58c0-9-6-15-16-15-2 0-4 0-5 1 3 4 5 10 5 16v18z`,club:`M8 80 48 40c-4-14 4-30 20-34 14-3 28 11 25 25-4 16-20 24-34 20L20 92z`,bridge:`M2 34h96v14h-8v38H76V72c0-14-12-24-26-24S24 58 24 72v14H10V48H2zM8 18h8v12H8zM30 18h8v12h-8zM62 18h8v12h-8zM84 18h8v12h-8z`,gate:`M6 6h14v12h10V6h14v12h12V6h14v12h10V6h14v88H66V66c0-10-7-16-16-16s-16 6-16 16v28H6z`,tower:`M18 4h14v12h11V4h14v12h11V4h14v28l-8 8v54H26V40l-8-8zM43 50v22h14V50z`,wave:`M2 62c10-34 36-46 56-32 12 8 12 24 0 28-8 2-14-4-12-10-10 6-8 20 6 22 18 2 26-8 46-8v32H2z`,helmet:`M12 70C2 34 24 4 58 4c14 0 26 5 34 13L80 28C70 20 52 18 40 28 28 38 26 54 28 72zM36 74c-6-24 6-44 28-44 20 0 28 16 28 32l-2 8H76l-4-12-9 2 3 34H48c-2-8-10-14-12-20z`,horse:`M34 96c0-18 12-24 12-38-6 5-14 9-22 9-9 0-15-8-11-16l22-28c2-7 7-12 14-14l3-7 9 7c20 4 30 24 30 48 0 16-2 28-4 39zM42 32a5 5 0 1 0 0 10 5 5 0 0 0 0-10z`,relic_helmet:`M12 70C2 34 24 4 58 4c14 0 26 5 34 13L80 28C70 20 52 18 40 28 28 38 26 54 28 72zM36 74c-6-24 6-44 28-44 20 0 28 16 28 32l-2 8H76l-4-12-9 2 3 34H48c-2-8-10-14-12-20z`,relic_shield:`M50 4a46 46 0 1 1 0 92 46 46 0 0 1 0-92zM50 16a34 34 0 1 0 0 68 34 34 0 0 0 0-68zM50 26a24 24 0 1 1 0 48 24 24 0 0 1 0-48zM50 40a10 10 0 1 0 0 20 10 10 0 0 0 0-20z`,labrys:`M45 2h10v96H45zM42 14C34 10 22 6 10 4c-7 18-7 38 0 56 12-3 24-7 32-12zM58 14c8-4 20-8 32-10 7 18 7 38 0 56-12-3-24-7-32-12z`,elephant:`M32 18C48 8 80 10 90 30c6 12 6 30 6 44v18H78V72c-8 4-20 4-28 0v20H32V66c-7-2-11-6-13-10-1 10 0 18 3 24 2 4 8 3 8-2h7c0 13-16 17-23 6C6 72 5 50 10 38c4-10 12-16 22-20zM25 37a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM46 28c-4 10-3 20 3 27 8-3 13-12 12-23h-5c0 7-3 12-6 15-2-5-2-12 1-18z`,winch:`M50 18a32 32 0 1 1 0 64 32 32 0 0 1 0-64zM50 30a20 20 0 1 0 0 40 20 20 0 0 0 0-40zM50 41a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM45 0h10v17H45zM45 83h10v17H45zM0 45h17v10H0zM83 45h17v10H83zM11 18l7-7 12 12-7 7zM70 77l7-7 12 12-7 7zM18 89l-7-7 12-12 7 7zM77 30l-7-7 12-12 7 7z`,hall:`M50 4 96 28v10H4V28zM12 44h13v36H12zM33 44h13v36H33zM54 44h13v36H54zM75 44h13v36H75zM4 85h92v11H4z`,road:`M38 6h24l34 88H4zM46 14v14h8V14zM45 38v18h10V38zM44 66v20h12V66z`,sun:`M50 27a23 23 0 1 1 0 46 23 23 0 0 1 0-46zM45 1h10v18H45zM45 81h10v18H45zM1 45h18v10H1zM81 45h18v10H81zM12 19l7-7 13 13-7 7zM68 75l7-7 13 13-7 7zM19 88l-7-7 13-13 7 7zM75 32l-7-7 13-13 7 7z`,dice:`M20 8h60a12 12 0 0 1 12 12v60a12 12 0 0 1-12 12H20A12 12 0 0 1 8 80V20A12 12 0 0 1 20 8zM29 21a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM71 21a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM50 42a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM29 63a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM71 63a8 8 0 1 0 0 16 8 8 0 0 0 0-16z`,relic_belt:`M2 34c10 4 17 6 25 7v22c-8-1-15-3-25-7zM98 34c-10 4-17 6-25 7v22c8-1 15-3 25-7zM50 28a24 24 0 1 1 0 48 24 24 0 0 1 0-48zM50 40a12 12 0 1 0 0 24 12 12 0 0 0 0-24zM10 64h8v22h-8zM82 64h8v22h-8z`,relic_armor:`M30 5c2 9 10 13 20 13S68 14 70 5l21 11-7 25-4 2 2 28-6 24H24l-6-24 2-28-4-2L9 16zM28 38c6 7 13 7 19 3v7c-7 4-14 3-19-3zM72 38c-6 7-13 7-19 3v7c7 4 14 3 19-3zM46 56h8v28h-8z`,relic_palladium:`M46 2c9 0 14 6 14 14 0 5-2 9-5 12 9 2 13 8 13 16l4 42H20l4-42c0-8 4-14 13-16-3-3-5-7-5-12 0-8 5-14 14-14zM46 42a13 13 0 1 0 0 26 13 13 0 0 0 0-26zM84 2l6 14h-3v70h-6V16h-3zM12 90h78v8H12z`,persia:`M8 70V28h13v12h10V18h13v14h12V18h13v22h10V28h13v42zM8 78h84v14H8z`,ship:`M3 56h12l5 8h58c8 0 13-6 13-16l8-2c2 24-8 38-24 38H24C13 82 6 72 3 56zM45 6h6v52h-6zM54 10c17 4 27 20 29 40H54zM42 14v36H16c5-18 14-30 26-36zM24 88h8l-6 11h-7zM42 88h8l-6 11h-7zM60 88h8l-6 11h-7z`,pass:`M0 96V8l22 14 10 28v46zM100 96V8L78 22 68 50v46zM37 60h12v13H37zM53 60h11v13H53zM36 77h28v19H36z`,ram:`M4 14h38c8 22 20 36 34 43l22 3v18l-36 3C32 80 6 56 4 14zM24 32a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM2 88h96v8H2z`,spara:`M3 8h28v86H3zM9 18v8h16v-8zM9 35v8h16v-8zM9 52v8h16v-8zM9 69v8h16v-8zM36 8h28v86H36zM42 18v8h16v-8zM42 35v8h16v-8zM42 52v8h16v-8zM42 69v8h16v-8zM69 8h28v86H69zM75 18v8h16v-8zM75 35v8h16v-8zM75 52v8h16v-8zM75 69v8h16v-8z`,relic_miltiades:`M50 4c26 0 38 20 38 44 0 14-4 26-10 36l-16 12-6-34H44l-6 34-16-12c-6-10-10-22-10-36C12 24 24 4 50 4zM20 46c4 10 14 14 24 12-2-10-12-14-24-12zM80 46c-12-2-22 2-24 12 10 2 20-2 24-12z`,relic_lion:`M50 2l12 8 14-2 4 14 14 6-2 15 8 12-10 11v15l-15 3-8 13-17-3-17 3-8-13-15-3V66L0 55l8-12-2-15 14-6 4-14 14 2zM34 38a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM66 38a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM39 58h22L50 70zM32 74c10 7 26 7 36 0v7c-10 7-26 7-36 0z`,relic_throne:`M22 4h56v8H22zM26 14h48v38H26zM34 22v22h32V22zM16 54h68v12H16zM20 68h12v28H18zM68 68h12l2 28H68zM36 72h28v8H36z`,relic_column:`M34 24c20 4 32 8 32 13s-32 7-32 13 32 7 32 13-32 7-32 13l2 10h28l2-10C66 70 34 68 34 63s32-7 32-13-32-7-32-13l6-13zM28 88h44v10H28zM4 6c14-2 26 2 34 14l-6 6C24 16 14 14 4 16zM96 6c-14-2-26 2-34 14l6 6c8-10 18-12 28-10zM45 2h10v20H45z`,relic_mask:`M50 4c28 0 40 18 40 40 0 28-16 52-40 52S10 72 10 44C10 22 22 4 50 4zM22 42c4 10 18 10 22 0-6-6-16-6-22 0zM56 42c4 10 18 10 22 0-6-6-16-6-22 0zM46 46v18h8V46zM32 72c10 8 26 8 36 0-10-4-26-4-36 0z`},Z=(e,t=``)=>`<svg class="i ${t}" viewBox="0 0 100 100" aria-hidden="true"><path fill-rule="evenodd" d="${ry[e]??ry.star}"/></svg>`,iy=(()=>{let e=``;for(let t of[-1,1])for(let n=0;n<8;n++){let r=.42+n*.315,i=50+t*Math.sin(r)*40,a=50+Math.cos(r)*40;for(let n of[-1,1])e+=`<ellipse cx="${i.toFixed(1)}" cy="${a.toFixed(1)}" rx="4.6" ry="10.5" transform="rotate(${(t*(-(r*57.3)+90+n*32)).toFixed(0)} ${i.toFixed(1)} ${a.toFixed(1)}) translate(0 -6)"/>`}return`<svg class="wreath" viewBox="0 0 100 100" aria-hidden="true">${e}</svg>`})(),ay={giant:`club`,bridge:`bridge`,wall:`gate`,duel:`labrys`,herd:`elephant`,wheels:`winch`,ships:`ship`,stand:`pass`,ram:`ram`,spara:`spara`},oy={troy:`horse`,persia:`persia`},sy={men:`men`,relic:`relic_helmet`,unhurt:`club`,trampled:`elephant`,drowned:`wave`,towers:`tower`,swift:`next`,fleet:`ship`,wall:`pass`,rams:`ram`},cy=e=>Math.round(e).toString().replace(/\B(?=(\d{3})+(?!\d))/g,` `),Q=(e,t=``,n=``)=>{let r=document.createElement(e);return r.className=t,r.innerHTML=n,r},ly=class{root=document.getElementById(`ui`);hooks;sound;acts;act;battles;at=0;states=[];map=Q(`div`,`map`);tug;crest;wars=Q(`div`,`wars`);shelf=Q(`div`,`shelf`);nodes=[];card=null;room=Q(`div`,`hall`);pins=[];note=null;leg;hud=Q(`div`,`hud`);roadBar;trail;road;end;points;times;gifts;hint;flash=Q(`div`,`flash`);hurt=Q(`div`,`hurt`);veil=null;iris=Q(`div`,`iris`);loading;seen={score:-1,times:0,share:-1,trail:1,gifts:``,foe:!1};timers=[];counting=null;tier=0;constructor(e,t,n){this.acts=e,this.act=e[0],this.battles=this.act.battles,this.sound=t,this.hooks=n,this.loading=this.root.querySelector(`.loading`),this.map.hidden=this.hud.hidden=this.room.hidden=!0,this.root.prepend(this.hurt,this.flash,this.map,this.room,this.hud),this.root.append(this.iris),this.buildMap(),this.buildHud(),this.words()}button(e,t,n,r){let i=Q(`button`,e,t);return i.type=`button`,i.setAttribute(`aria-label`,n),i.addEventListener(`click`,e=>{e.stopPropagation(),this.sound.wake(),this.sound.tap(),r()}),i}later(e,t){this.timers.push(window.setTimeout(t,e))}get war(){return ge().wars[this.act.id]}words(){document.documentElement.lang=_.lang}loaded(e){let t=this.loading?.querySelector(`.bar > i`);t&&(t.style.transform=`scaleX(${e})`)}ready(){this.loading?.classList.add(`gone`);let e=this.loading;this.loading=null,window.setTimeout(()=>e?.remove(),550)}async wipe(e){let t=this.iris;t.classList.add(`on`),t.offsetWidth,t.classList.toggle(`shut`,e),await new Promise(e=>window.setTimeout(e,440)),e||t.classList.remove(`on`)}buildMap(){let e=Q(`div`,`sides`,`<div class="crest blue">${Z(`helmet`)}</div><div class="bar tug"><i></i></div><div class="crest redd"></div>`);this.tug=e.querySelector(`i`),this.crest=e.querySelector(`.redd`),this.map.append(e,this.wars,this.shelf)}turnTo(e){this.at=e,this.act=this.acts[e],this.battles=this.act.battles,this.crest.innerHTML=Z(oy[this.act.id]),this.tier=0,this.nodes.forEach(e=>e.remove()),this.nodes=this.battles.map((e,t)=>{let n=this.button(`node`,`<div class="tag"></div>`,``,()=>this.hooks.pick(t));return this.map.append(n),n})}showMap(e,t,n,r){e===this.at&&this.nodes.length||this.turnTo(e),this.states=r,this.map.hidden=!1,this.hud.hidden=this.room.hidden=!0,this.closePanel();let i=ge(),a=n.filter(e=>e===`won`).length;this.tug.style.transform=`scaleX(${t[a]})`;let o=n.indexOf(`open`);this.nodes.forEach((e,t)=>{let r=n[t],a=this.battles[t],s=a&&v(a.id),c=e.querySelector(`.tag`);c.innerHTML=r===`won`?this.stars(s.stars)+`<span class="num">${cy(s.best)}</span>`:r===`open`?``:`<span class="lock">${Z(`lock`)}</span>`,e.querySelector(`.arrow`)?.remove(),t===o&&e.append(Q(`span`,`arrow`,Z(`play`))),e.setAttribute(`aria-label`,`${i.stories[a.id].name}${r===`shut`?`. ${i.locked}`:r===`won`?`. ${i.best} ${s.best}`:``}`)}),this.wars.hidden=r.length<2,this.wars.replaceChildren(...r.map((t,n)=>{let r=this.acts[n].battles.length,a=this.button(`seal ${n===e?`on`:``} ${t.open?``:`shut`} ${t.fresh&&n!==e?`fresh`:``}`,`${Z(oy[t.id])}<b style="--won: ${t.won/r}"></b>${t.open?``:Z(`lock`,`lock`)}`,`${i.wars[t.id].name}: ${t.won}/${r}`,()=>this.hooks.war(n));return a.setAttribute(`aria-pressed`,String(n===e)),a}));let s=this.battles.filter(e=>this.has(e)).length;this.shelf.innerHTML=``;let c=this.button(`key gold`,`${Z(`hall`)}<span class="chip">${s}/${this.battles.length}</span>`,`${i.hall}: ${s}/${this.battles.length}`,()=>this.hooks.hall(!0)),l=r.some(e=>e.won),u=this.button(`key go wide${l?``:` off`}`,l?Z(`road`):`${Z(`road`)}<span class="chip">${Z(`lock`)}</span>`,i.march,()=>{l?this.marchCard():(u.classList.remove(`no`),u.offsetWidth,u.classList.add(`no`))});this.shelf.append(c,u,this.button(`key`,Z(`gear`),i.settings,()=>this.settings())),this.map.querySelector(`.ending`)?.remove(),a===n.length&&this.map.append(this.button(`ending`,Z(`crown`),this.war.ending,()=>this.ending()))}has(e){return v(e.id).medals[e.medals.findIndex(e=>e.is===`relic`)]}ending(){let e=ge(),t=this.panel(`story`,this.war.ending);t.append(Q(`div`,``,`<h2>${this.war.ending}</h2>`),Q(`div`,`versus`,`<div><div class="crest blue">${Z(`helmet`)}${Z(`crown`,`won`)}</div>${e.greeks}</div><div><div class="crest redd">${Z(oy[this.act.id])}</div>${this.war.foe}</div>`),...this.war.endingText.map(e=>Q(`p`,``,e)));let n=this.states[this.at+1];t.append(n?.open?this.button(`key go big`,Z(`next`),e.wars[n.id].name,()=>{this.closePanel(),this.hooks.war(this.at+1)}):this.button(`key go`,Z(`check`),e.close,()=>this.closePanel())),t.scrollTop=0}marchCard(){this.closeCard();let e=ge(),t=this.card=Q(`section`,`sheet card march`);t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-label`,e.march),t.append(Q(`div`,``,`<h2>${e.march}</h2>`));let n=_.march,r=(n,r,i,a,o)=>{let s=this.button(`way ${o}`,`<i>${Z(n)}</i><div><em>${r}</em><div class="line">${i.best?`<span>${Z(`gate`)}${i.legs}</span><span>${Z(`crown`)}${cy(i.best)}</span>`:`<span>${Z(`gate`)}0</span>`}</div></div>${Z(`play`,`go`)}`,`${r}. ${e.legs(i.legs)}`,()=>this.hooks.march(a));return t.append(s),s},i=_.trek,a=i&&i.done.length?r(i.daily?`sun`:`dice`,e.goOn,{best:i.carry?.score??0,legs:i.done.length},`on`,`on`):null,o=r(`sun`,e.daily,n.today,`daily`,`sun`);r(`dice`,e.free,n.free,`free`,`dice`);let s=this.button(`key small dim`,Z(`close`),e.close,()=>this.hooks.pick(-1));s.style.right=`16px`,t.append(s),this.map.append(t),this.shelf.hidden=!0,(a??o).focus({preventScroll:!0})}marchResult(e){let t=ge(),n=this.panel(`result wait`,t.march);n.append(Q(`div`,`who ${e.done.length?`blue`:`redd`}`,(e.isBest?iy:``)+Z(e.daily?`sun`:`dice`)));let r=[...e.done,e.fell].map((t,n)=>{let r=se.find(e=>e.id===t);return`<span class="${n<e.done.length?`on`:`fell`}">${Z(ay[r.finale])}</span>`}),i=Q(`div`,`legs`,r.join(``));i.setAttribute(`role`,`img`),i.setAttribute(`aria-label`,t.legs(e.done.length));let a=Q(`div`,`score`,`<span>0</span>`),o=Q(`div`,`row`);n.append(i,a),!e.isBest&&e.best&&n.append(Q(`div`,`was`,Z(`crown`)+cy(e.best))),n.append(o),o.append(this.button(`key`,Z(`map`),t.map,()=>this.hooks.toMap()),this.button(`key go big`,Z(`retry`),t.retry,()=>this.hooks.retry())),this.counting={to:e.score,t:0,at:a.firstElementChild},this.later(1e3,()=>n.classList.remove(`wait`)),[...i.children].forEach((e,t)=>this.later(700+t*130,()=>{e.classList.add(`in`),this.sound.star(Math.min(5,t*.5))})),e.isBest&&e.score&&this.later(950+r.length*130,()=>{a.append(Q(`span`,``,Z(`crown`))),this.sound.star(3)})}showHall(){let e=ge();this.closeCard(),this.closePanel(),this.map.hidden=this.hud.hidden=!0,this.room.hidden=!1,this.room.innerHTML=``,this.note=null;let t=this.battles.filter(e=>this.has(e)).length;this.pins=this.battles.map((t,n)=>{let r=this.button(`pin`,``,this.has(t)?e.relics[t.relic].name:e.missing,()=>this.hooks.look(n));return this.room.append(r),r}),this.room.append(this.button(`key`,Z(`map`),e.map,()=>this.hooks.hall(!1)),Q(`div`,`found num`,`${t}/${this.battles.length}`))}pinRelic(e,t,n){this.pins[e]&&(this.pins[e].style.transform=`translate(${t.toFixed(1)}px, ${n.toFixed(1)}px)`)}about(e){if(this.note?.remove(),this.note=null,this.pins.forEach(t=>t.style.visibility=e<0?``:`hidden`),e<0)return;let t=ge(),n=this.battles[e],r=v(n.id),i=this.has(n),a=this.note=Q(`section`,`sheet card`),o=Q(`div`,`said`,i?``:t.missing);a.append(Q(`div`,``,`<h2>${i?t.relics[n.relic].name:t.stories[n.id].name}</h2>`)),i&&a.append(Q(`p`,``,t.relics[n.relic].note));let s=Q(`div`,`medals`);n.medals.forEach((e,i)=>s.append(this.button(``,this.medal(n,i,r.medals[i]),t.medal(e,n.giant),()=>o.textContent=t.medal(e,n.giant)))),a.append(s,o);let c=this.button(`key small dim`,Z(`close`),t.close,()=>this.hooks.look(-1));c.style.right=`16px`,a.append(c),this.room.append(a)}pin(e,t,n){this.nodes[e].style.transform=`translate(${t.toFixed(1)}px, ${n.toFixed(1)}px)`}refuse(e){let t=this.nodes[e];t.classList.remove(`no`),t.offsetWidth,t.classList.add(`no`)}stars(e){return`<div class="stars" role="img" aria-label="${e}/3">${[0,1,2].map(t=>Z(`star`,t<e?`on`:``)).join(``)}</div>`}medal(e,t,n,r=``){let i=e.medals[t],a=i.is===`relic`?e.relic:i.is===`unhurt`?ay[e.finale]:sy[i.is],o=`n`in i?`<b>${i.n}</b>`:``;return`<div class="medal ${n?`on`:``} ${r}">${Z(a)}${o}${i.is===`unhurt`?Z(`ban`,`no`):``}${n?Z(`check`,`ok`):``}</div>`}openCard(e){this.closeCard();let t=ge(),n=this.battles[e],r=v(n.id),i=this.card=Q(`section`,`sheet card`);i.setAttribute(`role`,`dialog`),i.setAttribute(`aria-label`,t.stories[n.id].name);let a=Math.min(5,r.tier+1);this.tier=Math.min(this.tier,a),r.wins&&this.tier===0&&(this.tier=Math.min(a,Math.max(0,r.tier))),i.append(Q(`div`,``,`<h2>${t.stories[n.id].name}</h2>${r.wins?this.stars(r.stars):``}`)),r.best&&i.append(Q(`div`,`best`,Z(`crown`)+cy(r.best)));let o=Q(`div`,`said`),s=Q(`div`,`medals`);if(n.medals.forEach((e,i)=>{let a=this.button(``,this.medal(n,i,r.medals[i]),t.medal(e,n.giant),()=>o.textContent=t.medal(e,n.giant));s.append(a)}),i.append(s,o),r.wins){let e=Q(`div`,`skulls`);e.setAttribute(`role`,`group`),e.setAttribute(`aria-label`,t.tier);let n=()=>[...e.children].forEach((e,t)=>{e.className=`${t<=this.tier&&(t>0||this.tier===0)?`on`:``} ${t===0?`calm`:``} ${t>a?`off`:``}`,e.setAttribute(`aria-pressed`,String(t===this.tier))});for(let r=0;r<6;r++)e.append(this.button(``,Z(r>a?`lock`:r?`skull`:`olive`),`${t.tier} ${r+1}`,()=>{r>a||(this.tier=r,o.textContent=r?`×${1+r*.25}`:`×1`,n())}));n(),i.append(e)}let c=this.button(`key go big`,Z(`play`),t.play,()=>this.hooks.play(e,this.tier));i.append(Q(`div`,`row`)),i.lastElementChild.append(c);let l=this.button(`key small gold`,Z(`scroll`),t.story,()=>this.story(e));l.style.left=`16px`;let u=this.button(`key small dim`,Z(`close`),t.close,()=>this.hooks.pick(-1));u.style.right=`16px`,i.append(l,u),this.map.append(i),this.nodes.forEach(e=>e.style.visibility=`hidden`),this.shelf.hidden=!0,c.focus({preventScroll:!0})}closeCard(){this.card?.remove(),this.card=null,this.nodes.forEach(e=>e.style.visibility=``),this.shelf.hidden=!1}story(e){let t=ge(),n=t.stories[this.battles[e].id],r=Z(`crown`,`won`),i=this.panel(`story`,n.name);i.append(Q(`div`,``,`<h2>${n.name}</h2>`),Q(`div`,`when`,n.when),Q(`div`,`versus`,`<div><div class="crest blue">${Z(`helmet`)}${n.winner===`greeks`?r:``}</div>${t.greeks}</div><div><div class="crest redd">${Z(oy[this.act.id])}${n.winner===`foe`?r:``}</div>${this.war.foe}</div>`),Q(`p`,``,`<b>${t.legend}</b>${n.legend}`),Q(`p`,``,`<b>${t.real}</b>${n.real}`),Q(`p`,``,`<b>${t.ours}</b>${n.ours}`),this.button(`key go`,Z(`check`),t.close,()=>this.closePanel())),i.scrollTop=0}panel(e,t){this.closePanel();let n=this.veil=Q(`div`,`veil`),r=Q(`section`,`sheet panel ${e}`);return r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-modal`,`true`),r.setAttribute(`aria-label`,t),r.tabIndex=-1,n.append(r),this.root.insertBefore(n,this.iris),r.focus({preventScroll:!0}),r}closePanel(){this.timers.forEach(clearTimeout),this.timers=[],this.counting=null,this.veil?.remove(),this.veil=null}get open(){return!!this.card}get blocked(){return!!this.veil}toggles(){let e=ge(),t=Q(`div`,`toggles`);for(let[n,r]of[[`sound`,e.sound],[`music`,e.music],[`buzz`,e.buzz]]){let e=this.button(`key ${_[n]?``:`dim`}`,Z(n),r,()=>{_[n]=!_[n],e.classList.toggle(`dim`,!_[n]),e.setAttribute(`aria-pressed`,String(_[n])),y(),this.hooks.settings()});e.setAttribute(`aria-pressed`,String(_[n])),(n!==`buzz`||`vibrate`in navigator)&&t.append(e)}return t}settings(){let e=ge(),t=this.panel(``,e.settings),n=this.toggles();n.append(this.button(`key gold lang`,_.lang.toUpperCase(),e.language,()=>{_.lang=_.lang===`es`?`en`:`es`,y(),this.words(),this.hooks.settings(),this.hooks.toMap(),this.settings()})),t.append(n,this.button(`key go`,Z(`check`),e.close,()=>this.closePanel()))}pausePanel(){let e=ge(),t=this.panel(``,e.pause),n=Q(`div`,`row`),r=this.button(`key go big`,Z(`play`),e.resume,()=>this.hooks.pause(!1));n.append(this.button(`key`,Z(`map`),e.map,()=>this.hooks.toMap()),r,this.button(`key gold`,Z(`retry`),e.retry,()=>this.hooks.retry())),t.append(n,this.toggles()),r.focus({preventScroll:!0})}result(e,t){let n=ge(),r=this.panel(`result wait`,t.won?n.greeks:this.war.foe);r.append(Q(`div`,`who ${t.won?`blue`:`redd`}`,(t.won?iy:``)+Z(t.won?`helmet`:oy[this.act.id])));let i=Q(`div`,`stars`);i.innerHTML=[0,1,2].map(()=>Z(`star`)).join(``);let a=Q(`div`,`score`,`<span>0</span>`),o=Q(`div`,`medals`,e.medals.map((n,r)=>this.medal(e,r,t.medals[r]&&!t.newMedals[r])).join(``)),s=Q(`div`,`row`);r.append(i,a,o,s),s.append(this.button(`key`,Z(`map`),n.map,()=>this.hooks.toMap()));let c=this.button(`key ${t.won&&t.canNext?`gold`:`go big`}`,Z(`retry`),n.retry,()=>this.hooks.retry());s.append(c),t.won&&t.canNext&&s.append(this.button(`key go big`,Z(`next`),n.next,()=>this.hooks.next())),this.counting={to:t.score,t:0,at:a.firstElementChild},this.later(1e3,()=>r.classList.remove(`wait`));for(let e=0;e<t.stars;e++)this.later(900+e*330,()=>{i.children[e].classList.add(`on`),this.sound.star(e)});let l=1100+t.stars*330;t.isBest&&t.score&&(this.later(l,()=>{a.append(Q(`span`,``,Z(`crown`))),this.sound.star(3)}),l+=300),t.newMedals.forEach((t,n)=>{t&&(this.later(l,()=>{o.children[n].outerHTML=this.medal(e,n,!0,`new`),this.sound.relic()}),l+=420)})}buildHud(){let e=ge();this.hud.innerHTML=`<div class="road"><div class="leg"></div><div class="bar"><u></u><i></i></div><div class="end"></div></div><div class="points"><span class="num"></span><span class="num times"></span></div><div class="gifts"></div><div class="hint">${Z(`hand`)}</div>`;let t=e=>this.hud.querySelector(e);this.road=t(`.road`),this.roadBar=t(`.road i`),this.trail=t(`.road u`),this.end=t(`.end`),this.leg=t(`.leg`),this.points=t(`.points .num`),this.times=t(`.times`),this.gifts=t(`.gifts`),this.hint=t(`.hint`),this.hud.append(this.button(`key`,Z(`pause`),e.pause,()=>this.hooks.pause(!0)))}showHud(e,t,n=-1){this.closeCard(),this.closePanel(),this.map.hidden=this.room.hidden=!0,this.hud.hidden=!1,this.leg.hidden=n<0,this.leg.textContent=String(n+1),this.end.innerHTML=Z(ay[e.level.finale]),this.gifts.innerHTML=``,this.times.textContent=``,this.road.classList.remove(`foe`),this.seen={score:-1,times:1,share:-1,trail:1,gifts:``,foe:!1},this.hint.classList.toggle(`on`,t)}hintDone(){this.hint.classList.remove(`on`)}battle(e,t,n,r){let i=this.seen,a=e.phase!==`march`&&(e.finaleTime>0||e.phase===`finale`);e.time>9&&this.hintDone(),this.road.classList.toggle(`done`,e.phase===`won`||e.phase===`lost`),a!==i.foe&&(i.foe=a,this.road.classList.toggle(`foe`,a),i.share=-1);let o=e.y/e.arena;a&&(o=e.finaleLeft,i.trail+=(o-i.trail)*Math.min(1,t*2.5),this.trail.style.transform=`scaleX(${i.trail.toFixed(3)})`),Math.abs(o-i.share)>.002&&(i.share=o,this.roadBar.style.transform=`scaleX(${o.toFixed(3)})`);let s=Math.round((e.before+e.score)/10)*10;s!==i.score&&(i.score=s,this.points.textContent=cy(s)),e.multiplier!==i.times&&(e.multiplier>i.times&&(this.times.classList.remove(`pop`),this.times.offsetWidth,this.times.classList.add(`pop`)),i.times=e.multiplier,this.times.textContent=e.multiplier>1?`×${e.multiplier}`:``);let c=Object.keys(e.gods).join();if(c!==i.gifts){i.gifts=c;for(let t of Object.keys(e.gods).slice(this.gifts.children.length)){let e=Q(`span`,``,Z(t));e.style.setProperty(`--god`,`rgb(${lv[t].map(e=>Math.round(e*255)).join()})`),this.gifts.append(e)}}this.flash.style.opacity=n>.01?Math.min(.75,n).toFixed(2):`0`,this.hurt.style.opacity=r>.05?Math.min(.9,r).toFixed(2):`0`}calm(){this.flash.style.opacity=this.hurt.style.opacity=`0`}tick(e){let t=this.counting;if(!t)return;t.t=Math.min(1,t.t+e/.85);let n=1-(1-t.t)**3;t.at.textContent=cy(t.to*n),t.t<1?this.sound.count(n):this.counting=null}},uy=e=>e*e*(3-2*e),$=(e,t=0)=>Math.sin((e+t)*Math.PI*2);function dy(e,t){let n=[],r={};for(let[,e]of t)for(let t of Object.keys(e))r[+t]??=e[+t];for(let[e,i,a]of t)r={...r,...i},n.push([e,r,a??`ease`]);return{frames:e,at(e){let t=0;for(;t<n.length-2&&e>=n[t+1][0];)t++;let[r,i]=n[t],[a,o,s]=n[Math.min(t+1,n.length-1)],c=a>r?Math.min(1,Math.max(0,(e-r)/(a-r))):1,l=s===`snap`?c*c:uy(c),u={};for(let e of Object.keys(o)){let t=i[+e],n=o[+e];u[+e]=[t[0]+(n[0]-t[0])*l,t[1]+(n[1]-t[1])*l,t[2]+(n[2]-t[2])*l]}return u}}}var fy=(e,t)=>({frames:e.frames,at(n){let r=e.at(n);return t(n,r),r}}),py=(e,t)=>({frames:20,at:n=>({0:[0,$(n)*.14,0],1:[$(n)*e+.18,0,0],3:[-$(n)*e+.18,0,0],2:[-t*(.35+.65*Math.max(0,$(n,.32))),0,0],4:[-t*(.35+.65*Math.max(0,$(n,-.18))),0,0]})}),my=(e,t)=>{t[11]=[-.42+$(e*2)*.09,0,$(e)*.05]},hy=[0,0,0],gy={stand:{frames:1,at:()=>({1:[.16,0,-.1],3:[-.12,0,.1],2:[-.2,0,0],4:[-.08,0,0]})},run:py(.95,1.35),walk:py(.55,.7),dash:py(1.25,1.7),sprawl:{frames:10,at:e=>({1:[.9+$(e)*.5,0,-.35],3:[-.4-$(e)*.5,0,.4],2:[-1.1,0,0],4:[-.7,0,0]})},hop:{frames:12,at:e=>({1:[.5*Math.abs($(e/2)),0,-.1],3:[.5*Math.abs($(e/2)),0,.1],2:[-.9*Math.abs($(e/2)),0,0],4:[-.9*Math.abs($(e/2)),0,0]})}},_y={sling:fy(dy(30,[[0,{5:[-.28,.35,0],6:[.12,-.2,0],9:[1.75,-.3,.1],10:[.1,0,0],7:[-.4,0,-.5],8:[.7,0,0]}],[.2,{5:[-.3,.5,0],9:[.7,-.5,0],10:[.4,0,0]}],[.45,{5:[.05,-.35,0],6:[0,.3,0],9:[2.75,0,.3],10:[.2,0,0],7:[1.2,.2,-.3],8:[.3,0,0]}],[.86,{5:[.1,-.5,0],9:[3.1,0,.35]}],[1,{5:[-.28,.35,0],6:[.12,-.2,0],9:[1.75,-.3,.1],10:[.1,0,0],7:[-.4,0,-.5],8:[.7,0,0]},`snap`]]),(e,t)=>{my(e,t);let n=uy(Math.min(1,Math.max(0,(e-.25)/.2)))*(1-uy(Math.max(0,(e-.88)/.12)));t[12]=[1.2*(1-n),-e*Math.PI*6,1.45*n]}),javelin:fy(dy(28,[[0,{5:[-.45,.45,0],6:[.25,-.3,0],9:[1.5,-.2,0],10:[0,0,0],7:[-.6,0,-.3],8:[.6,0,0],12:[-.5,0,0]}],[.18,{5:[-.5,.55,0],9:[.5,-.3,0],12:[-1.2,0,0]}],[.45,{5:[0,-.1,0],6:[0,.1,0],9:[.2,0,.4],10:[1.8,0,0],7:[.6,0,-.2],12:[.2,0,0]}],[.82,{5:[.22,-.75,0],6:[-.05,.6,0],9:[3.6,0,.55],10:[.9,0,0],7:[1.7,.3,0],8:[0,0,0],12:[.12,0,0]}],[1,{5:[-.45,.45,0],6:[.25,-.3,0],9:[1.5,-.2,0],10:[0,0,0],7:[-.6,0,-.3],8:[.6,0,0],12:[-.5,0,0]},`snap`]]),my),bow:fy(dy(24,[[0,{5:[-.05,-.7,0],6:[0,.65,0],7:[1.62,.55,0],8:[0,0,0],9:[1.3,-1.2,.5],10:[2.2,0,0],13:[.12,0,0]}],[.1,{7:[1.72,.6,0],9:[1.1,-1.7,.5],13:[.5,0,0],5:[.05,-.75,0]}],[.38,{5:[0,-.3,0],6:[0,.3,0],7:[1.35,.25,0],9:[2.6,0,.3],10:[2.3,0,0],13:[.15,0,0]}],[.6,{5:[-.05,-.35,0],7:[1.55,.3,0],9:[1.5,.35,0],10:[.5,0,0]}],[.95,{5:[-.05,-.7,0],6:[0,.65,0],7:[1.6,.55,0],9:[1.35,-1.1,.5],10:[2.1,0,0],13:[.05,0,0]}],[1,{13:[.12,0,0]}]]),my),march:{frames:20,at:e=>({5:[-.24,$(e)*.16,0],6:[.16,-$(e)*.12,0],7:[.55+$(e)*.1,.35,-.1],8:[.7,0,0],9:[.2+$(e)*.25,0,.35],10:[1.1,0,0],12:[.08+$(e*2)*.06,.08,0]})},hold:{frames:20,at:e=>({5:[-.12,.1+$(e)*.08,0],6:[.05,0,0],7:[.25+$(e)*.06,.1,0],8:[-.1,0,0],9:[1.5,0,.5],10:[1.5,0,0],12:[.05,0,0]})},blades:{frames:20,at:e=>({5:[-.5,$(e)*.3,0],6:[.42,-$(e)*.25,0],7:[-1+$(e,.5)*.5,0,-.55],8:[.5,0,0],9:[-1+$(e)*.5,0,.55],10:[.5,0,0],12:[.6,2.6,0],13:[.6,-2.6,0]})},cheer:{frames:24,at:e=>({5:[.12,$(e)*.2,0],6:[.25,0,$(e)*.1],7:[2.7+$(e*2)*.3,0,-.35],8:[.3,0,0],9:[2.9+$(e*2,.2)*.35,0,.35],10:[.25,0,0],11:[-.1+$(e)*.05,0,0],12:[1.2+$(e*2)*.3,0,0],13:[.2,0,.3]})},rest:{frames:24,at:e=>({5:[.02+$(e)*.02,0,0],6:[$(e,.2)*.04,.1*$(e),0],7:[.5,.2,-.12],8:[.6+$(e)*.03,0,0],9:[.35,0,.18],10:[1.1,0,0],11:[-.08+$(e)*.03,0,0],12:[1.45,0,0],13:[0,0,0]})},flail:{frames:10,at:e=>({5:[.35,$(e)*.4,0],6:[.4,$(e)*.4,0],7:[2+$(e)*1,0,-.9],8:[.6,0,0],9:[2-$(e),0,.9],10:[.6,0,0],11:[-.9,0,0],12:[1.5+$(e),$(e),1],13:[-1.5+$(e),$(e),-1]})},loom:{frames:30,at:e=>({5:[-.2+$(e*2)*.03,$(e)*.18,0],6:[.1,-$(e)*.14,0],7:[.75-$(e)*.12,.3,-.12],8:[.75,0,0],9:[.1+$(e)*.35,0,.35],10:[.9,0,0],11:[-.2+$(e*2)*.05,0,0],12:[1+$(e)*.15,.2,-.2],13:[.1,0,0]})},slam:dy(48,[[0,{0:hy,5:[-.2,0,0],6:[.1,0,0],7:[.75,.3,-.12],8:[.75,0,0],9:[.1,0,.35],10:[.9,0,0],12:[1,.2,-.2],11:[-.2,0,0]}],[.4,{5:[.42,-.35,0],6:[-.2,.25,0],7:[1.9,.3,0],8:[.3,0,0],9:[3.5,0,.3],10:[.7,0,0],12:[2.4,0,0],11:[.1,0,0]}],[.5,{5:[.46,-.38,0],9:[3.6,0,.3],12:[2.5,0,0]}],[.6,{5:[-1,.25,0],6:[.5,0,0],7:[-.3,0,-.6],8:[.8,0,0],9:[1.7,-.2,0],10:[.05,0,0],12:[-.55,0,0],11:[-1.1,0,0]},`snap`],[.76,{5:[-.94,.25,0],11:[-.3,0,0]}],[1,{5:[-.2,0,0],6:[.1,0,0],7:[.75,.3,-.12],8:[.75,0,0],9:[.1,0,.35],10:[.9,0,0],12:[1,.2,-.2],11:[-.2,0,0]}]]),hurl:dy(44,[[0,{5:[-.2,0,0],6:[.1,0,0],7:[.75,.3,-.12],8:[.75,0,0],9:[.1,0,.35],10:[.9,0,0],12:[1,.2,-.2],13:hy,11:[-.2,0,0]}],[.38,{5:[.35,.7,0],6:[-.1,-.5,0],7:[3.4,0,-.3],8:[.8,0,0],9:[1,0,.6],10:[.6,0,0]}],[.55,{5:[-.55,-.6,0],6:[.3,.4,0],7:[1.5,.2,0],8:[.05,0,0],9:[-.4,0,.6]},`snap`],[.7,{5:[-.6,-.65,0],7:[.9,.3,0]}],[1,{5:[-.2,0,0],6:[.1,0,0],7:[.75,.3,-.12],8:[.75,0,0],9:[.1,0,.35],10:[.9,0,0],11:[-.2,0,0]}]]),roar:fy(dy(40,[[0,{5:[-.2,0,0],6:[.1,0,0],7:[.75,.3,-.12],8:[.75,0,0],9:[.1,0,.35],10:[.9,0,0],12:[1,.2,-.2],11:[-.2,0,0]}],[.3,{5:[.4,0,0],6:[.55,0,0],7:[.6,0,-1.5],8:[1.2,0,0],9:[.6,0,1.5],10:[1.2,0,0],12:[1.4,0,-.6]}],[.72,{5:[.42,0,0],6:[.6,0,0]}],[1,{5:[-.2,0,0],6:[.1,0,0],7:[.75,.3,-.12],8:[.75,0,0],9:[.1,0,.35],10:[.9,0,0],12:[1,.2,-.2]}]]),(e,t)=>{let n=+(e>.28&&e<.75);t[6]=[t[6][0],Math.sin(e*90)*.07*n,0]}),reel:dy(26,[[0,{5:[-.2,0,0],6:[.1,0,0],7:[.75,.3,-.12],8:[.75,0,0],9:[.1,0,.35],10:[.9,0,0],12:[1,.2,-.2]}],[.25,{5:[.65,.4,.1],6:[.6,.3,0],7:[1.6,0,-1.3],8:[.4,0,0],9:[1.4,0,1.4],10:[.3,0,0],12:[1.8,.6,0]},`snap`],[.6,{5:[.5,.3,.05]}],[1,{5:[-.2,0,0],6:[.1,0,0],7:[.75,.3,-.12],8:[.75,0,0],9:[.1,0,.35],10:[.9,0,0],12:[1,.2,-.2]}]]),surge:dy(48,[[0,{5:[-.1,0,0],6:[.05,0,0],7:[.6,0,-.5],8:[.6,0,0],9:[.6,0,.5],10:[.6,0,0]}],[.42,{5:[.45,0,0],6:[.15,0,0],7:[3.2,0,-.45],8:[.5,0,0],9:[3.2,0,.45],10:[.5,0,0]}],[.6,{5:[-.75,0,0],6:[.5,0,0],7:[1.2,0,-.2],8:[.1,0,0],9:[1.2,0,.2],10:[.1,0,0]},`snap`],[.78,{}],[1,{5:[-.1,0,0],6:[.05,0,0],7:[.6,0,-.5],8:[.6,0,0],9:[.6,0,.5],10:[.6,0,0]}]]),thrust:dy(44,[[0,{5:[-.15,0,0],6:[.05,0,0],7:[.7,.35,-.1],8:[.8,0,0],9:[.4,0,.35],10:[1,0,0],12:[.35,0,0],11:[-.2,0,0]}],[.4,{5:[.2,-.75,0],6:[0,.6,0],7:[1.2,.5,0],9:[2.7,-.3,.6],10:[1.7,0,0],12:[-.22,0,0],11:[0,0,0]}],[.52,{5:[.24,-.8,0]}],[.62,{5:[-.75,.55,0],6:[.4,-.4,0],7:[-.2,0,-.6],8:[.6,0,0],9:[1.75,0,0],10:[0,0,0],12:[-.36,0,0],11:[-.9,0,0]},`snap`],[.76,{}],[1,{5:[-.15,0,0],6:[.05,0,0],7:[.7,.35,-.1],8:[.8,0,0],9:[.4,0,.35],10:[1,0,0],12:[.35,0,0],11:[-.2,0,0]}]]),paddle:{frames:20,at:e=>({5:[-.2+$(e)*.22,$(e,.25)*.25,0],6:[.1,0,0],7:[1+$(e)*.5,.3,0],8:[.5+$(e,.2)*.3,0,0],9:[1+$(e)*.5,-.1,.25],10:[.5+$(e,.2)*.3,0,0],12:[.9+$(e)*.5,0,.3],13:[.9+$(e)*.5,0,-.3]})},aim:dy(40,[[0,{5:[0,-.3,0],6:[-.1,.25,0],7:[.9,.2,-.2],8:[.3,0,0],9:[.4,0,.3],10:[.8,0,0],13:hy,11:[-.1,0,0]}],[.25,{5:[-.1,-.4,0],7:[1.4,.4,0],8:[0,0,0],9:[1.4,.4,0],10:[.4,0,0],13:[-.25,0,0]}],[.58,{5:[-.15,-.85,0],6:[-.1,.8,0],7:[1.35,.7,0],9:[1.3,-1.2,.5],10:[2.1,0,0],13:[-.3,0,0]}],[.66,{9:[1.1,-1.8,.5],13:[.2,0,0],5:[0,-.9,0]},`snap`],[1,{5:[0,-.3,0],6:[-.1,.25,0],7:[.9,.2,-.2],8:[.3,0,0],9:[.4,0,.3],10:[.8,0,0],13:hy,11:[-.1,0,0]}]])},vy={gallop:{frames:20,at:e=>({0:[$(e)*.045,0,0],1:[$(e)*.85,0,0],2:[$(e,.16)*.85,0,0],3:[-$(e,.08)*.8,0,0],4:[-$(e,.22)*.8,0,0],5:[-e*Math.PI*2,0,0],6:[-.18+$(e,.3)*.08,0,0],7:[$(e,.4)*.14,0,0]})}},yy=(e,t,n={})=>{let r=(n,r)=>r*$(e,n)*t,i=(n,r)=>-1.25*Math.max(0,r*$(e,n+.25))*Math.min(1,t);return{0:[$(e)*.075,0,0],1:[r(0,1),0,0],2:[r(.12,1),0,0],3:[r(.06,-1),0,0],4:[r(.2,-1),0,0],14:[i(0,1),0,0],15:[i(.12,1),0,0],16:[i(.06,-1)*.9,0,0],17:[i(.2,-1)*.9,0,0],5:[-.12+$(e,.45)*.13,0,0],11:[-.75+$(e*2)*.12,$(e)*.15,0],12:[-.6+$(e*2,.2)*.12,0,$(e)*.06],...n}},by={0:hy,1:hy,2:hy,3:hy,4:hy,5:hy,6:hy,7:hy,8:[.5,0,.35],9:[1.1,0,0],10:[.35,0,-.1],11:[-.1,0,0],12:[-.1,0,0],13:[.9,.1,-.1],14:hy,15:hy,16:hy,17:hy},xy={gallop:{frames:20,at:e=>yy(e,.95,{6:[-.3-$(e)*.05,.12,0],7:[.24,-.1,0],8:[.15+$(e)*.12,0,.35],9:[1.2,0,0],10:[.5,.2,0],13:[-.04+$(e)*.05,.05,0]})},hunt:{frames:20,at:e=>yy(e,1.05,{6:[-.22-$(e)*.05,-.2,0],7:[.2,.18,0],8:[2.6+$(e)*.14,0,.45],9:[.7,0,0],10:[.5,.2,0],13:[1.5+$(e)*.1,0,-.3]})},stand:{frames:40,at:e=>({...by,5:[$(e)*.05,$(e,.3)*.08,0],6:[$(e*2)*.012,0,0],7:[0,$(e)*.12,0],11:[-.1,0,$(e*2)*.16],1:[Math.max(0,$(e))*.45,0,0],14:[-Math.max(0,$(e))*.9,0,0]})},paw:{frames:24,at:e=>({...by,0:[-.05,0,0],5:[-.42+$(e*2)*.05,0,0],1:[.15+$(e*2)*.55,0,0],14:[-.5+$(e*2,.25)*.5,0,0],6:[-.35,-.2,0],7:[.3,.2,0],8:[2.4,0,.5],9:[.8,0,0],13:[1.4,0,-.3],11:[-.3,0,$(e*2)*.3]})},rear:fy(dy(44,[[0,{...by,0:[-.12,0,0],6:[-.2,0,0],8:[2.6,0,.45]}],[.18,{0:[.86,0,0],3:[-.8,0,0],4:[-.86,0,0],5:[-.3,0,0],6:[-.55,0,0],7:[.1,0,0],8:[1.9,0,.7],9:[.4,0,0],13:[2.1,0,-.5],12:[-.7,0,0],11:[-.9,0,0]}],[.78,{0:[.78,0,0],3:[-.74,0,0],4:[-.78,0,0]}],[1,{...by},`snap`]]),(e,t)=>{let n=uy(Math.min(1,e/.18))*(1-uy(Math.max(0,(e-.8)/.2)));t[1]=[(1+.55*Math.sin(e*30))*n,0,0],t[2]=[(1-.55*Math.sin(e*30))*n,0,0],t[14]=[-1.3*n,0,0],t[15]=[-1.3*n,0,0],t[5]=[t[5][0]+Math.sin(e*22)*.12*n,0,0]}),throw:fy(dy(36,[[0,{...by}],[.36,{6:[.25,-.65,0],7:[0,.5,0],8:[3.4,0,.6],9:[.8,0,0],10:[1.4,.2,0],13:[.3,0,0]}],[.5,{6:[-.5,.45,0],7:[.3,-.3,0],8:[1.4,-.2,0],9:[0,0,0],10:[-.2,0,-.3],13:[-.5,0,0]},`snap`],[.68,{}],[1,{...by}]]),(e,t)=>{t[1]=[Math.max(0,$(e*2))*.5,0,0],t[14]=[-Math.max(0,$(e*2))*.9,0,0]}),call:dy(36,[[0,{...by}],[.35,{0:[.34,0,0],1:[.75,0,0],2:[.45,0,0],14:[-1.3,0,0],15:[-1.1,0,0],3:[-.3,0,0],4:[-.36,0,0],6:[-.05,0,0],7:[.35,0,0],8:[3,0,.3],9:[.1,0,0],13:[1.65,0,0],5:[.2,0,0]}],[.75,{8:[3.1,0,.35]}],[1,{...by}]]),reel:dy(26,[[0,{...by}],[.25,{0:[.3,.2,0],1:[.8,0,0],14:[-1.2,0,0],2:[.3,0,0],6:[.6,.5,0],7:[.5,.3,0],8:[1.6,0,1.3],9:[.3,0,0],10:[1.4,0,-1.2],13:[1.8,.6,0],5:[.4,.3,0]},`snap`],[.65,{6:[.45,.35,0]}],[1,{...by}]]),kneel:dy(40,[[0,{...by}],[.25,{0:[.25,0,0],6:[.35,.2,0],7:[.4,0,0],8:[1.2,0,1],13:[1.2,.5,0]}],[.7,{0:[-.36,0,0],1:[1.5,0,0],2:[1.45,0,0],14:[-2.5,0,0],15:[-2.45,0,0],3:[.5,0,0],4:[.45,0,0],16:[-.5,0,0],17:[-.5,0,0],5:[-.5,.1,0],6:[-.75,0,.1],7:[-.4,0,0],8:[.6,0,.1],9:[.3,0,0],10:[.6,0,0],13:[-.9,0,0],12:[-.02,0,0],11:[.1,0,0]}],[1,{}]])},Sy=(e,t,n={})=>({0:[$(e*2)*.018,0,$(e)*.035],1:[$(e)*t,0,0],2:[$(e,.5)*t,0,0],3:[$(e,.75)*t,0,0],4:[$(e,.25)*t,0,0],5:[$(e*2)*.04,$(e)*.07,0],6:[.18+$(e)*.06,$(e)*.12,0],7:[.05+$(e,.1)*.1,$(e,.1)*.14,0],8:[.1+$(e,.2)*.14,$(e,.2)*.18,0],9:[0,-.2-$(e*2)*.22,0],10:[0,.2+$(e*2)*.22,0],11:[0,0,$(e)*.3],12:[$(e*2)*.02,0,-$(e)*.05],13:[.7,0,.3],...n}),Cy={...Sy(0,0),13:[.7,0,.3]},wy=e=>dy(50,[[0,{...Cy}],[.36,{0:[0,-e*.12,0],5:[.1,-e*.55,0],6:[.95,-e*.8,0],7:[.25,-e*.35,0],8:[.3,-e*.4,0],9:[0,-.7,0],10:[0,.7,0]}],[.52,{6:[1.05,-e*.9,0]}],[.68,{0:[-.05,e*.16,0],5:[-.12,e*.65,0],6:[.95,+e,0],7:[.1,e*.5,0],8:[.1,e*.6,0]},`snap`],[.8,{}],[1,{...Cy}]]),Ty={walk:{frames:36,at:e=>Sy(e,.42)},stand:{frames:40,at:e=>Sy(e,0,{0:[$(e)*.012,0,0]})},panic:{frames:20,at:e=>Sy(e,.8,{0:[$(e*2)*.06,0,$(e)*.07],5:[.3+$(e*2)*.08,$(e)*.2,0],6:[1.5,$(e)*.3,0],7:[.5+$(e)*.3,0,0],8:[.7,$(e,.3)*.5,0],9:[0,-.75-$(e*2)*.3,0],10:[0,.75+$(e*2)*.3,0],11:[-1.1,0,$(e*2)*.4],12:[.1+$(e*2)*.08,0,$(e)*.16]})},call:fy(dy(44,[[0,{...Cy}],[.35,{0:[.08,0,0],5:[.42,0,0],6:[1.75,0,0],7:[.75,0,0],8:[.55,0,0],9:[0,-.95,0],10:[0,.95,0],13:[2.7,0,.4]}],[.78,{5:[.46,0,0]}],[1,{...Cy}]]),(e,t)=>{let n=+(e>.3&&e<.8);t[8]=[t[8][0]+Math.sin(e*80)*.08*n,0,0]}),slam:dy(48,[[0,{...Cy}],[.42,{0:[.52,0,0],1:[.95,0,0],2:[.75,0,0],3:[-.48,0,0],4:[-.52,0,0],5:[.1,0,0],6:[1.6,0,0],7:[.6,0,0],8:[.6,0,0],9:[0,-.9,0],10:[0,.9,0],12:[-.32,0,0],13:[2.6,0,.4]}],[.5,{0:[.56,0,0],3:[-.52,0,0],4:[-.56,0,0]}],[.6,{0:[-.1,0,0],1:[.12,0,0],2:[.08,0,0],3:[.1,0,0],4:[.1,0,0],5:[-.3,0,0],6:[.5,0,0],7:[.1,0,0],8:[0,0,0],12:[.14,0,0],13:[1,0,.3]},`snap`],[.76,{}],[1,{...Cy}]]),sweepL:wy(1),sweepR:wy(-1),throw:dy(38,[[0,{...Cy}],[.3,{12:[.06,-.3,0],13:[3.5,0,.5],5:[-.1,0,0]}],[.45,{12:[-.12,.3,0],13:[1.2,-.2,0],5:[.1,0,0]},`snap`],[.62,{}],[1,{...Cy}]]),reel:dy(28,[[0,{...Cy}],[.25,{0:[.2,.12,.05],1:[.5,0,0],5:[.5,.35,0],6:[1.5,.4,0],7:[.6,0,0],8:[.6,0,0],9:[0,-.9,0],10:[0,.9,0],12:[.22,.15,0],13:[1.8,0,1.2]},`snap`],[.65,{0:[.12,.08,.03]}],[1,{...Cy}]]),kneel:dy(44,[[0,{...Cy}],[.25,{5:[.45,0,0],6:[1.5,0,0],7:[.5,0,0],0:[.1,0,0]}],[.75,{0:[-.3,0,0],1:[1.35,0,0],2:[1.35,0,0],3:[.25,0,0],4:[.25,0,0],5:[-.22,0,0],6:[.75,0,0],7:[.6,0,0],8:[.5,0,0],9:[0,-.1,0],10:[0,.1,0],12:[.1,0,0],13:[.2,0,.1]}],[1,{}]])},Ey=(e,t,n={})=>{let r=n=>-.9*Math.max(0,$(e,n+.25))*Math.min(1,t*1.6);return{0:[$(e*2)*.03,0,$(e)*.03],1:[$(e)*t,0,0],2:[$(e,.5)*t,0,0],3:[$(e,.7)*t,0,0],4:[$(e,.2)*t,0,0],5:[-.06+$(e*2,.3)*.05,$(e)*.1,0],6:[-.12-Math.max(0,$(e))*.12,0,0],7:[$(e)*.08,$(e,.1)*.22,0],8:[0,$(e,.25)*.2,$(e,.2)*.12],9:[$(e,.4)*.12,$(e,.4)*.22,0],10:[0,0,.1+$(e*2)*.08],11:[0,0,-.1-$(e*2)*.08],12:[r(0),0,0],13:[r(.5),0,0],14:[r(.7)*.9,0,0],15:[r(.2)*.9,0,0],...n}},e2=e=>Ey(e,0,{0:[$(e)*.2,0,0],1:[$(e,.05)*1.1,0,0],2:[$(e,.12)*1.1,0,0],3:[+-$(e,.02),0,0],4:[+-$(e,.1),0,0],12:[-1.1*Math.max(0,$(e,.3)),0,0],13:[-1.1*Math.max(0,$(e,.37)),0,0],14:[-1*Math.max(0,$(e,.77)),0,0],15:[-1*Math.max(0,$(e,.85)),0,0],5:[-$(e)*.14,0,0],6:[-.35,0,0],7:[.35+$(e)*.2,0,0],8:[.3,0,0],9:[.3,0,0],10:[0,0,.35+$(e)*.3],11:[0,0,-.35-$(e)*.3]}),t2=Ey(0,0),n2=(e,t,n,r)=>{let i=Math.sin(Math.PI*Math.min(1,e*1.05))**.5*n*(.55+.45*Math.sin(e*Math.PI*2*r));t[10]=[.25*i,0,i],t[11]=[.25*i,0,-i]},r2={walk:{frames:28,at:e=>Ey(e,.5)},stand:{frames:40,at:e=>Ey(e,0,{0:[$(e)*.012,0,0]})},gallop:{frames:18,at:e2},crouch:fy(dy(20,[[0,{...t2}],[.55,{0:[-.16,0,0],1:[.95,0,0],2:[.85,0,0],12:[-1.5,0,0],13:[-1.4,0,0],3:[.6,0,0],4:[.55,0,0],14:[-.9,0,0],15:[-.9,0,0],5:[.12,0,0],6:[-.3,0,0]}],[1,{}]]),(e,t)=>{t[7]=[.2,Math.sin(e*24)*.3,0],t[9]=[.1,Math.sin(e*24+1)*.35,0]}),pounce:dy(24,[[0,{...t2,0:[.5,0,0],1:[1.2,0,0],2:[1.1,0,0],12:[-1,0,0],13:[-1,0,0],3:[-.8,0,0],4:[-.7,0,0],5:[-.2,0,0],6:[-.6,0,0]}],[.45,{0:[.1,0,0],1:[1.5,0,0],2:[1.4,0,0],12:[-.2,0,0],13:[-.2,0,0],3:[-1.2,0,0],4:[-1.1,0,0],14:[-.3,0,0],15:[-.3,0,0],7:[.5,0,0],8:[.4,0,0],9:[.3,0,0],10:[.2,0,1],11:[.2,0,-1]}],[1,{0:[-.34,0,0],1:[.9,0,0],2:[.8,0,0],3:[.2,0,0],4:[.25,0,0],5:[.3,0,0],7:[-.2,0,0],8:[-.2,0,0]}]]),stuck:{frames:16,at:e=>Ey(e,0,{0:[-.24+$(e)*.06,$(e,.5)*.1,$(e)*.05],1:[.55,0,-.08],2:[.5,0,.08],12:[-.3,0,0],13:[-.3,0,0],3:[.3-$(e)*.3,0,0],4:[.3+$(e)*.3,0,0],5:[.35+$(e*2)*.1,$(e)*.35,0],6:[-.45,0,0],7:[.3*$(e),.4*$(e,.2),0],9:[0,.4*$(e,.4),0],10:[0,0,.6+$(e*2)*.4],11:[0,0,-.6-$(e*2)*.4]})},sting:dy(40,[[0,{...t2}],[.32,{0:[-.1,0,0],5:[-.25,0,0],7:[.35,0,0],8:[.4,0,0],9:[.5,0,0],1:[.3,0,-.1],2:[.3,0,.1]}],[.45,{0:[.06,0,0],5:[.1,0,0],7:[-.35,-.35,0],8:[-.45,0,0],9:[-.7,0,0],6:[-.45,0,0]},`snap`],[.75,{7:[-.35,.35,0]}],[1,{...t2}]]),call:fy(dy(40,[[0,{...t2}],[.3,{0:[.16,0,0],1:[.25,0,-.1],2:[.25,0,.1],3:[-.12,0,0],4:[-.12,0,0],5:[.38,0,0],6:[-.75,0,0],7:[.1,0,0],8:[.1,0,0]}],[.76,{}],[1,{...t2}]]),(e,t)=>{e>.28&&e<.8&&(t[5]=[t[5][0],Math.sin(e*85)*.06,0]),n2(e,t,1.1,.5)}),slam:dy(44,[[0,{...t2}],[.45,{0:[.72,0,0],1:[1,0,0],2:[.8,0,0],12:[-1.2,0,0],13:[-1,0,0],3:[-.66,0,0],4:[-.72,0,0],5:[-.2,0,0],6:[-.4,0,0],10:[.2,0,1.2],11:[.2,0,-1.2]}],[.53,{0:[.76,0,0]}],[.63,{0:[-.14,0,0],1:[.14,0,0],2:[.14,0,0],12:[0,0,0],13:[0,0,0],3:[.14,0,0],4:[.14,0,0],5:[-.3,0,0],10:[0,0,.2],11:[0,0,-.2]},`snap`],[.78,{}],[1,{...t2}]]),gust:{frames:60,at:e=>{let t=Ey(0,0,{0:[.12,0,0],5:[-.1,0,0],1:[.2,0,-.1],2:[.2,0,.1],3:[-.12,0,0],4:[-.12,0,0]});return n2(e,t,1.5,4),t}},reel:dy(26,[[0,{...t2}],[.25,{0:[.36,.25,.1],1:[.9,0,0],12:[-1,0,0],2:[.4,0,0],3:[-.3,0,0],4:[-.3,0,0],5:[.45,.4,0],6:[-.7,0,0],7:[.4,.4,0],10:[0,0,1.2],11:[0,0,-.9]},`snap`],[.65,{0:[.2,.15,.05]}],[1,{...t2}]]),kneel:dy(44,[[0,{...t2}],[.22,{0:[.3,.1,0],5:[.5,0,0],6:[-.7,0,0],1:[.7,0,0],12:[-.8,0,0],10:[0,0,1.2],11:[0,0,-1.2]}],[.7,{0:[-.3,0,.06],1:[1.45,0,0],2:[1.4,0,0],12:[-2.3,0,0],13:[-2.3,0,0],3:[.5,0,0],4:[.5,0,0],14:[-.7,0,0],15:[-.7,0,0],5:[-.45,.2,.1],6:[-.15,0,0],7:[.5,0,0],8:[.6,0,0],9:[.6,0,0],10:[0,0,.3],11:[0,0,-1.5]}],[1,{}]])},i2={row:{frames:20,at:e=>({0:[$(e)*.03,0,$(e,.3)*.02],1:[0,$(e)*.16,$(e,.25)*.14],2:[0,-$(e)*.16,-$(e,.25)*.14]})}},a2=new Set([12,13]);function o2(e,t,n){let r=e.parents.length,i=new Map,a=0;for(let[e,n]of Object.entries(t))i.set(e,[a,n.frames]),a+=n.frames+2;let o=new Float32Array(r*3*a*4),s=e.pivots.map(([e,t,n])=>new H(e,n,-t)),c=s.map(()=>new sa),l=new sa,u=new _a;for(let[a,d]of Object.entries(t)){let[t,f]=i.get(a);for(let i=0;i<f+2;i++){let a=d.at(Math.min(1,i/f));for(let d=0;d<r;d++){let[f,p,m]=a[d]??[0,0,0];l.makeRotationFromEuler(u.set(f,p,m,`YXZ`));let h=s[d],g=e.parents[d],_=c[d];if(n.has(d)){let e=h.clone().applyMatrix4(c[g]);_.makeTranslation(e.x,e.y,e.z).multiply(l).multiply(new sa().makeTranslation(-h.x,-h.y,-h.z))}else _.makeTranslation(h.x,h.y,h.z).multiply(l).multiply(new sa().makeTranslation(-h.x,-h.y,-h.z)),g>=0&&_.premultiply(c[g]);let v=_.elements,y=((t+i)*r+d)*12;for(let e=0;e<3;e++)for(let t=0;t<4;t++)o[y+e*4+t]=v[t*4+e]}}}let d=new El(o,r*3,a,ut,it);return d.needsUpdate=!0,{texture:d,row(e,t){let n=i.get(e);if(!n)throw Error(`No clip called ${e}`);return n[0]+(t-Math.floor(t))*n[1]}}}var s2=`
precision highp float;
in vec3 position, normal;
uniform mat4 viewMatrix, projectionMatrix;
out vec3 vW, vN;
void main() { vW = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,c2=`
precision highp float;
uniform vec3 cameraPosition;
${h1}
uniform float back;
in vec3 vW, vN;
out vec4 o;
float line(float x, float w) { return smoothstep(w, w * 0.4, abs(x)); }
/** A Greek key, one unit high and one wide a turn. */
float key(vec2 p) {
  if (p.y < 0.0 || p.y > 1.0) return 0.0;
  int row = int(p.y * 5.0), col = int(fract(p.x) * 6.0);
  int bits = row == 4 ? 31 : row == 3 ? 17 : row == 2 ? 21 : row == 1 ? 29 : 1;
  return float((bits >> col) & 1);
}
void main() {
  vec3 N = normalize(vN), c;
  float ao = 1.0;
  vec2 p = vec2(vW.x, -vW.z);
  if (N.z > 0.5 && vW.z < back + 0.5) {          // the painted wall
    float n = vnoise(vW.xy * 1.3) * 0.5 + vnoise(vW.xy * 5.0) * 0.5;
    float y = vW.y - 4.6;
    c = mix(vec3(0.52, 0.13, 0.10), vec3(0.62, 0.18, 0.12), n);
    c = mix(c, vec3(0.10, 0.20, 0.36) * (0.9 + 0.2 * n), step(1.7, y));
    c = mix(c, vec3(0.93, 0.78, 0.45), key(vec2(vW.x * 1.1, y * 1.1 - 0.35)) * step(0.0, y) * step(y, 1.7));
    c = mix(c, vec3(0.93, 0.78, 0.45), line(y - 1.62, 0.06) + line(y - 0.04, 0.06));
    ao = 0.72 + 0.28 * smoothstep(0.0, 5.0, vW.y);
  } else if (N.y > 0.5) {                        // marble underfoot
    vec2 q = p / 1.15; vec2 cell = floor(q), f = fract(q);
    float v = vnoise(p * 1.4 + vnoise(p * 3.1) * 1.6);
    vec3 pale = mix(vec3(0.86, 0.82, 0.76), vec3(0.96, 0.94, 0.90), v), dark = mix(vec3(0.42, 0.40, 0.46), vec3(0.54, 0.51, 0.56), v);
    c = mix(pale, dark, step(0.5, fract((cell.x + cell.y) * 0.5)));
    c *= 1.0 - 0.25 * max(step(f.x, 0.025), step(f.y, 0.025));
    c = mix(c, pale * vec3(1.0, 0.96, 0.88), step(5.0, abs(p.x)));
  } else c = mix(vec3(0.84, 0.80, 0.74), vec3(0.94, 0.90, 0.84), vnoise(vW.xy * vec2(1.5, 5.0)));
  // The carpet runs up the middle, over every step.
  if (vW.z > back + 0.5) {
    float x = abs(vW.x), n = vnoise(p * 9.0);
    vec3 red = mix(vec3(0.60, 0.07, 0.08), vec3(0.72, 0.11, 0.10), n);
    red = mix(red, vec3(0.95, 0.72, 0.25), line(x - 0.62, 0.035));
    c = mix(c, red, step(x, 0.74));
    ao *= 1.0 - 0.3 * smoothstep(0.12, 0.0, abs(x - 0.76)) * step(0.74, x);
  }
  c = c * c * 1.1;
  float s = lit(vW, N), nl = max(dot(N, sun), 0.0);
  c *= sunColor * nl * s + mix(bounce, sky, N.y * 0.5 + 0.5) * ao;
  o = vec4(show(haze(c, vW)), 1.0);
}`,l2=[1,.76,.2],u2=4.6,d2=1.25,f2=class{focus=-1;niches=[];stage;cast;room=null;own={back:{value:-12}};air;floor;panels;sparks=new s0(200);clock=0;wide=!1;look=new H;eye=new H;settled=!1;spot=new H;constructor(e,t){this.stage=e,this.cast=t,this.floor=new n0(e.scene,`GROUND`,60,1),this.panels=new n0(e.scene,`PANEL`,40,3),this.air=new n0(e.scene,`AIR`,400,4)}get across(){return this.wide?3:2}get rows(){return Math.ceil(this.niches.length/this.across)}at(e){let t=this.across,n=e%t,r=Math.floor(e/t);return{x:this.wide?(n-1)*4.3:(n-.5)*3.5,z:-r*u2,h:r*d2}}build(){this.room&&(this.stage.scene.remove(this.room),this.room.geometry.dispose());let e=[],t=[],n=[],r=(r,i,a,o,s)=>{let c=e.length/3;e.push(...r,...i,...a,...o),t.push(...s,...s,...s,...s),n.push(c,c+1,c+2,c,c+2,c+3)},i=-(this.rows-1)*u2-3.2;for(let e=0;e<this.rows;e++){let t=e*d2,n=e?-e*u2+2.35:16,a=e===this.rows-1?i:-(e+1)*u2+2.35;if(r([-16,t,n],[16,t,n],[16,t,a],[-16,t,a],[0,1,0]),e){let e=d2/3;for(let i=0;i<3;i++){let a=n+(2-i)*.34;r([-16,t-d2+e*i,a],[16,t-d2+e*i,a],[16,t-d2+e*(i+1),a],[-16,t-d2+e*(i+1),a],[0,0,1]),i<2&&r([-16,t-d2+e*(i+1),a],[16,t-d2+e*(i+1),a],[16,t-d2+e*(i+1),a-.34],[-16,t-d2+e*(i+1),a-.34],[0,1,0])}}}r([-16,0,i],[16,0,i],[16,18,i],[-16,18,i],[0,0,1]);let a=new _c;a.setAttribute(`position`,new ec(new Float32Array(e),3)),a.setAttribute(`normal`,new ec(new Float32Array(t),3)),a.setIndex(n),this.own.back.value=i,this.room=new wl(a,new xu({glslVersion:gr,vertexShader:s2,fragmentShader:c2,uniforms:{...m1,...this.own}})),this.room.frustumCulled=!1,this.stage.scene.add(this.room)}show(e){this.niches=e,this.wide=this.stage.camera.aspect>1,this.build(),this.focus=-1,this.settled=!1,this.sparks.clear(),m1.lamp.value.w=0,m1.sun.value.set(-.42,.72,.56).normalize(),m1.sunColor.value.setRGB(1.42,1.14,.84),m1.sky.value.setRGB(.5,.5,.72),m1.bounce.value.setRGB(.5,.36,.3),m1.fog.value.setRGB(.16,.09,.14)}hide(){this.room&&(this.room.visible=!1);for(let e of[this.air,this.floor,this.panels])e.begin(),e.end()}place(e){let t=this.at(e);return this.spot.set(t.x,t.h+1.5,t.z+.95).project(this.stage.camera),[(this.spot.x*.5+.5)*innerWidth,(.5-this.spot.y*.5)*innerHeight]}draw(e){this.clock+=e;let t=this.clock,n=this.stage.camera.aspect>1;n!==this.wide&&(this.wide=n,this.build(),this.settled=!1),this.cast.begin(),this.air.begin(),this.floor.begin(),this.panels.begin(),this.niches.forEach((n,r)=>{let{x:i,z:a,h:o}=this.at(r);if(this.focus>=0&&a>this.at(this.focus).z+1)return;let s=this.focus===r,c=(e,t,n,r,i,a,o=0,s=0)=>this.cast.get(e).push(t,n,r,i,a,0,0,s,0,o);c(`plinth`,i,o,a-.85,0,.86,n.statue===2?0:3),n.statue&&g0(this.cast,n.who,i,o+1.13*.86,a-.85,Math.PI+Math.sign(-i)*.16,.98,n.statue===2?4:3,t,!1),c(`pedestal`,i,o,a+.95,0,.8);let l=n.found?Math.sin(t*1.6+r)*.045+.1:0,u=Math.PI+(n.found?s?Math.sin(t*.8)*.9:Math.sin(t*.7+r*1.3)*.5:0);c(n.relic,i,o+1.12*.8+.42+l,a+.95,u,.88,n.found?0:3),n.found&&(this.panels.push(i,o+1.9,a+.9,.62,1.7,3,0,0,...l2,.34,0,0,0,0),this.floor.push(i,o+.02,a+.95,1.05,0,1.05,2,0,...l2,.5,0,0,0,0),this.air.push(i,o+1.45,a+.7,.95,t*.4+r,1,3,0,...l2,.3,0,0,0,0),Math.random()<e*3&&this.sparks.add({x:i+(Math.random()-.5)*.9,y:o+.9+Math.random(),z:a+1.1,vy:.4,size:.055,life:1.1,shape:1,color:l2,aspect:1}))});let r=this.wide?7.1:4.05;for(let e=0;e<this.rows;e++)for(let n of[-1,1]){this.cast.get(`column`).push(n*r,e*d2,-e*u2-1.4,0,1.05);let i=n*(this.wide?2.15:1.02),a=-e*u2-1.9;this.cast.get(`brazier`).push(i,e*d2,a,0,.8);for(let r=0;r<3;r++){let o=(t*1.6+e*.37+n*.2+r/3)%1;this.air.push(i+Math.sin(o*6+r)*.04,e*d2+.82+o*.4,a,.34*(1.1-o*.6),0,1,5,(r*.37+.1)%1,1,.5,.12,.9*(1-o*o),0,0,0,0)}}this.sparks.run(e,this.air),this.cast.end(),this.air.end(),this.floor.end(),this.panels.end(),this.moveCamera(e)}moveCamera(e){let t=this.stage.camera,n=Math.tan(t.fov/2*(Math.PI/180)),r=this.spot,i=new H;if(this.focus>=0){let e=this.at(this.focus),a=Math.max(2.3/(2*n*t.aspect),4);r.set(e.x+(this.wide?.9:0),e.h+(this.wide?1.6:.55),e.z+.4),i.set(e.x+(this.wide?.9:0),e.h+2.1,e.z+.4+a)}else{let e=(this.rows-1)*u2,a=Math.max((this.wide?14.6:7.2)/(2*n*t.aspect),this.wide?12:13.5),o=Math.sin(this.clock*.25)*.35;r.set(0,(this.rows-1)*d2*.5+1.15,-e*.5),i.set(o,r.y+a*.52,r.z+a*.86)}let a=this.settled?1-Math.exp(-e*4.5):1;this.settled=!0,this.look.lerp(r,a),this.eye.lerp(i,a),t.position.copy(this.eye),t.up.set(0,1,0),t.lookAt(this.look),t.updateMatrixWorld(),m1.fogRange.value.set(16,46),this.stage.aimLight(0,-this.rows*u2*.4,11,15)}},p2=(e,t,n)=>Math.min(n,Math.max(t,e)),m2=(e,t,n)=>{let r=p2((n-e)/(t-e),0,1);return r*r*(3-2*r)},h2=(e,t,n)=>e+(t-e)*n,g2=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},_2=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=m2(0,1,e-n),a=m2(0,1,t-r);return h2(h2(g2(n,r),g2(n+1,r),i),h2(g2(n,r+1),g2(n+1,r+1),i),a)},v2={x:.5,y:19.8,r:3.1},y2=[[3.6,2],[3.3,5],[2.9,7.6],[2,9.9],[-.7,11.9],[-3.1,13.8],[-4.2,17],[-4.7,21],[-3.8,25],[-3.2,30]];function b2(e){for(let t=1;t<y2.length;t++){if(e>y2[t][1]&&t<y2.length-1)continue;let[n,r,i,a]=[y2[Math.max(0,t-2)],y2[t-1],y2[t],y2[Math.min(y2.length-1,t+1)]],o=p2((e-r[1])/(i[1]-r[1]),0,1);return .5*(2*r[0]+(i[0]-n[0])*o+(2*n[0]-5*r[0]+4*i[0]-a[0])*o*o+(3*r[0]-n[0]-3*i[0]+a[0])*o**3)}return y2[0][0]}var x2={id:`troy`,sites:[{id:`landing`,x:-2.4,y:6.7,figure:`cycnus`,front:8.3,at:.36},{id:`scamander`,x:2,y:9.9,figure:`scamander`,front:12.4,at:.34},{id:`walls`,x:-.5,y:14.6,figure:`apollo`,front:16.6,at:.5},{id:`amazons`,x:4.5,y:14.2,figure:`penthesilea`,front:17.4,at:.36},{id:`memnon`,x:4.9,y:19.4,figure:`memnon`,front:19,at:.36},{id:`horse`,x:.5,y:19.6,figure:`serpent`,front:40,at:1.32}],shore:5.2,share:[.16,.36,.55,.74,.85,.93,1],city:v2,bends:[.5,-.8,.7,-.6,.2],mine:`achaean_lo`,arm:`w_javelin`,foe:`trojan_lo`,flags:[`banner_blue`,`banner_red`],snow:3.3,beach:.7,across:12.9,mid:[12.6,12.1],toRiver:(e,t)=>{let n=(b2(t+.2)-b2(t-.2))/.4;return Math.abs(e-b2(t))/Math.sqrt(1+n*n)},surface:(e,t)=>t>8&&x2.toRiver(e,t)<1.3?S2(t):-.02,inland:(e,t)=>{let n=t-(4.3+.45*Math.sin(e*.8+.7)+.22*Math.sin(e*2.3)),r=e+5.9+.5*Math.sin(t*.6)+.25*Math.sin(t*1.7)+Math.max(0,t-15)*.42,i=p2(.5+(r-n)*.35,0,1);return h2(r,n,i)-i*(1-i)*1.4},height:(e,t)=>{let n=x2.inland(e,t);if(n<0)return Math.max(-1.2,n*.32);let r=.34*(1-Math.exp(-n*.7))+(_2(e*.55,t*.55)-.4)*.22*m2(1,4,n);r+=m2(6.5,13,Math.abs(e))*(.4+_2(e*.3+9,t*.3)*1.6)*m2(3,8,n);let i=m2(24.5,33,t+Math.abs(e)*.12),a=1-Math.abs(_2(e*.24+3,t*.24)*2-1);r+=i*(1.4+a*4.6+_2(e*.9,t*.9)*.7);let o=Math.hypot(e-v2.x,(t-v2.y)*1.08);r+=+m2(4.7,3,o),r=h2(r,1.32,m2(3.4,2.9,o));for(let n of x2.sites)n.id!==`horse`&&(r=h2(r,n.at,m2(1.9,1.2,Math.hypot(e-n.x,t-n.y))));let s=.36+.1*_2(t,2);return h2(r,S2(t)-.3,m2(s+.42+m2(22,28,t)*.5,s*.55,x2.toRiver(e,t)))},plant:(e,t)=>{for(let n=0;n<420;n++){let n=t.range(-13,13),r=t.range(5,30),i=x2.height(n,r);if(x2.inland(n,r)<1.4||i<.12||i>2.6||x2.toRiver(n,r)<.8||Math.hypot(n-v2.x,r-v2.y)<3.7||x2.sites.some(e=>Math.hypot(n-e.x,r-e.y)<1.75))continue;let a=_2(n*.5+20,r*.5);t.next()>m2(.45,.75,a)*.9+.05||e(r>23?`pine`:t.pick([`olive`,`olive`,`cypress`,`pine`,`bush`]),n,r,t.range(.36,.56),t.range(0,6))}for(let[n,r]of[[-4.9,7.6],[-4.3,6.4],[-.6,6],[.4,6.5],[-3.9,8.2],[1.3,6.1]])e(`tent`,n,r,.42,t.range(-.5,.5));for(let[t,n]of[[-3.9,7.2],[.1,5.8]])e(`brazier`,t,n,.5);for(let n=0;n<8;n++)e(`ship`,-4.4+n*1.12+t.range(-.1,.1),3.9+.3*Math.sin(n*1.7),.27,t.range(-.12,.12),-.02);let n=2.75;for(let t=0;t<11;t++){let r=Math.PI*1.5+(t+.5)/11*Math.PI*2+0;t!==10&&t!==0&&e(`wall_section`,v2.x+Math.cos(r)*n,v2.y+Math.sin(r)*n*.94,.385,Math.PI*.5-r+Math.PI,1.24)}e(`city_gate`,v2.x,v2.y-n*.95,.4,Math.PI,1.22);for(let t of[-1,1])e(`tower`,v2.x+t*1.35,v2.y-n*.88,.36,Math.PI,1.22);for(let n=0;n<26;n++){let r=n*2.4,i=1.05+1.05*Math.sqrt((n+1)/26),a=v2.x+Math.cos(r)*i,o=v2.y+.1+Math.sin(r)*i*.9;Math.abs(a-v2.x)<.65&&o<v2.y+.4||e(t.pick([`house_a`,`house_b`,`house_c`]),a,o,t.range(.44,.6),t.range(-.3,.3)+Math.PI,1.3)}e(`bridge_span`,b2(12.5),12.5,.36,-.67,.2)}},S2=e=>-.02+2.6*m2(22.5,33,e)**1.3,C2={x:2.3,y:9.2,r:1.25},w2=[[-10,14.2,-3.4,13.4,4.3],[-3.4,13,2.7,10.6,2.6],[2.7,10.2,5.6,6,1.75],[-12,20.6,-5.6,18.4,2.7],[-12,27.5,6,28.5,4],[-13,3.4,-6.8,4.8,2.5],[-6.4,5.4,-5.4,9.6,1],[.2,21.6,4.4,18.2,1.15],[4.4,18.2,8.4,13.2,1.25],[-3.4,5.2,-2.6,4.7,.95]],T2={id:`persia`,sites:[{id:`marathon`,x:4.6,y:12,figure:`phantom`,front:16.4,at:.3},{id:`thermopylae`,x:-3.6,y:18.9,figure:`manticore`,front:7.6,at:.34},{id:`salamis`,x:-.7,y:6.5,figure:`ketos`,front:12,at:`sea`},{id:`plataea`,x:-2.5,y:12.4,figure:`lamassu`,front:44,at:.4}],shore:10.4,share:[.55,.78,.24,.66,1],city:C2,bends:[1.4,-1.6,-.5],mine:`hoplite_lo`,arm:`w_dory`,foe:`persian_lo`,flags:[`banner_owl`,`banner_eagle`],snow:2.7,beach:.16,across:13.4,mid:[12.4,12.2],toRiver:()=>9,surface:()=>-.02,inland:(e,t)=>{let n=-9;for(let[r,i,a,o,s]of w2){let c=a-r,l=o-i,u=p2(((e-r)*c+(t-i)*l)/(c*c+l*l),0,1),d=s-Math.hypot(e-r-c*u,t-i-l*u),f=p2(.5+(d-n)*.8,0,1);n=h2(n,d,f)+f*(1-f)*.4}return n+(_2(e*1.1+5,t*1.1)-.5)*.9+(_2(e*2.7,t*2.7+3)-.5)*.35},height:(e,t)=>{let n=T2.inland(e,t),[,,r]=T2.sites;n=Math.min(n,h2(9,-.35,m2(1.7,1.25,Math.hypot(e-r.x,t-r.y))));for(let r of T2.sites)r.at!==`sea`&&(n=Math.max(n,h2(-9,.9,m2(1.75,1.3,Math.hypot(e-r.x,t-r.y)))));if(n<0)return Math.max(-1.2,n*.4);let i=.3*(1-Math.exp(-n*1.1))+(_2(e*.7,t*.7)-.4)*.2*m2(.6,2,n),a=(n,r,i,a)=>{let o=Math.hypot(e-n,t-r)/i;if(o>=1)return 0;let s=Math.atan2(t-r,e-n),c=Math.abs(Math.sin(s*2.5+n+_2(e*.9+n,t*.9)*2.4));return(1-o)**1.25*a*(.62+.5*_2(e*1.7+n,t*1.7)+.34*c*m2(0,.35,o))};i+=a(-7.6,16.4,3.2,3.6),i+=a(-6.2,20.6,2.5,2.9),i+=a(-.2,10.4,1.7,1.3),i+=a(4,9.4,1.1,.9),i+=a(3,19.4,1.7,1.5)+a(6.6,15.8,1.7,1.6),i+=a(-10.4,3.4,3.4,2.6),i+=m2(25,31,t)*(1.2+(1-Math.abs(_2(e*.24+3,t*.24)*2-1))*4),i*=m2(0,.9,n)*.4+.6;let o=Math.hypot(e-C2.x,t-C2.y);i=h2(i,.36,m2(1.7,1.25,o)),i=h2(i,.86,m2(.66,.5,Math.hypot(e-C2.x,t-C2.y-.25)));for(let n of T2.sites)n.at!==`sea`&&(i=h2(i,n.at,m2(1.75,1.2,Math.hypot(e-n.x,t-n.y))));return i},plant:(e,t)=>{for(let n=0;n<640;n++){let n=t.range(-13,9),r=t.range(2.5,30),i=T2.height(n,r);T2.inland(n,r)<.7||i<.12||i>2.2||Math.hypot(n-C2.x,r-C2.y)<1.6||T2.sites.some(e=>Math.hypot(n-e.x,r-e.y)<1.7)||t.next()>m2(.42,.72,_2(n*.6+20,r*.6))*.85+.06||e(i>1?`pine`:t.pick([`olive`,`olive`,`cypress`,`poplar`,`bush`]),n,r,t.range(.3,.46),t.range(0,6))}let n=(n,r,i,a,o)=>{for(let s=0;s<i;s++){let c=s*2.4,l=a*Math.sqrt((s+.6)/i);e(t.pick([`house_a`,`house_b`,`house_c`]),n+Math.cos(c)*l,r+Math.sin(c)*l*.9,o*t.range(.85,1.1),t.range(-.3,.3)+Math.PI)}};for(let n=0;n<19;n++){let r=.4+n/19*Math.PI*2,i=n%2?1.16:.86;e(t.pick([`house_a`,`house_b`,`house_c`]),C2.x+Math.cos(r)*i,C2.y+.1+Math.sin(r)*i*.86,t.range(.27,.34),t.range(-.3,.3)+Math.PI)}n(-.9,14.6,6,.6,.3),n(-6.2,7.4,6,.6,.3),n(5.2,17.2,4,.45,.28),n(-9.4,12.2,4,.5,.28),e(`temple`,-8.4,12.9,.17,.5),e(`throne_hill`,.55,7.9,.34,Math.PI);for(let[n,r]of[[-3.4,24.6],[-1.9,25.3],[-5,25.5],[0,24.8],[1.8,25.4]])e(t.pick([`pavilion_a`,`pavilion_b`]),n,r,.3,t.range(-.3,.3)+Math.PI);for(let[t,n]of[[-4.2,23.9],[.9,24.3]])e(`banner_eagle`,t,n,.5,Math.PI);for(let n=0;n<5;n++)e(`trireme`,-5+n*.52,2.9+.3*Math.sin(n*2),.2,-.6+t.range(-.1,.1),-.02);for(let n=0;n<6;n++)e(`persian_ship`,7.4+n%3*.75,10.4-Math.floor(n/3)*1.3+n%3*.35,.17,1.5+t.range(-.15,.15),-.02);for(let n=0;n<4;n++)e(`persian_ship`,-.6+n*.8,23-n*.25,.16,2.6+t.range(-.15,.15),-.02)}},E2={troy:x2,persia:T2},e4=`
precision highp float;
in vec3 position, normal;
in vec2 extra;
uniform mat4 viewMatrix, projectionMatrix;
out vec3 vW, vN; out vec2 vE;
void main() { vW = position; vN = normal; vE = extra; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,t4=`
precision highp float;
uniform vec3 cameraPosition;
${h1}
in vec3 vW, vN; in vec2 vE;
out vec4 o;
void main() {
  vec2 p = vec2(vW.x, -vW.z);
  float d = -vE.x;                                  // how deep
  float a = vnoise(p * 0.9 + time * 0.16), b = vnoise(p * vec2(2.3, 3.4) - time * vec2(0.22, 0.15)), n = a * 0.6 + b * 0.4;
  vec3 c = mix(vec3(0.12, 0.66, 0.72), vec3(0.015, 0.22, 0.50), smoothstep(0.0, 0.75, d));
  c *= 0.86 + 0.32 * n;
  float cells = abs(vnoise(p * 2.6 + time * 0.3) - vnoise(p * 2.6 - time * 0.24 + 11.0));
  c += vec3(0.28, 0.4, 0.4) * smoothstep(0.06, 0.0, cells) * 0.35;
  float lap = sin(d * 24.0 + time * 1.5 + a * 4.0);
  c = mix(c, vec3(0.93, 0.99, 1.0), clamp(smoothstep(0.7, 1.0, lap) * smoothstep(0.34, 0.05, d) + smoothstep(0.05, 0.0, d), 0.0, 1.0) * 0.8);
  float s = lit(vW, vec3(0.0, 1.0, 0.0));
  c *= sunColor * sun.y * (0.5 + 0.5 * s) * 0.62 + sky * 0.42;
  c += sunColor * smoothstep(0.82, 0.94, vnoise(p * 8.0 + time)) * smoothstep(0.55, 0.8, a) * 0.5;
  o = vec4(show(haze(c, vW)), 1.0);
}`,n4=e=>1-(1-e)**3,r4=e=>e>=1?1:1+2.7*(e-1)**3+1.7*(e-1)**2,i4={x:.5,y:19.8},a4=[1,.76,.2],o4=[.45,.8,1],s4=[1,.25,.16],c4=class{chart;states;focus=-1;stage;cast;land;sea;own;air;floor;sparks=new s0(400);props=[];path=[];clock=0;look=new H(0,0,-12);dist=30;pitch=1;settled=!1;wonAt;frontGoal;wait=0;spot=new H;constructor(e,t,n){this.stage=e,this.cast=t,this.chart=n,this.states=n.sites.map((e,t)=>t?`shut`:`open`),this.wonAt=n.sites.map(()=>-9),this.own={front:{value:n.shore}},this.frontGoal=n.shore;let{height:r,inland:i,toRiver:a,surface:o}=n,s=e=>new xu({glslVersion:gr,vertexShader:e4,fragmentShader:e,uniforms:{...m1,...this.own}}),c=(e,t,n,r,i)=>{let a=(e/t-i)/Math.max(i,1-i),o=Math.sign(a)*(.42*Math.abs(a)+.58*Math.abs(a)**2.6),s=(0-i)/Math.max(i,1-i),c=(1-i)/Math.max(i,1-i),l=e=>Math.sign(e)*(.42*Math.abs(e)+.58*Math.abs(e)**2.6);return n+(o-l(s))/(l(c)-l(s))*r},l=40401,u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Float32Array(l*2),p=new Float32Array(l*3),m=new Float32Array(l*2),h=new Uint32Array(24e4);for(let e=0,t=0;e<=200;e++)for(let n=0;n<=200;n++,t++){let s=c(n,200,-30,60,.5),l=c(e,200,-16,62,.47),h=r(s,l),g=(r(s+.06,l)-r(s-.06,l))/.12,_=(r(s,l+.06)-r(s,l-.06))/.12,v=Math.hypot(g,_,1);u.set([s,h,-l],t*3),d.set([-g/v,1/v,_/v],t*3),f.set([i(s,l),a(s,l)-.36],t*2);let y=o(s,l);p.set([s,y,-l],t*3),m.set([h-y,0],t*2)}for(let e=0,t=0;e<200;e++)for(let n=0;n<200;n++,t+=6){let r=e*201+n;h.set([r,r+1,r+200+2,r,r+200+2,r+200+1],t)}let g=(t,n,r)=>{let i=new _c;i.setAttribute(`position`,new ec(t,3)),i.setAttribute(`normal`,new ec(d,3)),i.setAttribute(`extra`,new ec(n,2)),i.setIndex(new ec(h,1));let a=new wl(i,s(r));return a.frustumCulled=!1,a.visible=!1,e.scene.add(a),a};this.land=g(u,f,(e=>`
precision highp float;
uniform vec3 cameraPosition;
${h1}
uniform float front;
in vec3 vW, vN; in vec2 vE;
out vec4 o;
void main() {
  vec2 p = vec2(vW.x, -vW.z);
  vec3 N = normalize(vN);
  float big = vnoise(p * 0.45), mid = vnoise(p * 1.7 + 4.0), fine = vnoise(p * 7.0);
  float h = vW.y, slope = 1.0 - N.y;
  vec3 grass = mix(vec3(0.28, 0.50, 0.14), vec3(0.48, 0.62, 0.20), big * 0.8 + fine * 0.2);
  vec2 q = p * vec2(0.62, 0.8); q += vnoise(p * 0.8) * 0.7;                       // fields
  vec2 cell = floor(q); float f = hash(cell);
  float edge = min(min(fract(q.x), 1.0 - fract(q.x)), min(fract(q.y), 1.0 - fract(q.y)));
  float farm = step(0.62, f) * smoothstep(0.05, 0.09, edge) * smoothstep(1.4, 2.6, vE.x) * smoothstep(24.0, 21.0, p.y) * smoothstep(0.12, 0.05, slope);
  float rows = 0.5 + 0.5 * sin((f > 0.8 ? p.x : p.y) * 26.0);
  grass = mix(grass, mix(vec3(0.80, 0.66, 0.25), vec3(0.66, 0.70, 0.28), step(0.8, f)) * (0.84 + 0.2 * rows), farm * 0.8);
  vec3 sand = mix(vec3(0.90, 0.75, 0.48), vec3(0.97, 0.85, 0.60), fine);
  vec3 c = mix(sand, grass, smoothstep(${e.beach.toFixed(2)}, ${(e.beach*1.6+.38).toFixed(2)}, vE.x + (mid - 0.5) * ${(e.beach+.2).toFixed(2)}));
  c = mix(c, vec3(0.62, 0.55, 0.32), smoothstep(0.42, 0.16, vE.y) * 0.8 * step(h, 0.4));   // river banks
  vec3 rock = mix(vec3(0.46, 0.40, 0.36), vec3(0.62, 0.54, 0.46), mid);
  c = mix(c, rock, smoothstep(0.16, 0.34, slope + (fine - 0.5) * 0.08));
  c = mix(c, vec3(0.97, 0.98, 1.0), smoothstep(${e.snow.toFixed(1)}, ${(e.snow+.9).toFixed(1)}, h + (mid - 0.5) * 1.2) * smoothstep(0.75, 0.4, slope));
  float city = length((p - vec2(${e.city.x.toFixed(2)}, ${e.city.y.toFixed(2)})) * vec2(1.0, 1.08));
  c = mix(c, mix(vec3(0.80, 0.66, 0.46), vec3(0.90, 0.78, 0.58), mid), smoothstep(${e.city.r.toFixed(2)}, ${(e.city.r*.9).toFixed(2)}, city));
  // Who holds what: blue behind the line, red beyond it.
  float line = front + (vnoise(vec2(p.x * 0.7, front * 0.4)) - 0.5) * 1.9 + sin(p.x * 0.55) * 0.35;
  float side = p.y - line, land = smoothstep(0.1, 0.5, vE.x), fade = smoothstep(26.0, 22.0, p.y) * land;
  vec3 mine = c * vec3(0.42, 0.86, 1.5) + vec3(0.0, 0.03, 0.12), theirs = c * vec3(1.42, 0.60, 0.50) + vec3(0.09, 0.0, 0.0);
  c = mix(c, mix(mine, theirs, smoothstep(-0.06, 0.06, side)), 0.7 * fade);
  c = c * c * 1.12;
  float s = lit(vW, N), nl = max(dot(N, sun), 0.0);
  c = c * (sunColor * nl * s + mix(bounce, sky, N.y * 0.5 + 0.5) * 0.72);
  float cloud = smoothstep(0.45, 0.8, vnoise(p * 0.13 + time * 0.03));
  c *= 1.0 - 0.14 * cloud;
  float band = abs(side), dash = smoothstep(0.42, 0.5, abs(fract(p.x * 1.15 - time * 0.12) - 0.5) + 0.12);
  c = mix(c, vec3(1.0, 0.9, 0.55) * 1.5, (smoothstep(0.075, 0.045, band) * (1.0 - dash) + smoothstep(0.6, 0.0, band) * 0.14) * fade);
  o = vec4(show(haze(c, vW)), 1.0);
}`)(n)),this.sea=g(p,m,t4),this.floor=new n0(e.scene,`GROUND`,200,1),this.air=new n0(e.scene,`AIR`,700,4);let _=new E(7);n.plant((e,t,n,i,a=0,o=r(t,n))=>this.props.push({model:e,x:t,y:n,h:o,turn:a,size:i}),_),this.trace()}trace(){let{sites:e,bends:t,height:n}=this.chart;for(let r=1;r<e.length;r++){let i=e[r-1],a=e[r],o=t[r-1],s=a.x-i.x,c=a.y-i.y,l=Math.hypot(s,c),u=Math.max(2,Math.round((l-2.3)/.42));for(let e=0;e<=u;e++){let t=h2(1.2/l,1-1.2/l,e/u),a=Math.sin(t*Math.PI)*o,d=i.x+s*t-c/l*a,f=i.y+c*t+s/l*a;this.path.push({x:d,y:f,h:Math.max(.05,n(d,f))+.05,leg:r})}}}show(e,t=-1){this.land.visible=this.sea.visible=!0,this.states=e;let n=e=>e<0?this.chart.shore:this.chart.sites[e].front,r=e.lastIndexOf(`won`);this.frontGoal=n(r),this.own.front.value=t>=0&&t===r?n(r-1):this.frontGoal,this.wait=.9,e.forEach((e,n)=>this.wonAt[n]=e===`won`&&n!==t?-9:99),t>=0&&(this.wonAt[t]=this.clock+.9),this.focus=-1,this.settled=!1,this.sparks.clear(),m1.lamp.value.w=0,m1.sun.value.set(-.5,.74,.44).normalize(),m1.sunColor.value.setRGB(1.6,1.4,1.1),m1.sky.value.setRGB(.5,.66,.95),m1.bounce.value.setRGB(.42,.38,.28),m1.fog.value.setRGB(.66,.85,.98)}hide(){this.land.visible=this.sea.visible=!1;for(let e of[this.air,this.floor])e.begin(),e.end()}place(e,t=0){let n=this.chart.sites[e];return this.spot.set(n.x,(n.id===`horse`?1.3:.4)+t,-n.y).project(this.stage.camera),[(this.spot.x*.5+.5)*innerWidth,(.5-this.spot.y*.5)*innerHeight]}draw(e){this.clock+=e;let t=this.clock,n=-1;this.wait-=e,this.wait<=0&&(this.own.front.value+=(this.frontGoal-this.own.front.value)*Math.min(1,e*1.5)),this.cast.begin(),this.air.begin(),this.floor.begin();let r=this.states.every(e=>e===`won`)?t-this.wonAt[this.states.length-1]:0,i=this.chart.id===`persia`&&this.states[1]===`won`&&!r;for(let e of this.props){let n=e.model===`ship`||e.model===`persian_ship`||e.model===`trireme`,i=e.model===`ship`&&r>0?Math.max(0,r-3-(e.x+5)*.55):0,a=Math.min(9,i*i*.05);if(a>=9)continue;let o=e.model===`throne_hill`?this.states[2]===`won`?t-this.wonAt[2]-1:0:/^persian_ship|^pavilion|^banner_eagle/.test(e.model)&&r>0?r-1-e.x*.1:0;o>.5||(this.cast.get(e.model).push(e.x-a*.16,e.h+(n?Math.sin(t*1.3+e.x*2)*.03:0),-e.y+a,e.turn+(n?Math.sin(t*.7+e.x)*.04:0)+(n?Math.min(1,i)*Math.PI:0),e.size*p2((9-a)*.5,0,1)*p2(1-o*2,0,1),0,0,0),e.model===`brazier`&&this.fire(e.x,e.h+.5,e.y,.16))}if(this.chart.id===`troy`)for(let e of[-1,1])this.fire(i4.x+e*1.35,3.24,i4.y-2.42,.2);else this.athens(i,r);let a=this.states.filter(e=>e===`won`).length;for(let e of this.path){let t=e.leg<=a,n=e.leg===a+1,r=t?[.3,.72,1]:n?[1,.95,.75]:[.32,.22,.16];this.floor.push(e.x,e.h-.012,-e.y,.15,0,.13,6,0,0,0,0,.4,0,0,0,0),this.floor.push(e.x,e.h,-e.y,.105,0,.09,7,0,...r,t||n?1:.55,0,0,0,0)}return this.chart.sites.forEach((r,i)=>{let a=this.states[i],o=t-this.wonAt[i];a===`won`&&o>0&&o-e<=0&&(n=i),this.site(r,i,a,o)}),this.sparks.run(e,this.air),this.cast.end(),this.air.end(),this.floor.end(),this.moveCamera(e),n}fire(e,t,n,r){for(let i=0;i<2;i++){let a=(this.clock*1.8+e*3+i/2)%1;this.air.push(e,t+a*r,-n,r*(1.1-a*.6),0,1,5,(i*.4+.2)%1,1,.5,.12,.9*(1-a*a),0,0,0,0)}}site(e,t,n,r){let i=this.clock,a=(e,t,n)=>this.cast.bones[e].row(t,n),o=e.id===`horse`?1.26:e.id===`scamander`?.02:e.at===`sea`?.02+Math.sin(i*1.1)*.03:e.at-.06,s=-e.y,c=n===`open`,l=this.focus===t,u=e.id===`horse`;if(u||this.cast.get(`medallion`).push(e.x,o,s,0,1.22,0,0,0,0,n===`shut`?3:0),c){let t=i*.7%1;this.floor.push(e.x,o+.08,s,1.2+t*.9,0,1.2+t*.9,2,0,...a4,1-t,0,0,0,0),this.floor.push(e.x,o+.09,s,1.65,0,1.65,2,0,...a4,.65,0,0,0,0)}let d=c?e.figure===`scamander`?2:0:n===`won`&&r>0?4:n===`won`?0:3;if(u){if(this.cast.get(`horse`).push(e.x,o,s+.25,Math.PI+.35,.56,0,0,0,0,d),n===`shut`||c)return;r>0&&this.ablaze(r);return}if(g0(this.cast,e.figure,e.x,o+.22-(e.figure===`scamander`?.2:0),s-.15,Math.PI+(c?Math.sin(i*.5+t)*.12:0),1,d,i+t*2.5,c),n===`shut`||n===`won`&&r<0)return;let f=n===`won`,p=f?p2(r*2.2,0,1):1;for(let t=0;t<5;t++){let n=f?-.9+t*.45:0,s=f?e.x+Math.sin(n)*1:e.x-1.02+t%2*.2,l=f?e.y-Math.cos(n)*.95:e.y-.95+t*.42,u=c?Math.max(0,Math.sin(i*5+t*1.9))*.1:0,d=f?Math.abs(Math.sin(i*4.4+t*.8))*.12:0,p=i*1.4+t*.23,m=this.cast.get(this.chart.mine),h=this.cast.get(this.chart.arm),g=f?Math.PI:-.75,_=a(`human`,f?`hop`:`stand`,p),v=a(`human`,f?`cheer`:`javelin`,p),y=.42*(f?r4(p2(r*2-t*.12,0,1)):1);y>.01&&(m.push(s+u,o+.2*(f?1:.95)+d,-l,g,y,_,v),h.push(s+u,o+.2*(f?1:.95)+d,-l,g,y,_,v)),c&&this.cast.get(this.chart.foe).push(e.x+1.02-t%2*.2-u,o+.19,-l,.9+Math.PI*.75,.42,a(`human`,`stand`,0),a(`human`,`march`,p+.4))}let m=this.chart.flags[+!f],h=f?(1-n4(p))*3:0;if(this.cast.get(m).push(e.x-.95,o+.1+h,s-.72,Math.PI,.72*(f?1+.25*Math.sin(Math.PI*p2(r*2.2-1,0,1)):1)),f&&r>.42&&r<.46)for(let t=0;t<26;t++){let n=Math.random()*6.28;this.sparks.add({x:e.x+Math.cos(n)*.5,y:o+.4,z:s+Math.sin(n)*.5,vx:Math.cos(n)*2.4,vy:1+Math.random()*3,vz:Math.sin(n)*2.4,size:t%3?.07:.3,life:.5+Math.random()*.5,shape:t%3?1:0,color:t%3?o4:[.95,.9,.75],weight:t%3?5:0,drag:2,alpha:.9})}c&&Math.random()<(l?.05:.02)&&this.sparks.add({x:e.x+(Math.random()-.5)*1.6,y:o+.6,z:s+.6,size:.24,life:.16,shape:3,color:Math.random()<.5?a4:s4})}athens(e,t){let n=this.clock,{x:r,y:i}=C2,a=this.states[1]===`won`&&t<2.4,o=e||a?`temple_ruin`:`temple`,s=t>2.4?r4(p2((t-2.4)*1.2,0,1)):1;if(n-this.wonAt[1]<0?this.cast.get(`temple`).push(r,.84,-i-.25,.5,.2):this.cast.get(o).push(r,.84,-i-.25,.5,(t>2.4?.25:.2)*s),t>2.4&&t<2.45)for(let e=0;e<24;e++)this.sparks.add({x:r,y:1.2,z:-i-.25,vx:(Math.random()-.5)*3,vy:Math.random()*3,vz:(Math.random()-.5)*3,size:.08,life:.9,shape:1,color:a4,weight:3});if(t>0&&t<9&&Math.random()<.5){let e=[a4,o4,[1,1,1]][Math.floor(Math.random()*3)];this.sparks.add({x:r-2+(Math.random()-.5)*9,y:4.5,z:-i-2+(Math.random()-.5)*6,vx:(Math.random()-.5)*2,vy:1.5,size:.1,life:1.8,shape:9,color:e,weight:2.4,drag:1,spin:5})}if(!e||n-this.wonAt[1]<1.2)return;let c=this.states[2]===`won`;for(let e=0;e<(c?2:7);e++){let t=e*2.4+.8,n=.35+e%3*.34;this.fire(r+Math.cos(t)*n,.62+(e%3?0:.5),i+.1+Math.sin(t)*n*.9,c?.15:.3+e%3*.08)}Math.random()<(c?.04:.14)&&this.sparks.add({x:r+(Math.random()-.5)*1.4,y:1.4,z:-i+(Math.random()-.5),vx:.3,vy:.7,size:.26,grow:3,life:3,shape:0,color:[.2,.17,.2],alpha:.4})}ablaze(e){let t=p2(e/2.5,0,1);for(let e=0;e<9;e++){let n=e*2.4+.8,r=.9+e%3*.5;this.fire(i4.x+Math.cos(n)*r,1.75+e%2*.12,i4.y+.1+Math.sin(n)*r*.9,(.34+e%3*.1)*t)}Math.random()<.16&&this.sparks.add({x:i4.x+(Math.random()-.5)*2.6,y:2.4,z:-i4.y+(Math.random()-.5)*2,vx:.35,vy:.75,size:.32,grow:3,life:3.2,shape:0,color:[.2,.17,.2],alpha:.4});let n=(1-n4(p2(e*1.4,0,1)))*3;for(let e of[-1,1])this.cast.get(`banner_blue`).push(i4.x+e*1.35,3.17+n,-(i4.y-2.42)+.1,Math.PI,.55);if(e<5&&Math.random()<.5){let e=[a4,o4,[1,1,1]][Math.floor(Math.random()*3)];this.sparks.add({x:i4.x+(Math.random()-.5)*5,y:4.5,z:-i4.y+1+(Math.random()-.5)*3,vx:(Math.random()-.5)*2,vy:1.5,size:.1,life:1.8,shape:9,color:e,weight:2.4,drag:1,spin:5})}}moveCamera(e){let t=this.stage.camera,n=Math.tan(t.fov/2*(Math.PI/180)),r=t.aspect>.75,i=Math.max(this.chart.across/(2*n*t.aspect),r?24.5:27),a=.15,o=this.chart.mid[+!r],s=0,c=1;if(this.focus>=0){let e=this.chart.sites[this.focus];i=Math.max(7/(2*n*t.aspect),11.5),a=e.x,o=e.y-i*(r?.13:.19),s=.5,c=.78}let l=this.settled?1-Math.exp(-e*4.2):1;this.settled=!0,this.look.x+=(a+Math.sin(this.clock*.21)*.12-this.look.x)*l,this.look.y+=(s-this.look.y)*l,this.look.z+=(-o-this.look.z)*l,this.dist+=(i-this.dist)*l,this.pitch+=(c-this.pitch)*l,t.position.set(this.look.x,this.look.y+Math.sin(this.pitch)*this.dist,this.look.z+Math.cos(this.pitch)*this.dist),t.up.set(0,1,0),t.lookAt(this.look),t.updateMatrixWorld(),m1.fogRange.value.set(this.dist+12,this.dist+34),this.stage.aimLight(0,-13.5,r?15:10.5,17)}},l4=document.getElementById(`world`),u4=new t,d4=(e,t,n)=>Math.min(n,Math.max(t,e)),f4=()=>{u4.soundOn=_.sound,u4.musicOn=_.music,u4.levels(),ny(_.buzz)};f4();var p4=Math.max(0,F.findIndex(e=>e.id===_.war)),m4=()=>F[p4].battles,h4=e=>v(e).wins>0,g4=e=>e===0||F[e-1].battles.every(e=>h4(e.id)),_4=(e=p4)=>F[e].battles.map((t,n,r)=>h4(t.id)?`won`:(n?h4(r[n-1].id):g4(e))?`open`:`shut`),v4=()=>F.map((e,t)=>({id:e.id,open:g4(t),won:e.battles.filter(e=>h4(e.id)).length,fresh:g4(t)&&!e.battles.some(e=>v(e.id).tries)})),y4=`map`,b4=null,x4=0,S4=0,C4=!1,w4=0,T4=!1,E4=!1,e3=-1,t3=-1,n3=0,r3=0,i3=0,a3=null,o3=new ly(F,u4,{pick:v3,play:(e,t)=>void y3(e,t),pause:e=>t6(e),retry:()=>void(a3?S3(a3.daily?`daily`:`free`):y3(x4,S4)),toMap:()=>void e6(-1),next:()=>void e6(x4+1),settings:f4,hall:e=>void T3(e),look:E3,march:e=>void S3(e),war:e=>void _3(e)});try{await Promise.all([document.fonts.load(`100px "Lilita One"`,`0123×+−`),w1(`./`,[`people`,`giants`,`world`,`scenery`,`stone`,...F[p4].packs],e=>o3.loaded(.05+e*.85))])}catch(e){console.error(e)}var s3=new x1(l4),c3=new Tv(s3,function(){let e={...gy,..._y};return{human:o2(C1.get(`human`),e,a2),giant:o2(C1.get(`giant`),e,a2),chariot:o2(C1.get(`chariot`),vy,new Set),rider:o2(C1.get(`rider`),xy,new Set([13])),elephant:o2(C1.get(`elephant`),Ty,new Set),beast:o2(C1.get(`beast`),r2,new Set),galley:o2(C1.get(`galley`),i2,new Set)}}()),l3=new Ev(s3,c3,new i0,u4),u3=[],d3=u3[p4]=new c4(s3,c3,E2[F[p4].id]),f3=new f2(s3,c3);l3.calm=matchMedia(`(prefers-reduced-motion: reduce)`).matches;var p3=new Map([[p4,Promise.resolve()]]);function m3(e){let t=p3.get(e);return t||((t=w1(`./`,F[e].packs,()=>{})).catch(()=>p3.delete(e)),p3.set(e,t)),t}var h3=()=>Promise.all(F.map((e,t)=>m3(t)));function g3(){y4=`map`,a3=b4=null,C4=!1,o3.calm(),l3.hide(),f3.hide(),d3.show(_4(),e3),o3.showMap(p4,E2[F[p4].id].share,_4(),v4()),u4.setMood(`map`),e3=-1}async function _3(e){if(!E4&&e!==p4&&F[e]&&y4===`map`){E4=!0,await o3.wipe(!0);try{await m3(e),d3.hide(),p4=e,_.war=F[e].id,y(),d3=u3[e]??=new c4(s3,c3,E2[F[e].id])}catch(e){console.error(e)}g3(),t3=-1,await o3.wipe(!1),E4=!1}}function v3(e){E4||y4!==`map`||(e>=0&&![`open`,`won`].includes(_4()[e])?o3.refuse(e):(t3=-1,d3.focus=e,e<0?o3.closeCard():o3.openCard(e)))}async function y3(e,t){if(E4)return;E4=!0,await o3.wipe(!0),x4=e,S4=t,a3=null;let n=m4()[e],r=v(n.id),i=l6.seed||1+Math.floor(Math.random()*1e9);await b3(new ae(n,t,i),i,!p4&&!e&&!r.wins&&r.tries<4),r.tries++,y()}async function b3(e,t,n=!1){d3.hide(),f3.hide(),b4=e,l3.start(e,t),l3.draw(0),y4=`battle`,C4=T4=!1,r3=w4=0,o3.showHud(e,n,a3?a3.done.length:-1),u4.pause(!1),u4.setTheme(e.info.theme),u4.setMood(`march`),await o3.wipe(!1),E4=!1}var x3=0;async function S3(e){if(E4)return;let t=_.trek;e===`on`&&t?.done.length?(a3={daily:t.daily,seed:t.seed,done:[...t.done],carry:t.carry},t.back?_.trek=null:t.back=!0):(a3={daily:e===`daily`,seed:e===`daily`?de():l6.seed||1+Math.floor(Math.random()*1e9),done:[]},_.trek=null),x3=w3(0,0),y(),await C3()}async function C3(){E4=!0,await o3.wipe(!0);try{await h3()}catch(e){console.error(e),g3(),t3=-1,await o3.wipe(!1),E4=!1;return}let{info:e,tier:t,seed:n}=function(e){let t=e.done.length,n=se[function(e,t){let n=[];for(let r=0;n.length<t;r++){let t=new E(e*7+r*131+3).shuffle(se.map((e,t)=>t));r===0?t.sort((e,t)=>(e>2)-+(t>2)):t[0]===n[n.length-1]&&t.push(t.shift()),n.push(...t)}return n.slice(0,t)}(e.seed,t+1)[t]],r=e.carry?.weapon??`bow`,i=Math.max(3,Math.round((e.carry?.men??10)**.75*(10+34*t)**.25)),a=(S(r)*(e.carry?e.carry.rate*e.carry.might:1))**.75*(S(`bow`)*(1+.12*t))**.25/S(r),o=le.filter(e=>S(e)>S(r)*1.05),s=new E(e.seed+t*977);return{info:{...n,start:{men:t?i:10,weapon:r,boost:a},end:i+34+Math.min(34,i*.2),scripts:ce[n.id],weapons:s.shuffle(o).slice(0,2),heat:[.36*ue(t),.6*ue(t)],fury:1+.12*t+.005*t*t,lone:2+.32*t+.07*Math.max(0,t-15)**2,finaleSeconds:n.finaleSeconds*.62,endless:!0},tier:t*.5,seed:e.seed+t*7919}}(a3);await b3(new ae(e,t,n,a3.carry),n)}function w3(e,t){let n=_.march,r=de();n.day!==r&&(n.day=r,n.today={best:0,legs:0});let i=a3.daily?a3.seed===r?[n.today,n.daily]:[n.daily]:[n.free],a=i[0].best;for(let n of i)n.best=Math.max(n.best,e),n.legs=Math.max(n.legs,t);return a}async function T3(e){E4||=(E4=!0,await o3.wipe(!0),e?(d3.hide(),y4=`hall`,f3.show(m4().map(e=>{let t=v(e.id);return{who:e.giant,relic:e.relic,found:t.medals[e.medals.findIndex(e=>e.is===`relic`)],statue:t.wins?t.medals.every(Boolean)?2:1:0}})),o3.showHall()):g3(),await o3.wipe(!1),!1)}function E3(e){E4||y4!==`hall`||(f3.focus=e,o3.about(e))}async function e6(e){if(E4)return;if(y4===`map`){g3();return}a3&&_.trek?.back&&(_.trek=null),y(),E4=!0,await o3.wipe(!0),u4.pause(!1);let t=e3>=0;g3(),t3=e>=0&&m4()[e]?e:-1,n3=t?3:.7,await o3.wipe(!1),E4=!1}function t6(e){y4!==`battle`||E4||w4||C4===e||(C4=e,u4.pause(e&&!document.hidden?!1:e),e?(u4.setMood(`off`),o3.pausePanel()):(o3.closePanel(),u4.setMood(b4.phase===`finale`?`finale`:`march`)))}var n6=-1,r6=0,i6=()=>y4===`battle`&&!C4&&!!b4&&!E4;function a6(e){let t=b4,[n,r]=t.bounds(),i=d4(e,Math.max(-5,n),Math.min(5,r));(r3+=Math.abs(i-t.goal))>4&&o3.hintDone(),t.goal=i}l4.addEventListener(`pointerdown`,e=>{if(u4.wake(),y4===`map`&&(d3.focus>=0||o3.open)&&v3(-1),y4===`hall`&&f3.focus>=0&&E3(-1),i6()){n6=e.pointerId,r6=e.clientX;try{l4.setPointerCapture(e.pointerId)}catch{}}}),l4.addEventListener(`pointermove`,e=>{i6()&&(e.pointerType===`mouse`?a6(l3.centre+(e.clientX-innerWidth/2)*l3.perPixel):e.pointerId===n6&&(a6(b4.goal+(e.clientX-r6)*l3.perPixel*1.3),r6=e.clientX))});var o6=e=>{e.pointerId===n6&&(n6=-1)};l4.addEventListener(`pointerup`,o6),l4.addEventListener(`pointercancel`,o6),addEventListener(`contextmenu`,e=>e.preventDefault());var s6=new Set,c6={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1};addEventListener(`keydown`,e=>{u4.wake(),c6[e.code]&&s6.add(e.code),e.code!==`Escape`&&e.code!==`KeyP`||e.repeat||(y4===`battle`?t6(!C4):o3.blocked?o3.closePanel():y4===`hall`?f3.focus>=0?E3(-1):T3(!1):(d3.focus>=0||o3.open)&&v3(-1))}),addEventListener(`keyup`,e=>s6.delete(e.code)),addEventListener(`blur`,()=>s6.clear()),document.addEventListener(`visibilitychange`,()=>{document.hidden?(s6.clear(),t6(!0),u4.pause(!0)):u4.pause(!1)});var l6={seed:0,bot:null,hold:!1};function u6(e){if(y4===`map`){let t=d3.draw(e);t>=0&&u4.gate(!0);let n=F[p4].id;t===m4().length-1&&!_.over.includes(n)&&(i3=5),i3>0&&!E4&&(i3-=e)<=0&&d3.focus<0&&!o3.blocked&&(_.over.push(n),y(),o3.ending()),m4().forEach((e,t)=>o3.pin(t,...d3.place(t,.2))),t3>=0&&!E4&&!o3.blocked&&(n3-=e)<=0&&v3(t3)}else if(y4===`hall`)f3.draw(e),m4().forEach((e,t)=>o3.pinRelic(t,...f3.place(t)));else if(b4){let t=b4,n=0;if(!C4){n=e*l3.timeScale(e);let r=0;for(let e of s6)r+=c6[e];r&&a6(t.goal+r*13*n);let i=t.phase;for(let e=n;e>1e-6;e-=1/60){let n=Math.min(e,1/60);l6.bot?.(t,n),t.step(n)}i===`march`&&t.phase===`finale`&&u4.setMood(`finale`),u4.setHeat(d4(t.n/90,0,1))}if(n||C4){let e=l3.draw(n);o3.battle(t,n,e,l3.pain)}t.phase!==`won`&&t.phase!==`lost`||C4||(w4+=e,!T4&&w4>(t.phase===`won`?4:2.2)&&(T4=!0,a3?t.phase===`won`?function(e){a3={...a3,done:[...a3.done,e.info.id],carry:e.carry},w3(a3.carry.score,a3.done.length),_.trek={...a3,day:de(),back:!1},y(),C3()}(t):function(e){let t=Math.round((e.before+e.score)/10)*10;w3(t,a3.done.length);let n=_.march,r=a3.daily?a3.seed===n.day?n.today:n.daily:n.free;_.trek=null,y(),o3.marchResult({daily:a3.daily,done:a3.done,fell:e.info.id,score:t,best:r.best,isBest:t>=r.best&&t>x3})}(t):o3.result(m4()[x4],function(e){let t=m4()[x4],n=v(t.id),r=e.phase===`won`,i=r?1+t.stars.filter(t=>e.score>=t).length:0,a=t.medals.map(t=>e.earned(t)),o=a.map((e,t)=>e&&!n.medals[t]),s=r&&e.score>n.best;return r&&(n.wins||(e3=x4),n.wins++,n.tier=Math.max(n.tier,S4),n.stars=Math.max(n.stars,i),s&&(n.best=e.score)),n.medals=n.medals.map((e,t)=>e||a[t]),y(),{won:r,score:Math.round(e.score/10)*10,stars:i,medals:[...n.medals],newMedals:o,isBest:s,relic:e.relic,canNext:r&&!!m4()[x4+1]}}(t))))}o3.tick(e),s3.render(e)}g3(),u4.prepare(),u6(0),o3.loaded(1),o3.ready(),e(`../`),setTimeout(()=>void h3().catch(()=>{}),1500);var d6=performance.now(),f6=e=>{let t=d4((e-d6)/1e3,0,.05);d6=e,l6.hold||u6(t),requestAnimationFrame(f6)};requestAnimationFrame(f6);