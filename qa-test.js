const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/morsekit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent;
const set=(s,v)=>{$(s).value=v;$(s).dispatchEvent(new w.Event('input',{bubbles:true}))};
setTimeout(()=>{click($('#intro'));},100);
setTimeout(()=>{
 try{
  ok(txt('#intro h1')==='MorseKit','intro title');
  ok($('#intro').classList.contains('hide'),'intro tap-to-skip');
  ok($('.heroImg').getAttribute('src')==='morsekit-hero.webp','hero image');
  ok($('.flatImg').getAttribute('src')==='morsekit-flatlay.webp','flatlay image');
  ok($('#coach').classList.contains('show'),'coach shows first visit');
  ok(txt('#coachTitle').indexOf('Tap the brass key')>0,'coach step 1');
  click($('#coachNext'));ok(txt('#coachTitle').indexOf('Translate')>0,'coach step 2');
  click($('#coachNext'));ok(txt('#coachTitle').indexOf('Train your ears')>0,'coach step 3');
  click($('#coachNext'));ok(!$('#coach').classList.contains('show'),'coach ends');
  // translator defaults: HELLO WORLD
  ok(txt('#morseOut')==='.... . .-.. .-.. --- / .-- --- .-. .-.. -..','encode HELLO WORLD: '+txt('#morseOut'));
  ok(txt('#morseMeta').indexOf('10 characters')===0,'meta chars '+txt('#morseMeta'));
  ok(txt('#wpmBadge')==='12 WPM','wpm badge');
  ok(txt('#wpmNote').indexOf('100 ms')>0,'dot 100ms at 12wpm');
  set('#plainIn','SOS');ok(txt('#morseOut')==='... --- ...','encode SOS');
  set('#plainIn','India 2026');ok(txt('#morseOut')==='.. -. -.. .. .- / ..--- ----- ..--- -....','encode INDIA 2026: '+txt('#morseOut'));
  set('#plainIn','What?');ok(txt('#morseOut')==='.-- .... .- - ..--..','encode WHAT?');
  set('#wpm','20');ok(txt('#wpmNote').indexOf('60 ms')>0,'dot 60ms at 20wpm '+txt('#wpmNote'));
  set('#wpm','12');
  // decode
  set('#morseIn','... --- ...');click($('#decodeBtn'));
  ok(txt('#decodeOut')==='It reads: SOS','decode SOS '+txt('#decodeOut'));
  ok($('#plainIn').value==='SOS','decode loads translator');
  set('#morseIn','.... . .-.. .-.. ---   .-- --- .-. .-.. -..');click($('#decodeBtn'));
  ok(txt('#decodeOut')==='It reads: HELLO WORLD','decode triple-space words '+txt('#decodeOut'));
  set('#morseIn','.-.-.-');click($('#decodeBtn'));
  ok(txt('#decodeOut')==='It reads: .','decode period');
  set('#morseIn','......');click($('#decodeBtn'));
  ok(txt('#decodeOut')==='It reads: ?','decode unknown -> ?');
  // saved messages: 3 samples
  ok($$('#msgList .msg').length===3,'3 sample msgs');
  ok(txt('#statSaved')==='3','stat saved 3');
  set('#plainIn','ABHI');click($('#saveMsg'));
  ok($$('#msgList .msg').length===4,'save adds msg');
  ok(txt('#msgList').indexOf('.- -... .... ..')>=0,'saved ABHI morse');
  click($('#removeSamples'));
  ok($$('#msgList .msg').length===1,'remove samples keeps user msg');
  ok(txt('#msgList').indexOf('ABHI')>=0,'user msg survives');
  // chart
  ok($$('.cell').length===36,'36 chart cells');
  const cellA=$$('.cell').find(c=>c.getAttribute('data-cell')==='A');
  ok(cellA.textContent.indexOf('.-')>=0&&cellA.textContent.indexOf('di-dah')>=0,'cell A code+tune');
  const cell0=$$('.cell').find(c=>c.getAttribute('data-cell')==='0');
  ok(cell0.textContent.indexOf('-----')>=0,'cell 0 code');
  click(cellA);
  ok(txt('#statLearned')==='1/36','chart tap marks learned '+txt('#statLearned'));
  // signals + guides
  ok($$('.signal').length===8,'8 signals');
  ok($$('.guide').length===6,'6 guides');
  ok(txt('#signalGrid').indexOf('... --- ...')>=0,'SOS signal code');
  // target
  ok(txt('#targetWord')==='SOS','target SOS first');
  ok(txt('#targetMorse')==='... --- ...','target morse');
  click($('#targetCheck'));
  ok(txt('#targetVerdict').indexOf('Nothing sent yet')===0,'empty check verdict');
  click($('#targetNext'));ok(txt('#targetWord')==='HELLO','target next HELLO');
  ok(txt('#targetMorse')==='.... . .-.. .-.. ---','target HELLO morse');
  // tap key: simulate dot (fast) then dash via pointer events with time control
  const key=$('#tapKey');
  const down=()=>key.dispatchEvent(new w.Event('pointerdown',{bubbles:true}));
  const up=()=>key.dispatchEvent(new w.Event('pointerup',{bubbles:true}));
  // dot
  down();up();
  ok(txt('#tapMorse')==='.','tap dot shows . got '+txt('#tapMorse'));
  ok(txt('#statTapped')==='1','tapped count 1');
  // dash: monkeypatch Date.now
  const realNow=w.Date.now;let fake=realNow();
  w.Date.now=()=>fake;
  down();fake+=400;up();
  w.Date.now=realNow;
  ok(txt('#tapMorse')==='.-','tap dash appends .- got '+txt('#tapMorse'));
  click($('#tapBack'));ok(txt('#tapMorse')==='Your signal will appear here','backspace clears current');
  // tap SOS fully with commit via word space button
  const tapSeq=seq=>{seq.split('').forEach(m=>{if(m==='.'){down();up()}else{let f=w.Date.now();const rn=w.Date.now;w.Date.now=()=>f;down();f+=400;up();w.Date.now=rn}})};
  tapSeq('...');click($('#tapSpace')); // commits S then slash - remove slash effect by backspace? slash stays
  ok(txt('#tapText')==='S','tap ... decodes S got '+txt('#tapText'));
  click($('#tapBack')); // remove slash
  tapSeq('---');click($('#tapSpace'));click($('#tapBack'));
  tapSeq('...'); 
  // check target: current target HELLO, tapped SOS -> bad verdict naming SOS
  click($('#targetCheck'));
  ok(txt('#tapText')==='SOS','tapped SOS text '+txt('#tapText'));
  ok(txt('#targetVerdict').indexOf('read SOS')>0,'verdict names SOS: '+txt('#targetVerdict'));
  // go back to SOS target: cycle 9 more
  for(let i=0;i<9;i++)click($('#targetNext'));
  ok(txt('#targetWord')==='SOS','target cycles back to SOS');
  tapSeq('...');click($('#tapSpace'));click($('#tapBack'));
  tapSeq('---');click($('#tapSpace'));click($('#tapBack'));
  tapSeq('...');
  click($('#targetCheck'));
  ok(txt('#targetVerdict').indexOf('loud and clear')>0,'correct SOS verdict');
  ok(txt('#targetScore')==='1','target score 1');
  click($('#tapClear'));ok(txt('#tapText')==='-','clear resets');
  // quiz
  ok($$('[data-opt]').length===4,'quiz 4 options');
  const opts=$$('[data-opt]').map(b=>b.getAttribute('data-opt'));
  ok(new Set(opts).size===4,'quiz options unique');
  // answer wrong then right in next round: find correct via verdict after wrong, or click each? Use internal: click first, check class
  const first=$$('[data-opt]')[0];click(first);
  const rightBtn=$$('[data-opt]').find(b=>b.classList.contains('right'));
  ok(!!rightBtn,'quiz reveals right answer');
  const wasRight=first===rightBtn;
  ok(txt('#quizScore')===(wasRight?'1':'0'),'quiz score matches correctness');
  ok(txt('#quizVerdict').length>10,'quiz verdict text');
  click($('#quizNext'));
  ok(txt('#quizRound')==='2','quiz round 2');
  ok($$('[data-opt]').every(b=>!b.classList.contains('right')&&!b.classList.contains('wrong')),'quiz reset classes');
  // play buttons should not throw in jsdom (no AudioContext)
  click($('#playBtn'));click($('#quizPlay'));click($('#heroSos'));click($('#stopBtn'));
  ok(true,'play buttons no throw');
  // copy summary (clipboard fallback)
  click($('#copySummary'));ok(txt('#toast').indexOf('copied')>0,'copy summary toast');
  // persistence
  const saved=JSON.parse(w.localStorage.getItem('morsekit-v1'));
  ok(saved&&saved.msgs.length===1&&saved.msgs[0].text==='ABHI','localStorage msgs');
  ok(saved.learned.indexOf('A')>=0,'localStorage learned A');
  ok(saved.targetScore===1,'localStorage targetScore');
  ok(saved.seen===true,'localStorage seen');
  // erase two-tap
  click($('#eraseAll'));ok(txt('#eraseAll').indexOf('Tap again')===0,'erase arm');
  click($('#eraseAll'));
  ok($$('#msgList .msg').length===0,'erase clears msgs');
  ok(txt('#statLearned')==='0/36','erase clears learned');
  ok(errors.length===0,'zero uncaught errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION '+e.stack)}
 console.log('PASS '+pass+' FAIL '+fail);
 fails.forEach(f=>console.log('FAIL: '+f));
 process.exit(fail?1:0);
},700);
