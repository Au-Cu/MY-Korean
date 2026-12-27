// Store a course ID and a content anchor, independent of screen width and lesson order.
function resumeRecord(){
 try{
  const r=JSON.parse(localStorage.getItem('my-resume')||'null');
  if(r&&lessonOrder.includes(r.unit)&&Array.isArray(r.open)&&Number.isFinite(r.offset))return r;
 }catch{}
 return null;
}
function resumeButton(){
 const saved=resumeRecord(),next=lessonOrder.find(id=>!systemDone.includes(id));
 const unit=saved?.unit??next??lessonOrder[0];
 return `<button class="resume-course" data-resume="${unit}"><b>${!saved&&next===undefined?'从头复习':'继续学习'}</b><span>第 ${lessonNumber(unit)} 课 · ${course[unit].title}</span><span aria-hidden="true">→</span></button>`;
}
(()=>{
 const anchors='.panel,.rule-pair,.end-row,.phon-question,.vocab-row,.unit-example,.auto-live-example,.quiz-actions,.alphabet-grid,.unit-result';
 let timer;
 function save(){
  clearTimeout(timer);
  const root=document.querySelector('#content .unit');
  if(!root||state.page!=='system'||!Number.isInteger(state.unit))return;
  const nodes=[...root.querySelectorAll(anchors)];
  let index=-1,offset=0;
  if(scrollY>0){
   for(const [i,node] of nodes.entries()){
    const rect=node.getBoundingClientRect();
    if(rect.height&&rect.top<=60){index=i;offset=rect.top}
   }
  }
  const open=[...root.querySelectorAll('details')].flatMap((node,i)=>node.open?[i]:[]);
  const value=JSON.stringify({unit:state.unit,index,offset:Math.round(offset),open,y:Math.round(scrollY)});
  try{if(localStorage.getItem('my-resume')!==value)localStorage.setItem('my-resume',value)}catch{}
 }
 function queue(){clearTimeout(timer);timer=setTimeout(save,650)}
 window.addEventListener('scroll',queue,{passive:true});
 window.addEventListener('pagehide',save);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)save()},true);
 document.addEventListener('toggle',e=>{if(e.target.closest?.('.unit'))queue()},true);
 document.addEventListener('change',e=>{if(e.target.matches('[data-phon-nav]'))queue()},true);
 document.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  if(btn.matches('[data-course-home],[data-mode],[data-go],[data-unit],[data-page],#exit'))save();
  if(btn.matches('[data-unit],#list button'))queue();
  if(!btn.hasAttribute('data-resume'))return;
  const saved=resumeRecord();
  state.unit=Number(btn.dataset.resume);state.page='system';render();
  const root=document.querySelector('#content .unit');
  let y=0;
  if(saved&&saved.unit===state.unit){
   root.querySelectorAll('details').forEach((d,i)=>d.open=saved.open.includes(i));
   const anchor=root.querySelectorAll(anchors)[saved.index];
   y=anchor?.getBoundingClientRect().height?scrollY+anchor.getBoundingClientRect().top-saved.offset:saved.y;
  }
  window.scrollTo(0,y||0);queue();
 },true);
})();
