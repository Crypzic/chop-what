(function(){
"use strict";
// ---------- Food list ----------
// m: meals (b breakfast, l lunch, d dinner, s snack); a: allergens; k: keywords; v: 0 meat/fish, 1 vegetarian, 2 vegan; p: main protein
const FOODS=[
 ["Jollof rice & fried plantain","ld",[],"rice,plantain,tomato,pepper,chicken",0,"chicken"],
 ["Fried rice & chicken","ld",[],"rice,chicken,carrot,peas,liver",0,"chicken"],
 ["Ofada rice & ayamase","ld",[],"rice,ofada,pepper,beef,egg",0,"beef"],
 ["White rice & stew","ld",[],"rice,tomato,stew,beef",0,"beef"],
 ["Coconut rice","ld",[],"rice,coconut,chicken",0,"chicken"],
 ["Amala & ewedu with gbegiri","ld",[],"amala,yam,ewedu,beans,gbegiri,beef,swallow",0,"beef"],
 ["Pounded yam & egusi","ld",["fish"],"yam,pounded yam,egusi,melon,spinach,beef,stockfish,swallow",0,"beef"],
 ["Eba & okra soup","ld",["fish","shellfish"],"garri,eba,okra,fish,crayfish,swallow",0,"fish"],
 ["Semo & efo riro","ld",["fish","gluten"],"semo,semolina,spinach,efo,beef,fish,swallow",0,"beef"],
 ["Fufu & bitterleaf soup","ld",["fish"],"fufu,cassava,bitterleaf,cocoyam,beef,swallow",0,"beef"],
 ["Banga soup & starch","d",["fish"],"palm fruit,banga,starch,fish,swallow",0,"fish"],
 ["Ofe nsala (white soup)","d",["fish"],"catfish,yam,soup,swallow",0,"fish"],
 ["Beans & dodo","ld",[],"beans,plantain,dodo,palm oil",2,""],
 ["Ewa agoyin & bread","bl",["gluten"],"beans,bread,pepper sauce",2,""],
 ["Moi moi & pap","b",["egg","fish"],"beans,moi moi,pap,ogi,egg",1,""],
 ["Akara & pap","b",[],"beans,akara,pap,ogi",2,""],
 ["Yam & egg sauce","b",["egg"],"yam,egg,tomato",1,""],
 ["Fried yam & dodo","bs",[],"yam,plantain,dodo",2,""],
 ["Boli & groundnut","s",["peanut"],"plantain,boli,groundnut,peanut",2,""],
 ["Plantain porridge","ld",["fish"],"plantain,porridge,palm oil,fish",0,"fish"],
 ["Yam porridge (asaro)","ld",["fish"],"yam,porridge,asaro,palm oil,fish",0,"fish"],
 ["Indomie with egg","bls",["gluten","egg"],"noodles,indomie,egg",1,""],
 ["Spaghetti jollof","ld",["gluten"],"spaghetti,pasta,tomato,pepper,beef",0,"beef"],
 ["Suya","ds",["peanut"],"beef,suya,yaji,peanut,onion,spicy",0,"beef"],
 ["Goat meat pepper soup","d",[],"goat,pepper soup,soup,spicy",0,"goat"],
 ["Catfish pepper soup","d",["fish"],"catfish,fish,pepper soup,soup,spicy",0,"fish"],
 ["Asun","ds",[],"goat,spicy,pepper",0,"goat"],
 ["Nkwobi","d",[],"cow foot,beef,palm oil,utazi",0,"beef"],
 ["Meat pie","bs",["gluten","egg","dairy"],"pastry,beef,potato,carrot",0,"beef"],
 ["Puff-puff","s",["gluten"],"dough,sugar,fried,sweet",2,""],
 ["Chin chin","s",["gluten","egg","dairy"],"dough,sugar,fried,sweet",1,""],
 ["Masa & miyan taushe","b",[],"rice,masa,pumpkin",0,"beef"],
 ["Tuwo shinkafa & miyan kuka","d",[],"rice,tuwo,kuka,baobab,beef,swallow",0,"beef"],
 ["Abacha (African salad)","ls",["fish"],"cassava,abacha,ugba,fish,garden egg",0,"fish"],
 ["Gizdodo","ds",[],"gizzard,chicken,plantain,pepper",0,"chicken"],
 ["Peppered chicken & chips","lds",[],"chicken,fries,chips,potato,pepper,spicy",0,"chicken"],
 ["Shawarma","lds",["gluten","dairy"],"chicken,wrap,flatbread,cabbage,mayo,sausage,shawarma",0,"chicken"],
 ["Small chops platter","s",["gluten","egg"],"puff-puff,samosa,spring roll,chicken,gizzard",0,"chicken"],
 ["Pancakes & syrup","b",["gluten","egg","dairy"],"pancake,flour,syrup,sweet",1,""],
 ["French toast","b",["gluten","egg","dairy"],"bread,egg,toast,sweet",1,""],
 ["Agege bread & egg","b",["gluten","egg"],"bread,agege,egg,omelette",1,""],
 ["Tea & bread","b",["gluten","dairy"],"bread,tea,milk",1,""],
 ["Oats with banana","b",["gluten"],"oats,banana,porridge",2,""],
 ["Custard & akara","b",["dairy"],"custard,akara,beans,milk",1,""],
 ["Cereal & milk","b",["dairy","gluten"],"cereal,cornflakes,milk",1,""],
 ["Full English breakfast","b",["gluten","egg","pork"],"bacon,sausage,egg,beans,toast,pork",0,"pork"],
 ["Avocado toast & eggs","bl",["gluten","egg"],"avocado,bread,egg,toast",1,""],
 ["Yoghurt parfait","bs",["dairy","tree nut"],"yoghurt,granola,fruit,sweet",1,""],
 ["Smoothie bowl","bs",[],"banana,mango,berries,fruit,sweet",2,""],
 ["Burger & fries","lds",["gluten","dairy","sesame"],"beef,burger,fries,potato,cheese",0,"beef"],
 ["Margherita pizza","lds",["gluten","dairy"],"pizza,cheese,tomato",1,""],
 ["Pepperoni pizza","lds",["gluten","dairy","pork"],"pizza,cheese,pepperoni,pork",0,"pork"],
 ["Fried chicken bucket","ld",["gluten"],"chicken,fried",0,"chicken"],
 ["Spaghetti bolognese","ld",["gluten"],"pasta,spaghetti,beef,tomato",0,"beef"],
 ["Mac & cheese","ld",["gluten","dairy"],"pasta,cheese,macaroni",1,""],
 ["Chicken alfredo pasta","ld",["gluten","dairy"],"pasta,chicken,cream,cheese",0,"chicken"],
 ["Chicken stir-fry noodles","ld",["gluten","soy","sesame"],"noodles,chicken,soy sauce,vegetables",0,"chicken"],
 ["Sushi","ld",["fish","soy","sesame"],"rice,fish,salmon,seaweed,seafood",0,"fish"],
 ["Pad thai","ld",["peanut","egg","shellfish","fish"],"noodles,shrimp,peanut,egg,seafood",0,"shrimp"],
 ["Chicken curry & rice","ld",["dairy"],"rice,chicken,curry",0,"chicken"],
 ["Chickpea curry","ld",[],"chickpea,curry,rice,coconut",2,""],
 ["Chicken tacos","lds",["dairy"],"tortilla,chicken,salsa,cheese,taco",0,"chicken"],
 ["Burrito bowl","ld",["dairy"],"rice,beans,chicken,salsa,cheese",0,"chicken"],
 ["Caesar salad","l",["gluten","dairy","egg","fish"],"lettuce,chicken,croutons,parmesan,salad",0,"chicken"],
 ["Club sandwich","l",["gluten","egg","pork"],"bread,chicken,bacon,egg,sandwich",0,"chicken"],
 ["Fish & chips","ld",["fish","gluten"],"fish,fries,potato",0,"fish"],
 ["Grilled tilapia & plantain","d",["fish"],"tilapia,fish,plantain,pepper",0,"fish"],
 ["Prawn & coconut curry","d",["shellfish"],"prawn,shrimp,coconut,curry,rice,seafood",0,"shrimp"],
 ["Steak & mashed potato","d",["dairy"],"steak,beef,potato",0,"beef"],
 ["Ramen","ld",["gluten","egg","soy"],"noodles,egg,broth,pork,soup",0,"pork"],
 ["Vegetable soup & rice","ld",[],"vegetables,soup,rice",2,""],
 ["Popcorn","s",["dairy"],"corn,butter",1,""],
 ["Fruit salad","bs",[],"fruit,pineapple,watermelon,banana,sweet",2,""],
 ["Roasted corn & ube","s",[],"corn,ube,pear",2,""],
 ["Ice cream","s",["dairy","egg"],"ice cream,dessert,sweet",1,""],
 ["Doughnuts","bs",["gluten","egg","dairy"],"doughnut,sweet",1,""],
 ["Chicken wings","lds",[],"chicken,wings,spicy",0,"chicken"],
 ["Kelewele","s",[],"plantain,ginger,spicy",2,""]
].map(r=>({name:r[0],m:r[1],a:r[2],k:r[3].split(","),v:r[4],p:r[5]}));

const ICONS=[["pizza","fa-pizza-slice"],["burger","fa-burger"],["sushi","fa-fish"],["ramen","fa-bowl-food"],["noodle","fa-bowl-food"],["indomie","fa-bowl-food"],["spaghetti","fa-bowl-food"],["pasta","fa-bowl-food"],["mac","fa-cheese"],["ice cream","fa-ice-cream"],["doughnut","fa-cookie-bite"],["chin","fa-cookie-bite"],["puff","fa-cookie-bite"],["popcorn","fa-cookie"],["pancake","fa-stroopwafel"],["toast","fa-bread-slice"],["bread","fa-bread-slice"],["sandwich","fa-bread-slice"],["meat pie","fa-bread-slice"],["english","fa-bacon"],["salad","fa-carrot"],["abacha","fa-carrot"],["vegetable","fa-carrot"],["smoothie","fa-apple-whole"],["parfait","fa-apple-whole"],["fruit","fa-apple-whole"],["oats","fa-wheat-awn"],["cereal","fa-wheat-awn"],["corn","fa-wheat-awn"],["suya","fa-fire"],["asun","fa-fire"],["steak","fa-fire"],["kelewele","fa-pepper-hot"],["spicy","fa-pepper-hot"],["pepper soup","fa-pepper-hot"],["wing","fa-drumstick-bite"],["chicken","fa-drumstick-bite"],["gizdodo","fa-drumstick-bite"],["prawn","fa-shrimp"],["seafood","fa-shrimp"],["fish","fa-fish"],["tilapia","fa-fish"],["egg","fa-egg"],["moi","fa-egg"],["tea","fa-mug-hot"],["sweet","fa-candy-cane"],["rice","fa-bowl-rice"],["masa","fa-bowl-rice"],["tuwo","fa-bowl-rice"],["curry","fa-bowl-rice"],["taco","fa-burger"],["burrito","fa-bowl-rice"],["shawarma","fa-hotdog"]];
function iconFor(name){const n=name.toLowerCase();for(const [k,c] of ICONS)if(n.includes(k))return c;return "fa-bowl-food"}
function icon(cls){const i=document.createElement("i");i.className="fa-solid "+cls;i.setAttribute("aria-hidden","true");return i}


// ---------- Language (English / Pidgin) ----------
const STR={
 en:{
  tag:'Tell us what you love, what you can\'t eat, and what you\'d never touch. <b>We\'ll handle "what should I eat?"</b>',
  start:"Set up my taste", small:"Takes about a minute. Only you see your answers.",
  skip:"Skip", stepCount:"Step {n} of {t}", next:"Next", finish:"Finish", back:"Back", add:"Add", namePh:"e.g. Dami",
  s_nickname:"First things first. What should we call you?", s_nickname_sub:"Just a first name or nickname.",
  s_allergies:"Anything you're allergic to?", s_allergies_sub:"We'll never suggest food with these in it.", s_allergies_custom:"Another allergy", s_allergies_empty:"No allergies",
  s_diet:"How do you eat?",
  s_loves:"What foods do you love?", s_loves_sub:"Pick as many as you like.", s_loves_custom:"Something else you love",
  s_hates:"And what can't you stand?", s_hates_sub:"These get skipped. Every time.", s_hates_custom:"Something else you hate", s_hates_empty:"I'll eat anything",
  s_breakfast:"Your best breakfasts?", s_breakfast_custom:"Another breakfast",
  s_lunch:"Your best lunches?", s_lunch_custom:"Another lunch",
  s_dinner:"And your best dinners?", s_dinner_custom:"Another dinner",
  edit:"Edit my taste", morning:"Good morning", afternoon:"Good afternoon", evening:"Good evening", greetQ:"What are we eating?",
  m_b:"Breakfast", m_l:"Lunch", m_d:"Dinner", m_s:"Snack",
  go:"Tell me what to eat", tapBtn:"Tap the button", idleReel:"Your next meal shows up here",
  idleWhy:"Picks skip your allergies and the foods you hate, and lean toward what you love.",
  again:"Nah, something else", surprise:"Surprise me", wildcard:"Wildcard",
  your:"Your {meal}", thinking:"Thinking about your belly…", or:"Or:",
  r_fav:"One of your favourite {meal}s.", r_love:"You said you love {x}.",
  skipped:"Skipped {list}.", sk_allergy:"{n} for allergies", sk_hate:"{n} you hate", sk_diet:"{n} for your diet",
  ownList:"This came from your own list, so check it against your allergies.", different:"Something different for a change.",
  noMatch:"No match", nothingFits:"Nothing fits",
  noMatchWhy:"Every {meal} on the list hits an allergy, your diet or a food you hate. Add a few favourites under Edit my taste.",
  nothingNew:"Nothing new left", nothingNewWhy:"You've seen every {meal} that fits you. Spin again to start over.",
  freshWhy:"Not on your usual list, but it fits your allergies and diet. Try something new.", oldWhy:"You've tried everything new for {meal}, so here's an old friend.",
  soundOn:"Turn sound on", soundOff:"Turn sound off", langLabel:"Language"
 },
 pcm:{
  tag:'Tell us wetin you like, wetin you no fit chop, and wetin you no go ever touch. <b>We go handle the "wetin I go chop?" wahala.</b>',
  start:"Oya, set my taste", small:"E no reach one minute. Na only you go see your answers.",
  skip:"Skip", stepCount:"Step {n} for {t}", next:"Next", finish:"I don finish", back:"Go back", add:"Add am", namePh:"like Dami",
  s_nickname:"First thing first. Wetin we go dey call you?", s_nickname_sub:"Your name, or the one wey your padi dem dey call you.",
  s_allergies:"Any food wey dey worry your body?", s_allergies_sub:"We no go ever suggest food wey get these ones inside.", s_allergies_custom:"Another one wey dey worry you", s_allergies_empty:"Nothing dey worry me",
  s_diet:"How you dey chop?",
  s_loves:"Which food you like well well?", s_loves_sub:"Pick as many as you want.", s_loves_custom:"Another one wey you like",
  s_hates:"Wetin you no fit stand?", s_hates_sub:"We go dey skip these ones. Every time.", s_hates_custom:"Another one wey you no like", s_hates_empty:"I dey chop anything",
  s_breakfast:"Your best morning food?", s_breakfast_custom:"Another breakfast",
  s_lunch:"Your best afternoon food?", s_lunch_custom:"Another lunch",
  s_dinner:"And your best night food?", s_dinner_custom:"Another dinner",
  edit:"Change my taste", morning:"Morning o", afternoon:"Afternoon o", evening:"Evening o", greetQ:"Wetin we go chop today?",
  m_b:"Breakfast", m_l:"Lunch", m_d:"Dinner", m_s:"Small chop",
  go:"Tell me watin I go chop", tapBtn:"Press the button", idleReel:"Your next food go show for here",
  idleWhy:"We dey skip wetin dey worry your body and wetin you no like, and we go lean to wetin you love.",
  again:"No be this one", surprise:"Shock me", wildcard:"Wild card",
  your:"Your {meal}", thinking:"We dey reason your belle…", or:"Abi:",
  r_fav:"Na one of your best {meal}.", r_love:"You talk say you like {x}.",
  skipped:"We skip {list}.", sk_allergy:"{n} wey dey worry your body", sk_hate:"{n} wey you no like", sk_diet:"{n} wey no follow your diet",
  ownList:"Na from your own list this one come, so check am well for your allergy.", different:"Make you try something different.",
  noMatch:"E no get", nothingFits:"Nothing fit you",
  noMatchWhy:"Every {meal} for the list get wahala with your allergy, your diet or food wey you no like. Add some favourite for Change my taste.",
  nothingNew:"Nothing new remain", nothingNewWhy:"You don see every {meal} wey fit you. Spin again make we start fresh.",
  freshWhy:"E no dey your usual list, but e fit your body and your diet. Try something new na.", oldWhy:"You don try everything new for {meal}, so na old padi be this.",
  soundOn:"On the sound", soundOff:"Off the sound", langLabel:"Language"
 }};
// Chip labels that read differently in Pidgin (the stored value stays the same)
const PCM_LABELS={"Peanuts":"Groundnut","Tree nuts":"Cashew & other nuts","Dairy":"Milk things (dairy)","Eggs":"Egg","Gluten":"Gluten (flour things)","Shellfish":"Crayfish, prawn & co","Soy":"Soya","Sesame":"Beniseed (sesame)",
  "I eat everything":"I dey chop everything","Fish, but no meat":"Fish yes, meat no","Vegetarian":"Vegetarian (no meat)","Vegan":"Vegan (nothing from animal)",
  "Spicy food":"Pepper-pepper food","Sweet stuff":"Sweet things","Soups":"Soup","Mushrooms":"Mushroom","Onions":"Onion","Burgers":"Burger"};
let lang="en";try{const l=localStorage.getItem("chopwhat.lang");if(l==="pcm"||l==="en")lang=l}catch(e){}
function t(k,v){let s=(STR[lang]&&STR[lang][k])??STR.en[k]??k;if(v)s=s.replace(/\{(\w+)\}/g,(_,x)=>v[x]??"");return s}
const lbl=s=>lang==="pcm"&&PCM_LABELS[s]||s;
const mealWord=k=>t("m_"+k).toLowerCase();

const MEALS=[["b","Breakfast","fa-mug-hot"],["l","Lunch","fa-bowl-rice"],["d","Dinner","fa-utensils"],["s","Snack","fa-cookie-bite"]];
const MEAL_KEY={b:"breakfast",l:"lunch",d:"dinner",s:null};
const ALLERGENS=[["peanut","Peanuts",""],["tree nut","Tree nuts",""],["dairy","Dairy",""],["egg","Eggs",""],["gluten","Gluten",""],["fish","Fish",""],["shellfish","Shellfish",""],["soy","Soy",""],["sesame","Sesame",""]];
const DIETS=[["any","I eat everything",""],["nopork","No pork",""],["nobeef","No beef",""],["pescatarian","Fish, but no meat",""],["vegetarian","Vegetarian",""],["vegan","Vegan",""]];
const LIST_KEYS=["allergyOther","loves","hates","breakfast","lunch","dinner"];

const STEPS=[
 {key:"nickname",type:"text",icon:"fa-hand"},
 {key:"allergies",type:"multi",icon:"fa-triangle-exclamation",no:true,options:ALLERGENS.map(a=>[a[0],a[1],a[2]]),empty:true},
 {key:"diet",type:"single",icon:"fa-utensils",options:DIETS},
 {key:"loves",type:"multi",icon:"fa-heart",options:["Rice","Chicken","Plantain","Pasta","Pizza","Suya","Beans","Yam","Noodles","Fish","Beef","Shawarma","Burgers","Swallow","Spicy food","Sweet stuff","Seafood","Soups"].map(x=>[x,x,""])},
 {key:"hates",type:"multi",icon:"fa-ban",no:true,options:["Okra","Beans","Fish","Spicy food","Egusi","Mushrooms","Onions","Liver","Eggs","Seafood","Ewedu","Cheese","Pork","Goat"].map(x=>[x,x,""]),empty:true},
 {key:"breakfast",type:"multi",icon:"fa-mug-hot",options:["Akara & pap","Bread & egg","Pancakes","Yam & egg","Cereal","Tea & bread","Oats","Moi moi","Indomie","Fried yam & dodo","Avocado toast","Smoothie"].map(x=>[x,x,""])},
 {key:"lunch",type:"multi",icon:"fa-sun",options:["Jollof rice","Fried rice","Shawarma","Amala","Eba & egusi","Spaghetti","Burger","Rice & stew","Beans & dodo","Chicken & chips","Pizza","Noodles"].map(x=>[x,x,""])},
 {key:"dinner",type:"multi",icon:"fa-moon",options:["Amala & ewedu","Pounded yam & egusi","Pepper soup","Pizza","Eba & okra","Fried rice","Yam porridge","Suya","Pasta","Grilled fish","Steak","Curry"].map(x=>[x,x,""])},
];

// ---------- State ----------
let me=blankProfile(),draft=null,stepIx=0,meal=defaultMeal(),seen=new Set();

function blankProfile(){return {nickname:"",allergies:[],allergyOther:[],diet:"any",loves:[],hates:[],breakfast:[],lunch:[],dinner:[],done:false}}
function defaultMeal(){const h=new Date().getHours();return h<11?"b":h<16?"l":h<21?"d":"s"}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function clean(p){const o=blankProfile();if(!p||typeof p!=="object")return o;
  if(typeof p.nickname==="string")o.nickname=p.nickname.slice(0,30);
  if(typeof p.diet==="string"&&DIETS.some(d=>d[0]===p.diet))o.diet=p.diet;
  if(Array.isArray(p.allergies))o.allergies=p.allergies.filter(a=>ALLERGENS.some(x=>x[0]===a));
  for(const k of LIST_KEYS)if(Array.isArray(p[k]))o[k]=p[k].filter(x=>typeof x==="string").map(x=>x.slice(0,40)).slice(0,40);
  o.done=!!p.done;return o}
const $=id=>document.getElementById(id);
function el(tag,attrs,text){const e=document.createElement(tag);if(attrs)for(const k in attrs){if(k==="class")e.className=attrs[k];else e.setAttribute(k,attrs[k])}if(text!=null)e.textContent=text;return e}
const norm=s=>String(s).toLowerCase().trim().replace(/\s+/g," ");

// ---------- Sound (synthesized, no files) ----------
const SFX=(()=>{let ctx=null,armed=false,muted=false,popN=0;
  try{muted=localStorage.getItem("chopwhat.muted")==="1"}catch(e){}
  // iPhone: play like media so sounds still work when the ring/silent switch is on (Safari 16.4+)
  try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){}
  function make(){if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx=new C()}return ctx}
  function wake(){const c=ctx;if(c&&c.state!=="running")c.resume().catch(()=>{})}
  // Unlock audio inside a real tap (iOS only allows it there), with a silent blip
  const unlock=()=>{armed=true;if(muted||(ctx&&ctx.state==="running"))return;const c=make();if(!c)return;wake();
    try{const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start(0)}catch(e){}};
  ["touchend","pointerup","click","keydown"].forEach(ev=>window.addEventListener(ev,unlock,{capture:true,passive:true}));
  // iOS suspends audio when the app goes to the background; wake it on return
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)wake()});
  function ac(){if(muted||!armed)return null;const c=make();if(!c)return null;wake();return c}
  function tone(freq,dur,o={}){const c=ac();if(!c)return;const {type="sine",gain=.16,slide=0,delay=0}=o;const t=c.currentTime+delay;
    const osc=c.createOscillator(),g=c.createGain();osc.type=type;osc.frequency.setValueAtTime(freq,t);
    if(slide)osc.frequency.exponentialRampToValueAtTime(Math.max(40,freq*slide),t+dur);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    osc.connect(g).connect(c.destination);osc.start(t);osc.stop(t+dur+.03)}
  function noise(dur,from,to,gain){const c=ac();if(!c)return;const t=c.currentTime,n=Math.floor(c.sampleRate*dur);
    const b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type="bandpass";f.Q.value=1.1;
    f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(to,t+dur);const g=c.createGain();
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+dur*.6);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    s.connect(f).connect(g).connect(c.destination);s.start(t)}
  const buzz=ms=>{try{if(!muted&&armed&&navigator.vibrate)navigator.vibrate(ms)}catch(e){}};
  return{
    pop(){tone([523,587,659,784,880][popN++%5],.12,{slide:1.5});buzz(8)},
    unpop(){tone(440,.1,{slide:.6,gain:.09})},
    no(){tone(330,.15,{type:"triangle",slide:.7,gain:.14});buzz(14)},
    click(){tone(1150,.05,{type:"triangle",gain:.07})},
    whoosh(){noise(.32,350,2600,.07)},
    tick(p){tone(850+p*600,.035,{type:"square",gain:.03})},
    ding(){tone(1046,.55,{type:"triangle",gain:.15});tone(1568,.65,{gain:.09,delay:.07});buzz(25)},
    tada(){[523,659,784,1046].forEach((f,i)=>tone(f,.28,{type:"triangle",gain:.12,delay:i*.08}));buzz(20)},
    boop(){tone(220,.28,{slide:.7,gain:.14})},
    sparkle(){[1318,1760,2093,2637].forEach((f,i)=>tone(f,.2,{gain:.06,delay:i*.05}))},
    isMuted(){return muted},
    toggle(){muted=!muted;try{localStorage.setItem("chopwhat.muted",muted?"1":"0")}catch(e){}if(!muted){armed=true;this.click()}return muted}
  }})();
function renderMute(){const b=$("mute");const m=SFX.isMuted();b.replaceChildren(icon(m?"fa-volume-xmark":"fa-volume-high"));b.setAttribute("aria-label",m?t("soundOn"):t("soundOff"));b.setAttribute("aria-pressed",String(!m))}
$("mute").addEventListener("click",()=>{SFX.toggle();renderMute()});renderMute();

// ---------- Floating food ----------
(function sky(){const s=$("sky");
  const foods=["fa-pizza-slice","fa-burger","fa-bowl-rice","fa-pepper-hot","fa-egg","fa-fish","fa-drumstick-bite","fa-carrot","fa-ice-cream","fa-mug-hot","fa-cookie-bite","fa-lemon","fa-bowl-food","fa-shrimp","fa-bread-slice","fa-apple-whole","fa-cheese","fa-hotdog"];
  const tints=["var(--plantain)","var(--stage-fg)","#5fc189","var(--pepper)"];
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;const narrow=window.innerWidth<600;const n=narrow?12:22;
  for(let i=0;i<n;i++){const sp=el("span");sp.appendChild(icon(foods[i%foods.length]));const size=narrow?16+Math.random()*14:20+Math.random()*30;
    sp.style.fontSize=size+"px";sp.style.color=tints[i%tints.length];
    sp.style.left=(narrow?(i%2?84+Math.random()*12:Math.random()*10):Math.random()*96)+"%";sp.style.opacity=(.22+size/180).toFixed(2);
    if(reduce){sp.style.top=(Math.random()*95)+"%"}
    else{const dur=16+Math.random()*18;sp.style.animationDuration=dur+"s";sp.style.animationDelay=(-Math.random()*dur)+"s"}
    s.appendChild(sp)}})();

// ---------- Screens ----------
function go(screen,quiet){if(!quiet)SFX.whoosh();for(const id of ["welcome","setup","home"]){const s=$(id);const on=id===screen;s.hidden=!on;if(on){s.classList.remove("enter");void s.offsetWidth;s.classList.add("enter")}}
  document.body.classList.toggle("on-stage",screen!=="home");window.scrollTo(0,0)}

// ---------- Setup flow ----------
function startSetup(at){draft=JSON.parse(JSON.stringify(me));stepIx=at||0;renderStep();go("setup")}
$("start").addEventListener("click",()=>startSetup(0));
$("edit").addEventListener("click",()=>startSetup(0));

function listFor(step){return step.key==="allergies"?[...draft.allergies,...draft.allergyOther]:draft[step.key]}
function renderStep(){
  const step=STEPS[stepIx];const box=$("step");box.textContent="";
  $("step-count").textContent=t("stepCount",{n:stepIx+1,t:STEPS.length});
  const prog=$("progress");prog.textContent="";STEPS.forEach((_,i)=>prog.appendChild(el("i",{class:i<=stepIx?"done":""})));
  $("back").style.visibility=stepIx===0?"hidden":"visible";
  $("skip").hidden=step.type==="text";
  {const bg=el("div",{class:"big"});bg.appendChild(icon(step.icon));box.appendChild(bg)}
  box.appendChild(el("h2",{id:"step-title"},t("s_"+step.key)));
  if(STR.en["s_"+step.key+"_sub"])box.appendChild(el("p",{class:"sub"},t("s_"+step.key+"_sub")));
  if(step.type==="text"){
    const i=el("input",{class:"name-input",type:"text",id:"f-name",maxlength:"30",placeholder:t("namePh"),autocomplete:"nickname","aria-labelledby":"step-title"});
    i.value=draft.nickname;i.addEventListener("input",()=>{draft.nickname=i.value;updateNext()});
    i.addEventListener("keydown",e=>{if(e.key==="Enter"&&i.value.trim()){SFX.click();next()}});
    box.appendChild(i);setTimeout(()=>i.focus(),50)}
  else if(step.type==="single"){
    const opts=el("div",{class:"opts",role:"radiogroup","aria-labelledby":"step-title"});
    for(const [v,label,em] of step.options){const l=el("label",{class:"opt"});const i=el("input",{type:"radio",name:"diet",id:"diet-"+v,value:v});i.checked=draft.diet===v;
      i.addEventListener("change",()=>{draft.diet=v;SFX.pop();updateNext()});l.appendChild(i);l.appendChild(document.createTextNode(lbl(label)));opts.appendChild(l)}
    box.appendChild(opts)}
  else{
    const opts=el("div",{class:"opts",id:"opts","aria-labelledby":"step-title"});box.appendChild(opts);
    const addRow=el("div",{class:"add"});const ai=el("input",{type:"text",id:"f-add-"+step.key,placeholder:t("s_"+step.key+"_custom")+"…",maxlength:"40","aria-label":t("s_"+step.key+"_custom")});
    const ab=el("button",{type:"button"},t("add"));addRow.appendChild(ai);addRow.appendChild(ab);box.appendChild(addRow);
    const add=()=>{const v=ai.value.trim();if(!v)return;
      if(step.key==="allergies"){const known=ALLERGENS.find(a=>norm(a[1])===norm(v)||norm(a[0])===norm(v));if(known){if(!draft.allergies.includes(known[0]))draft.allergies.push(known[0])}else if(!draft.allergyOther.some(x=>norm(x)===norm(v)))draft.allergyOther.push(v)}
      else if(!draft[step.key].some(x=>norm(x)===norm(v)))draft[step.key].push(v);
      ai.value="";drawOpts();step.no?SFX.no():SFX.pop();ai.focus()};
    ab.addEventListener("click",add);ai.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();add()}});
    function drawOpts(){opts.textContent="";
      const selected=step.key==="allergies"?null:draft[step.key];
      const all=step.options.map(o=>o.slice());
      // custom picks appear as options too
      const extras=step.key==="allergies"?draft.allergyOther:selected.filter(s=>!all.some(o=>norm(o[0])===norm(s)));
      for(const x of extras)all.push([x,x,"",true]);
      all.forEach(([v,label,em,isExtra],ix)=>{
        const l=el("label",{class:"opt"+(step.no?" no":"")});const i=el("input",{type:"checkbox",id:"o-"+step.key+"-"+ix,value:v});
        if(step.key==="allergies")i.checked=isExtra?true:draft.allergies.includes(v);
        else i.checked=selected.some(s=>norm(s)===norm(v));
        i.addEventListener("change",()=>{
          if(!i.checked)SFX.unpop();else if(step.no)SFX.no();else SFX.pop();
          if(step.key==="allergies"){if(isExtra){draft.allergyOther=draft.allergyOther.filter(x=>x!==v);drawOpts()}else{draft.allergies=i.checked?[...draft.allergies,v]:draft.allergies.filter(x=>x!==v)}}
          else{draft[step.key]=i.checked?[...draft[step.key],v]:draft[step.key].filter(x=>norm(x)!==norm(v));if(isExtra&&!i.checked)drawOpts()}
          updateNext()});
        l.appendChild(i);l.appendChild(document.createTextNode(isExtra?label:lbl(label)));opts.appendChild(l)});
      updateNext()}
    drawOpts()}
  box.classList.remove("enter");void box.offsetWidth;box.classList.add("enter");
  updateNext()}
function updateNext(){const step=STEPS[stepIx];const b=$("next");const last=stepIx===STEPS.length-1;
  if(step.type==="text"){b.disabled=!draft.nickname.trim();b.textContent=t("next")}
  else if(step.type==="multi"&&!listFor(step).length&&step.empty){b.disabled=false;b.textContent=t("s_"+step.key+"_empty")}
  else{b.disabled=false;b.textContent=last?t("finish"):t("next")}}
function next(){if(stepIx<STEPS.length-1){stepIx++;renderStep()}else finish()}
$("next").addEventListener("click",()=>{SFX.click();next()});
$("skip").addEventListener("click",()=>{SFX.click();next()});
$("back").addEventListener("click",()=>{if(stepIx>0){SFX.click();stepIx--;renderStep()}});

function finish(){
  draft.nickname=draft.nickname.trim().slice(0,30);draft.done=true;me=clean(draft);
  store("chopwhat.me",JSON.stringify(me));
  seen.clear();renderHome();go("home",true);SFX.tada()}

// ---------- Home ----------
function renderHome(){
  const h=new Date().getHours();const part=t(h<12?"morning":h<17?"afternoon":"evening");
  $("greet").textContent=part+(me.nickname?", "+me.nickname:"")+". "+t("greetQ");
  const c=$("meals");c.textContent="";
  for(const [k,,em] of MEALS){const b=el("button",{class:"meal",type:"button","aria-pressed":String(meal===k)});b.appendChild(icon(em));b.appendChild(document.createTextNode(t("m_"+k)));
    b.addEventListener("click",()=>{meal=k;seen.clear();SFX.click();renderHome()});c.appendChild(b)}}

const sing=s=>s.length>3&&s.endsWith("s")?s.slice(0,-1):s;
function termHits(term,food){const t=sing(norm(term));if(!t)return false;const n=norm(food.name);
  if(n.includes(t))return true;if(t==="spicy food"&&food.k.includes("spicy"))return true;if(t==="sweet stuff"&&food.k.includes("sweet"))return true;
  if(food.custom&&t.includes(n))return true;
  return food.k.some(k=>sing(k)===t||(t.length>4&&sing(k).includes(t)))}
function blockedBy(p,food){
  for(const a of p.allergies){if(food.a.includes(a))return "allergy";if(food.custom&&termHits(a,food))return "allergy"}
  for(const a of p.allergyOther)if(termHits(a,food))return "allergy";
  for(const h of p.hates)if(termHits(h,food))return "hate";
  const d=p.diet,c=food.custom;
  if(d==="vegan"&&food.v<2&&!c)return "diet";
  if(d==="vegetarian"&&food.v<1&&!c)return "diet";
  if(d==="pescatarian"&&food.v<1&&food.p!=="fish"&&food.p!=="shrimp"&&!c)return "diet";
  if(d==="nopork"&&(food.p==="pork"||food.a.includes("pork")||food.k.includes("pork")))return "diet";
  if(d==="nobeef"&&(food.p==="beef"||food.k.includes("beef")))return "diet";
  return null}
function pick(){
  const mk=MEAL_KEY[meal];const list=FOODS.filter(f=>f.m.includes(meal)).map(f=>({...f}));
  if(mk)for(const f of me[mk]){const n=norm(f);if(!n||list.some(x=>norm(x.name).includes(n)))continue;
    list.push({name:f.trim().replace(/^./,c=>c.toUpperCase()),m:meal,a:[],k:n.split(/[ ,&]+/).filter(Boolean),v:1,p:"",custom:true})}
  const skipped={allergy:0,hate:0,diet:0},scored=[];
  for(const f of list){const b=blockedBy(me,f);if(b){skipped[b]++;continue}
    let score=Math.random()*3,reason=null;
    if(mk&&me[mk].some(t=>termHits(t,f))){score+=5;reason={k:"r_fav"}}
    else{const t=me.loves.find(t=>termHits(t,f));if(t){score+=3;reason={k:"r_love",x:t.toLowerCase()}}}
    if(seen.has(f.name))score-=8;scored.push({f,score,reason})}
  scored.sort((a,b)=>b.score-a.score);return {scored,skipped}}
function whyLine(top,skipped){const parts=[];if(top.reason)parts.push(t(top.reason.k,{meal:mealWord(meal),x:top.reason.x}));
  const sk=[];if(skipped.allergy)sk.push(t("sk_allergy",{n:skipped.allergy}));if(skipped.hate)sk.push(t("sk_hate",{n:skipped.hate}));if(skipped.diet)sk.push(t("sk_diet",{n:skipped.diet}));
  if(sk.length)parts.push(t("skipped",{list:sk.join(", ")}));
  if(top.f.custom&&(me.allergies.length||me.allergyOther.length))parts.push(t("ownList"));
  if(!parts.length)parts.push(t("different"));return parts.join(" ")}

let spinning=false,plateState=null,wildState=null;
function renderPlate(){const s=plateState;if(!s)return;
  if(s.none){$("plate-label").textContent=t("noMatch");$("reel").textContent=t("nothingFits");$("why").textContent=t("noMatchWhy",{meal:mealWord(s.meal)});return}
  $("plate-label").textContent=t("your",{meal:mealWord(s.meal)});if(s.x)$("why").textContent=whyLine(s.x,s.skipped);const o=$("alts").querySelector("b");if(o)o.textContent=t("or")}
function renderWild(){const w=wildState;if(!w)return;
  if(w.none){$("wild-title").textContent=t("nothingNew");$("wild-why").textContent=t("nothingNewWhy",{meal:mealWord(w.meal)});return}
  $("wild-title").textContent=w.name;$("wild-why").textContent=w.fresh?t("freshWhy"):t("oldWhy",{meal:mealWord(w.meal)})}
function spin(){if(spinning)return;
  const {scored,skipped}=pick();const plate=$("plate");$("wild").hidden=true;wildState=null;plate.classList.remove("landed");
    if(!scored.length){SFX.boop();$("dish-em").replaceChildren(icon("fa-face-meh"));plateState={none:true,meal};renderPlate();$("alts").textContent="";$("plate-actions").hidden=false;return}
  const pool=scored.slice(0,Math.min(6,scored.length)),top=pool[0],alts=pool.slice(1,3);seen.add(top.f.name);
  plateState={meal,skipped,x:null};$("plate-label").textContent=t("your",{meal:mealWord(meal)});
  const land=()=>{SFX.ding();plate.classList.remove("spinning");show(top);void plate.offsetWidth;plate.classList.add("landed");
    const a=$("alts");a.textContent="";if(alts.length){a.appendChild(el("b",null,t("or")));
      for(const x of alts){const b=el("button",{class:"alt",type:"button"},x.f.name);b.addEventListener("click",()=>{SFX.pop();show(x);seen.add(x.f.name)});a.appendChild(b)}}
    $("plate-actions").hidden=false;spinning=false};
  const show=x=>{$("reel").textContent=x.f.name;$("dish-em").replaceChildren(icon(iconFor(x.f.name)));plateState={meal,skipped,x};$("why").textContent=whyLine(x,skipped)};
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){land();return}
  spinning=true;plate.classList.add("spinning");$("why").textContent=t("thinking");$("alts").textContent="";
  let i=0,delay=50;(function tick(){const r=scored[Math.floor(Math.random()*scored.length)].f.name;$("reel").textContent=r;$("dish-em").replaceChildren(icon(iconFor(r)));SFX.tick(i/22);
    i++;delay*=1.09;if(i<22)setTimeout(tick,delay);else land()})()}
$("go").addEventListener("click",()=>{SFX.click();spin()});$("again").addEventListener("click",()=>{SFX.click();spin()});

$("wild-btn").addEventListener("click",()=>{
  // Something safe for you, but outside your usual favourites.
  const mk=MEAL_KEY[meal];
  const usual=[...me.loves,...(mk?me[mk]:[])];
  const ok=FOODS.filter(f=>f.m.includes(meal)&&!blockedBy(me,f)&&!seen.has(f.name));
  const fresh=ok.filter(f=>!usual.some(t=>termHits(t,f)));
  const pool=fresh.length?fresh:ok;
  $("wild").hidden=false;
  if(!pool.length){wildState={none:true,meal};renderWild();seen.clear();return}
  const f=pool[Math.floor(Math.random()*pool.length)];seen.add(f.name);SFX.sparkle();
  wildState={meal,name:f.name,fresh:fresh.length>0};renderWild();
});

// ---------- Apply language ----------
function applyLang(){document.documentElement.lang=lang==="pcm"?"pcm":"en";
  document.querySelectorAll("[data-t]").forEach(n=>{n.textContent=t(n.dataset.t)});
  $("tag").innerHTML=t("tag"); // our own constant string
  $("back").setAttribute("aria-label",t("back"));
  document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
  renderMute();
  if(!$("setup").hidden)renderStepText();
  if(!$("home").hidden){renderHome();renderPlate();renderWild()}}
function renderStepText(){ // keep typed text and focus; just re-render the step
  const keep=document.activeElement&&document.activeElement.id;renderStep();if(keep&&$(keep)&&keep!=="f-name")$(keep).focus()}
document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",()=>{if(lang===b.dataset.lang)return;lang=b.dataset.lang;
  try{localStorage.setItem("chopwhat.lang",lang)}catch(e){}SFX.pop();applyLang()}));
applyLang();

// ---------- Boot ----------
try{const saved=store("chopwhat.me");if(saved)me=clean(JSON.parse(saved))}catch(e){}
if(me.done){renderHome();go("home",true)}else go("welcome",true);


})();
