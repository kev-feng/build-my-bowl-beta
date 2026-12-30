// Sample prices are CAD cents. A unit is a sellable quantity, not a weight.
const broths=[
 {name:'Classic Mala',price:300,desc:'Numbing chili oil',note:'A fragrant, numbing chili broth with Sichuan peppercorns, garlic and scallions. The base is spicy even at the lowest heat.'},
 {name:'Bone Broth',price:350,desc:'Silky pork broth',note:'Silky pork bone broth with ginger and scallions. Choose your chili level separately.'},
 {name:'Tomato',price:300,desc:'Sweet & tangy',note:'A bright broth with simmered tomatoes, onion and scallions.'},
 {name:'Mushroom',price:300,desc:'Earthy & savoury',note:'A clear broth with shiitake mushrooms, scallions and ginger.'}
]
const heat=['No added chili','Mild','Medium','Hot']
const groups=['Meat','Seafood','Greens','Mushrooms','Tofu','Noodles','Skewers']
const foods=[
 ['Beef rolls','Meat',450,'portion',4,'slices','Marbled beef sliced thin and rolled.','hot pot sliced steak'],
 ['Fish balls','Seafood',250,'portion',3,'pieces','Springy white fish balls.','surimi seafood fishball'],
 ['Bok choy','Greens',200,'portion',2,'pieces','Two baby bok choy halves.','vegetable cabbage pak choi'],
 ['Ramen','Noodles',250,'portion',1,'nest','One nest of curly wheat noodles.','noodle wheat mian'],
 ['Beef skewer','Skewers',200,'skewer',1,'skewer','One stick of sliced beef.','meat steak sticks'],
 ['Shrimp skewer','Skewers',250,'skewer',1,'skewer','A single skewer of shrimp.','seafood prawn stick'],
 ['Golden tofu','Tofu',150,'portion',4,'cubes','Four pieces of fried tofu with a soft centre.','bean curd puff soy'],
 ['Enoki','Mushrooms',200,'portion',1,'bunch','A small bunch of delicate enoki mushrooms.','vegetable fungi'],
 ['Pork belly','Meat',350,'portion',4,'slices','Four strips of thinly sliced pork belly.','bacon pork'],
 ['Shrimp','Seafood',150,'piece',1,'piece','One peeled shrimp.','prawn shellfish'],
 ['Lotus root','Greens',200,'portion',4,'slices','Crisp slices of lotus root.','vegetable'],
 ['Udon','Noodles',250,'portion',1,'nest','A nest of thick wheat noodles.','noodle wheat'],
 ['Broccoli','Greens',150,'portion',3,'florets','Three bite-sized broccoli florets.','vegetable'],
 ['Shiitake','Mushrooms',100,'piece',1,'piece','One shiitake mushroom cap.','vegetable fungi'],
 ['Chicken skewer','Skewers',200,'skewer',1,'skewer','One skewer of chicken pieces.','meat stick poultry'],
 ['Tofu skin rolls','Tofu',200,'portion',3,'rolls','Three rolled sheets of fried tofu skin.','bean curd soy']
].map(([name,category,price,unit,pack,measure,desc,tags],id)=>({id,name,category,price,unit,pack,measure,desc,tags}))
const drinks=[
 {name:'Lemonade',price:400,desc:'Fresh lemon · 350 mL'},
 {name:'Jasmine tea',price:300,desc:'Hot · 300 mL'},
 {name:'Sparkling water',price:250,desc:'Chilled · 330 mL'}
]
const money=n=>'$'+(n/100).toFixed(2)
const plural=(n,u)=>n+' '+u+(n===1?'':'s')
const portions=(f,n)=>plural(n,f.unit)+(f.unit==='portion'?' · '+(f.pack*n)+' '+(n===1||f.pack>1?f.measure:f.measure+'s'):'')
const serving=f=>f.unit==='portion'?f.pack+' '+f.measure+' per portion':'Per '+f.unit
const keygen=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12)
const makeBowl=(owner='Alex',base=0,spice=2,picks={})=>({key:keygen(),owner,base,spice,picks,ready:false})
const sum=(a,fn=(x=>x))=>a.reduce((acc,x,i)=>acc+fn(x,i),0)
function bowlLines(b){
 return [{name:broths[b.base].name,desc:heat[b.spice],n:1,unitPrice:broths[b.base].price,price:broths[b.base].price},
 ...Object.entries(b.picks).map(([i,n])=>({name:foods[i].name,i:+i,n,unit:foods[i].unit,desc:portions(foods[i],n),unitPrice:foods[i].price,price:foods[i].price*n}))]
}
const bowlPrice=b=>sum(bowlLines(b),r=>r.price)
const linesCount=b=>sum(Object.values(b.picks))
const bowlSnapshot=b=>({owner:b.owner,key:b.key,base:b.base,spice:b.spice,kind:'bowl',name:broths[b.base].name,desc:heat[b.spice],count:1,price:bowlPrice(b),lines:bowlLines(b)})
const drinkSnapshot=d=>({key:d.key,owner:d.owner,kind:'drink',name:drinks[d.id].name,desc:drinks[d.id].desc,count:d.qty,price:d.qty*drinks[d.id].price,unitPrice:drinks[d.id].price})
const cents=lines=>sum(lines,l=>l.price)
const orderSnapshot=state=>[...state.bowls.map(bowlSnapshot),...state.extras.map(drinkSnapshot)]
const charge=t=>Math.round(t*13/100)
function billNumbers(rounds,split='whole',tipCents=0){
 const lines=rounds.flatMap(r=>r.lines),people=[...new Set(lines.map(l=>l.owner))]
 const subtotal=cents(lines),tax=sum(rounds,r=>r.tax),total=subtotal+tax+tipCents
 const payerNames=split==='whole'?['Table 12']:split==='even'?(people.length>1?people:['Guest 1','Guest 2']):people
 const weights=payerNames.map(n=>split==='diner'?cents(lines.filter(l=>l.owner===n)):1)
 const base=sum(weights)||1
 const shares=weights.map((w,i)=>({label:payerNames[i],amount:Math.floor(total*w/base),fraction:total*w%base}))
 let delta=total-sum(shares,a=>a.amount)
 const priority=[...shares].sort((a,b)=>b.fraction-a.fraction)
 for(let i=0;i<delta;i++)priority[i].amount++
 return {subtotal,tax,total,tipCents,shares,people}
}
