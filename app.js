'use strict'
const $=q=>document.querySelector(q)
const app=$('#app'),sheet=$('#sheet')
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const E=escapeText
const symbols={
 unfold:'m6 9 6 6 6-6',
 menu:'M4 6h16M4 12h16M4 18h16',
 bell:'M3 18h18M2 21h20M4 15a8 8 0 0 1 16 0ZM12 7V4m-2 0h4',
 bowl:'M2 12h20c-1 5-5 8-10 8S3 17 2 12Zm6 9h8M7 9c-3-3 2-3 0-6m5 6c-3-3 2-3 0-6m4 6 5-7m-2 7 4-3',
 table:'M3 6h18l1 5H2l1-5zm2 5-1 9m15-9 1 9M7 11l1 9m9-9-1 9',
 pen:'M15 5l4 4M4 20l5-1L21 7a2 2 0 0 0-4-4L5 15l-1 5Z',
 tick:'m5 12 4 4L19 6', plus:'M12 5v14M5 12h14',minus:'M5 12h14',close:'M6 6l12 12M6 18 18 6',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
 bill:'M5 3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2ZM9 10h6m-6 4h6',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0',
 users:'M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM2 20c0-7 14-7 14 0m0-16a4 4 0 0 1 0 8m2 3q4 1 4 5',
 tea:'M5 8h14l-2 13H7L5 8ZM4 8h16M12 8l2-6h4M6 13h12',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v5m0-9v.25',
 reload:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
 time:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
 bin:'M4 6h16M9 6V3h6v3m3 0-1 15H7L6 6m4 4v7m4-7v7',
 leaf:'M5 18C-2 6 13 8 20 3c1 7-1 18-12 17M3 22l11-11',
 bag:'M4 8h16l1 13H3ZM8 9V6a4 4 0 0 1 8 0v3',
 warning:'M3 21h18c1 0 2-1 1-3L14 3a2 2 0 0 0-4 0L2 18c-1 2 0 3 1 3ZM12 9v4m0 4v.1',
 heart:'M12 21 3 12C-2 5 7-1 12 6c5-7 14-1 9 6Z',
 dash:'M4 12h16',
 controls:'M3 6h12m4 0h2M3 12h2m4 0h12M3 18h10m4 0h4M15 4v4M9 10v4m6 4v2m0-2v-2',
 checkCircle:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM7 12l3 3 7-7'
}
const ic=(name,size=20)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${symbols[name]}"/></svg>`
const pepper=`<svg class="pepper" aria-hidden="true" width="19" height="19" viewBox="0 0 24 24"><path fill="currentColor" d="M2 21c6-3 9-6 10-12 1-5 9-3 8 2-2 8-11 11-18 10Z"/><path d="M16 6q0-4 5-4m-9 7q5-1 8 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
const btn=(doIt,label,cls='',opts='')=>`<button type="button" data-do="${E(doIt)}" class="${cls}" ${opts}>${label}</button>`
const iconbtn=(act,icon,label,cls='')=>btn(act,ic(icon),'iconbtn '+cls,`aria-label="${E(label)}"`)
const link=(act,name,cl='')=>btn(act,name,'link '+cl)
const mainbtn=(act,name,opts='')=>btn(act,name,'primary',opts)
const alt=(act,name)=>btn(act,name,'outline full')
const tag=(text,cls='')=>`<span class="tag ${cls}">${text}</span>`
const row=(a,b,cls='')=>`<div class="row ${cls}">${a}${b}</div>`
const pair=(a,b,cls='')=>row(`<span>${a}</span>`,`<b>${b}</b>`,'pair '+cls)
const hint=(text,cls='')=>`<p class="hint ${cls}">${text}</p>`
const info=(text,icon='info',cls='')=>`<div class="info ${cls}">${ic(icon,19)}<span>${text}</span></div>`
const imageCell=(i,type='soup',cls='')=>{
 const d=type==='soup'?2:4
 return `<span class="photo ${type} ${cls}" aria-hidden="true" style="--x:${i%d*100/(d-1)}%;--y:${Math.floor(i/d)*100/(d-1)}%"></span>`
}
const opt=(act,icon,title,note='')=>btn(act,ic(icon,21)+`<span>${title}${note?`<small>${note}</small>`:''}</span>`,'opt')
const key='malahouse.table12.portions.v1'
const fresh=()=>({visit:keygen(),rev:0,page:'base',working:makeBowl(),bowls:[],extras:[],rounds:[],paid:null,split:'whole',tip:0,requests:[],pending:null,scenario:'normal',large:false,unavailable:[],search:'',group:groups[0],direct:false,find:'',favs:[],scroll:0})
let openSection=null
let reviewSince=-Infinity
let persistent=true, lastFocus, toastTimer, timer, undo, previousBill='home'
function getData(){
 try{let data=JSON.parse(localStorage.getItem(key))
 if(data?.visit&&Number.isInteger(data.rev)&&Array.isArray(data.bowls)&&Array.isArray(data.rounds)&&Array.isArray(data.extras))return data
 }catch{persistent=false}
 return null
}
let s=getData()||fresh()
if(!groups.includes(s.group)){
 s.find=s.group==='Saved'?'saved':s.search?'all':''
 s.group=groups[0]
}
const position=()=>Math.max(0,groups.indexOf(s.group))
const hasPicks=(g=s.group)=>foods.some(f=>f.category===g&&s.working?.picks[f.id])
const inOrder=()=>s.working&&s.bowls.some(b=>b.key===s.working.key)
const navState=page=>({visit:s.visit,page,group:s.group,direct:s.direct,bowl:s.working?.key,find:s.find})
const owners=()=>[...new Set([...s.rounds.flatMap(r=>r.lines.map(l=>l.owner)),...s.bowls.map(l=>l.owner),...s.extras.map(l=>l.owner)])]
const roundTotal=()=>cents(orderSnapshot(s)),oldTotal=()=>sum(s.rounds,r=>r.amount)
const hasDraft=()=>!!(s.bowls.length+s.extras.length)
const draftCount=()=>s.bowls.length+sum(s.extras,e=>e.qty)
const isBuilding=()=>['base','ingredients'].includes(s.page)
const visibleDraft=()=>hasDraft()||s.working&&linesCount(s.working)
const itemCount=items=>[pluralCount(items.filter(l=>l.kind==='bowl').length,'bowl'),pluralCount(sum(items.filter(l=>l.kind==='drink'),l=>l.count),'drink')].filter(Boolean).join(' + ')
function pluralCount(n,unit){return n?plural(n,unit):''}
function persist(){
 if(!persistent)return
 try{s.rev++;localStorage.setItem(key,JSON.stringify(s))}catch{persistent=false}
}
function toast(text,action='',label='Undo'){
 clearTimeout(toastTimer)
 const el=$('#toast')
 el.innerHTML=E(text)+(action?btn(action,label,'undo'):'')
 el.classList.add('visible')
 speak(text)
 toastTimer=setTimeout(()=>{el.classList.remove('visible');el.innerHTML=''},action?6000:2900)
}
function speak(text){$('#spoken').textContent=text}
function close(){
 if(sheet.open)sheet.close()
 document.body.classList.remove('locked','drawer')
 if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})
}
function modal(title,body,menu=false){
 if(!sheet.open)lastFocus=document.activeElement
 sheet.className=menu?'drawerSheet':''
 sheet.innerHTML=row(`<h2 id="sheet-title">${title}</h2>`,iconbtn('close','close','Close'),'sheetTitle')+`<div class="sheetbody">${body}</div>`
 document.body.classList.add('locked')
 document.body.classList.toggle('drawer',menu)
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0
}
function route(page,replace=false,restore=false){
 if(s.paid)page='paid'
 else if(s.rounds.at(-1)?.stage==='saved'&&!s.pending&&!['bill','receipt'].includes(page))page='receipt'
 else if(s.pending)page='pending'
 if(page!=='ingredients'){s.find='';s.search=''}
 if(page!=='review')openSection=null
 if(s.page==='ingredients'&&page!=='ingredients'&&s.working)s.scroll=window.scrollY
 if(!replace&&(s.page!==page||page==='ingredients'&&history.state?.group!==s.group))history.pushState(navState(page),'', '#'+page)
 else history.replaceState(navState(page),'', '#'+page)
 if(page==='review'&&s.page!=='review')reviewSince=performance.now()
 s.page=page;close();persist();render()
 window.scrollTo(0,restore?s.scroll:0)
 $('h1')?.focus({preventScroll:true})
}
function header(){
 return `<header class="bar"><div class="shell topbar">
 <div class="branding">${iconbtn('menu','menu','Open menu','menubtn')}<div class="wordmark"><img src="./logo.svg" alt="" width="39" height="39"><div><strong>Mala House</strong><span class="mob">Table 12 · Demo</span></div></div></div>
 <div class="actions">${btn('demo',ic('table')+'Table 12'+tag('Demo'),'tablekey desk')}${s.rounds.length&&!s.paid&&!s.pending&&s.page!=='bill'?iconbtn('bill','bill','View bill','billbtn'):''}${btn('help',ic('bell',19)+'Ask server','server')}</div></div></header>`
}
function drawer(){
 modal('Mala House',hint('Table 12 · Public demo')+
 (s.paid?opt('close','bill','View receipt'):s.pending?opt('close','time','Checking your order'):s.rounds.at(-1)?.stage==='saved'?opt('receipt','time','Check kitchen status'):s.settled?.length?opt('close','bill','Finish settling the bill'):
 (s.working?opt('returnBowl','bowl','My bowl',E(s.working.owner)+' · '+money(bowlPrice(s.working))):'')+
 (hasDraft()?opt('tableReview','bag','Review table order',money(roundTotal())+' before tax'):'')+
 (!s.working?opt('another','bowl','Build a bowl'):'')+
 opt('drinks','tea','Drinks')+
 (s.rounds.length?opt('receipt','checkCircle','Order status')+opt('bill','bill','Table bill',money(oldTotal())+' before tax'):''))
 +opt('help','bell','Ask server')+`<hr>`+opt('demo','controls','Demo options','Try the $27 example or a connection issue')+opt('large','plus',s.large?'Standard text':'Larger text')+opt('reset','reload','Start a new visit')+hint('All orders, staff actions and payments are simulated on this device. All prices are sample CAD amounts.'),true)
}
function demo(){
 modal('Demo options',info('Table 12 is a simulation on this phone. No restaurant receives an order or a payment.')+
 (!s.pending&&!s.paid&&!s.settled?.length?opt('sample','users','Try the $27 order','Alex and Maya · Two customized bowls')+opt('scenarios','controls','Next submission',modes[s.scenario]):'')+
 opt('reset','reload','Start a new visit','Clear this device’s current demo order'))
}
const modes={normal:'Normal service',lost:'Lost reply',sold:'Ingredient sold out',wait:'Kitchen delayed',reject:'Order declined'}
function scenarios(){
 const hints=['Save and confirm the order','Recover the same receipt after reconnecting','Flag one ingredient and keep the draft','Stop after saving until you confirm in the kitchen view','Keep the draft without billing it']
 modal('Test the next send',Object.keys(modes).map((id,i)=>btn('mode:'+id,`<span>${modes[id]}<small>${hints[i]}</small></span>${s.scenario===id?ic('tick'):''}`,'opt spaced')).join('')+hint('Each scenario applies to the next submission only.'))
}
function help(){
 modal('Ask server',hint('Table 12 · Simulated service')+
 (s.pending?info('Show your server attempt '+s.pending.ref+' and the items on this screen. Ask them to check before reordering.','warning','amber'):'')+
 opt('request:Service','bell','Speak to a server')+opt('request:Water','tea','Request water')+opt('allergy','info','Allergies or ingredients')+
 (s.rounds.length&&!s.paid&&!s.pending?opt('request:Change round '+s.rounds.length,'pen','Ask about my last order')+opt('request:Bill','bill','Request the bill')+opt('bill','bill','View bill on this phone'):'')+
 (s.requests.length?'<h3>Service requests</h3>'+s.requests.slice(-4).reverse().map(r=>pair(E(r.name),r.ack?'Demo confirmed':'Requested')).join(''):'')+hint('For real assistance, speak to the restaurant team in person.'))
}
function allergy(subject=''){
 modal('Ingredient questions',info('Speak to staff before ordering about allergies, ingredients and cross-contact. This sample menu cannot confirm what is safe.','warning','amber')+
 (subject?`<h3>${E(subject)}</h3>`:'')+hint('No personal health details are collected in this demo. For this test, you can ask for a staff conversation.')+
 mainbtn('request:Ingredient check'+(subject?' · '+subject:''),'Simulate staff request')+alt('close','Return to menu'))
}
function request(name){
 if(s.pending?.mode==='lost'){modal('Connection interrupted',info('This request was not sent. Show your screen to a server at Table 12.','warning','amber')+alt('close','Return to order'));return}
 let r=s.requests.find(q=>q.name===name&&!q.ack)
 const already=!!r
 if(!r){r={name,id:keygen(),ack:false};s.requests.push(r);persist()}
 modal('Request saved in demo',info(E(name)+' · Table 12','bell')+hint(already?'This request is already open.':'No real staff were contacted. You can play the server role to acknowledge this request.')+mainbtn('ack:'+r.id,'Simulate staff acknowledgment')+alt('close','Done'))
}

function steps(i){
 return `<nav aria-label="Build my bowl" class="steps">${['Broth','Ingredients','Review'].map((label,j)=>{
 const act=j===0?'base':j===1?'ingredients':'review'
 return (j?`<span class="path ${j<=i?'passed':''}"></span>`:'')+btn(act,`<span class="num">${j<i?ic('tick',16):j+1}</span>${label}`,'step '+(j<i?'passed':j===i?'now':''),j===i?'aria-current="step"':j>i+1?'disabled':'')
 }).join('')}</nav>`
}
const person=owner=>btn('rename',ic('user',17)+E(owner)+ic('pen',14),'namekey')
function bowlTop(i){
 return `<div class="buildhead">${row('<h1 tabindex="-1">Build my bowl</h1>',person(s.working.owner),'headingline')}${steps(i)}</div>`
}
const dock=(label,price,cta,act='',caption='')=>`<section class="dock mob"><div class="dockin">${act?btn(act,`<small>${label}${ic('info',15)}</small><b>${money(price)}</b>`,'dockprice'):`<div class="dockprice"><small>${label}</small><b>${money(price)}</b></div>`}${cta}</div>${caption?hint(caption,'centered'):''}</section>`
function layout(content,side,mobile='',cls=''){
 return `<main class="shell layout ${cls}"><div class="maincol">${content}</div><aside class="desk">${side}</aside></main>${mobile}`
}
const subtotal=(name,p)=>pair(name,money(p),'total')
const editStep=(id,qty,food,kind='pick')=>`<div class="stepper">${iconbtn(kind+':'+id+':-1','minus','Remove one '+food)}<b>${qty}</b>${btn(kind+':'+id+':1',ic('plus'),'iconbtn',`aria-label="Add one ${E(food)}" ${qty>=20?'disabled':''}`)}</div>`
function buildingSummary(mobile=false){
 const b=s.working,lines=bowlLines(b),p=bowlPrice(b),ing=lines.slice(1)
 return `<div class="summary ${mobile?'flat':''}">
 ${!mobile?row('<h2>'+ic('bowl',24)+'Your bowl</h2>',tag('Table 12'),'sumheader'):''}
 <div class="sum-body">${row(imageCell(b.base,'soup','mini')+`<div class="flex"><b>${E(lines[0].name)}</b><small>${E(lines[0].desc)}</small></div>`,'<b>'+money(lines[0].price)+'</b>','minirow')}
 ${ing.length?ing.map(l=>row(`<div class="flex"><b>${l.name}</b><small>${l.desc}</small></div>`,`<b>${money(l.price)}</b>`,'minirow smallrow')).join(''):hint(s.page==='base'?'Choose at least one ingredient across seven optional categories.':'No ingredients added yet.','summaryEmpty')}
 </div>
 <div class="sum-bottom">${subtotal('Bowl subtotal',p)}${hint('CAD · Before tax')}
 ${mobile?alt('close','Keep building'):''}
 </div></div>`
}
function guideActions(){
 if(s.find)return `<div class="guideActions finishSearch">${mainbtn('endFind','Done')}</div>`
 // A draft from the former separate edit page can still be finished.
 if(s.direct)return `<div class="guideActions">${link('cancelEdit','Cancel','muted')}${mainbtn('review','Save & return')}</div>`
 const next=groups[position()+1]
 const filled=hasPicks()
 const label=filled?'Continue':'Skip'
 const target=next||'Review order'
 const name=filled?'Continue to '+target:'Skip '+s.group.toLowerCase()
 const action=btn('advance:'+position(),label,filled?'primary stepNext':'stepSkip',`aria-label="${name}"`)
 return `<div class="guideActions">
 ${link('prevGroup','Back','muted')}
 <div class="nextGroup"><div>Next up <b>${target}</b></div>${action}</div>
 </div>`
}
function baseActions(){
 return s.direct?guideActions():mainbtn('ingredients','Choose ingredients')
}
function priceDock(b){
 return `<section class="dock mob justPrice"><div class="dockin">
 ${btn('summary',`<span>Bowl subtotal ${ic('info',16)}</span><b>${money(bowlPrice(b))}</b>`,'viewPrice')}
 </div></section>`
}
function showGroup(g,replace=false){
 if(!groups.includes(g)||!s.working)return
 s.group=g;s.search='';s.find='';s.scroll=0
 route('ingredients',replace)
 const h=$('#groupTitle')
 if(h)h.focus({preventScroll:true})
 speak(g+' · Category '+(position()+1)+' of '+groups.length)
}
function advanceGroup(i){
 if(s.direct||s.page!=='ingredients'||s.find||position()!==i)return
 if(groups[i+1])showGroup(groups[i+1])
 else commitBowl()
}
function startFind(mode){
 s.search='';s.find=mode;persist();render();window.scrollTo(0,0)
 if(mode==='all')$('#search')?.focus({preventScroll:true})
}
function guideHint(){
 if(s.find)return 'Add items here, then tap Done to return to '+s.group+'.'
 if(s.direct)return 'Use + or − to change quantities. Save to return to your order.'
 return linesCount(s.working)?'You can skip any category and come back at review.':'Skip any category. Your bowl needs at least one ingredient in total.'
}
function builderAside(){
 return buildingSummary()+hint(guideHint(),'centered')
}

const testLink=()=>btn('sample',ic('users',19)+'Try the $27 sample order','sampleLink')
function base(){
 const b=s.working
 return layout(bowlTop(0)+`<section class="selection">
 ${row('<h2>Choose your broth</h2>',link('baseinfo',ic('info',17)+'Broth guide'),'section-heading')}
 <div class="bases">${broths.map((d,i)=>btn('broth:'+i,
 `<span class="photoFrame">${imageCell(i)}<span class="choice">${ic('tick',18)}</span></span>
 <span class="baseLabel"><span class="baseName"><b>${d.name}</b><b>${money(d.price)}</b></span><small>${d.desc}</small></span>`,'baseCard',`aria-pressed="${b.base===i}"`)).join('')}</div></section>
 <section class="heatpick"><h2>Spice level</h2><div class="spices">${heat.map((h,i)=>btn('spice:'+i,`<span class="chilis">${i?pepper.repeat(i):ic('leaf',19)}</span><span>${i?h:'None'}</span>`,'spice',`aria-pressed="${b.spice===i}"`)).join('')}</div>
 ${hint(b.base===0?'The Mala broth is naturally spicy, even without extra chili.':'Choose None for no added chili.','spicecopy')}</section>
 <div class="baseProceed">${baseActions()}</div>
 <div class="under">${link('allergy',ic('info',16)+'Allergy information')}${s.direct?'':hasDraft()?link('cancelBowl','Cancel changes'):link('drinks',ic('tea',17)+'Just drinks')}</div>
 ${hasDraft()?'':`<div class="sampleFoot">${testLink()}</div>`}`,
 buildingSummary(),priceDock(b),'baseScreen')
}
function baseInfo(){
 modal('Broth guide',broths.map((d,i)=>`<div class="guide">${imageCell(i,'soup','mini')}<div><b>${d.name} · ${money(d.price)}</b>${hint(d.note)}</div></div>`).join('')+info('These are sample recipes. Ask staff to verify ingredients before ordering.')+link('allergy','Ask about ingredients'))
}
function matches(){
 const tokens=s.search.trim().toLowerCase().split(/\s+/)
 return foods.filter(f=>(s.find==='all'||(s.find==='saved'?s.favs.includes(f.id):s.group===f.category))
 &&(!s.find||tokens.every(t=>[f.name,f.category,f.desc,f.tags,f.unit].join(' ').toLowerCase().includes(t))))
}
function picker(){
 const f=matches(),emptySaved=s.find==='saved'&&!s.favs.length
 return `${s.find?`<div class="categoryHead">${row('<h2>'+(s.find==='saved'?'Saved ingredients':'All ingredients')+'</h2>',hint(f.filter(v=>!s.unavailable.includes(v.id)).length+' available'))}</div>`:''}
 <div class="foods">${f.map(card).join('')}</div>
 ${f.length?'':`<section class="empty">${ic(emptySaved?'heart':'search',32)}<h3>${emptySaved?'No saved ingredients':'No matches'}</h3>${hint(emptySaved?'Tap a heart to save an ingredient.':'Try a different name.')}${alt('find:all','Search all ingredients')}</section>`}`
}
function card(f){
 const id=f.id,n=s.working.picks[id]||0,sold=s.unavailable.includes(id)
 return `<article class="foodCard ${n?'picked':''}">
 ${btn('food:'+id, imageCell(id,'food')+`<span class="foodInfo"><b>${f.name}</b><small>${serving(f)}</small><b class="unitPrice">${money(f.price)}</b></span>`,'product')}
 ${btn('fav:'+id,ic('heart',19),'saveFood',`aria-label="Save ${f.name}" aria-pressed="${s.favs.includes(id)}"`)}
 <div class="qtyrow">${sold?n?btn('pick:'+id+':-'+n,'Remove sold-out item','addFood'):tag('Sold out','oops'):n?editStep(id,n,f.name):btn('pick:'+id+':1',ic('plus',19)+'Add','addFood',`aria-label="Add ${f.name}"`)}</div>
 ${n?`<span class="addedDesc">${portions(f,n)} · ${money(f.price*n)}</span>`:''}</article>`
}
function guideHead(){
 const n=position()
 const tools=`<div class="guideTools">${link('find:all',ic('search',18)+'Search')}${iconbtn('find:saved','heart','Saved ingredients')}</div>`
 if(s.find)return `<div class="searchHead">${row('<h2>Find ingredients</h2>',link('endFind','Back to '+s.group))}
 <label class="search">${ic('search',21)}<input type="search" id="search" aria-label="Search ingredients" value="${E(s.search)}" placeholder="${s.find==='saved'?'Search saved ingredients':'Search all ingredients'}" autocomplete="off"></label></div>`
 return `<section class="categoryGuide">
 ${row(`<h2 id="groupTitle" tabindex="-1">${s.group} ${s.direct?'':`<span>${n+1} of ${groups.length}</span>`}</h2>`,tools)}
 ${s.direct?'':`<div class="track" aria-hidden="true">${groups.map((g,i)=>`<span class="${i===n?'here':hasPicks(g)?'chosen':i<n?'past':''}"></span>`).join('')}</div>`}
 </section>`
}

function soldNotice(){
 return Object.keys(s.working.picks).map(Number).filter(i=>s.unavailable.includes(i)).map(i=>info(foods[i].name+' sold out. '+link('pick:'+i+':-'+s.working.picks[i],'Remove '+foods[i].name.toLowerCase()),'warning','amber')).join('')
}
function ingredients(){
 const b=s.working
 return layout(bowlTop(1)+guideHead()+
 `<div id="soldNotice">${soldNotice()}</div><div id="results">${picker()}</div>
 <div id="guideNav">${guideActions()}</div>${hint(guideHint(),'mob progressTip')}
 <div class="under">${link('allergy',ic('info',16)+'Allergy information')}${link('summary',ic('bowl',18)+'My bowl')}</div>`,
 builderAside(),priceDock(b),'ingredientsScreen')
}
function foodInfo(id){
 const f=foods[id],n=s.working.picks[id]||0
 modal(f.name,imageCell(id,'food','feature')+pair(serving(f),money(f.price),'total')+hint(f.desc)+
 link('question:'+id,ic('info',18)+'Ask about this ingredient')+
 (s.unavailable.includes(id)?info('Sold out for this visit.'):n?row(editStep(id,n,f.name),'<b>'+money(n*f.price)+'</b>','foodCount')+hint(portions(f,n))+mainbtn('close','Done'):mainbtn('pick:'+id+':1','Add to bowl · '+money(f.price))))
}
function refreshPick(){
 const focus=document.activeElement?.dataset?.do
 const list=$('#results')
 if(list)list.innerHTML=picker()
 if($('#soldNotice'))$('#soldNotice').innerHTML=soldNotice()
 if($('aside'))$('aside').innerHTML=builderAside()
 if($('#guideNav'))$('#guideNav').innerHTML=guideActions()
 if($('.progressTip'))$('.progressTip').textContent=guideHint()
 if($('.viewPrice b'))$('.viewPrice b').textContent=money(bowlPrice(s.working))
 if(focus){
  const replacement=app.querySelector('[data-do="'+focus+'"]')||(focus.startsWith('pick:')?app.querySelector('[data-do="pick:'+focus.split(':')[1]+':1"]'):null)
  replacement?.focus({preventScroll:true})
 }
}
function pick(id,delta){
 if(s.unavailable.includes(id)&&delta>0)return
 const b=s.working,old=b.picks[id]||0,n=Math.max(0,Math.min(20,old+delta)),f=foods[id]
 if(n===old)return
 if(n)b.picks[id]=n;else delete b.picks[id]
 b.ready=false;persist()
 const modalWasOpen=sheet.open
 if(modalWasOpen)close()
 refreshPick()
 if(modalWasOpen&&old&&n)foodInfo(id)
 speak(f.name+' · '+portions(f,n)+' · Bowl subtotal '+money(bowlPrice(b)))
}
function askName(mode){
 const names=[...new Set(['Alex','Maya',...owners()])]
 const current=mode==='rename'?s.working.owner:mode==='drinkOwner'?drinkPerson:(!owners().includes('Maya')?'Maya':owners()[0]||'Alex')
 modal(mode==='rename'?'Who is this bowl for?':mode==='drinkOwner'?'Who is this drink for?':'Another bowl',
 hint('Use a fictional nickname. This demo saves it on this device.')+`<div class="names">${names.map((name,i)=>btn('nickname:'+i,E(name),'chip',`aria-pressed="${current===name}"`)).join('')}</div>
 <label class="textlabel">Diner name<input id="diner" maxlength="20" autocomplete="off" value="${E(current)}"></label>
 <p id="nameError" role="alert"></p>`+mainbtn('nameOk:'+mode,mode==='new'?'Start another bowl':'Save name'))
}
function clearSearch(){s.search='';s.find='';s.direct=false;s.group=groups[0];s.scroll=0;s.origin=null}
function sameBowl(a,b){
 return a&&a.key===b.key&&a.owner===b.owner&&a.base===b.base&&a.spice===b.spice&&foods.every(f=>a.picks[f.id]===b.picks[f.id])
}
function focusReview(origin){
 if(!origin)return
 const el=app.querySelector('[data-do="'+origin+'"]')
 if(!el)return
 el.focus({preventScroll:true})
 el.scrollIntoView({block:'center'})
}
function finishEdit(origin){
 s.working=null;clearSearch();route('review',true)
 focusReview(origin)
}
function cancelEdit(){
 if(!inOrder())return
 finishEdit(s.origin)
}
function commitBowl(){
 const b=s.working
 if(!b)return
 const old=s.bowls.findIndex(x=>x.key===b.key)
 const same=sameBowl(s.bowls[old],b)
 if(!same){
  if(old===-1)s.bowls.push(b)
  else s.bowls[old]=b
  clearReady()
 }
 const origin=s.origin
 finishEdit(origin)
 if(old>=0&&!same&&groupRound())toast('Bowl updated. Mark each bowl ready again.')
}

function clearReady(){s.bowls.forEach(b=>b.ready=false);s.tip=0;s.split='whole'}
function discardBowl(){
 modal('Leave this bowl?',hint('Your saved table order will stay as it was. Changes to this bowl will be discarded.')+
 mainbtn('discard','Discard changes')+alt('close','Keep building'))
}

function summarizeLines(lines){
 return lines.map(l=>row(`<div class="flex">${E(l.name)}<small>${E(l.desc)}${l.n>1?' · '+money(l.unitPrice)+(l.unit?' per '+l.unit:' each'):''}</small></div>`,`<b>${money(l.price)}</b>`,'priceLine')).join('')
}
function inlineIngredients(b,group){
 return foods.filter(f=>f.category===group).map(f=>{
  const id=f.id,n=b.picks[id]||0,sold=s.unavailable.includes(id)
  const command='adjust:'+b.key+':'+id
  const add=btn(command+':1',ic('plus',17)+'Add','addFood',`aria-label="Add ${f.name}"`)
  const controls=sold?(n?btn(command+':-'+n,'Remove','addFood',`aria-label="Remove sold-out ${f.name}"`):tag('Sold out','oops')):
   n?editStep(b.key+':'+id,n,f.name,'adjust'):add
  const cost=money(f.price)+' / '+f.unit
  const pack=f.unit==='portion'?' · '+f.pack+' '+f.measure:''
  return `<div class="inlineOption ${n?'selected':''}" id="item-${b.key}-${id}">
   ${imageCell(id,'food','choicePhoto')}
   <div class="optionName"><b>${f.name}</b><small>${sold?'Sold out':cost+pack}</small></div>
   <div class="optionQty">${controls}</div>
   ${n?`<div class="addedLine">${portions(f,n)} · ${money(f.price*n)}</div>`:''}
  </div>`
 }).join('')
}
function inlineBroth(b){
 return `<div class="inlineBase">
 <div class="inlineBroths" role="group" aria-label="Choose broth">
 ${broths.map((d,i)=>btn('changeBroth:'+b.key+':'+i,imageCell(i,'soup','choicePhoto')+`<span>${E(d.name)}<small>${money(d.price)}</small></span>`,'brothPick',`aria-pressed="${b.base===i}"`)).join('')}
 </div><div class="inlineHeat">Spice level</div><div class="spices" role="group" aria-label="Spice level">
 ${heat.map((h,i)=>btn('changeSpice:'+b.key+':'+i,`<span class="chilis">${i?pepper.repeat(i):ic('leaf',19)}</span><span>${i?h:'None'}</span>`,'spice',`aria-pressed="${b.spice===i}"`)).join('')}
 </div>${hint(b.base===0?'The Mala broth is naturally spicy, even without extra chili.':'None means no added chili.','spicecopy')}
 </div>`
}
function categoryList(l,b){
 const line=(id,label,thumb,details,price,empty=false)=>{
  const key=l.key+'-'+id,expanded=openSection===key
  const title='label-'+key,panel='options-'+key
  const action=expanded?'Done':empty?'Add':'Edit'
  const who=E(l.owner)+'’s bowl'
  const name=expanded?'Done editing '+label.toLowerCase()+' for '+who:(empty?'Add '+label.toLowerCase()+' to ':'Edit '+label.toLowerCase()+' for ')+who
  const header=btn('toggleSection:'+l.key+':'+id,
   `${thumb}<span class="categoryText"><b id="${title}">${label}</b>${expanded?'':details}</span>
    <span class="categoryAction">${price?`<b>${price}</b>`:''}<span>${action} ${ic('unfold',18)}</span></span>`,
   'reviewGroup '+(empty?'unpicked':''),`id="toggle-${key}" aria-label="${name}" aria-expanded="${expanded}" aria-controls="${panel}" ${expanded?'':'aria-describedby="category-'+key+'"'}`)
  const options=expanded?(id==='base'?inlineBroth(b):inlineIngredients(b,groups[id])):''
  return `<div class="reviewSection${expanded?' expanded':''}">${header}
  <div id="${panel}" role="group" aria-labelledby="${title}" class="inlinePanel" ${expanded?'':'hidden'}>${options}</div></div>`
 }
 const detail=(id,details)=>`<span class="detail" id="category-${l.key}-${id}">${details}</span>`
 const photo=imageCell(l.base,'soup','tilePhoto')
 const broth=line('base','Broth & spice',photo,detail('base',E(l.name)+' · '+E(l.desc)),money(l.lines[0].price))
 return `<div class="categoryList">${broth}${groups.map((g,index)=>{
  const items=l.lines.slice(1).filter(x=>foods[x.i].category===g)
  const id=items[0]?.i??foods.find(f=>f.category===g).id
  const img=imageCell(id,'food','tilePhoto')
  if(!items.length)return line(index,g,img,detail(index,'Skipped'),'',true)
  const details=items.map(x=>`<span class="reviewItem">${E(x.name)}${items.length>1?' · '+money(x.price):''}${s.unavailable.includes(x.i)?'<em>Sold out</em>':''}<small>${E(x.desc)}${x.n>1?' · '+money(x.unitPrice)+' per '+foods[x.i].unit:''}</small></span>`).join('')
  return line(index,g,img,detail(index,details),money(sum(items,x=>x.price)))
 }).join('')}</div>`
}
function bowlCard(l,editable=false){
 if(l.kind==='drink')return `<section class="ordercard drinking">${row(`<span class="bubble">${ic('tea',23)}</span><div class="flex"><b>${E(l.owner)} · ${E(l.name)}</b><small>${l.count} × ${E(l.desc)} · ${money(l.unitPrice)} each</small></div>`,'<strong>'+money(l.price)+'</strong>','minirow')}${editable?row(editStep(l.key,l.count,l.name,'editDrink'),link('removeDrink:'+l.key,'Remove','muted'),'lineactions'):''}</section>`
 const b=s.bowls.find(e=>e.key===l.key),sold=editable?l.lines.filter(r=>s.unavailable.includes(r.i)):[]
 if(!editable)return `<section class="ordercard">${row(imageCell(l.base,'soup','mini')+`<div class="flex"><h3>${E(l.owner)}’s bowl</h3><small>${E(l.name)} · ${E(l.desc)}</small></div>`,'<strong>'+money(l.price)+'</strong>','minirow')}
 <div class="orderlines">${summarizeLines(l.lines)}</div></section>`
 const empty=!linesCount(b)
 const note=empty?info('This bowl needs at least one ingredient. Tap a category below or remove the bowl.','info','amber emptyBowl'):
 sold.length?info(E(sold.map(k=>k.name).join(', '))+' sold out. Tap the category to remove or replace.','warning','amber'):''
 const ready=groupRound()&&!empty&&!sold.length?btn('ready:'+l.key,b.ready?ic('tick',16)+'Ready':'Mark ready','mark '+(b.ready?'isReady':''),`aria-label="${b.ready?'Unmark':'Mark'} ${E(l.owner)} ready" aria-pressed="${b.ready}"`):''
 return `<section class="ordercard reviewBowl">
 ${row(`<h3>${E(l.owner)}’s bowl</h3>`,'<strong>'+money(l.price)+'</strong>','reviewName')}
 ${note}${categoryList(l,b)}
 ${row(link('remove:'+l.key,ic('bin',17)+'Remove bowl','muted'),ready,'lineactions')}</section>`
}
const emptyOrderBowl=()=>s.bowls.find(b=>!linesCount(b))

function groupRound(){return new Set(s.bowls.map(b=>b.owner)).size>1}
function blocked(){return s.bowls.some(b=>Object.keys(b.picks).some(i=>s.unavailable.includes(+i)))}
function totalsBlock(n,before){
 return pair('Subtotal',money(n))+pair('Demo tax · 13%',money(charge(n)))+subtotal('Round total',n+charge(n))+
 (before?pair('Earlier rounds before tax',money(before),'muted'):'' )
}
const cardTitle=(icon,title)=>`<h2>${ic(icon,24)}${title}</h2>`
function review(){
 const lines=orderSnapshot(s),p=cents(lines),waiting=groupRound()?s.bowls.filter(x=>!x.ready):[],problem=blocked(),disabled=problem||waiting.length
 const incomplete=emptyOrderBowl()
 const button=hasDraft()&&!disabled&&!incomplete?mainbtn('send','Send to kitchen'):''
 const tip=incomplete?'Choose an ingredient for '+E(incomplete.owner)+'’s bowl.':problem?'Resolve unavailable items first.':waiting.length?'Mark each diner’s bowl ready.':'Nothing sent yet · Pay after the meal'
 const box=`<section class="summary reviewsummary">${cardTitle('bag','Round '+(s.rounds.length+1))}${hint(itemCount(lines)+' · Table 12')}<div class="totals">${totalsBlock(p,oldTotal())}</div>${hint(tip,'centered')}${button?`<div class="desk">${button}</div>`:''}</section>`
 return layout(`<div class="buildhead">${row('<h1 tabindex="-1">Review order</h1>',tag('Table 12'))}${s.bowls.length?steps(2):''}</div>
 ${s.bowls.length?hint('Tap a category to edit it here. Changes save automatically.','reviewHelp'):''}
 ${groupRound()?info('Mark each bowl ready before sending. Changes clear everyone’s approval.','users'):''}
 ${lines.map(l=>bowlCard(l,true)).join('')}
 <div class="cross">${alt('another',ic('plus')+'Another bowl')}${alt('drinks',ic('tea')+'Add drinks')}</div>
 <div class="under">${link('allergy',ic('info',16)+'Allergy information')}${link('scenarios',ic('controls',17)+(s.scenario==='normal'?'Test a problem':modes[s.scenario]))}</div>
 ${s.rounds.length?link('bill','View previous rounds'):''}${s.scenario!=='normal'?info('Next demo send · '+modes[s.scenario]):''}`,box,
 dock('With tax',p+charge(p),button||`<span class="waitingNote">${tip}</span>`,'',button?tip:''),'reviewScreen')
}
let drinkPerson,drinkDraft
function drinkSheet(init=false){
 if(init){drinkPerson=s.working?.owner||s.bowls.at(-1)?.owner||owners()[0]||'Alex';drinkDraft={}}
 const total=sum(Object.entries(drinkDraft),([i,n])=>drinks[i].price*n)
 modal('Add drinks',row('Ordering for',btn('owner',ic('user',17)+E(drinkPerson)+ic('pen',15),'namekey'))+
 drinks.map((d,i)=>`<div class="drinkrow">${row(`<div class="flex"><b>${d.name}</b><small>${d.desc}</small><b>${money(d.price)}</b></div>`,drinkDraft[i]?editStep(i,drinkDraft[i],d.name,'bev'):btn('bev:'+i+':1',ic('plus',17)+'Add','addFood',`aria-label="Add ${d.name}"`))}</div>`).join('')+
 mainbtn('saveDrinks',total?'Add drinks · '+money(total):'Choose a drink',total?'':'disabled')+hint('Prices in CAD before demo tax.'))
}
function addDrinks(){
 for(const [i,n] of Object.entries(drinkDraft)){
  if(n>0)s.extras.push({id:+i,owner:drinkPerson,qty:n,key:keygen()})
 }
 clearReady()
 if(s.working&&(linesCount(s.working)||s.page==='ingredients')){close();persist();render();toast('Drinks saved with your round.');return}
 if(s.working&&s.bowls.some(x=>x.key===s.working.key)){close();persist();render();toast('Drinks saved. Finish editing this bowl.');return}
 s.working=null;route('review')
}
function removeLine(key,drink){
 const field=drink?'extras':'bowls',list=s[field],i=list.findIndex(b=>b.key===key)
 if(i<0)return
 const [line]=list.splice(i,1)
 undo={line,field,i}
 clearReady();persist()
 if(!hasDraft())route('home',true)
 else render()
 toast(drink?'Drink removed':'Bowl removed','undo')
}
function example(){
 s={...fresh(),large:s.large}
 s.bowls=[makeBowl('Alex',2,1,{1:2,2:1,4:2}),makeBowl('Maya',0,2,{4:3,6:1,11:1})]
 s.working=null;undo=null;route('review',true)
}
function sendOrder(){
 if(s.pending||s.paid||s.page!=='review'||!hasDraft())return
 if(emptyOrderBowl()){toast('Choose at least one ingredient for each bowl.');return}
 if(blocked()||groupRound()&&s.bowls.some(b=>!b.ready)){
  const target=$('.ordercard .amber')||$('.mark:not(.isReady)')
  target?.scrollIntoView({block:'center',behavior:'smooth'})
  toast(blocked()?'Tap the category with the sold-out item.':'Mark each bowl ready before sending.');return
 }
 let mode=s.scenario
 if(mode==='sold'&&!s.bowls.length){modal('A bowl is needed',hint('The stock test applies to ingredients. Choose a different scenario for drinks.')+mainbtn('scenarios','Choose scenario'));return}
 const lines=orderSnapshot(s),amount=cents(lines),id=keygen()
 s.pending={id,ref:'T12-'+id.slice(-4).toUpperCase(),mode,lines,amount,tax:charge(amount),at:Date.now()}
 s.scenario='normal';undo=null
 route('pending',true);syncTime()
}
function resolve(id){
 const p=s.pending
 if(!p||p.id!==id||p.mode==='lost')return
 s.pending=null
 if(['sold','reject'].includes(p.mode)){
  let text='The restaurant declined this demo round. Your draft is unchanged. No charge was added.'
  if(p.mode==='sold'){
   const product=p.lines.find(l=>l.kind==='bowl').lines[1]
   s.unavailable.push(product.i);clearReady()
   text=product.name+' just sold out. Nothing was sent. Edit affected bowls to remove or replace it. All other ingredients are saved.'
  }
  route('review',true);modal(p.mode==='sold'?'Ingredient sold out':'Order declined',hint(text)+mainbtn('close','Review my order'));return
 }
 if(!s.rounds.some(r=>r.id===id))s.rounds.push({...p,ref:'12–'+(101+s.rounds.length),accepted:Date.now(),stage:'saved'})
 s.bowls=[];s.extras=[];s.working=null;clearSearch();clearReady()
 route('receipt',true);syncTime()
}
function syncTime(){
 clearTimeout(timer)
 if(s.pending){
  const pending=s.pending
  if(pending.mode!=='lost')timer=setTimeout(()=>{if(!superseded())resolve(pending.id)},Math.max(80,pending.at+1350-Date.now()))
  return
 }
 const r=s.rounds.at(-1)
 if(!r||s.paid||r.stage!=='saved'||r.mode==='wait')return
 timer=setTimeout(()=>{
  if(superseded()||s.rounds.at(-1)?.id!==r.id||r.stage!=='saved')return
  r.stage='confirmed';persist();if(['receipt','bill'].includes(s.page))render()
  if(sheet.open&&$('#sheet-title')?.textContent==='Demo kitchen')kitchen()
  speak('Kitchen confirmed in this demo.')
 },Math.max(80,r.accepted+4200-Date.now()))
}
function pending(){
 const p=s.pending,lost=p.mode==='lost'
 return `<main class="shell narrow">${resultHeader(lost?'warning':'time',lost?'Checking your order':'Sending your order','Attempt '+p.ref+' · Table 12',lost?'alert':'')}
 ${info(lost?'Simulated lost reply. Show this attempt to your server before ordering again.':'No receipt yet. Keep this screen open while we check your order.','info',lost?'amber':'')}
 ${lost?mainbtn('recover','Reconnect & check order'):''}
 ${p.lines.map(l=>bowlCard(l)).join('')}${subtotal('Before tax',p.amount)}${hint('Demo only · No real order was sent.','centered')}</main>`
}
const resultHeader=(icon,title,sub,cls='')=>`<div class="result ${cls}"><span>${ic(icon,34)}</span><h1 tabindex="-1">${title}</h1>${hint(sub)}</div>`
function receipt(){
 const r=s.rounds.at(-1),saved=r.stage==='saved',done=r.stage==='ready'
 const status=saved?'Order saved':done?'Ready to serve':'Kitchen confirmed'
 const ctas=`<div class="stack">${saved?mainbtn('kitchen','View demo kitchen'):mainbtn('more',hasDraft()?'Return to my order':'Order more')}${alt('bill','View bill · '+money(oldTotal()+sum(s.rounds,r=>r.tax)))}</div>`
 return `<main class="shell narrow">
 ${resultHeader(saved?'time':'tick',status,`Table 12 · Round ${s.rounds.length} · Ref ${r.ref}`)}
 <div class="timeline">${['Saved','Confirmed','Ready'].map((label,i)=>`<span class="${i===0||i===1&&!saved||done?'passed':''}">${ic('checkCircle',17)}${label}</span>`).join('')}</div>
 ${hint(saved?'Your order is saved. Waiting for the simulated kitchen to confirm.':done?'Your demo order is ready for Table 12.':'The simulated kitchen has accepted this round.','centered')}
 ${ctas}${!saved?link('kitchen',ic('bowl',18)+'View demo kitchen','centerLink'):''}
 <div class="receiptbody">${row('<h2>Round '+s.rounds.length+'</h2>',tag(itemCount(r.lines)))}${r.lines.map(l=>bowlCard(l)).join('')}
 ${subtotal('Round before tax',r.amount)}${s.rounds.length>1?pair('Table before tax',money(oldTotal())):''}</div>
 ${hint('Demo only · No order was sent to a real kitchen.','centered')}</main>`
}
function kitchen(){
 const r=s.rounds.at(-1)
 modal('Demo kitchen',hint('Table 12 · One ticket for this round · Ref '+r.ref)+
 r.lines.map((l,i)=>`<section class="ticket"><h3>${l.kind==='bowl'?'Bowl '+(i+1)+' · '+E(l.owner):E(l.owner)+' · '+l.count+' × '+l.name}</h3>
 ${l.kind==='bowl'?`<b>${l.name} · ${l.desc}</b>`+l.lines.slice(1).map(item=>pair(item.name,item.desc)).join(''):hint(l.desc)}</section>`).join('')+
 (r.stage==='ready'?info('Ready to serve','tick','good'):mainbtn('kitchenNext:'+r.stage,r.stage==='saved'?'Simulate kitchen confirmation':'Simulate ready to serve'))+
 alt('close','Back to diner view'))
}
function home(){
 const order=s.rounds.length>0
 return `<main class="shell narrow">
 <h1 tabindex="-1">${order?'Another round':'Start an order'}</h1>${hint('Table 12 · '+(order?'Earlier bowls stay on your bill.':'Choose a bowl or order drinks on their own.'))}
 <div class="homechoices">${opt('another','bowl','Build a bowl','Broth, spice and ingredients')}${opt('drinks','tea','Add drinks','Lemonade, jasmine tea or sparkling water')}
 ${order?opt('receipt','checkCircle','View last round')+opt('bill','bill','Table bill',money(oldTotal())+' before tax'):opt('sample','users','Try the $27 order','Two people, two bowls')}</div></main>`
}

const billTotals=t=>pair('Subtotal',money(t.subtotal))+pair('Demo tax · 13%',money(t.tax))+pair('Optional tip',money(t.tipCents))+subtotal('Table total',t.total)
function balance(){return billNumbers(s.rounds,s.split,s.tip)}
function outstanding(t){return sum(t.shares,(a,i)=>s.settled?.includes(i)?0:a.amount)}
const sharesList=t=>s.split==='whole'?'':`<div class="shares">${t.shares.map((a,i)=>pair(E(a.label),money(a.amount)+(s.settled?.includes(i)?' · Paid':''))).join('')}</div>`
function bill(){
 const t=balance(),partial=s.settled?.length
 const options=[['whole','One bill'],['even','Equal shares'],...(t.people.length>1?[['diner','By diner']]:[])]
 const tipChoices=[0,15,18,20]
 const selected=tipChoices.find(p=>Math.round(t.subtotal*p/100)===s.tip)
 const overdue=s.rounds.some(r=>r.stage==='saved')
 const block=visibleDraft()||overdue
 const action=mainbtn(block?'toDraft':'settle',overdue?'Check kitchen status':block?'Finish open order':'Settle with server')
 const right=`<div class="summary billsummary">${cardTitle('bill','Summary')}${billTotals(t)}${sharesList(t)}${partial?subtotal('Balance due',outstanding(t)):''}
 ${block?info(overdue?'Waiting for the kitchen.':'Finish or discard your open bowl or drinks before settling.','info','amber'):hint('Simulated payment only · No card needed.')}
 <div class="desk">${action}</div></div>`
 return layout(`<div class="pageHeading">${partial?'':link('billBack','Back')}<h1 tabindex="-1">Table bill</h1>${hint('Table 12 · '+plural(s.rounds.length,'round')+' · CAD')}</div>
 ${s.rounds.map((r,i)=>`<details class="roundLine"><summary>Round ${i+1} · ${money(r.amount)} before tax</summary>${hint('Reference '+r.ref)}${r.lines.map(l=>bowlCard(l)).join('')}</details>`).join('')}
 ${!partial?`<h2 class="fieldtitle">Split the bill</h2><div class="segs">${options.map(([v,n])=>btn('split:'+v,n,'segment',`aria-pressed="${s.split===v}"`)).join('')}</div>
 ${hint(s.split==='diner'?'Each person covers their own items and a proportional share of tax and tip.':s.split==='even'?'Any odd cent goes to the first share.':'One payment covers the whole table.')}
 <h2 class="fieldtitle">Optional tip</h2><div class="segs tiprow">${tipChoices.map(n=>btn('tip:'+n,n?n+'%':'None','segment',`aria-pressed="${selected===n}"`)).join('')}${btn('custom','Custom','segment',`aria-pressed="${selected===undefined}"`)}</div>
 ${hint('Percentages use the subtotal before tax. No service fee.') }`:info('A share has been settled. The amounts are now fixed.','checkCircle','good')}
 ${!partial&&!block?link('more',ic('plus')+'Order more','orderMore'):''}`,
 right,dock('Balance due',outstanding(t),action),'billScreen')
}
function settlement(){
 const t=balance()
 modal('Settle with your server',info('This is a demo. No money will be charged.')+billTotals(t)+
 (t.shares.length>1?`<h3>Settle one share</h3>${t.shares.map((a,i)=>s.settled?.includes(i)?pair(E(a.label),'Paid'):alt('pay:'+i,'Simulate '+E(a.label)+' · '+money(a.amount))).join('')}`:'')+
 mainbtn('pay:all','Simulate '+(s.settled?.length?'balance':'full payment')+' · '+money(outstanding(t)))+alt('close','Cancel'))
}
function paid(){
 const t=balance()
 return `<main class="shell narrow">${resultHeader('tick','Bill settled','Table 12 · Demo receipt')}
 <section class="summary">${billTotals(t)}${sharesList(t)}${subtotal('Balance due',0)}</section>
 ${info('Your demo visit has ended. No money was charged.','checkCircle','good')}
 ${mainbtn('new','Start a new visit')}
 ${s.rounds.map((r,i)=>`<details class="roundLine"><summary>Round ${i+1} · Ref ${r.ref}</summary>${r.lines.map(l=>bowlCard(l)).join('')}</details>`).join('')}</main>`
}
function render(){
 if(s.paid)s.page='paid'
 else if(s.pending)s.page='pending'
 else if(s.settled?.length)s.page='bill'
 else if(s.page==='review'&&!hasDraft())s.page='home'
 if(isBuilding()&&s.working)s.lastBuild=s.page
 if(isBuilding()&&!s.working)s.page=hasDraft()?'review':'home'
 const views={base,ingredients,review,receipt,home,pending,bill,paid}
 document.documentElement.classList.toggle('large',!!s.large)
 document.body.dataset.page=s.page
 app.innerHTML=header()+(!persistent?info('Temporary demo. Reloading may clear your selections.','warning','amber'):'')+views[s.page]()
 document.title=($('h1')?.textContent||'Order')+' · Mala House'
}
function begin(b){
 s.working=b;clearSearch();route('base')
}
// Keep the tapped control stationary when notes, totals and higher rows change height.
function repaintReview(anchor,focus,show=false){
 const before=document.getElementById(anchor)?.getBoundingClientRect().top
 render()
 const el=document.getElementById(anchor)
 if(!el)return
 const focusEl=focus?el.querySelector('[data-do="'+focus+'"]')||el.querySelector('button:not(:disabled)'):el
 focusEl?.focus({preventScroll:true})
 const rect=el.getBoundingClientRect()
 let target=before??rect.top
 if(show){
  const bottom=window.innerHeight-($('.dock')?.getBoundingClientRect().height||0)-14
  const total=el.parentElement.getBoundingClientRect().height
  target=Math.max(12,Math.min(target,bottom-total))
 }
 if(Math.abs(rect.top-target)>1)window.scrollBy(0,rect.top-target)
}
function toggleSection(key,idx,force=false){
 if(s.page!=='review'||!s.bowls.some(b=>b.key===key)||!(idx==='base'||groups[+idx]))return
 const id=key+'-'+idx
 openSection=!force&&openSection===id?null:id
 if(sheet.open)close()
 repaintReview('toggle-'+id,null,!!openSection)
}
function edit(key,where='ingredients'){
 const bowl=s.bowls.find(b=>b.key===key)
 if(!bowl)return
 const selected=foods.find(f=>bowl.picks[f.id]&&s.unavailable.includes(f.id))||foods.find(f=>bowl.picks[f.id])
 const idx=where==='base'?'base':selected?groups.indexOf(selected.category):0
 toggleSection(key,idx,true)
}
function inlineChange(act,key,id,delta){
 if(s.page!=='review'||s.pending||s.paid)return
 const bowl=s.bowls.find(b=>b.key===key)
 if(!bowl||!Number.isInteger(id))return
 const field=act==='changeBroth'?'base':'spice'
 let anchor='toggle-'+key+'-base',focus=null,note=''
 if(act==='adjust'){
  const f=foods[id]
  if(!f||openSection!==key+'-'+groups.indexOf(f.category)||!Number.isInteger(delta))return
  const current=bowl.picks[id]||0,n=Math.max(0,Math.min(20,current+delta))
  if(n===current||s.unavailable.includes(id)&&delta>0)return
  if(n)bowl.picks[id]=n;else delete bowl.picks[id]
  anchor='item-'+key+'-'+id
  focus='adjust:'+key+':'+id+':'+(n&&delta<0||n===20?-1:1)
  note=f.name+(n?' · '+portions(f,n):' removed')
 }else{
  if(openSection!==key+'-base'||!(field==='base'?broths:heat)[id]||bowl[field]===id)return
  bowl[field]=id
  anchor='options-'+key+'-base'
  focus=act+':'+key+':'+id
  note=broths[bowl.base].name+' · '+heat[bowl.spice]
 }
 const approved=groupRound()&&s.bowls.some(b=>b.ready)
 clearReady();persist()
 repaintReview(anchor,focus)
 speak(note+' · '+bowl.owner+'’s bowl '+money(bowlPrice(bowl))+' · Round '+money(roundTotal()+charge(roundTotal()))+(approved?' · Mark each bowl ready again.':''))
}
function toBill(){
 if(s.page==='bill'){close();return}
 if(!s.rounds.length){modal('Table bill',hint('No rounds have been sent yet.')+alt('close','Return to order'));return}
 previousBill=s.page;route('bill')
}
function returnDraft(){
 if(s.working)route(s.lastBuild||'base')
 else if(hasDraft())route('review')
 else route(s.rounds.length?'receipt':'home')
}
function emptyVisit(){
 clearTimeout(timer);undo=null;s={...fresh(),large:s.large};route('base',true)
}
function superseded(){
 const data=getData()
 if(persistent&&data&&(data.visit!==s.visit||data.rev>s.rev)){
  s=data;undo=null;close();render();syncTime()
  toast('Order updated in another tab. Please review it.');return true
 }
 return false
}
function handle(action){
 const [act,val,delta,amount]=action.split(':'),i=Number(val)
 if(act==='close'){close();return}
 if(superseded())return
 const common=['menu','reset','new','large','help','request','ack','allergy','demo','close']
 if(s.pending&&!common.includes(act)&&act!=='recover'){close();return}
 if(s.paid&&!common.includes(act)){close();return}
 if(s.settled?.length&&!common.includes(act)&&!['settle','pay','bill','billBack'].includes(act)){close();toast('Settle the remaining balance first.');return}
 if(act!=='undo'){undo=null;$('#toast').classList.remove('visible');$('#toast').innerHTML=''}
 switch(act){
 case 'menu':drawer();break
 case 'large':s.large=!s.large;persist();close();render();break
 case 'demo':demo();break
 case 'help':help();break
 case 'request':request(val);break
 case 'ack':{
 const r=s.requests.find(t=>t.id===val)
 if(r)r.ack=true
 close();persist();toast('Demo request acknowledged.');break}
 case 'allergy':allergy();break
 case 'question':allergy(foods[i].name);break
 case 'reset':
 modal('Start a new visit?',hint('This clears all bowls, requests and receipts for this demo visit.')+mainbtn('new','Start a new visit')+alt('close','Keep this visit'));break
 case 'new':emptyVisit();break
 case 'sample':
 if(visibleDraft()||s.rounds.length)modal('Replace the current visit?',hint('This clears this visit and loads two example bowls for Alex and Maya.')+mainbtn('example','Load the $27 order')+alt('close','Keep this visit'))
 else example()
 break
 case 'example':example();break
 case 'baseinfo':baseInfo();break
 case 'summary':modal('Your bowl',buildingSummary(true));break
 case 'broth':case 'spice':{
 const b=s.working
 if(act==='broth')b.base=i;else b.spice=i
 b.ready=false;persist()
 const y=scrollY;render();window.scrollTo(0,y)
 app.querySelector('[data-do="'+action+'"]')?.focus({preventScroll:true})
 speak(broths[b.base].name+' · '+heat[b.spice]+' · '+money(bowlPrice(b)));break}
 case 'ingredients':case 'base':
 if(!s.working&&s.bowls.length===1)edit(s.bowls[0].key,act)
 else if(!s.working)modal('Choose a bowl',s.bowls.map(b=>opt('selectEdit:'+b.key+':'+act,'bowl',E(b.owner),broths[b.base].name)).join(''))
 else if(s.page!==act)route(act,false,act==='ingredients')
 break
 case 'selectEdit':edit(val,delta);break
 case 'toggleSection':toggleSection(val,delta);break
 case 'adjust':case 'changeBroth':case 'changeSpice':inlineChange(act,val,+delta,+amount);break
 case 'advance':advanceGroup(i);break
 case 'cancelEdit':cancelEdit();break
 case 'prevGroup':
 if(position())showGroup(groups[position()-1],true)
 else route('base',true)
 break
 case 'find':startFind(val);break
 case 'endFind':showGroup(s.group,true);break
 case 'food':foodInfo(i);break
 case 'fav':s.favs=s.favs.includes(i)?s.favs.filter(a=>a!==i):[...s.favs,i];persist();refreshPick();speak(s.favs.includes(i)?'Saved to favourites':'Removed from favourites');break
 case 'pick':pick(i,+delta);break
 case 'another':askName('new');break
 case 'rename':askName('rename');break
 case 'owner':askName('drinkOwner');break
 case 'nickname':{
 const buttons=[...sheet.querySelectorAll('.names button')]
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('#diner').value=buttons[i].textContent;break}
 case 'nameOk':{
 const name=$('#diner').value.trim().replace(/\s+/g,' ')
 if(!name){$('#nameError').textContent='Enter a name or choose one above.';$('#diner').focus();return}
 if(val==='drinkOwner'){drinkPerson=name;drinkSheet();break}
 if(val==='rename'){s.working.owner=name;close();persist();render();break}
 begin(makeBowl(name));break}
 case 'cancelBowl':discardBowl();break
 case 'discard':s.working=null;clearSearch();route(hasDraft()?'review':s.rounds.length?'receipt':'home',true);break
 case 'returnBowl':s.working?route(s.lastBuild||'base'):returnDraft();break
 case 'tableReview':if(s.working)discardBowl();else route('review');break
 case 'review':
 if(s.working&&isBuilding())commitBowl()
 else if(s.working&&linesCount(s.working))discardBowl()
 else if(hasDraft())route('review')
 else close()
 break
 case 'ready':{
 const b=s.bowls.find(b=>b.key===val);if(!b)return
 b.ready=!b.ready;persist();render();speak(b.owner+(b.ready?' is ready':' is still choosing'));break}
 case 'edit':edit(val);break
 case 'remove':removeLine(val,false);break
 case 'undo':if(undo){s[undo.field].splice(undo.i,0,undo.line);undo=null;clearReady();route('review',true);toast('Item restored.')}break
 case 'drinks':drinkSheet(true);break
 case 'bev':drinkDraft[i]=Math.max(0,Math.min(20,(drinkDraft[i]||0)+Number(delta)));drinkSheet();break
 case 'saveDrinks':addDrinks();break
 case 'editDrink':{
 const d=s.extras.find(a=>a.key===val)
 if(!d)return
 if(d.qty===1&&+delta<0)removeLine(val,true)
 else{d.qty=Math.min(20,d.qty+Number(delta));clearReady();persist();render()}
 break}
 case 'removeDrink':removeLine(val,true);break
 case 'scenarios':scenarios();break
 case 'mode':s.scenario=val;close();persist();render();toast('Next send · '+modes[val]);break
 case 'send':sendOrder();break
 case 'recover':if(s.pending?.mode==='lost'){s.pending.mode='normal';s.pending.at=Date.now();persist();render();syncTime()}break
 case 'receipt':route('receipt');break
 case 'kitchen':kitchen();break
 case 'kitchenNext':{
 const r=s.rounds.at(-1)
 if(r.stage!==val){kitchen();break}
 clearTimeout(timer);r.stage=r.stage==='saved'?'confirmed':'ready';persist();close();render();window.scrollTo(0,0);break}
 case 'more':
 if(s.rounds.at(-1)?.stage==='saved')route('receipt');else if(s.working&&linesCount(s.working)||hasDraft())returnDraft()
 else{ s.working=null;route('home') }
 break
 case 'bill':toBill();break
 case 'billBack':if(!s.settled?.length)route(previousBill==='bill'?'receipt':previousBill,true);break
 case 'toDraft':if(s.rounds.some(r=>r.stage==='saved'))route('receipt');else returnDraft();break
 case 'split':s.split=val;persist();render();break
 case 'tip':s.tip=Math.round(balance().subtotal*i/100);persist();render();speak('Total '+money(balance().total));break
 case 'custom':
 modal('Custom tip','<label class="textlabel">Tip in CAD<input inputmode="decimal" id="customTip" placeholder="0.00"></label><p id="tipError" role="alert"></p>'+mainbtn('setTip','Apply tip')+alt('close','Cancel'));break
 case 'setTip':{
 const v=$('#customTip').value.trim().replace(',','.')
 if(!/^(?:\d{1,4}(?:\.\d{0,2})?|\.\d{1,2})$/.test(v)){$('#tipError').textContent='Enter an amount like 4.50.';return}
 s.tip=Math.round(+v*100);persist();close();render();break}
 case 'settle':settlement();break
 case 'pay':{
 if(!sheet.open||s.page!=='bill'||visibleDraft())return
 const t=balance()
 s.settled=val==='all'?t.shares.map((_,i)=>i):[...new Set([...(s.settled||[]),i])]
 if(!outstanding(t)){s.paid=true;route('paid',true)}
 else{persist();close();render();toast('Share settled · '+money(outstanding(t))+' left')}
 break}
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]')
 if(!b||b.disabled)return
 // A quick second tap on Skip or Save must not hit Send in the same spot.
 if(b.dataset.do==='send'&&e.detail>0&&performance.now()-reviewSince<500)return
 if(isBuilding())s.lastBuild=s.page
 handle(b.dataset.do)
})
document.addEventListener('input',e=>{
 if(e.target.id==='search'&&s.page==='ingredients'){
  s.search=e.target.value;persist();$('#results').innerHTML=picker()
  speak(matches().filter(f=>!s.unavailable.includes(f.id)).length+' available')
 }
})
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.id==='search')e.target.blur()
 if(e.key==='Enter'&&['diner','customTip'].includes(e.target.id)){e.preventDefault();sheet.querySelector('.primary')?.click()}
})
sheet.addEventListener('cancel',e=>{e.preventDefault();close()})
sheet.addEventListener('click',e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}})
window.addEventListener('storage',e=>{if(e.key===key)superseded()})
window.addEventListener('pageshow',()=>superseded())
window.addEventListener('popstate',e=>{
 close()
 let p=e.state?.visit===s.visit?e.state?.page:null
 if(s.paid||s.settled?.length||s.pending||!p)return route(s.page,true)
 if(s.working){
  if((p==='ingredients'||p==='base')&&e.state.bowl===s.working.key){
   s.group=groups.includes(e.state.group)?e.state.group:groups[0]
   s.direct=!!e.state.direct;s.find='';s.search=''
   return route(p,true)
  }
  if(inOrder()&&p==='review'){
   if(sameBowl(s.bowls.find(b=>b.key===s.working.key),s.working))cancelEdit()
   else discardBowl()
   return
  }
  if(s.page==='ingredients'&&!s.direct)return route('base',true)
  if(hasDraft()||s.rounds.length){discardBowl();return}
 }
 if(hasDraft())return route('review',true)
 if(s.rounds.length)return route(p==='home'&&s.rounds.at(-1).stage!=='saved'?'home':'receipt',true)
 route(s.working?'base':'home',true)
})
if('scrollRestoration' in history)history.scrollRestoration='manual'
history.replaceState(navState(s.page),'','#'+s.page)
try{render()}catch{persistent=false;s=fresh();render()}
persist()
if(s.page==='ingredients')window.scrollTo(0,s.scroll)
syncTime()
