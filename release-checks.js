/* v1.5.0-dev.4 — regression fixes for the approved Blueprint. */
function simpValidSet(e,s){
 if(!e.name?.trim()||!numeric(s.reps)||!Number.isFinite(Number(s.reps))||Number(s.reps)<=0)return false;
 if(!['time','distance'].includes(e.kind)&&!Number.isInteger(Number(s.reps)))return false;
 if(!['body','time'].includes(e.kind)&&(!numeric(s.kg)||!Number.isFinite(Number(s.kg))||Number(s.kg)<0))return false;
 return s.rpe==null||s.rpe===''||numeric(s.rpe)&&Number.isFinite(Number(s.rpe))&&Number(s.rpe)>=0&&Number(s.rpe)<=10;
}
function simpReplayOrder(logs){let days=new Map();for(let [i,l] of logs.entries()){let rows=days.get(l.date)||[];rows.push({l,i});days.set(l.date,rows)}return [...days].sort((a,b)=>a[0].localeCompare(b[0])).flatMap(([date,rows])=>(simpNewRules(date)?simpOrderRows(rows):rows).map(x=>x.l))}
// Do not rely on iOS preserving select() after a finger tap. First actual edit replaces the entire prefill.
function simpPrefillBefore(ev,el){if(!el.classList.contains('remembered')||!ev.cancelable||ev.isComposing)return;let t=ev.inputType;if(t.startsWith('delete')){ev.preventDefault();el.value='';el.dispatchEvent(new Event('input',{bubbles:true}));return}if(t.startsWith('insert')){let data=ev.data??ev.dataTransfer?.getData('text/plain');if(data==null){el.select();return}if(!/^\d*[.,]?\d*$/.test(data))return;ev.preventDefault();el.value=data;el.dispatchEvent(new Event('input',{bubbles:true}));el.setSelectionRange(el.value.length,el.value.length)}}
// A pair is a block. Moving either partner moves the whole block past the neighbouring exercise or pair.
function simpMoveBlock(a,i,d){if(!a[i]||![-1,1].includes(d))return false;let bounds=j=>{let id=a[j].supersetId;if(!id)return [j,j];let indices=a.map((e,k)=>e.supersetId===id?k:-1).filter(k=>k>=0);return indices.length===2&&indices[1]===indices[0]+1?indices:[j,j]};let [lo,hi]=bounds(i),j=d<0?lo-1:hi+1;if(!a[j])return false;let [l,h]=bounds(j),block=a.slice(lo,hi+1),other=a.slice(l,h+1);a.splice(Math.min(l,lo),block.length+other.length,...(d<0?[...block,...other]:[...other,...block]));return true}
move=function(i,d){let a=db.draft?.exercises;if(!a)return;let old=new Set(a.filter((_,k)=>opened.has(k)));if(!simpMoveBlock(a,i,d))return;opened.clear();a.forEach((e,k)=>{if(old.has(e))opened.add(k)});relabelExercises();save();render()};
moveSlot=function(i,d){if(editing?.slots&&simpMoveBlock(editing.slots,i,d))render()};
histMove=function(i,d){let a=hist?.l.exercises;if(!a)return;let old=new Set(a.filter((_,k)=>hist.open.has(k)));if(!simpMoveBlock(a,i,d))return;hist.open=new Set(a.map((e,k)=>old.has(e)?k:-1).filter(k=>k>=0));histRender()};
// Include movement in the historical pair menu, without allowing a one-sided replacement.
const d4HistMenu=simpHistMenu;simpHistMenu=function(i){let e=hist?.l.exercises[i];if(!e?.supersetId)return d4HistMenu(i);simpMenu(e.name,[['Supersatz nach oben verschieben',()=>histMove(i,-1)],['Supersatz nach unten verschieben',()=>histMove(i,1)],['Supersatz auflösen',()=>{simpHistUnpair(i);histRender()}],['Aufwärmsatz hinzufügen',()=>histAddSet(i,true)],['Übung entfernen',()=>histRemove(i)]])};
// Focus must be released when a set is explicitly confirmed. The stored values are not cleared.
const d4ToggleSet=toggleSet;toggleSet=function(i,j){let e=db.draft?.exercises[i],s=e?.sets[j];if(!s)return;if(!s.done&&!simpValidSet(e,s))return alert('Bitte gültige Satzwerte erfassen.');document.activeElement?.blur();return d4ToggleSet(i,j)};
// A removed empty Wild Slot must never redirect a permanent replacement to another exercise.
function simpRepairDraftTargets(){let d=db.draft;if(!d||!d.templateId||d.engine||d.challenge||d.academy)return false;let t=(db.templates||[]).find(x=>x.id===d.templateId);if(!t?.slots)return false;let changed=false;for(let e of d.exercises||[]){if(Object.hasOwn(e,'wild')){delete e.wild;changed=true}if(e.target&&Object.hasOwn(e.target,'wild')){delete e.target.wild;changed=true}if(!Number.isInteger(e.targetIndex))continue;let expected=e.target?.exerciseId||e.exerciseId,candidates=t.slots.map((s,i)=>s.exerciseId===expected&&(!e.target||sameTarget(s,e.target))?i:-1).filter(i=>i>=0);let chosen=candidates.length===1?candidates[0]:null;if(chosen===null){delete e.targetIndex;changed=true}else if(chosen!==e.targetIndex){e.targetIndex=chosen;changed=true}}return changed}
const d4Migrate=simpMigrate;simpMigrate=function(){let changed=d4Migrate();if(db.simplicity.draftTargets!==1){changed=simpRepairDraftTargets()||changed;db.simplicity.draftTargets=1;return true}return changed};
permanentSlot=function(e){let t=(db.templates||[]).find(t=>t.id===db.draft?.templateId),slot=Number.isInteger(e.targetIndex)?t?.slots?.[e.targetIndex]:null;return slot&&slot.exerciseId===(e.target?.exerciseId||e.exerciseId)?slot:null};

function simpWiseSets(e){return workSets(e).filter(s=>simpValidSet(e,s))}
// Exports use the same per-log regular/recovery awards as the Chronicles; legacy health records remain in JSON only.
const d4Sheets=bearExportSheets;bearExportSheets=function(){let sheets=d4Sheets(),m=masteryLedger(),a=sheets.find(x=>x.name==='Activities');if(a){a.headers.push(...['STR','END','AGI','DIS','VIT'].map(x=>x+' AP (regulär)'),...['STR','END','AGI','DIS','VIT'].map(x=>x+' AP (Recovery)'));a.rows.forEach((r,i)=>r.push(...(m.rewards.get(db.logs[i])||apZero()),...(m.bonus.get(db.logs[i])||apZero())))}let attrs=['STR','END','AGI','DIS','VIT'];sheets.push({name:'Mastery',headers:['Attribut','Current','Peak','Lifetime (regulär)','Maintenance AP','Schonfrist (aktive Tage)'],rows:attrs.map((n,i)=>[n,m.total[i],m.peak[i],m.lifetime[i],m.states[i].maintenance,m.states[i].grace])},{name:'Daily Rewards',headers:['Datum','Rest & Roam VIT','Roots DIS','Roots VIT'],rows:[...new Set([...Object.keys(m.restReward),...Object.keys(m.ritualAwards)])].sort().map(d=>[d,m.restReward[d]?5:0,m.ritualAwards[d]?.[3]||0,m.ritualAwards[d]?.[4]||0])});return sheets};

/* v1.5.0-dev.5 — close specific Blueprint interaction gaps. */
// Ritual management returning from the library preserves its actual scroll position after every successful action.
function simpRitualRestore(){if(ritualView==='library')requestAnimationFrame(()=>scrollTo(0,simpRitualScroll))}
const d5RitualSave=saveRitual;saveRitual=function(){let from=ritualView;let r=d5RitualSave();if(from==='edit'&&ritualView==='library')simpRitualRestore();return r};
const d5RitualAction=polishRitualAction;polishRitualAction=function(k){let from=ritualView;let r=d5RitualAction(k);if(from==='edit'&&ritualView==='library')simpRitualRestore();return r};
// Each metric component has its own measurement series; use explicit, interpretable legend and tooltip text.
function simpVitalChartRows(d,rows){let parts=d.id==='bp'?[['value','Systolisch','mmHg'],['extra','Diastolisch','mmHg']]:d.id==='activity'?[['value','Moderat','min'],['extra','Intensiv','min']]:[['value',d.name,d.unit]];return rows.flatMap(r=>parts.map(([k,n,u])=>({d:r.end,v:r[k],series:JSON.stringify([n,u,...JSON.parse(lvSeries(r))]),label:[n,u,r.source,r.device,r.method,r.modality,r.aggregation].filter(Boolean).join(' · ')})))}
// Parent-route snapshots restore the parent filters; retain a separate Chronicle snapshot so re-entering the list does not reset its own state.
let simpChronSnapshot=null;
function simpRememberChronicle(){simpChronSnapshot={limit:simpChronLimit,type:chronType,from:chronFrom,to:chronTo,days:[...chronDayState],activities:[...chronActivityState],scroll:scrollY}}
const d5ChronOpen=chronOpen;chronOpen=function(v){let was=chronView;if(page==='CHRONICLES'&&was==='daily'&&v!=='daily'&&!refRhythmReturn)simpRememberChronicle();let restore=v==='daily'&&was!=='daily'&&!refRhythmReturn?simpChronSnapshot:null;let r=d5ChronOpen(v);if(restore&&page==='CHRONICLES'&&chronView==='daily'){simpChronLimit=restore.limit;chronType=restore.type;chronFrom=restore.from;chronTo=restore.to;chronDayState.clear();restore.days.forEach(([k,x])=>chronDayState.set(k,x));chronActivityState.clear();restore.activities.forEach(x=>chronActivityState.add(x));render();for(let x of app.querySelectorAll('.chronDay'))x.open=chronDayState.get(x.dataset.date)??x.dataset.date===day();requestAnimationFrame(()=>scrollTo(0,restore.scroll))}return r};
// Never retain stale view identities after replacing the complete savegame.
const d5Restore=commitRestore;commitRestore=function(){let old=db;let r=d5Restore();if(db!==old)simpChronSnapshot=null;return r};

/* v1.5.0-dev.6 — historical planning integrity. No reward-rule changes. */
// AP snapshots remain the sole authority for Roots. UI snapshots also retain
// non-reward rituals from the first successful save under this version.
function integrityRitualSchedule(){return ritualDefs().filter(r=>!r.archived&&!r.deleted).map(r=>({id:r.id,days:[...r.days].sort((a,b)=>a-b)})).sort((a,b)=>a.id.localeCompare(b.id))}
function integrityRitualRows(date,includeRecorded=true){
 const defs=ritualDefs(), plans=db.mastery?.ritualUiPlans||[], snap=plans.filter(p=>p.date<=date).at(-1),wd=(new Date(date+'T12:00:00').getDay()+6)%7;
 const ids=new Set(masteryPlanAt(date).map(x=>x.id));
 if(snap){for(const r of snap.items)if(r.days.includes(wd))ids.add(r.id)}
 else if(date===day())for(const r of defs)if(r.attribute==='none'&&!r.deleted&&!r.archived&&r.days.includes(wd))ids.add(r.id);
 if(includeRecorded)for(const id of Object.keys(db.rituals?.[date]||{}))ids.add(id);
 const byId=new Map(defs.map(r=>[r.id,r]));
 return [...defs.filter(r=>ids.has(r.id)),...[...ids].filter(id=>!byId.has(id)).map(id=>({id,name:id,desc:'',icon:'leaf',attribute:'none',days:[]}))];
}
simpDayVisible=date=>integrityRitualRows(date,true);
function integritySeedRitualUi(){
 if(!db.mastery||db.mastery.ritualUiPlans?.length)return;
 // Only reconstruct today's known AP schedule; older non-AP plans cannot be inferred.
 const ap=db.mastery.plans.filter(p=>p.date<=day()).at(-1)?.items||[];
 const map=new Map(ap.map(r=>[r.id,{id:r.id,days:[...r.days]}]));
 for(const r of ritualDefs())if(r.attribute==='none'&&!r.deleted&&!r.archived&&!map.has(r.id))map.set(r.id,{id:r.id,days:[...r.days]});
 db.mastery.ritualUiPlans=[{date:day(),items:[...map.values()].map(r=>({...r,days:r.days.sort((a,b)=>a-b)})).sort((a,b)=>a.id.localeCompare(b.id))}];
}
const integrityOldSnapshot=masterySnapshotPlans;
masterySnapshotPlans=function(){
 if(!db.mastery)return;
 integritySeedRitualUi();integrityOldSnapshot();
 const plans=db.mastery.ritualUiPlans,date=masteryNext(day()),items=integrityRitualSchedule(),last=plans.at(-1);
 // Do not reorder or rewrite future snapshots imported from another date context.
 if(last?.date>date)return;
 if(last?.date===date){if(JSON.stringify(plans.at(-2)?.items)===JSON.stringify(items))plans.pop();else last.items=items}
 else if(JSON.stringify(last?.items)!==JSON.stringify(items))plans.push({date,items});
};
const integrityOldRitualStore=polishRitualStore;
polishRitualStore=function(x){
 const before=structuredClone(db);
 try{integritySeedRitualUi();if(!integrityOldRitualStore(x)){db=before;return false}return true}
 catch(e){db=before;alert('Ritual konnte nicht gespeichert werden.');return false}
};
// Current-week exceptions take precedence over the permanent plan. Freeze only
// already past/completed rows when there is no explicit weekly exception.
const integrityOldCurrentWeek=currentWeek;
currentWeek=function(){
 const w=integrityOldCurrentWeek();if(db.weekOverrides?.[weekKey()])return w;
 const frozen=db.simplicity?.mainFrozen||{};
 return w.map((r,i)=>frozen[weekDate(i)]||r);
};
function integrityFreezeMain(extra=[]){
 if(db.weekOverrides?.[weekKey()])return;
 const w=currentWeek();let frozen=db.simplicity.mainFrozen??={};
 for(let i=0;i<7;i++){const d=weekDate(i);if(d<day()||missionDone(w[i][1],d)||extra.includes(i))frozen[d]??=[...w[i]]}
}
function integrityPlanTransaction(change){
 const before=structuredClone(db);
 try{change();
  // Persist the plan, dated rest snapshots and future rest markers together.
  const map=db.apRestDays??={};for(let i=0;i<7;i++){let d=weekDate(i);if(d>=day())map[d]=currentWeek()[i][1]==='Rest & Roam'}
  if(!save()){db=before;return false}return true;
 }catch(e){db=before;alert('Wochenplan konnte nicht gespeichert werden.');return false}
}
swapDay=function(i){
 if(!Number.isInteger(i)||i<0||i>6)return false;
 if(selected<0){selected=i;render();return false}
 const j=selected;selected=-1;if(i===j){render();return false}
 const permanent=scope==='always',w=permanent?(db.weekPlan||week):currentWeek();
 if(!permanent&&[i,j].some(k=>weekDate(k)<day()||missionDone(w[k][1],weekDate(k)))){alert('Diese Main Quest ist bereits abgeschlossen oder liegt in der Vergangenheit.');render();return false}
 const a=w.map(r=>[...r]);[a[i],a[j]]=[[a[i][0],...a[j].slice(1)],[a[j][0],...a[i].slice(1)]];
 const ok=integrityPlanTransaction(()=>{if(permanent){const effective=currentWeek();const completed=[i,j].some(k=>missionDone(effective[k][1],weekDate(k)));integrityFreezeMain(completed?[i,j]:[]);db.weekPlan=a}else(db.weekOverrides??={})[weekKey()]=a});
 render();return ok;
};
savePlan=function(){
 const next=planDraft.map(r=>[r[0],r[1],r[1]==='Rest & Roam'?'Regeneration':r[1]==='Keine Vorgabe'?'Freier Tag':templateByName(r[1])?.kind==='strength'?'Krafttraining':templateByName(r[1])?.kind==='endurance'?'Cardio':'Sunday Side Quest']);
 const base=db.weekPlan||week, effective=currentWeek().map(r=>[...r]), changed=next.map((r,i)=>r[1]!==base[i][1]);
 if(integrityPlanTransaction(()=>{integrityFreezeMain();if(db.weekOverrides?.[weekKey()]){db.weekOverrides[weekKey()]=effective.map((r,i)=>changed[i]&&weekDate(i)>=day()&&!missionDone(r[1],weekDate(i))?[...next[i]]:r)}db.weekPlan=next})){simpWeekOpen=true;backPanel()}

};
const integrityOldScheduledDays=simpScheduledDays;
simpScheduledDays=function(kind,c,date=day(),base=false){
 const days=integrityOldScheduledDays(kind,c,date,base);if(base)return days;
 const k=simpPlanKey(kind,c),monday=simpWeekFor(date),over=db.simplicity?.sideWeeks?.[monday];if(over&&Object.hasOwn(over,k))return days;
 const frozen=db.simplicity?.sideFrozen||{},result=new Set(days);
 for(let i=0;i<7;i++){const f=frozen[masteryNext(monday,i)];if(f&&Object.hasOwn(f,k)){if(f[k])result.add(i);else result.delete(i)}}
 return [...result].sort((a,b)=>a-b);
};
const integrityOldMoveSide=simpMoveSide;
simpMoveSide=function(kind,id,from,to,permanent){
 const item=simpSideItems().find(x=>x.kind===kind&&(kind==='wild'||x.c.id===id));
 if(!item||!Number.isInteger(from)||!Number.isInteger(to)||from<0||from>6||to<0||to>6||from===to)return false;
 const baseDays=simpScheduledDays(kind,item.c,day(),permanent);
 if(!baseDays.includes(from)||baseDays.includes(to)||!permanent&&(weekDate(from)<day()||weekDate(to)<day()||simpSideDone(kind,item.c,weekDate(from))||simpSideDone(kind,item.c,weekDate(to))))return false;
 const before=structuredClone(db),k=simpPlanKey(kind,item.c),oldDays=simpScheduledDays(kind,item.c);
 if(permanent&&!Object.hasOwn(db.simplicity?.sideWeeks?.[weekKey()]||{},k)){
  const frozen=db.simplicity.sideFrozen??={};
  const completed=[from,to].some(i=>simpSideDone(kind,item.c,weekDate(i)));
  for(const i of [from,to]){const d=weekDate(i);if(d<day()||completed){const row=frozen[d]??={};if(!Object.hasOwn(row,k))row[k]=oldDays.includes(i)}}
 }
 const ok=integrityOldMoveSide(kind,id,from,to,permanent);if(!ok)db=before;return ok;
};
// Preserve the previously recorded rest marker on a storage failure as well.
apTrackRest=function(){
 const previous=structuredClone(db.apRestDays),mastery=structuredClone(db.mastery);let map=db.apRestDays??={},changed=false;
 for(let i=0;i<7;i++){const d=weekDate(i);if(d<day())continue;const value=currentWeek()[i]?.[1]==='Rest & Roam';if(map[d]!==value){map[d]=value;changed=true}}
 if(changed&&!save()){if(previous===undefined)delete db.apRestDays;else db.apRestDays=previous;db.mastery=mastery}
};
const integrityOldValidate=validateBackup;
validateBackup=function(x){
 const result=integrityOldValidate(x),p=x.mastery?.ritualUiPlans,f=x.simplicity?.mainFrozen,s=x.simplicity?.sideFrozen;
 if(p!==undefined&&(!Array.isArray(p)||!p.length||p.some((r,i)=>!backupObject(r)||!heartDateOK(r.date)||(i>0&&r.date<=p[i-1].date)||!Array.isArray(r.items)||new Set(r.items.map(v=>v?.id)).size!==r.items.length||r.items.some(v=>!backupObject(v)||typeof v.id!=='string'||!v.id||!Array.isArray(v.days)||new Set(v.days).size!==v.days.length||v.days.some(d=>!Number.isInteger(d)||d<0||d>6)))))throw Error('Ungültige Ritualplan-Ansichtshistorie.');
 if(f!==undefined&&(!backupObject(f)||Object.entries(f).some(([d,r])=>!heartDateOK(d)||!Array.isArray(r)||r.length!==3||r.some(v=>typeof v!=='string'))))throw Error('Ungültige historische Wochenplan-Zeile.');
 if(s!==undefined&&(!backupObject(s)||Object.entries(s).some(([d,v])=>!heartDateOK(d)||!backupObject(v)||Object.entries(v).some(([k,b])=>!/^(wild|(?:academy|challenge|boss):.+)$/.test(k)||typeof b!=='boolean'))))throw Error('Ungültige historische Side-Quest-Zeile.');
 return result;
};

// An existing dev.5 installation may not otherwise write on its first launch.
function integrityEnsureRitualUi(){if(db.mastery&&!db.mastery.ritualUiPlans?.length){const before=structuredClone(db);if(!save())db=before}}

// dev.11: direct weekly editors share the same historical protection as the Weekly Quest Log.
function integrityFreezeDirectSide(kind,c,next){
 const key=simpPlanKey(kind,c),before=c.days||[],after=next||[];
 if(Object.hasOwn(db.simplicity?.sideWeeks?.[weekKey()]||{},key))return;
 const effective=simpScheduledDays(kind,c),changed=Array.from({length:7},(_,i)=>i).filter(i=>before.includes(i)!==after.includes(i));
 const completed=changed.some(i=>simpSideDone(kind,c,weekDate(i)));
 const frozen=db.simplicity.sideFrozen??={};
 for(const i of changed){const date=weekDate(i);if(date<day()||completed){const row=frozen[date]??={};if(!Object.hasOwn(row,key))row[key]=effective.includes(i)}}
}

/* dev.16: actual Force/Challenge durations; canonical seconds, no implicit rounding of untouched history. */
function woodActualTimeText(s){return Object.hasOwn(s,'woodInvalidTime')?s.woodInvalidTime:numeric(s.reps)?clockMinutes(Number(s.reps)/60):String(s.reps??'')}
function woodActualTimeField(s,i,j,historical,aria='reps'){
 let remembered=!historical&&s.prefill?.reps&&!s.done,invalid=Object.hasOwn(s,'woodInvalidTime');
 return `<input class="woodActualTime ${remembered?'remembered':''}" aria-label="${esc(aria)}" type="text" inputmode="numeric" autocomplete="off" placeholder="HH:MM:SS" value="${esc(woodActualTimeText(s))}" pattern="[0-9]{2,}:[0-5][0-9]:[0-5][0-9]" ${invalid?'aria-invalid="true" title="Bitte gültige Dauer eingeben."':''} onfocus="if(this.classList.contains('remembered'))this.select()" onbeforeinput="simpTimeBeforeSet(event,this)" oninput="woodActualTimeChange(this,${i},${j},${historical})">`;
}
function simpTimeBeforeSet(ev,el){
 if(!ev.cancelable||ev.isComposing)return;
 let t=ev.inputType;
 if(t.startsWith('delete')&&(el.classList.contains('remembered')||el.selectionStart===0&&el.selectionEnd===el.value.length)){ev.preventDefault();el.value='';el.dispatchEvent(new Event('input',{bubbles:true}));return}
 if(el.classList.contains('remembered')&&t==='insertText'&&/^\d+$/.test(ev.data||'')){el.value='00:00:00';el.setSelectionRange(0,0)}
 simpTimeBefore(ev,el);
}
function woodActualSeconds(value){if(value==='')return '';try{let n=timeSeconds(value);return Number.isSafeInteger(n)&&n>0?n:null}catch{return null}}
function woodActualValidity(el){let n=woodActualSeconds(el.value),msg=n===null?'Bitte positive Dauer als HH:MM:SS eingeben.':'';el.setCustomValidity(msg);el.setAttribute('aria-invalid',String(!!msg));el.title=msg;return n}
function woodActualTimeChange(el,i,j,historical){
 let s=(historical?hist?.l:db.draft)?.exercises[i]?.sets[j];if(!s)return;
 let n=woodActualValidity(el),before=structuredClone(s);
 if(n===null){s.woodInvalidTime=el.value;s.reps=''}else{delete s.woodInvalidTime;s.reps=n===''?'':String(n)}
 if(s.prefill)delete s.prefill.reps;el.classList.remove('remembered');
 if(!historical&&!save()){
  for(let k of Object.keys(s))delete s[k];Object.assign(s,before);el.value=woodActualTimeText(s);woodActualValidity(el);if(s.prefill?.reps&&!s.done)el.classList.add('remembered');
 }
}
function woodWireHistoricalTime(el,s){el.type='text';el.inputMode='numeric';el.classList.add('woodActualTime');el.placeholder='HH:MM:SS';el.autocomplete='off';el.value=s.done!==false?woodActualTimeText(s):'';el.dataset.woodInitial=el.value;el.setAttribute('onbeforeinput','simpTimeBeforeSet(event,this)');el.addEventListener('input',()=>{el.dataset.woodEdited='true';woodActualValidity(el)})}
function woodReadHistoricalTime(el,s){if(el.dataset.woodEdited!=='true'&&el.value===el.dataset.woodInitial&&s.done!==false&&numeric(s.reps))return Number(s.reps);return woodActualSeconds(el.value)??NaN}
function woodHasInvalidTime(d){return (d?.exercises||[]).some(e=>e.kind==='time'&&e.sets.some(s=>Object.hasOwn(s,'woodInvalidTime')))}
const woodFinishForce=finish;finish=function(){if(woodHasInvalidTime(db.draft))return alert('Bitte ungültige Zeitwerte korrigieren oder leeren.');return woodFinishForce()};
const woodFinishChallenge=finishSpecial;finishSpecial=function(){if(db.draft?.challenge&&woodHasInvalidTime(db.draft))return alert('Bitte ungültige Zeitwerte korrigieren oder leeren.');return woodFinishChallenge()};
const woodChallengeToggle=challengeToggle;challengeToggle=function(i){let e=db.draft?.exercises[i],s=e?.sets[0];if(e?.kind==='time'&&!s.done&&!(numeric(s.reps)&&Number(s.reps)>0))return alert('Bitte tatsächliche Dauer erfassen.');return woodChallengeToggle(i)};
function woodChallengeConfirmAll(){let a=db.draft?.exercises||[];if(woodHasInvalidTime(db.draft))return alert('Bitte ungültige Zeitwerte korrigieren oder leeren.');a.forEach(e=>e.sets[0].done=e.intervalMode!=='rest'&&(e.kind!=='time'||numeric(e.sets[0].reps)&&Number(e.sets[0].reps)>0));save();render()}

const woodHistSave=histSave;histSave=function(){if(woodHasInvalidTime(hist?.l))return alert("Bitte ungültige Zeitwerte korrigieren oder leeren.");return woodHistSave()};

/* dev.19: active Engine measurement fields and Vital Signs form validation. */
function woodEngineInteger(k){return ['pulse','maxPulse','steps','floors','elevation'].includes(k)}
function woodFieldFeedback(el,msg){el.setCustomValidity(msg);el.setAttribute('aria-invalid',String(!!msg));const note=el.parentElement.querySelector('.woodFieldError');if(note){note.hidden=!msg;note.textContent=msg}return !msg}
function woodEngineField(label,k,obj,scope,i=-1,unit=''){
 const clock=k==='minutes',raw=(scope==='live'?db.draft?.engine?.woodLiveErrors:obj?.woodInputErrors)?.[k],v=raw??(clock?clockMinutes(obj?.[k]||0):obj?.[k]??''),msg=raw!==undefined?'Bitte gültigen Messwert eingeben.':'';
 return `<label class="woodDuration">${esc(label)}<input type="text" inputmode="${clock||woodEngineInteger(k)?'numeric':'decimal'}" data-wood-engine="${k}" value="${esc(v)}" autocomplete="off" ${clock?'placeholder="HH:MM:SS" onbeforeinput="simpTimeBefore(event,this)"':''} aria-invalid="${!!msg}" oninput="woodEngineCheck(this,'${k}')" onchange="woodEngineCommit(this,'${scope}',${i},'${k}')"><small class="woodFieldError" aria-live="polite" ${msg?'':'hidden'}>${msg}</small>${unit?`<small>${esc(unit)}</small>`:''}</label>`;
}
function woodEngineValue(el,k){if(k==='minutes'){try{let n=timeSeconds(el.value);return Number.isSafeInteger(n)?n/60:NaN}catch{return NaN}}return woodNumberParse(el.value,woodEngineInteger(k),0,null,true)}
function woodEngineCheck(el,k){const v=woodEngineValue(el,k);woodFieldFeedback(el,Number.isNaN(v)?(k==='minutes'?'Bitte Dauer als HH:MM:SS eingeben.':'Bitte gültigen Messwert eingeben.'):'');return v}
function woodEngineCommit(el,scope,i,k){const e=db.draft?.engine;if(!e)return;const obj=scope==='live'?(e.liveValues??={}):scope==='summary'?e.metrics:e.segments[i];if(!obj)return;const v=woodEngineCheck(el,k);if(Number.isNaN(v)){(scope==='live'?(e.woodLiveErrors??={}):(obj.woodInputErrors??={}))[k]=el.value;return false}
 const before=structuredClone(db.draft);const errors=scope==='live'?e.woodLiveErrors:obj.woodInputErrors;if(errors){delete errors[k];if(!Object.keys(errors).length){if(scope==='live')delete e.woodLiveErrors;else delete obj.woodInputErrors}}
 if(scope==='live'){segmentClose();(e.liveValues??={})[k]=v;if(db.draft.timer.end)segmentStart()}else obj[k]=v;
 if(!save()){db.draft=before;const restored=before.engine,target=scope==='live'?restored:scope==='summary'?restored.metrics:restored.segments[i];(scope==='live'?(target.woodLiveErrors??={}):(target.woodInputErrors??={}))[k]=el.value;woodFieldFeedback(el,'Speichern fehlgeschlagen. Bitte erneut versuchen.');return false}
 if(k==='minutes'){const t=document.getElementById('segtime'+i);if(t)t.textContent=durationText(v)}refreshEngineCriteria();return true;
}
function woodEngineInvalid(){const e=db.draft?.engine;if(!e)return false;const fields=[e.metrics,e.liveValues,...(e.segments||[])];return !!Object.keys(e.woodLiveErrors||{}).length||fields.some(x=>x?.woodInputErrors&&Object.keys(x.woodInputErrors).length)||[...app.querySelectorAll('[data-wood-engine]')].some(el=>!el.validity.valid||el.getAttribute('aria-invalid')==='true')}
const wood19Summary=specialSummary;specialSummary=function(){if(woodEngineInvalid())return alert('Bitte ungültige Engine-Messwerte korrigieren oder leeren.');return wood19Summary()};
const wood19Finish=finishSpecial;finishSpecial=function(){if(woodEngineInvalid())return alert('Bitte ungültige Engine-Messwerte korrigieren oder leeren.');return wood19Finish()};
const wood19NewSegment=newLiveSegment;newLiveSegment=function(){if(woodEngineInvalid())return alert('Bitte ungültige Engine-Messwerte korrigieren oder leeren.');return wood19NewSegment()};
function woodVitalNumber(raw,integer,allowNegative=false){let s=String(raw??'').trim();if(!s)return null;if(allowNegative&&s.startsWith('-')){let n=woodNumberParse(s.slice(1),integer,0,null);return -n}return woodNumberParse(s,integer,0,null)}
function woodVitalMarkup(h,id,prefix=''){
 const value=prefix?'v_'+id:'value',extra=prefix?'x_'+id:'extra',days=prefix?'days_'+id:'days';
 return h.replace(/<input\b[^>]*\bname="([^"]+)"[^>]*>/g,(tag,n)=>{if(![value,extra,days].includes(n))return tag;const clock=n===value&&id==='sleep',integer=n===days||n===extra&&id==='sleep'||n===value&&id==='steps';if(!clock){tag=tag.replace(/type="[^"]*"/,'type="text"').replace(/inputmode="[^"]*"/g,'');tag=tag.replace(/>$/,` inputmode="${integer?'numeric':'decimal'}">`)}return (tag.includes('oninput=')?tag.replace(/oninput="([^"]*)"/,'oninput="$1;woodVitalReset(this)"').replace(/>$/,' data-wood-vital>'):tag.replace(/>$/,' data-wood-vital oninput="woodVitalReset(this)">'))+'<small class="woodFieldError" aria-live="polite" hidden></small>'});
}
const wood19VitalForm=lvVitalForm;lvVitalForm=function(){return woodVitalMarkup(wood19VitalForm(),lvId).replace(/(<input name="value"[^>]*?)inputmode="numeric"/,(_m,a)=>a+'inputmode="'+(lvId==='steps'&&LV().vitals.find(x=>x.id===lvEdit)?.aggregation==='average'?'decimal':'numeric')+'"')};
const wood19BatchMetric=simpBatchMetric;simpBatchMetric=function(d){return woodVitalMarkup(wood19BatchMetric(d),d.id,'batch')};
function woodVitalValidate(f,id,batch=false){const value=f.elements[batch?'v_'+id:'value'],extra=f.elements[batch?'x_'+id:'extra'],days=f.elements[batch?'days_'+id:'days'];if(!value)return true;const period=batch?lvV(f,'period')==='period':lvV(f,'aggregation')!=='single',agg=batch?lvV(f,'agg_'+id):lvV(f,'aggregation'),custom=LV().custom.some(x=>x.id===id),old=!batch?LV().vitals.find(x=>x.id===lvEdit):null;
 let ok=true;const bad=(el,msg)=>{if(el){woodFieldFeedback(el,msg);el.closest('details')?.setAttribute('open','');ok=false}};
 const raw=value.value.trim();if(!raw){if(!batch)bad(value,'Bitte Messwert eingeben.');if(extra?.value.trim())bad(value,'Bitte auch den Hauptmesswert eingeben.');return ok}
 let n;try{n=id==='sleep'?simpSleepHours(raw):woodVitalNumber(raw,id==='steps'&&!(period&&agg==='average'),custom);if(!Number.isFinite(n)&&!(old&&raw===String(old.value)))bad(value,'Bitte gültigen Messwert eingeben.')}catch{bad(value,'Bitte Dauer als HH:MM:SS eingeben.')}
 if(['bp','activity'].includes(id)&&!extra?.value.trim())bad(extra,'Bitte zweiten Messwert eingeben.');
 if(extra?.value.trim()&&!Number.isFinite(woodVitalNumber(extra.value,id==='sleep')))bad(extra,'Bitte gültigen zweiten Messwert eingeben.');
 if(period&&days?.value.trim()&&(!Number.isSafeInteger(woodVitalNumber(days.value,true))||woodVitalNumber(days.value,true)<1))bad(days,'Bitte positive ganze Anzahl Tage eingeben.');
 return ok;
}
const wood19SaveVital=lvSaveVital;lvSaveVital=function(f){if(!woodVitalValidate(f,lvId))return;return wood19SaveVital(f)};
const wood19SaveBatch=lvSaveBatch;lvSaveBatch=function(f){let ok=true;for(const d of lvDefs().filter(d=>!LV().disabled.includes(d.id)))if(!woodVitalValidate(f,d.id,true))ok=false;if(ok)return wood19SaveBatch(f)};

function woodVitalReset(el){const root=el.closest('.simpBatchMetric')||el.form;for(const x of root?.querySelectorAll('[data-wood-vital]')||[])woodFieldFeedback(x,'')}
function woodVitalStepMode(f){const single=f.elements.value,batch=f.elements.v_steps;if(single&&lvId==='steps')single.inputMode=lvV(f,'aggregation')==='average'?'decimal':'numeric';if(batch)batch.inputMode=lvV(f,'period')==='period'&&lvV(f,'agg_steps')==='average'?'decimal':'numeric'}
document.addEventListener('change',ev=>{const el=ev.target,f=el.form;if(!f?.matches('.lvForm')||el.tagName!=='SELECT')return;if(['period','aggregation'].includes(el.name)||el.name.startsWith('agg_')){woodVitalReset(el);woodVitalStepMode(f)}});

/* dev.20: Vital metadata validation, without rewriting historical measurements. */
function woodVitalMetaMarkup(html){return html.replace(/<(input|select)\b[^>]*\bname="([^"\s]+)"[^>]*>/g,(tag,_type,n)=>/^(start|end|date|source(?:_.+)?|aggregation|period|agg_.+|name|unit|cat)$/.test(n)?tag.replace(/>$/,' data-wood-vital-meta>')+'<small class="woodFieldError" aria-live="polite" hidden></small>':tag)}
// For selects, put the message after the closing tag (not inside the select).
function woodVitalMetaFields(html){return woodVitalMetaMarkup(html).replace(/(<select\b[^>]*data-wood-vital-meta>)(<small class="woodFieldError"[^>]*><\/small>)([\s\S]*?<\/select>)/g,'$1$3$2')}
const wood20VitalForm=lvVitalForm;lvVitalForm=function(){return woodVitalMetaFields(wood20VitalForm())};
const wood20Batch=lvBatch;lvBatch=function(){return woodVitalMetaFields(wood20Batch())};
const wood20Custom=lvCustomVital;lvCustomVital=function(){return woodVitalMetaFields(wood20Custom())};
function woodVitalMetaCheck(f,id,batch=false){
 const value=f.elements[batch?'v_'+id:'value'];if(!value||!value.value.trim())return true;
 const get=n=>f.elements[n];let ok=true;
 const bad=(el,msg)=>{if(!el)return;woodFieldFeedback(el,msg);el.closest('details')?.setAttribute('open','');ok=false};
 const period=batch?lvV(f,'period')==='period':lvV(f,'aggregation')!=='single',agg=period?(batch?lvV(f,'agg_'+id):lvV(f,'aggregation')):'single';
 const start=get(batch?'date':'start'),end=get('end'),days=get(batch?'days_'+id:'days'),source=get(batch?'source_'+id:'source'),aggEl=get(batch?'agg_'+id:'aggregation');
 const a=start?.value,b=period?end?.value:a;
 if(!heartDateOK(a)||a>day())bad(start,'Bitte gültiges Messdatum bis heute wählen.');
 if(period&&(!heartDateOK(b)||b>day()||b<a))bad(end,'Ende muss zwischen Beginn und heute liegen.');
 if(!source?.value.trim())bad(source,'Bitte eine Quelle angeben.');
 if(period&&id==='vo')bad(batch?get('period'):aggEl,'VO₂max benötigt ein einzelnes Messdatum.');
 if(period&&(['activity','aerobic'].includes(id)&&agg!=='total'||id==='sleep'&&agg!=='average'))bad(aggEl,'Bitte passende Aggregation wählen.');
 if(period&&heartDateOK(a)&&heartDateOK(b)&&a<=b&&b<=day()){
  const span=lvSpan(a,b),n=days?.value.trim()?woodVitalNumber(days.value,true):batch?span:NaN;
  if(span>3660)bad(end,'Messzeitraum darf höchstens 3660 Tage umfassen.');
  if(!Number.isSafeInteger(n)||n<1||n>span)bad(days,'Erfasste Tage müssen innerhalb des Messzeitraums liegen.');
  else if(id==='aerobic'&&n!==span)bad(days,'Bitte alle Tage des Zeitraums erfassen.');
  if(id==='sleep'&&!batch&&get('extra')?.value.trim()&&woodVitalNumber(get('extra').value,true)>n)bad(get('extra'),'Anzahl Nächte darf erfasste Tage nicht überschreiten.');
 }
 return ok;
}
const wood20SaveVital=lvSaveVital;lvSaveVital=function(f){if(!woodVitalMetaCheck(f,lvId))return;return wood20SaveVital(f)};
const wood20SaveBatch=lvSaveBatch;lvSaveBatch=function(f){let ok=true;for(const d of lvDefs().filter(d=>!LV().disabled.includes(d.id)))if(!woodVitalMetaCheck(f,d.id,true))ok=false;if(ok)return wood20SaveBatch(f)};
const wood20SaveCustom=lvSaveCustomVital;lvSaveCustomVital=function(f){let ok=true;for(const n of ['name','unit','cat'])if(!lvV(f,n).trim()){woodFieldFeedback(f.elements[n],'Bitte ausfüllen.');ok=false}if(ok)return wood20SaveCustom(f)};
// Native constraint validation can otherwise prevent a corrected form from reaching its save handler.
function woodVitalMetaReset(ev){let f=ev.target.form;if(!f?.matches('.lvForm')||!f.querySelector('[data-wood-vital-meta]'))return;for(const el of f.querySelectorAll('[data-wood-vital-meta], [data-wood-vital]'))woodFieldFeedback(el,'')}
document.addEventListener('input',woodVitalMetaReset);document.addEventListener('change',woodVitalMetaReset);

/* dev.21: exercise progression steps and active/historical Adventure measurements. */
function woodExerciseHasStep(kind){return ['weight','assisted','distance'].includes(kind)}
function woodExerciseStep(el){let raw=el.value.trim(),n=woodNumberParse(raw,false,0.1,null);const unchanged=editing?.step!=null&&raw===String(editing.step)&&Number.isFinite(Number(editing.step))&&Number(editing.step)>0;if(unchanged)n=Number(editing.step);else if(!Number.isFinite(n)||Math.abs(n*10-Math.round(n*10))>1e-8)n=NaN;woodFieldFeedback(el,Number.isNaN(n)?'Bitte Gewichtsschritt ab 0,1 kg in 0,1-kg-Schritten eingeben.':'');return n}
function woodAdventureValue(raw,k,old){if(String(raw??'')===String(old??'')&&old!=null&&old!==''&&Number.isFinite(Number(old))&&Number(old)>=0)return Number(old);return woodNumberParse(raw,woodMetricInteger(k),0,null,true)}
function woodAdventureField(d,k,label){let raw=d.woodAdventureErrors?.[k],v=raw??d.adventureMetrics?.[k]??'',msg=raw!==undefined?'Bitte gültigen Messwert eingeben oder erneut speichern.':'';return `<label class="woodDuration">${esc(label)}<input type="text" inputmode="${woodMetricInteger(k)?'numeric':'decimal'}" autocomplete="off" data-wood-adventure="${k}" value="${esc(v)}" aria-invalid="${!!msg}" oninput="woodAdventureCheck(this,'${k}')" onchange="woodAdventureSave(this,'${k}')"><small class="woodFieldError" aria-live="polite" ${msg?'':'hidden'}>${msg}</small></label>`}
function woodAdventureCheck(el,k){let d=db.draft,n=woodAdventureValue(el.value,k,d?.adventureMetrics?.[k]);woodFieldFeedback(el,Number.isNaN(n)?'Bitte gültigen Messwert eingeben.':'');return n}
function woodAdventureSave(el,k){let d=db.draft;if(!d)return false;let n=woodAdventureCheck(el,k);if(Number.isNaN(n)){(d.woodAdventureErrors??={})[k]=el.value;return false}let before=structuredClone(d);if(d.woodAdventureErrors){delete d.woodAdventureErrors[k];if(!Object.keys(d.woodAdventureErrors).length)delete d.woodAdventureErrors}if(n===''){if(d.adventureMetrics)delete d.adventureMetrics[k]}else if(String(d.adventureMetrics?.[k]??'')!==String(el.value))(d.adventureMetrics??={})[k]=n;if(!save()){db.draft=before;(before.woodAdventureErrors??={})[k]=el.value;woodFieldFeedback(el,'Speichern fehlgeschlagen. Bitte erneut versuchen.');return false}return true}
function woodAdventureInvalid(d){return !!Object.keys(d?.woodAdventureErrors||{}).length||[...app.querySelectorAll('[data-wood-adventure]')].some(el=>el.getAttribute('aria-invalid')==='true'||Number.isNaN(woodAdventureValue(el.value,el.dataset.woodAdventure,d?.adventureMetrics?.[el.dataset.woodAdventure])))}
function woodAdventureHistoryField(label,k){return `<label class="woodDuration">${esc(label)}<input name="${k}" type="text" inputmode="${woodMetricInteger(k)?'numeric':'decimal'}" autocomplete="off" data-wood-adventure-history="${k}" oninput="woodAdventureHistoryCheck(this)"><small class="woodFieldError" aria-live="polite" hidden></small></label>`}
function woodAdventureHistoryCheck(el){let n=woodAdventureValue(el.value,el.name,el.dataset.initial);return woodFieldFeedback(el,Number.isNaN(n)?'Bitte gültigen Messwert eingeben.':'')}

// A failed valid input can be retried with the identical value by pressing Finish again.
function woodAdventureFlush(){let d=db.draft;if(!d)return false;const fields=[...app.querySelectorAll('[data-wood-adventure]')];for(const el of fields){const k=el.dataset.woodAdventure;if(Number.isNaN(woodAdventureCheck(el,k)))return alert('Bitte ungültige Adventure-Messwerte korrigieren oder leeren.'),false}for(const el of fields){const k=el.dataset.woodAdventure;d=db.draft;if(Object.hasOwn(d.woodAdventureErrors||{},k)||String(el.value)!==String(d.adventureMetrics?.[k]??'')){if(!woodAdventureSave(el,k))return false}}if(woodAdventureInvalid(db.draft))return alert('Bitte ungültige Adventure-Messwerte korrigieren oder leeren.'),false;return true}

/* dev.22: Engine completion criteria and actual duration grammar. */
function woodEngineScalarValue(raw,k){return woodNumberParse(raw,k==='intervalActual',k==='rpe'?1:0,k==='rpe'?10:null,true)}
function woodEngineScalarField(label,k,e){let raw=e.woodCriteriaErrors?.[k],msg=raw!==undefined?'Bitte gültigen Wert eingeben oder erneut speichern.':'';return `<label class="woodDuration">${esc(label)}<input type="text" inputmode="${k==='rpe'?'decimal':'numeric'}" data-wood-criteria="${k}" value="${esc(raw??e[k]??'')}" aria-invalid="${!!msg}" oninput="woodEngineScalarCheck(this,'${k}')" onchange="woodEngineScalarSave(this,'${k}')"><small class="woodFieldError" aria-live="polite" ${msg?'':'hidden'}>${msg}</small></label>`}
function woodEngineScalarCheck(el,k){let v=woodEngineScalarValue(el.value,k);woodFieldFeedback(el,Number.isNaN(v)?(k==='rpe'?'Bitte RPE von 1 bis 10 eingeben.':'Bitte eine ganze Intervallanzahl ab 0 eingeben.'):'');return v}
function woodEngineScalarSave(el,k){let d=db.draft,e=d?.engine;if(!e)return false;let v=woodEngineScalarCheck(el,k);if(Number.isNaN(v)){(e.woodCriteriaErrors??={})[k]=el.value;return false}let before=structuredClone(d);if(e.woodCriteriaErrors){delete e.woodCriteriaErrors[k];if(!Object.keys(e.woodCriteriaErrors).length)delete e.woodCriteriaErrors}e[k]=v;if(!save()){db.draft=before;(before.engine.woodCriteriaErrors??={})[k]=el.value;woodFieldFeedback(el,'Speichern fehlgeschlagen. Bitte erneut versuchen.');return false}refreshEngineCriteria();return true}
function woodDurationValue(raw){if(!String(raw??'').trim())return '';try{let n=timeSeconds(raw);return Number.isSafeInteger(n)?n/60:NaN}catch{return NaN}}
function woodDurationCheck(el){let v=woodDurationValue(el.value);woodFieldFeedback(el,Number.isNaN(v)?'Bitte Dauer als HH:MM:SS eingeben.':'');return v}
function woodDurationSave(el,k){let d=db.draft;if(!d)return false;let v=woodDurationCheck(el);if(Number.isNaN(v)){(d.woodDurationErrors??={})[k]=el.value;return false}let before=structuredClone(d);if(d.woodDurationErrors){delete d.woodDurationErrors[k];if(!Object.keys(d.woodDurationErrors).length)delete d.woodDurationErrors}if(k==='mainActual'){d.engine[k]=v;if(d.summary)d.engine.simpMainEdited=true}else d[k]=v;if(!save()){db.draft=before;(before.woodDurationErrors??={})[k]=el.value;woodFieldFeedback(el,'Speichern fehlgeschlagen. Bitte erneut versuchen.');return false}refreshEngineCriteria();return true}
function woodActualFieldsReady(){let d=db.draft;if(!d)return true;let invalid=Object.keys(d.woodDurationErrors||{}).length||Object.keys(d.engine?.woodCriteriaErrors||{}).length||[...app.querySelectorAll('[data-wood-duration],[data-wood-criteria]')].some(el=>el.getAttribute('aria-invalid')==='true'||!el.validity.valid);if(invalid){alert('Bitte ungültige Trainingswerte korrigieren oder erneut speichern.');return false}return true}
const wood22FinishSpecial=finishSpecial;finishSpecial=function(){if(woodActualFieldsReady())return wood22FinishSpecial()};
const wood22Finish=finish;finish=function(){if(woodActualFieldsReady())return wood22Finish()};
const wood22AdventureCommit=adventureCommit;adventureCommit=function(){if(woodActualFieldsReady())return wood22AdventureCommit()};
function woodEngineHistoryValue(raw,k,old){if(String(raw??'')===String(old??'')&&old!=null)return old;if(k==='rpe'||k==='intervalActual')return woodEngineScalarValue(raw,k);return woodNumberParse(raw,woodMetricInteger(k),0,null,true)}
function woodEngineHistoryField(label,k){let integer=k==='intervalActual'||woodMetricInteger(k);return `<label>${esc(label)}<input name="${k}" type="text" inputmode="${integer?'numeric':'decimal'}" autocomplete="off" data-wood-engine-history="${k}" oninput="woodEngineHistoryCheck(this)"><small class="woodFieldError" aria-live="polite" hidden></small></label>`}
function woodEngineHistoryCheck(el){let v=woodEngineHistoryValue(el.value,el.name,el.dataset.initial);return woodFieldFeedback(el,Number.isNaN(v)?'Bitte gültigen Messwert eingeben.':'')}
function woodEngineHistoryRead(f,k,old){let raw=f.get(k),v=woodEngineHistoryValue(raw,k,old);if(Number.isNaN(v))throw Error('Bitte gültigen Messwert eingeben: '+k);return String(raw??'')===String(old??'')?old:String(v)}
function woodEngineHistoryWire(form){for(let el of form.querySelectorAll('[data-wood-engine-history]'))el.dataset.initial=el.value;form.addEventListener('change',ev=>{if(ev.target.matches('[name=device],[name=format]'))for(let el of form.querySelectorAll('[data-wood-engine-history]'))if(el.disabled)woodFieldFeedback(el,'')});}

/* dev.23 — historical and manual actuals: retain invalid text for correction, never commit it. */
function woodHistoricalForceValue(e,k,raw){let integer=k==='reps'&&e.kind!=='distance'&&e.kind!=='time',v=woodNumberParse(raw,integer,0,k==='rpe'?10:null,true);return k==='reps'&&v===0?NaN:v}
function woodHistoricalForceField(e,s,i,j,k){let weighted=!['body','time'].includes(e.kind),invalid=Object.hasOwn(s.woodHistRaw||{},k),raw=invalid?s.woodHistRaw[k]:k==='kg'&&!weighted?'':s[k]??'';return `<input aria-label="${k}" type="text" inputmode="${k==='reps'&&e.kind!=='distance'?'numeric':'decimal'}" autocomplete="off" ${k==='kg'&&!weighted?'disabled':k!=='rpe'&&!hist.travel?'required':''} value="${esc(raw)}" ${invalid?'aria-invalid="true" title="Bitte gültigen Satzwert eingeben."':''} oninput="simpHistValue(this,${i},${j},'${k}')">`}
function woodHistoricalForceChange(el,i,j,k){let e=hist?.l.exercises[i],s=e?.sets[j];if(!s)return;let v=woodHistoricalForceValue(e,k,el.value),bad=Number.isNaN(v);if(bad){(s.woodHistRaw??={})[k]=el.value}else{if(s.woodHistRaw){delete s.woodHistRaw[k];if(!Object.keys(s.woodHistRaw).length)delete s.woodHistRaw}if(String(s[k]??'')!==String(el.value))s[k]=String(v)}let msg=bad?'Bitte gültigen Satzwert eingeben.':'';el.setCustomValidity(msg);el.setAttribute('aria-invalid',String(bad));el.title=msg;let note=el.closest('.histSet')?.querySelector('.woodHistRowError');if(note)note.hidden=!s.woodHistRaw;return !bad}
const wood23HistRender=histRender;histRender=function(){wood23HistRender();let form=document.getElementById('histForm');if(!form)return;for(let el of form.querySelectorAll('input[aria-invalid=true]'))el.setCustomValidity(el.title||'Bitte gültigen Satzwert eingeben.');form.addEventListener('invalid',ev=>{let detail=ev.target.closest('details');if(detail)detail.open=true},true)};
const wood23HistSave=histSave;histSave=function(){if(hist?.l.exercises.some(e=>e.sets.some(s=>s.woodHistRaw)))return alert('Bitte ungültige Satzwerte korrigieren.');return wood23HistSave()};
function woodHistoricalChallengeValue(el,s,kind){let raw=el.value.trim();if(s.done!==false&&raw===String(s.reps??'')&&numeric(s.reps))return Number(s.reps);return woodNumberParse(raw,kind!=='distance',0,null,true)}
function woodWireHistoricalChallenge(el,s,kind){let update=()=>{let n=woodHistoricalChallengeValue(el,s,kind),error=el.value.trim()!==''&&(!Number.isFinite(n)||n<=0)?'Bitte gültige tatsächliche Leistung eingeben.':'';el.setCustomValidity(error);el.setAttribute('aria-invalid',String(!!error));el.title=error;return !error};el.addEventListener('input',update);el.addEventListener('invalid',()=>{let d=el.closest('details');if(d)d.open=true});}
function woodHistoricalBossValue(b,j,raw){let old=b.entries[j]?.reps;if(old!=null&&String(old)===String(raw).trim()&&Number.isInteger(Number(old))&&Number(old)>=0)return Number(old);return bossRepValue(b,j,raw)}
function woodHistoricalBossField(j,e){return `<label>Wdh.<input name="r${j}" type="text" inputmode="numeric" autocomplete="off" value="${esc(e?.reps??'')}" data-wood-boss-history="${j}"><small class="woodFieldError" aria-live="polite" hidden></small></label>`}
function woodWireHistoricalBoss(d,b){for(let el of d.querySelectorAll('[data-wood-boss-history]')){let j=Number(el.dataset.woodBossHistory),update=()=>woodFieldFeedback(el,el.value.trim()!==''&&woodHistoricalBossValue(b,j,el.value)===null?'Bitte gültige ganze Wiederholungszahl eingeben.':'');el.addEventListener('input',update);el.addEventListener('invalid',()=>{let fold=el.closest('details');if(fold)fold.open=true;update()})}}

/* dev.24: template edits do not rewrite completed or past dated plan rows. */
function integrityTemplatePlanChange(oldName,newName){
 // Only snapshot the category that the existing ledger already resolves from a template.
 // Do not guess missing history or change stored actual values.
 const t=templates().find(x=>x.name===oldName);
 if(t)for(const l of db.logs){
  if(recordedActivityKind(l))continue;
  const source=templates().find(x=>x.id===l.templateId)||templates().find(x=>x.name===l.type);
  if(source===t){const kind=rewardKind(l);if(kind)l.templateKindSnapshot=kind}
 }
 integrityFreezeMain();
 const update=row=>{if(row[1]===oldName){row[1]=newName;if(newName==='Keine Vorgabe')row[2]='Freier Tag'}};
 for(const row of db.weekPlan??=structuredClone(week))update(row);
 for(const [monday,rows] of Object.entries(db.weekOverrides||{})){
  if(monday<weekKey())continue;
  for(let i=0;i<rows.length;i++){const date=masteryNext(monday,i);if(date>=day()&&!missionDone(rows[i][1],date))update(rows[i])}
 }
}
function integrityTemplatePlanned(name){
 if((db.weekPlan||week).some(row=>row[1]===name))return true;
 return Object.entries(db.weekOverrides||{}).some(([monday,rows])=>monday>=weekKey()&&rows.some((row,i)=>masteryNext(monday,i)>=day()&&!missionDone(row[1],masteryNext(monday,i))&&row[1]===name));
}

/* Woodland Revision III – ritual headings are section labels, not card contents. */
const woodIIIRitualManage=polishRitualManage;polishRitualManage=function(){let h=woodIIIRitualManage();if(ritualView!=='edit')return h;return h.replace('class="fancyform"','class="fancyform woodRitualForm"').replace(/(<section(?: class="[^"]+")?>)<small(?: class="[^"]+")?>(RITUAL DETAILS|SYMBOL|WOCHENTAGE|RITUAL MANAGEMENT|RITUAL CHRONICLE)<\/small>/g,(_,section,label)=>`<small class="heartSectionLabel woodRitualLabel">${label}</small>${section}`)};

/* v1.5.3 — View first. Edit in place. Shared direct actions. */
Object.assign(paths,{woodUp:'<path d="M12 20V4m-6 6 6-6 6 6"/>',woodDown:'<path d="M12 4v16m-6-6 6 6 6-6"/>',woodProfile:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',woodCopy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',woodArchive:'<rect x="3" y="3" width="18" height="5" rx="1"/><path d="M5 8v12h14V8m-9 4h4"/>'});
function woodDots(){return '<span class="woodEllipsis" aria-hidden="true"><i></i><i></i><i></i></span>'}
function woodActionButton(call,label='Weitere Aktionen'){return `<button type="button" class="woodDirectAction" aria-label="${esc(label)}" onclick="event.preventDefault();event.stopPropagation();${call}">${woodDots()}</button>`}
function woodReadCard(icon,title,subtitle,open,menu){return `<section class="woodReadCard"><button class="woodReadOpen" onclick="${open}">${icon}<span class="fancycopy"><b>${esc(title)}</b><small>${esc(subtitle)}</small></span>${ico('chevron-right')}</button>${woodActionButton(menu)}</section>`}
function woodDirectTemplateOrigin(t){return panel==='template-archive'?'template-archive':woodTemplateOrigin()}
function woodTemplateMenu(id){let t=templates().find(x=>x.id===id);if(!t)return;simpMenu(t.name,[['Template bearbeiten',()=>editTemplate(id)],['Template duplizieren',()=>manageTemplate('duplicate',id)],[t.archived?'Template wiederherstellen':'Template archivieren',()=>manageTemplate('archive',id)],['Template löschen',()=>manageTemplate('delete',id)]])}
let woodTemplateExpanded=new Set();
function woodTemplateCard(t){let slots=(t.slots||[]).filter(s=>lookup(s.exerciseId)),desc=t.kind==='endurance'?engineConfig(t).device+' · '+engineConfig(t).format:slots.length+' Übungen · '+slots.reduce((n,x)=>n+Number(x.sets),0)+' Arbeitssätze',detail=t.kind==='endurance'?enginePreviewStructure(engineConfig(t)):slots.map(s=>{let e=lookup(s.exerciseId);return `<div class="woodTemplateLine"><span class="fancycopy"><b>${esc(e.name)}</b><small>${esc(e.equipment)}${s.supersetId?' · Superset':''}${s.warmups?' · '+s.warmups+' Warm-up':''}</small></span><small>${esc(s.sets+' × '+s.min+'–'+s.max)}</small></div>`}).join('');return `<details class="woodTemplateCard" data-template-id="${esc(t.id)}" ${woodTemplateExpanded.has(t.id)?'open':''} ontoggle="if(this.isConnected){if(this.open)woodTemplateExpanded.add(this.dataset.templateId);else woodTemplateExpanded.delete(this.dataset.templateId)}"><summary>${ico(t.kind==='endurance'?'heart':'dumbbell')}<span class="fancycopy"><b>${esc(t.name)}${isFav(t.id,true)?' ★':''}</b><small>${esc(desc)}</small></span>${woodActionButton(action('woodTemplateMenu',t.id))}<span class="woodFoldArrow">${ico('chevron-down')}</span></summary><div class="woodTemplateReadBody">${detail}${t.archived?'':`<button class="wide" onclick="${action('start',t.name)}">${ico('play')} Zur Trainingsvorschau</button>`}</div></details>`}
workshop=function(){let all=templates().filter(t=>t.kind!=='playground'),arch=all.filter(t=>t.archived);return `<h2>The Template Workshop</h2><button class="primary wide tidyCreate" onclick="editTemplate()">+ Create New Template</button>${[['strength','BEAR FORCE'],['endurance','BEAR ENGINE']].map(([k,n])=>`<small class="heartSectionLabel">${n}</small>${all.filter(t=>!t.archived&&t.kind===k).map(woodTemplateCard).join('')||'<p class="muted">Keine aktiven Templates.</p>'}`).join('')}<button class="toolcard" onclick="openPanel('template-archive')">${ico('woodArchive')}<span class="fancycopy"><b>Template Archive</b><small>${arch.length} archivierte Templates</small></span>${ico('chevron-right')}</button>`};
woodArchivePage=function(){let a=templates().filter(t=>t.archived&&t.kind!=='playground');return `<h2>Template Archive</h2>${[['strength','BEAR FORCE'],['endurance','BEAR ENGINE']].map(([k,n])=>`<small class="heartSectionLabel">${n}</small>${a.filter(t=>t.kind===k).map(woodTemplateCard).join('')||'<p class="muted">Keine archivierten Templates.</p>'}`).join('')}`};
function woodChallengeMenu(id){let c=challenges().find(x=>x.id===id);if(!c)return;simpMenu(c.name,[['Challenge bearbeiten',()=>editChallenge(id)],['Challenge duplizieren',()=>manageChallenge('duplicate',id)],[c.archived?'Challenge wiederherstellen':'Challenge archivieren',()=>manageChallenge('archive',id)],['Challenge löschen',()=>manageChallenge('delete',id)]])}
workshopCard=function(c){let days=c.days.map(i=>['MO','DI','MI','DO','FR','SA','SO'][i]).join(' ');return woodReadCard(ico('zap'),c.name,c.kind+(days?' · '+days:''),action('showChallengePreview',c.id),action('woodChallengeMenu',c.id))};
challengePanel=function(){let all=challenges(),a=all.filter(c=>!c.archived),arch=all.filter(c=>c.archived);return `<h2>The Challenge Workshop</h2><button class="primary wide tidyCreate" onclick="editChallenge()">+ Create New Challenge</button>${workshopFold('settings','Wild Card Settings','Zufallspool & Wochenplanung',wildConfig())}<small class="heartSectionLabel">YOUR CHALLENGES</small>${workshopGroups(a).map(([k,items])=>workshopFold('category:'+k,k,items.length+(items.length===1?' Challenge':' Challenges'),items.map(workshopCard).join(''))).join('')}${workshopFold('archive','Archived Challenges',arch.length+' Challenges',arch.map(workshopCard).join('')||'<p class="muted">Keine archivierten Challenges.</p>')}`};
const wood153ChallengePreview=challengePreview;challengePreview=function(){let c=challenges().find(x=>x.id===challengePreviewId);if(!c)return '';let h=wood153ChallengePreview().replace(`<h2>${esc(c.name)}</h2>`,`<div class="woodDetailTitle"><h2>${esc(c.name)}</h2>${woodActionButton(action('woodChallengeMenu',c.id))}</div>`);if(c.archived)h=h.replace(/<button class="primary wide" onclick="[^\"]*beginChallenge[^\"]*">[\s\S]*?<\/button>/,'<p class="muted">Archiviert</p>');return h};
function woodCourseMenu(id){let c=acGet(id);if(!c)return;simpMenu(c.name,[['Kurs bearbeiten',()=>acEdit(id)],['Kurs duplizieren',()=>acManageCourse('duplicate',id)],[c.archived?'Kurs wiederherstellen':'Kurs archivieren',()=>acManageCourse('archive',id)],['Kurs löschen',()=>acManageCourse('delete',id)]])}
acCard=function(c){let st=c.stages.find(x=>x.id===c.stage);return woodReadCard(acIcon(c),c.name+(c.graduated?' · 🎓':''),(c.kind==='skill'?(st?.name||'Skill'):'Mobility')+' · ca. '+c.minutes+' min'+(c.days.length?' · '+c.days.map(i=>academyDays[i]).join(' '):''),action('acOpen',c.id),action('woodCourseMenu',c.id))};
academyPanel=function(){let a=academyCourses(),arch=a.filter(c=>c.archived);let group=(name,items)=>items.length?`<small class="heartSectionLabel">${name}</small>${items.map(acCard).join('')}`:'';return `<h2>Bear Academy</h2><p class="muted">Little steps. Mighty bears.</p><button class="primary wide tidyCreate" onclick="acEdit()">+ Create New Course</button>${[['enrolled','YOUR COURSES'],['available','AVAILABLE COURSES'],['paused','PAUSED COURSES']].map(([k,n])=>group(n,a.filter(c=>!c.archived&&c.status===k))).join('')}${workshopFold('academy-archive','Archived Courses',arch.length+' Courses',arch.map(acCard).join('')||'<p class="muted">Keine archivierten Kurse.</p>')}`};
const wood153AcademyDetail=academyDetail;academyDetail=function(){let c=acGet(acId);if(!c)return academyPanel();return wood153AcademyDetail().replace(`<h2>${esc(c.name)}</h2>`,`<div class="woodDetailTitle"><h2>${esc(c.name)}</h2>${woodActionButton(action('woodCourseMenu',c.id))}</div>`)};
// Keep old editor management callbacks available for compatibility, but remove duplicate UI.
templateActions=()=>'';challengeActions=()=>'';acManagement=()=>'';
function woodChronMenu(i){let l=db.logs[i];if(!l)return;simpMenu(l.type,[['Aktivität bearbeiten',()=>timeEdit(i)],['Aktivität löschen',()=>responsibleDelete(i,l)]])}
// Calendar chooser uses the existing planning validation and transaction; no plan mutation until confirmed.
simpPlanMoveMenu=function(kind,id,from){let item=simpSideItems().find(x=>x.kind===kind&&(kind==='wild'||x.c.id===id));if(!item)return;let perm=simpPlanScope==='always',days=simpScheduledDays(kind,item.c,day(),perm),available=Array.from({length:7},(_,i)=>i).filter(i=>i!==from&&!days.includes(i)&&(perm||weekDate(i)>=day()));let d=document.createElement('dialog');d.className='favoriteDialog simpActionMenu woodMoveDialog';let names=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];d.innerHTML=`<div class="woodMenuHead"><h3 id="woodMoveTitle">${esc(item.name)}</h3><button class="woodMenuClose" aria-label="Abbrechen" type="button">×</button></div><p class="muted">Auf einen anderen Tag verschieben · ${perm?'Dauerhaft':'Nur diese Woche'}</p><div class="woodMoveDays">${names.map((n,i)=>`<button type="button" data-day="${i}" aria-label="${n}${perm?'':', '+weekDate(i)}${i===from?', bisheriger Termin':''}" aria-pressed="false" ${available.includes(i)?'':'disabled'} class="${i===from?'woodMoveFrom':''}"><small>${['MO','DI','MI','DO','FR','SA','SO'][i]}</small>${perm?'':`<b>${Number(weekDate(i).slice(-2))}</b>`}${i===from?'<i></i>':''}</button>`).join('')}</div><p class="woodMoveSelection muted">${available.length?'Zieltag auswählen.':'Kein verfügbarer Zieltag.'}</p><button type="button" class="primary wide woodMoveConfirm" disabled>Verschieben</button>`;d.setAttribute('aria-labelledby','woodMoveTitle');let chosen=null,confirmButton=d.querySelector('.woodMoveConfirm');d.querySelector('.woodMenuClose').onclick=()=>d.close();for(let b of d.querySelectorAll('[data-day]'))b.onclick=()=>{chosen=Number(b.dataset.day);for(let x of d.querySelectorAll('[data-day]'))x.setAttribute('aria-pressed',String(x===b));d.querySelector('.woodMoveSelection').textContent=names[from]+' → '+names[chosen];confirmButton.disabled=false};confirmButton.onclick=()=>{if(chosen===null)return;if(simpMoveSide(kind,id,from,chosen,perm)){d.close();render()}else alert('Verschieben nicht möglich.')};d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal()};

/* v1.5.4 — distinguish touch/pointer from keyboard focus without disabling selection. */
function woodPointerFocus(){document.documentElement.classList.add('woodPointer')}
function woodKeyboardFocus(e){if(['Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter',' '].includes(e.key))document.documentElement.classList.remove('woodPointer')}
document.addEventListener('pointerdown',woodPointerFocus,true);
document.addEventListener('touchstart',woodPointerFocus,{capture:true,passive:true});
document.addEventListener('keydown',woodKeyboardFocus,true);
