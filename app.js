const khmer = [
  '\u1780\u17b6\u179a\u179a\u179f\u17cb\u1793\u17c5\u1782\u17ba\u1787\u17b6\u1780\u17b6\u179a\u179a\u17c0\u1793\u179f\u17bc\u178f\u17d2\u179a',
  '\u1794\u17c9\u17bb\u1793\u17d2\u178f\u17c2 \u178f\u17be\u17a2\u17d2\u1793\u1780\u178f\u17d2\u179b\u17b6\u1794\u17cb\u179f\u17bd\u179a\u1781\u17d2\u179b\u17bd\u1793\u17a0\u17be\u1799\u1791\u17c1?',
  '\u1798\u1793\u17bb\u179f\u17d2\u179f\u1782\u17d2\u1794\u17cb\u179a\u17bc\u1794\u1798\u17b6\u1793\u1795\u17d2\u179b\u17bc\u179c\u179a\u1794\u179f\u17cb\u1781\u17d2\u179b\u17bd\u1793',
  '\u1780\u17bb\u17c6\u1797\u17d0\u1799\u1781\u17d2\u179b\u17b6\u1785\u1793\u17b9\u1784\u1780\u17b6\u179a\u1785\u17b6\u1794\u17cb\u1795\u17d2\u178f\u17be\u1798\u1790\u17d2\u1798\u17b8',
  '\u1796\u17d2\u179a\u17c4\u17c7\u1787\u17b8\u179c\u17b7\u178f \u1782\u17ba\u1787\u17b6\u178a\u17c6\u178e\u17be\u179a',
  '\u1785\u17bc\u179a\u179a\u179f\u17cb\u1793\u17c5\u1787\u17b6\u1798\u17bd\u1799\u1780\u17d2\u178f\u17b8\u179f\u17d2\u179a\u1798\u17c3',
  '\u1780\u17bb\u17c6\u17b2\u17d2\u1799\u17a2\u178f\u17b8\u178f\u1780\u17b6\u179b\u1780\u17c6\u178e\u178f\u17cb\u17a2\u1793\u17b6\u1782\u178f'
];
const times=[['00:03.75','00:05.40'],['00:06.20','00:09.10'],['00:09.10','00:12.82'],['00:13.06','00:16.48'],['00:18.28','00:19.34'],['00:25.75','00:28.63'],['00:28.63','00:31.81'],['00:32.22','00:36.78'],['00:36.78','00:39.53'],['00:39.53','00:43.68'],['00:46.54','00:48.44'],['00:48.44','00:51.49'],['00:51.49','00:54.67'],['00:55.35','00:57.82']];
const rows=times.map((t,i)=>[t[0],t[1],khmer[i%khmer.length],i===2?'Female':'Male','Ready']);
const $=s=>document.querySelector(s);let selectedIndex=1,playing=false,timer;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2200)};
const parseTime=v=>{const p=v.replace(',','.').split(':').map(Number);return p.length===3?p[0]*3600+p[1]*60+p[2]:p[0]*60+p[1]};
const formatTime=v=>{if(!Number.isFinite(v))return '00:00.00';return String(Math.floor(v/60)).padStart(2,'0')+':'+(v%60).toFixed(2).padStart(5,'0')};
function renderRows(){const box=$('#rows');box.innerHTML='';rows.forEach((r,i)=>{const el=document.createElement('div');el.className='script-row'+(i===selectedIndex?' selected':'');el.dataset.index=i;el.innerHTML=`<span class="row-time editable" data-key="0">${r[0]}</span><span class="row-time editable" data-key="1">${r[1]}</span><span class="editable text-cell" data-key="2">${r[2]}</span><span class="voice">◉ ${r[3]}⌄</span><span class="status"><button class="audio-btn">▶</button>${r[4]}</span>`;el.onclick=()=>{selectedIndex=i;renderRows();syncMediaToRow(i)};el.ondblclick=e=>{if(e.target.classList.contains('editable'))editCell(e.target)};el.querySelector('.voice').onclick=e=>{e.stopPropagation();rows[i][3]=rows[i][3]==='Male'?'Female':'Male';renderRows();toast(`Voice changed to ${rows[i][3]}`)};el.querySelector('.audio-btn').onclick=e=>{e.stopPropagation();selectedIndex=i;syncMediaToRow(i);speakRow(i)};box.appendChild(el)});renderTracks()}
function editCell(node){const i=+node.closest('.script-row').dataset.index,k=+node.dataset.key;const input=k===3?document.createElement('select'):document.createElement('input');if(k===3){input.innerHTML='<option>Male</option><option>Female</option>';input.value=rows[i][k]}else input.value=rows[i][k];node.replaceWith(input);input.focus();input.onblur=()=>{rows[i][k]=input.value;renderRows()};input.onkeydown=e=>{if(e.key==='Enter')input.blur()}}
function renderTracks(){['#textTrack','#audioTrack'].forEach(s=>$(s).innerHTML='');rows.forEach((r,i)=>{const b=document.createElement('i');b.style.cssText=`left:${i*12+2}%;width:9%;position:absolute;height:24px;top:8px;background:${i===selectedIndex?'#a574ff':'#28a57e'};border-radius:2px`;$('#textTrack').appendChild(b);const a=b.cloneNode();a.style.background='#5e58bc';a.style.height='15px';a.style.top='13px';$('#audioTrack').appendChild(a)})}
function syncMediaToRow(i){const m=$('#media');if(m?.tagName==='VIDEO')m.currentTime=parseTime(rows[i][0])}
function playMedia(){const m=$('#media');if(m?.tagName==='VIDEO'){m.play();playing=true;$('#playBtn').textContent='❚❚ Pause'}else $('#playBtn').click()}
function speakRow(i){if('speechSynthesis' in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(rows[i][2]);u.lang='km-KH';u.rate=.92;speechSynthesis.speak(u);toast('Playing Khmer voice preview')}else toast('Voice preview is not supported in this browser')}
function setMedia(file){
  if(!file||(!file.type.startsWith('video')&&!file.type.startsWith('image'))){toast('Please choose a video or image file');return}
  const url=URL.createObjectURL(file),p=$('#preview');p.classList.remove('empty');p.classList.add('has-media');
  p.innerHTML=file.type.startsWith('video')?`<video id="media" src="${url}" controls></video><button class="replace-media" type="button">Replace media</button>`:`<img id="media" src="${url}" alt="uploaded media"><button class="replace-media" type="button">Replace media</button>`;
  $('#mediaName').textContent=file.name;$('#preview').querySelector('.replace-media').onclick=()=>openMediaPicker();
  const m=$('#media');if(m.tagName==='VIDEO'){m.onloadedmetadata=()=>$('#duration').textContent=formatTime(m.duration);m.ontimeupdate=()=>{$('.playhead').style.left=(m.currentTime/m.duration*100)+'%';$('#timecode').textContent=formatTime(m.currentTime)}}toast('Media uploaded successfully')
}
function openMediaPicker(){let input=$('#fileInput');if(!input){input=document.createElement('input');input.id='fileInput';input.type='file';input.accept='video/*,image/*';input.hidden=true;document.body.appendChild(input);input.onchange=e=>{if(e.target.files[0])setMedia(e.target.files[0])}}input.value='';input.click()}
$('#uploadBtn').onclick=()=>openMediaPicker();$('#fileInput').onchange=e=>e.target.files[0]&&setMedia(e.target.files[0]);$('#addAsset').onclick=()=>openMediaPicker();
const dropZone=$('.preview-wrap');dropZone.ondragenter=e=>{e.preventDefault();dropZone.classList.add('dragging')};dropZone.ondragover=e=>{e.preventDefault();e.dataTransfer.dropEffect='copy';dropZone.classList.add('dragging')};dropZone.ondragleave=e=>{if(e.target===dropZone)dropZone.classList.remove('dragging')};dropZone.ondrop=e=>{e.preventDefault();dropZone.classList.remove('dragging');const file=e.dataTransfer.files&&e.dataTransfer.files[0];setMedia(file)};$('#volume').oninput=e=>{const m=$('#media');if(m?.tagName==='VIDEO')m.volume=e.target.value/100};
$('#addText').onclick=()=>{rows.push(['00:58.00','01:01.00','\u1785\u17bb\u1785\u1796\u17b8\u179a\u178a\u1784\u178a\u17be\u1798\u17d2\u1794\u17b8\u1780\u17c2\u17a2\u178f\u17d2\u1790\u1794\u1791','Male','Pending']);selectedIndex=rows.length-1;renderRows();toast('New subtitle added')};
$('#deleteBtn').onclick=()=>{if(rows.length){rows.splice(selectedIndex,1);selectedIndex=Math.max(0,selectedIndex-1);renderRows();toast('Subtitle deleted')}};$('#editBtn').onclick=()=>{const s=document.querySelector('.script-row.selected .text-cell');if(s)editCell(s)};
$('#findBtn').onclick=()=>{const old=prompt('Find text:');if(!old)return;const replacement=prompt('Replace with:')??'';rows.forEach(r=>r[2]=r[2].split(old).join(replacement));renderRows();toast('Text replaced')};$('#scanBtn').onclick=()=>toast('Scanning characters...');$('#recapBtn').onclick=()=>toast('Recap created');$('#translateBtn').onclick=()=>toast('Translation prepared');$('#generateBtn').onclick=()=>{rows.forEach(r=>r[4]='Ready');renderRows();toast('Audio generated')};
$('#playBtn').onclick=()=>{const m=$('#media');if(m?.tagName==='VIDEO'){if(m.paused){m.play();playing=true;$('#playBtn').textContent='❚❚ Pause'}else{m.pause();playing=false;$('#playBtn').textContent='▶ Play'}}else{playing=!playing;$('#playBtn').textContent=playing?'❚❚ Pause':'▶ Play';if(playing)timer=setInterval(()=>$('.playhead').style.left=((parseFloat($('.playhead').style.left||'2')+.35)%98)+'%',100);else clearInterval(timer)}};
$('#stopBtn').onclick=()=>{const m=$('#media');if(m?.tagName==='VIDEO'){m.pause();m.currentTime=0}playing=false;clearInterval(timer);$('.playhead').style.left='2%';$('#playBtn').textContent='▶ Play'};
$('#exportSrt').onclick=()=>{const s=rows.map((r,i)=>`${i+1}\n00:${r[0].replace('.',',')} --> 00:${r[1].replace('.',',')}\n${r[2]}\n`).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/plain;charset=utf-8'}));a.download='storydub-subtitles.srt';a.click();toast('SRT exported')};
$('#importSrt').onclick=()=>{const input=document.createElement('input');input.type='file';input.accept='.srt,.vtt,text/plain';input.onchange=async e=>{const text=await e.target.files[0].text(),out=[];text.replace(/\r/g,'').split(/\n\s*\n/).forEach(block=>{const l=block.split('\n').map(x=>x.trim()).filter(Boolean),t=l.find(x=>x.includes('-->'));if(t){const [a,b]=t.split(/\s*-->\s*/),content=l.slice(l.indexOf(t)+1).join(' ');if(content)out.push([a.replace(',','.'),b.replace(',','.'),content,'Male','Pending'])}});if(out.length){rows.splice(0,rows.length,...out);selectedIndex=0;renderRows();toast(`${out.length} subtitle lines imported`)}else toast('No subtitle lines found')};input.click()};
document.querySelectorAll('.top-btn')[0].onclick=()=>{localStorage.setItem('storydub-project',JSON.stringify(rows));toast('Project saved in this browser')};document.querySelectorAll('.top-btn')[1].onclick=()=>toast('Settings ready for API configuration');$('#addBatch').onclick=()=>toast('Added to batch queue');$('#exportVideo').onclick=()=>toast('Export queue started');
$('#timeline').onclick=e=>{if(!e.target.closest('.track-area'))return;const area=$('.track-area'),pct=(e.clientX-area.getBoundingClientRect().left)/area.clientWidth;selectedIndex=Math.min(rows.length-1,Math.max(0,Math.floor(pct*rows.length)));renderRows();syncMediaToRow(selectedIndex)};
const saved=localStorage.getItem('storydub-project');if(saved)try{rows.splice(0,rows.length,...JSON.parse(saved))}catch{}renderRows();

// Telegram Mini App integration. The editor still works normally in a browser.
(function initTelegram(){
  const tg=window.Telegram&&window.Telegram.WebApp;
  if(!tg)return;
  tg.ready();
  tg.expand();
  if(tg.disableVerticalSwipes)tg.disableVerticalSwipes();
  document.documentElement.style.setProperty('--tg-bg',tg.backgroundColor||'#11121b');
  if(tg.colorScheme==='light')document.body.classList.add('tg-light');
  const user=tg.initDataUnsafe&&tg.initDataUnsafe.user;
  if(user){const badge=document.createElement('span');badge.className='tg-user';badge.textContent=(user.first_name||'Telegram user');document.querySelector('.top-actions')?.prepend(badge)}
  if(tg.MainButton){
    tg.MainButton.setText('SAVE PROJECT');
    tg.MainButton.setParams({color:'#7858f4',text_color:'#ffffff'});
    tg.MainButton.onClick(()=>{localStorage.setItem('storydub-project',JSON.stringify(rows));tg.showPopup({title:'StoryDub Studio',message:'Project saved on this device.',buttons:[{type:'ok'}]})});
    tg.MainButton.show();
  }
  if(tg.BackButton)tg.BackButton.onClick(()=>tg.close());
})();
