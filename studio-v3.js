const projects=[
{id:'beyond-orbit',title:'BEYOND THE ORBIT',sub:'한계를 넘어 새로운 가능성으로',category:'title',label:'TITLE SEQUENCE',type:'개인 교육 과제',tools:'After Effects · Premiere Pro · ChatGPT · Google Veo',desc:'SF 우주를 소재로 한 타이틀 시퀀스. 우주선이 블랙홀과 새로운 공간을 통과하는 서사를 타이포그래피와 모션그래픽으로 시각화했습니다.'},
{id:'kyoto',title:'KYOTO',sub:'여행 광고 영상',category:'commercial',label:'COMMERCIAL FILM',type:'개인 실습 및 창작 프로젝트',tools:'Premiere Pro · ChatGPT · Google Flow',desc:'교토의 전통과 풍경을 담은 여행 홍보 영상입니다. 핵심 장면을 선별하고 색상 보정과 디졸브로 영상의 분위기를 연결했습니다.'},
{id:'cold-pork',title:'냉삼주의보',sub:'음식 광고 영상',category:'commercial',label:'COMMERCIAL FILM',type:'개인 실습 및 창작 프로젝트',tools:'ChatGPT · Google Flow · Premiere Pro',desc:'냉동 삼겹살의 조리 과정과 음식 클로즈업을 중심으로 식욕을 자극하는 광고 영상을 제작했습니다. 참조 이미지와 색상 보정으로 장면 간 일관성을 높였습니다.'},
{id:'songyeon',title:'송연 한정식',sub:'한정식 홍보 영상',category:'commercial',label:'COMMERCIAL FILM',type:'개인 실습 및 창작 프로젝트',tools:'ChatGPT · Google Flow · Premiere Pro',desc:'한정식의 매력과 분위기를 영상으로 표현한 창작 홍보 프로젝트입니다.'},
{id:'dodram',title:'도드람한돈',sub:'제품 광고 영상 · 팀 프로젝트',category:'commercial',label:'COMMERCIAL FILM',type:'팀 프로젝트',tools:'Premiere Pro · After Effects',desc:'콘셉트 및 시나리오 기획, 스토리보드, 캐릭터 디자인·애니메이션, 촬영·편집과 합성, 팀 일정 및 업무 조율에 참여했습니다. 제작 방향 공유와 역할 분담을 통해 완성했습니다.'},
{id:'starbucks',title:'STARBUCKS — BETTER EVERYDAY',sub:'스타벅스 홍보 영상',category:'commercial',label:'BRAND PROMOTION',type:'개인 실습 및 창작 프로젝트',tools:'Google Flow · ChatGPT · Premiere Pro',desc:'제품과 소비자 경험을 자연스럽게 연결하는 브랜드 홍보 영상입니다. 스토리보드를 수정하고 참조 이미지를 활용해 표현 방향을 조율했습니다.'},
{id:'mungs',title:"MUNG'S",sub:'멍뭉이 캐릭터 영상',category:'character',label:'CHARACTER ANIMATION',type:'개인 브랜딩 프로젝트',tools:'ChatGPT · Google Flow · After Effects · Premiere Pro',desc:'멍뭉이 캐릭터의 개성을 모션그래픽과 영상으로 표현했습니다. 파티클 효과, 캐릭터 합성, 등장 타이밍과 배경의 조화를 조정했습니다.'},
{id:'reborn',title:'ReBorn',sub:'시네필름 — 새로운 시작',category:'cinema',label:'CINEMATIC FILM',type:'창작 영상',tools:'Premiere Pro · After Effects',desc:'버려진 휴지가 꽃으로 변하는 과정을 통해 변화와 재탄생을 표현했습니다. 소재의 변화를 클로즈업으로 강조하고 단계별 서사를 구성했습니다.'},
{id:'beginning',title:'THE BEGINNING',sub:'그린컴퓨터아카데미 천안 홍보',category:'commercial',label:'SHORT-FORM CONTENT',type:'개인 실습 및 창작 프로젝트',tools:'After Effects · Premiere Pro · ChatGPT · Google Flow',vertical:true,desc:'배우는 순간, 가능성이 시작된다는 메시지를 전달하는 세로형 홍보 영상입니다. 브랜드 디자인과 9:16 안전영역, 파티클 및 발광 효과를 고려했습니다.'},
{id:'kinetic',title:'KINETIC SYSTEM',sub:'키네틱 모션 실습',category:'motion',label:'MOTION GRAPHICS LAB',type:'개인 기술 학습 및 실습',tools:'After Effects',desc:'반복 애니메이션의 움직임을 구현하고 속성을 조정하며 모션그래픽 기능을 실습했습니다.'},
{id:'counter',title:'NUMBER COUNTER',sub:'숫자 카운터 실습',category:'motion',label:'MOTION GRAPHICS LAB',type:'개인 기술 학습 및 실습',tools:'After Effects',desc:'익스프레션을 활용해 숫자 변화와 표시 형식을 구현했습니다.'},
{id:'hud',title:'SIGNAL DETECTION HUD',sub:'HUD 그래픽 실습',category:'motion',label:'MOTION GRAPHICS LAB',type:'개인 기술 학습 및 실습',tools:'After Effects',desc:'HUD 그래픽에 필요한 모션과 레이어 구조를 실습했습니다.'},
{id:'loading',title:'LOADING SYSTEM',sub:'로딩 모션 실습',category:'motion',label:'MOTION GRAPHICS LAB',type:'개인 기술 학습 및 실습',tools:'After Effects',desc:'익스프레션으로 로딩 바와 퍼센트 수치를 연결해 동기화했습니다.'},
{id:'audio',title:'AUDIO REACTIVE',sub:'오디오 반응형 애니메이션',category:'motion',label:'MOTION GRAPHICS LAB',type:'개인 기술 학습 및 실습',tools:'After Effects',desc:'오디오와 그래픽 움직임을 연동하고 반응 강도와 움직임 범위를 조절했습니다.'}
];
const root=document.querySelector('#projects'),dialog=document.querySelector('#project-dialog'),media=document.querySelector('#dialog-media'),asset=p=>'./assets/projects/'+p.id;
function make(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el}
for(const p of projects){
 const card=make('article','project');card.dataset.category=p.category;card.id='card-'+p.id;
 const thumb=make('a','thumb'+(p.vertical?' vertical':''));thumb.href='#project-'+p.id;thumb.setAttribute('aria-label',p.title+' 영상 보기');const img=make('img');img.src=asset(p)+'.jpg';img.alt=p.title+' 실제 영상 컷';img.loading='lazy';thumb.append(img,make('span','play','▶'));thumb.lastChild.setAttribute('aria-hidden','true');
 const copy=make('div','project-copy');copy.append(make('p','project-type',p.label),make('h3','',p.title),make('p','project-sub',p.sub));const foot=make('div','project-foot');foot.append(make('span','',p.type));const go=make('a','go');go.href=thumb.href;go.setAttribute('aria-label',p.title+' 상세 보기');const goImg=make('img');goImg.src='./assets/buttons/go-default.png';goImg.alt='';go.append(goImg);foot.append(go);copy.append(foot);card.append(thumb,copy);root.append(card);
}
function filter(cat){let count=0;for(const c of root.children){c.hidden=cat!=='all'&&c.dataset.category!==cat;if(!c.hidden)count++}document.querySelector('#results').textContent=count+'개 프로젝트';document.querySelectorAll('.filter').forEach(b=>{const active=b.dataset.filter===cat;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))})}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>filter(b.dataset.filter)));filter('all');
let lastFocus=null,current=null;
function stopMedia(){const v=media.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}media.replaceChildren()}
function renderProject(p){if(!dialog.open)lastFocus=document.activeElement;current=p;document.querySelector('#dialog-category').textContent=p.label;document.querySelector('#dialog-title').textContent=p.title;document.querySelector('#dialog-subtitle').textContent=p.sub;document.querySelector('#dialog-description').textContent=p.desc;document.querySelector('#copy-status').textContent='';
 const dl=document.querySelector('#dialog-meta');dl.replaceChildren();for(const [k,v] of [['제작 유형',p.type],['사용 도구',p.tools]])dl.append(make('dt','',k),make('dd','',v));
 stopMedia();const video=make('video');video.controls=true;video.playsInline=true;video.preload='metadata';video.poster=asset(p)+'.jpg';video.src=asset(p)+'.mp4';video.setAttribute('aria-label',p.title+' 영상');media.append(video);document.querySelector('#direct-video').href=video.src;
 if(!dialog.open)dialog.showModal();document.querySelector('.close').focus();
}
function closeProject(returnToGallery=true){
 if(!dialog.open)return;
 const focusTarget=lastFocus;current=null;lastFocus=null;
 stopMedia();dialog.close();
 if(returnToGallery&&location.hash.startsWith('#project-'))history.replaceState(null,'',location.pathname+location.search+'#things');
 if(focusTarget?.isConnected&&focusTarget!==document.body)focusTarget.focus({preventScroll:true});
}
function syncHash(){const p=projects.find(p=>location.hash==='#project-'+p.id);if(p){if(!dialog.open||current!==p)renderProject(p)}else if(dialog.open)closeProject(false)}
window.addEventListener('hashchange',syncHash);syncHash();
dialog.querySelector('.close').addEventListener('click',()=>closeProject());
dialog.addEventListener('click',e=>{if(e.target===dialog)closeProject()});
dialog.addEventListener('cancel',e=>{e.preventDefault();closeProject()});
document.querySelector('#copy-link').addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText(location.href);status.textContent='링크를 복사했습니다.'}catch{status.textContent='주소창의 링크를 복사해 주세요.'}});
const menu=document.querySelector('.menu-button'),nav=document.querySelector('.nav');function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기')}menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
document.querySelectorAll('.nav-item').forEach(link=>{const img=link.querySelector('img');const pressed=on=>{link.classList.toggle('pressed',on);img.src=on?img.dataset.full:img.dataset.head};link.addEventListener('pointerdown',()=>pressed(true));for(const e of ['pointerup','pointercancel','pointerleave','blur'])link.addEventListener(e,()=>pressed(false));link.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){if(e.key===' ')e.preventDefault();pressed(true)}});link.addEventListener('keyup',e=>{if(e.key==='Enter'||e.key===' '){pressed(false);if(e.key===' ')link.click()}});link.addEventListener('click',()=>setMenu(false))});document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});const topButton=document.querySelector('.top');window.addEventListener('scroll',()=>topButton.classList.toggle('show',scrollY>420),{passive:true});
