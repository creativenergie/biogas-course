# 🏗️ Build a Digester

*Time to check you remember the whole process, in the right order! You're the technician and Mama Zuri is your foreman. Choose what to do next at each step, and watch your digester take shape, from picking the site to lighting the first blue flame.*

**You score a point for every step you get right first time.** Pick the wrong step and Mama Zuri will blow her whistle: you can try again and learn from it, but that step won't score. The steps follow [Session 7: Building the Digester](sessions/session7-building.md).

```{raw} html
<div id="bd-app"></div>
<style>
#bd-app{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;max-width:760px;margin:1rem auto 2rem;color:#263238;}
#bd-app *{box-sizing:border-box;}
.bd-top{display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;background:linear-gradient(135deg,#1b5e20,#43a047);color:#fff;border-radius:14px 14px 0 0;padding:0.6rem 0.9rem;}
.bd-top b{font-size:1.05rem;flex:1;}
.bd-hats{font-size:0.85rem;background:rgba(255,255,255,0.18);border-radius:99px;padding:0.15rem 0.6rem;}
.bd-steps{display:flex;gap:3px;padding:0.45rem 0.6rem;background:#f1f8e9;border:2px solid #c8e6c9;border-top:none;overflow-x:auto;}
.bd-dot{flex:1;min-width:22px;height:22px;border-radius:6px;background:#e0e0e0;display:flex;align-items:center;justify-content:center;font-size:0.72rem;}
.bd-dot.done{background:#a5d6a7;}.bd-dot.now{background:#ffca28;box-shadow:0 0 0 2px #3e2723 inset;}
.bd-stage{position:relative;border:2px solid #c8e6c9;border-top:none;background:#b3e5fc;overflow:hidden;}
.bd-stage svg{display:block;width:100%;height:auto;}
.bd-panel{border:2px solid #c8e6c9;border-top:none;border-radius:0 0 14px 14px;background:#fff;padding:0.85rem 1rem;}
.bd-zuri{display:flex;gap:0.6rem;align-items:flex-start;margin-bottom:0.6rem;}
.bd-zuri-face{flex-shrink:0;width:46px;height:46px;border-radius:50%;background:#fff3e0;border:2px solid #3e2723;display:flex;align-items:center;justify-content:center;font-size:1.6rem;}
.bd-say{background:#fff9c4;border:2px solid #3e2723;border-radius:4px 14px 14px 14px;padding:0.5rem 0.75rem;font-size:0.9rem;line-height:1.45;flex:1;}
.bd-q{font-weight:800;color:#1b5e20;margin:0.2rem 0 0.4rem;font-size:0.95rem;}
.bd-opt{display:block;width:100%;text-align:left;margin:0.3rem 0;padding:0.6rem 0.8rem;border-radius:10px;border:2px solid #90caf9;background:#e3f2fd;color:#0d47a1;font-size:0.9rem;font-weight:700;cursor:pointer;transition:transform 0.1s;}
.bd-opt:hover{background:#bbdefb;transform:translateX(3px);}
.bd-good{background:#e8f5e9;border:2px solid #66bb6a;border-radius:10px;padding:0.55rem 0.75rem;font-size:0.88rem;color:#1b5e20;margin:0.4rem 0;animation:bd-pop 0.3s ease-out;}
.bd-next{display:block;width:100%;margin-top:0.5rem;padding:0.65rem;border:none;border-radius:10px;background:#1b5e20;color:#fff;font-weight:900;font-size:1rem;cursor:pointer;box-shadow:0 3px 0 #0d3b10;}
.bd-oops{position:absolute;inset:0;background:rgba(38,50,56,0.88);display:flex;align-items:center;justify-content:center;padding:1rem;animation:bd-fade 0.2s;}
.bd-oops-card{background:#fff;border:4px solid #ffca28;border-radius:16px;max-width:460px;width:100%;padding:0.8rem 1rem;text-align:center;animation:bd-pop 0.3s ease-out;}
.bd-oops-card .t{font-size:1.4rem;font-weight:900;color:#c62828;}
.bd-oops-card .s{font-size:2.3rem;letter-spacing:6px;margin:0.2rem 0;}
.bd-oops-card p{font-size:0.88rem;margin:0.3rem 0;line-height:1.45;color:#37474f;}
.bd-oops-card .l{background:#e3f2fd;border-radius:8px;padding:0.4rem 0.6rem;font-size:0.82rem;color:#0d47a1;text-align:left;}
.bd-oops-card button{margin-top:0.5rem;padding:0.5rem 1.4rem;border:none;border-radius:9px;background:#ffca28;color:#3e2723;font-weight:900;cursor:pointer;font-size:0.95rem;}
.bd-shake{animation:bd-shake 0.45s;}
.bd-site{cursor:pointer;}
.bd-site:hover circle{fill:#fff59d;}
.bd-new{animation:bd-grow 0.9s ease-out both;transform-box:fill-box;}
.bd-rise{animation:bd-rise 1.4s ease-out both;transform-box:fill-box;transform-origin:bottom;}
.bd-flame{animation:bd-flicker 0.5s infinite alternate;transform-box:fill-box;transform-origin:bottom;}
.bd-end{text-align:center;}
.bd-end .stars{font-size:2.2rem;letter-spacing:4px;}
.bd-end ul{text-align:left;font-size:0.85rem;line-height:1.5;margin:0.4rem 0 0.4rem 1.1rem;padding:0;}
@keyframes bd-pop{0%{transform:scale(0.85);opacity:0;}100%{transform:scale(1);opacity:1;}}
@keyframes bd-fade{from{opacity:0;}to{opacity:1;}}
@keyframes bd-shake{0%,100%{transform:translateX(0);}20%{transform:translateX(-8px);}40%{transform:translateX(8px);}60%{transform:translateX(-5px);}80%{transform:translateX(5px);}}
@keyframes bd-grow{from{opacity:0;transform:scale(0.6);}to{opacity:1;transform:scale(1);}}
@keyframes bd-rise{from{transform:scaleY(0);}to{transform:scaleY(1);}}
@keyframes bd-flicker{from{transform:scaleY(0.85);}to{transform:scaleY(1.12);}}
</style>
<script>
(function(){
  var root=document.getElementById('bd-app');if(!root)return;
  // ── the build, step by step ──
  // Each step: q = what Mama Zuri asks, opts = choices (one ok), show = what appears in the scene once it's done.
  var STEPS=[
    {id:'site',icon:'📍',title:'Choose the site',say:'Karibu, apprentice! This family wants a digester. First, where shall we build it? <b>Click a ? on the picture.</b>',click:true,show:'site',
      good:'Sunny, close to the cows and the kitchen, and more than 10 m from the well and 5 m from the tree. Perfect!'},
    {id:'cows',icon:'🐄',title:'Count the cows',say:'Now, how much dung will we have every day? Look at the cow pen.',q:'How much dung a day?',show:'cows',opts:[
      {t:'4 cows × 6 kg = about 24 kg of dung a day',ok:true,good:'A cow makes about 10 kg a day, but you can only collect about 6 kg of it (while the cows are penned). So 4 cows give about 24 kg.'},
      {t:'4 cows × 1 kg = about 4 kg a day',scene:'🐄🥄😂',bad:'Cows make a lot more than a spoonful! You\'d build a tiny digester and waste most of the dung.',lesson:'You can collect about 6 kg of dung a day from each cow (Session 2).'},
      {t:'Count the chickens instead',scene:'🐔🐔🐔❓',bad:'The chickens look flattered, but we were counting cows!',lesson:'Size the digester from the dung you can collect every day (Session 2).'}]},
    {id:'size',icon:'📐',title:'Pick the size',say:'24 kg of dung a day. What size of bag digester do we build?',q:'Which size?',show:'size',opts:[
      {t:'2.6 m³: built for 24 kg of dung a day',ok:true,good:'24 kg of dung + 24 litres of water × 40 days = 1.9 m³ of slurry, plus about two-thirds of a day\'s gas (0.66 × 0.96 = 0.6 m³). Not too big, not too small.'},
      {t:'1.3 m³: it\'s cheaper',scene:'🍲⏱️😩',bad:'A 1.3 m³ bag only takes about 12 kg a day. Half the dung is wasted, and the gas runs out halfway through dinner.',lesson:'Too small wastes dung and runs out of gas. Use the sizing chart (Session 2).'},
      {t:'10 m³: bigger is better!',scene:'💸🫧😬',bad:'Twice the cost, and there\'s nowhere near enough dung to fill it. Money wasted.',lesson:'Too big wastes money. Size from the dung you have (Session 2).'}]},
    {id:'line',icon:'📏',title:'Reference line',say:'The materials have arrived! Bricks, cement, the bag, pipes. What do we do first?',q:'What first?',show:'line',opts:[
      {t:'Set up a level reference line with posts and string',ok:true,good:'Every depth is measured from this line, so keep it level and leave it in place.'},
      {t:'Start digging straight away',scene:'⛏️📉🤦',bad:'A lovely hole… on a slope. Without a reference line nothing is level, and the inlet and outlet end up at the wrong heights.',lesson:'Set up the reference line first. All depths are measured from it (Session 7, Step 1).'},
      {t:'Unroll the bag to have a look',scene:'🐐🛍️😱',bad:'A goat wanders over and takes a bite out of the bag. Keep it packed until it\'s needed!',lesson:'Protect the bag until it goes in (Session 7).'}]},
    {id:'mark',icon:'✏️',title:'Mark out',say:'The line is level. Next?',q:'What next?',show:'mark',opts:[
      {t:'Mark out the pit, inlet and outlet from the drawing',ok:true,good:'Now everyone can see exactly where to dig.'},
      {t:'Dig wherever looks about right',scene:'🕳️❓📐',bad:'The pit comes out the wrong shape, and the bag won\'t fit.',lesson:'Mark the full footprint from the drawing before digging (Session 7, Step 2).'},
      {t:'Build the brick inlet',scene:'🧱🌫️🤔',bad:'Bricks standing on grass, with no pit to connect to.',lesson:'Mark, dig, then build (Session 7).'}]},
    {id:'dig',icon:'⛏️',title:'Dig the pit',say:'All marked out. Time for some exercise!',q:'What next?',show:'pit',opts:[
      {t:'Dig the pit to the depth in the sizing table, checking from the reference line',ok:true,good:'Checking the depth at several points keeps the floor level.'},
      {t:'Put the bag in',scene:'🛍️🌬️💨',bad:'There\'s no hole! The bag blows across the yard like a kite.',lesson:'Dig the pit first (Session 7, Step 3).'},
      {t:'Light the stove to celebrate',scene:'🔥❓😂',bad:'With what gas? There\'s no digester yet!',lesson:'One step at a time.'}]},
    {id:'roots',icon:'🌳',title:'Roots!',say:'Uh-oh. There are tree roots poking into the side of the pit!',q:'What do you do?',show:'roots',opts:[
      {t:'Cut them out, treat the soil with rock salt and let it dry',ok:true,good:'No roots will grow back and push through the bag.'},
      {t:'Leave them, they\'re only small',scene:'🌱➡️🛍️💨',bad:'A year later the roots grow right through the bag. Gas leaks out and it has to be dug up.',lesson:'Remove roots and treat with rock salt or caustic soda (Session 3 and Session 7, Step 3).'},
      {t:'Burn them out with a fire in the pit',scene:'🔥🕳️😵',bad:'Smoke everywhere, scorched walls, and the roots survive deep down anyway.',lesson:'Cut and treat roots with rock salt or caustic soda.'}]},
    {id:'base',icon:'🪨',title:'Concrete base',say:'Clean, root-free pit. What\'s next?',q:'What next?',show:'base',opts:[
      {t:'Lay a level concrete base for the inlet and outlet, and let it cure',ok:true,good:'A firm base stops the brickwork sinking or cracking.'},
      {t:'Build the bricks straight onto the soil',scene:'🧱⬇️💔',bad:'In the first rainy season the chambers sink and crack.',lesson:'Lay and cure a concrete base first (Session 7, Step 4).'},
      {t:'Fill the pit with dung',scene:'💩🕳️🙈',bad:'No bag, no inlet, no outlet. Just a very smelly hole.',lesson:'The bag holds the slurry, not the pit.'}]},
    {id:'bricks',icon:'🧱',title:'Inlet and outlet',say:'The base has cured. Now the brickwork.',q:'What next?',show:'bricks',opts:[
      {t:'Build the brick inlet and outlet chambers, with the throat bricks',ok:true,good:'The throat bricks set the slurry level against the gas pressure.'},
      {t:'Skip the chambers and just use buckets',scene:'🪣💩😖',bad:'The buckets fall over, the dung goes everywhere, and the bag fills with soil.',lesson:'Build proper brick chambers (Session 7, Step 5).'},
      {t:'Put up the gas pipe to the kitchen',scene:'🔧🤷',bad:'A pipe connected to… nothing yet.',lesson:'Chambers and bag before pipework.'}]},
    {id:'heights',icon:'📏',title:'Check the heights',say:'Before we go on, let\'s check the heights against the drawing. Which is right?',q:'Which heights are right?',show:'heights',opts:[
      {t:'Inlet higher than the outlet, and the outlet below the gas pipe outlet',ok:true,good:'Slurry flows downhill, from the inlet to the outlet, and never up into the gas pipe.'},
      {t:'Outlet higher than the inlet',scene:'🌊💩👢',bad:'The slurry flows the wrong way and pours back out of the inlet, all over your boots.',lesson:'The inlet height (Hi) must be higher than the outlet height (Ho) (Session 7, Step 5).'},
      {t:'Both exactly the same height',scene:'😐💩😐',bad:'The slurry just sits there. New dung piles up in the inlet and nothing flows out.',lesson:'Hi must be higher than Ho so slurry flows by gravity.'}]},
    {id:'bag',icon:'🛍️',title:'Test the bag',say:'The bag sheet is cut and the seams are glued. Before it goes in the ground…',q:'What do you do?',show:'bagtest',opts:[
      {t:'Inflate it gently and brush soapy water over every seam',ok:true,good:'No bubbles anywhere. It\'s airtight!'},
      {t:'Hold a lit match along the seams',scene:'🔥💥😱',bad:'FWOOMPH! Never use a flame to look for leaks.',lesson:'Find leaks with soapy water: bubbles show the leak (Session 1 and Session 7, Step 6).'},
      {t:'Skip it. It looks fine',scene:'🫧💩😭',bad:'A month later it\'s full of slurry, and there\'s a leak. Emptying a tonne of dung is nobody\'s idea of fun.',lesson:'Always leak-test the bag before it goes in (Session 7, Step 6).'}]},
    {id:'insert',icon:'⬇️',title:'Insert the bag',say:'No leaks. In it goes!',q:'What next?',show:'bag',opts:[
      {t:'Lower it into the pit and connect the inlet and outlet fittings airtight',ok:true,good:'Snug in the pit, connected at both ends.'},
      {t:'Drop it in and start filling it straight away',scene:'💩🌊🕳️',bad:'Nothing is connected! The dung pours around the outside of the bag.',lesson:'Connect the fittings first and check they\'re airtight (Session 7, Step 7).'},
      {t:'Drag it across the stones to get it in quicker',scene:'🪨🛍️💨',bad:'The stones scratch little holes in the bag. All that leak-testing for nothing.',lesson:'Lower the bag in carefully.'}]},
    {id:'covers',icon:'🚪',title:'Covers',say:'Looking good! The inlet and outlet are open to the sky.',q:'What do you do?',show:'covers',opts:[
      {t:'Fit covers that are hinged to the brickwork',ok:true,good:'Hinged covers can\'t blow away and damage the bag.'},
      {t:'Lay a loose sheet of tin on top',scene:'🌬️🪟💥',bad:'The first windy day sends the tin flying, and it slices into the bag.',lesson:'Hinge the covers to the brickwork (Session 7, Step 8).'},
      {t:'Leave them open',scene:'🐔🕳️😱',bad:'A chicken falls into the inlet. And next time it could be a child.',lesson:'Cover the inlet and outlet (Session 4 and Session 7).'}]},
    {id:'pipe',icon:'🔧',title:'Gas pipe',say:'Now the gas pipe to the kitchen. In which order do the parts go, from the digester to the stove?',q:'Which order?',show:'pipe',opts:[
      {t:'Main valve → bubbler → steel wool H₂S filter → ball valve at the house → stove',ok:true,good:'The bubbler stops flashback, the filter cleans the gas, and two valves let you shut it off.'},
      {t:'Connect the stove straight to the bag',scene:'🔥↩️💥',bad:'No flashback protection, no filter. The gas smells of rotten eggs and the stove rusts.',lesson:'Fit a bubbler, an H₂S filter and valves (Session 7, Step 9).'},
      {t:'Stove → filter → bag, with no valves',scene:'🚱🔧😵',bad:'There\'s no way to turn the gas off! What if there\'s a leak?',lesson:'Fit a main valve near the digester and a ball valve at the house.'}]},
    {id:'joints',icon:'🫧',title:'Check the joints',say:'All connected. One more check before we fill it.',q:'What do you do?',show:'joints',opts:[
      {t:'Brush soapy water on every joint and look for bubbles',ok:true,good:'Not a single bubble. Airtight!'},
      {t:'Sniff each joint',scene:'👃😵',bad:'Lots of sniffing, one headache, and you can\'t smell a leak until there\'s gas in it anyway.',lesson:'Soapy water finds leaks (Session 7, Checking your work).'},
      {t:'Wait and see if it leaks later',scene:'⏳💨😟',bad:'It does leak later. With gas in it.',lesson:'Test every joint before the first fill.'}]},
    {id:'fill',icon:'🪣',title:'First fill',say:'The big moment: the first fill!',q:'What goes in?',show:'fill',opts:[
      {t:'Cow dung mixed 1:1 with water, filled to the correct starting level',ok:true,good:'Fresh dung brings its own microbes. Give them 2–4 weeks and the gas will come.'},
      {t:'Just water. The dung can come later',scene:'💧💧😴',bad:'Microbes can\'t make gas out of water. Nothing happens for weeks.',lesson:'Fill with dung mixed 1:1 with water (Session 7, Step 10).'},
      {t:'Dung, plus the plastic bags and soap from the house',scene:'🛍️🧼💀',bad:'The plastic blocks the inlet and the soap kills the microbes.',lesson:'Only dung, water and suitable organic waste. No plastic, soap or chemicals.'}]},
    {id:'wait',icon:'⏳',title:'First gas',say:'A few days later the bag is starting to swell. Gas!',q:'What do you do?',show:'gas',opts:[
      {t:'Let the first week\'s gas out, then light it once it burns well (full gas takes 2–4 weeks)',ok:true,good:'The first gas is mostly CO₂ and won\'t burn well. The good, methane-rich gas follows.'},
      {t:'Light it straight away!',scene:'🔥💨😞',bad:'It splutters and goes out. The first gas is mostly CO₂. The family is very disappointed.',lesson:'Vent the first week\'s gas (Session 7, Step 10).'},
      {t:'Tie a rope round the bag to keep the gas in',scene:'🪢🎈💥',bad:'The pressure has nowhere to go. A seam splits.',lesson:'Never squeeze or tie the bag.'}]},
    {id:'light',icon:'🔥',title:'Light the stove',say:'Three weeks later. The family has gathered round the stove!',q:'How do you light it safely?',show:'flame',opts:[
      {t:'Strike the match and hold it at the burner first, then open the gas tap',ok:true,good:'A clean, blue flame. The family cheers!'},
      {t:'Open the gas tap, wait a minute, then strike the match',scene:'💨🔥😱',bad:'WHOOMPH! A minute of gas builds up, and lights all at once. Eyebrows gone.',lesson:'Flame first, then gas (Session 4).'},
      {t:'Let the youngest child light it, as a treat',scene:'🧒🔥😨',bad:'Mama Zuri grabs the matches. Gas is a grown-up job.',lesson:'Only trained adults light the stove (Session 4).'}]},
    {id:'handover',icon:'🤝',title:'Hand it over',say:'Wonderful! Before we leave, what do we tell the family?',q:'What do you teach them?',show:'family',opts:[
      {t:'Feed the right amount every day, valve off after cooking, change the steel wool monthly, and keep the fence closed',ok:true,good:'A trained family keeps a digester working for years.'},
      {t:'Feed it a big load once a week',scene:'💩💩💩📉',bad:'A whole week\'s dung at once turns the digester acidic and the gas stops.',lesson:'Steady daily feeding keeps the microbes happy (Session 1).'},
      {t:'Leave the valve open so the gas is always ready',scene:'💨🏠😵',bad:'Gas fills the kitchen overnight. Dangerous!',lesson:'Valve OFF after cooking, every time (Session 4).'}]}
  ];
  var SITES=[
    {x:330,ok:true},
    {x:458,scene:'🌳🛍️💥',bad:'Right under the mango tree! Its roots will push through the bag, and the shade keeps the digester cold.',lesson:'Keep at least 5 m from the edge of a tree\'s crown (Session 3).'},
    {x:530,scene:'🌧️🕳️🌊',bad:'That\'s where the rain collects. The first storm floods the pit and fills the inlet with muddy water.',lesson:'Avoid low ground where water collects (Session 3).'},
    {x:596,scene:'🚰💩🤢',bad:'Right next to the well! Slurry could seep into the drinking water and make the family ill.',lesson:'Keep at least 10 m from wells and water sources (Session 3).'}];

  var S={step:0,hats:0,mistakes:[],done:{},answered:false,score:0,miss:false};

  function shuffle(a,seed){var r=seed;a=a.slice();for(var i=a.length-1;i>0;i--){r=(r*9301+49297)%233280;var j=Math.floor(r/233280*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}

  // ── the picture ──
  function an(k,h){return k===S.fresh?h:h.replace(/ class="bd-(new|rise)"/g,'');}
  function scene(){
    var d=S.done,g='';
    g+='<defs><linearGradient id="bdsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#81d4fa"/><stop offset="1" stop-color="#e1f5fe"/></linearGradient>'
      +'<clipPath id="bdbag"><ellipse cx="330" cy="218" rx="56" ry="'+(d.gas?36:30)+'"/></clipPath></defs>';
    g+='<rect width="640" height="320" fill="url(#bdsky)"/><circle cx="560" cy="45" r="22" fill="#ffeb3b"/>';
    // ground with a dip where rain collects
    g+='<path d="M0 170 H505 Q530 190 555 170 H640 V320 H0 Z" fill="#a1887f"/><path d="M0 170 H505 Q530 190 555 170 H640" fill="none" stroke="#7cb342" stroke-width="6"/>';
    g+='<ellipse cx="530" cy="178" rx="18" ry="4" fill="#4fc3f7" opacity="0.7"/>';
    // house with kitchen
    g+='<rect x="20" y="105" width="100" height="65" fill="#ffe0b2" stroke="#3e2723" stroke-width="2"/><path d="M10 107 L70 70 L130 107 Z" fill="#d9a441" stroke="#3e2723" stroke-width="2"/>'
      +'<rect x="35" y="125" width="22" height="18" fill="#81d4fa" stroke="#3e2723"/><text x="70" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#4e342e">Kitchen</text>'
      +'<rect x="82" y="152" width="26" height="18" fill="#78909c" stroke="#3e2723"/>';
    if(d.flame)g+=an('flame','<g class="bd-flame"><path d="M88 152 Q95 136 102 152 Z" fill="#42a5f5"/><path d="M92 152 Q95 142 98 152 Z" fill="#bbdefb"/></g>');
    else if(!d.pipe)g+='<g opacity="0.85"><circle cx="100" cy="66" r="5" fill="#9e9e9e"/><circle cx="106" cy="56" r="7" fill="#bdbdbd"/></g>';
    // cow pen
    g+='<path d="M145 150 H235 M145 160 H235 M150 145 V170 M190 145 V170 M230 145 V170" stroke="#8d6e63" stroke-width="3"/>';
    g+='<text x="165" y="168" font-size="20">🐄</text><text x="190" y="166" font-size="20">🐄</text><text x="168" y="148" font-size="18">🐄</text><text x="197" y="146" font-size="18">🐄</text>';
    if(d.cows&&!d.pipe)g+=an('cows','<g class="bd-new"><rect x="155" y="112" width="74" height="18" rx="9" fill="#fffde7" stroke="#3e2723"/><text x="192" y="125" text-anchor="middle" font-size="10" font-weight="800" fill="#4e342e">4 cows · 24 kg/day</text></g>');
    // tree, well
    g+='<rect x="452" y="110" width="12" height="60" fill="#6d4c41"/><circle cx="458" cy="100" r="32" fill="#66bb6a" stroke="#2e7d32" stroke-width="2"/><circle cx="446" cy="96" r="4" fill="#ffa726"/><circle cx="468" cy="104" r="4" fill="#ffa726"/>';
    if(d.roots)g+=an('roots','<path d="M452 175 Q420 200 392 205 M455 175 Q430 215 394 228" stroke="#795548" stroke-width="2.5" fill="none" stroke-dasharray="'+(d.rootsdone?'3,4':'0')+'" opacity="'+(d.rootsdone?0.35:1)+'"/>');
    g+='<rect x="584" y="140" width="28" height="30" fill="#b0bec5" stroke="#455a64" stroke-width="2"/><path d="M580 140 H616 M584 120 H612 M588 120 V140 M608 120 V140" stroke="#5d4037" stroke-width="3"/><text x="598" y="190" text-anchor="middle" font-size="10" font-weight="700" fill="#263238">Well</text>';
    // site choice markers
    if(S.step===0&&!d.site)SITES.forEach(function(s,i){g+='<g class="bd-site" data-site="'+i+'"><line x1="'+s.x+'" y1="170" x2="'+s.x+'" y2="138" stroke="#3e2723" stroke-width="2"/><circle cx="'+s.x+'" cy="130" r="13" fill="#ffca28" stroke="#3e2723" stroke-width="2"/><text x="'+s.x+'" y="135" text-anchor="middle" font-size="14" font-weight="900" fill="#3e2723" style="pointer-events:none;">?</text></g>';});
    if(d.site&&!d.line)g+=an('site','<g class="bd-new"><line x1="330" y1="170" x2="330" y2="140" stroke="#3e2723" stroke-width="2"/><path d="M330 140 l18 6 l-18 6 Z" fill="#e53935"/></g>');
    // the build
    if(d.size)g+=an('size','<g class="bd-new"><rect x="292" y="40" width="76" height="20" rx="10" fill="#fff" stroke="#1b5e20" stroke-width="2"/><text x="330" y="54" text-anchor="middle" font-size="11" font-weight="900" fill="#1b5e20">2.6 m³ bag</text></g>');
    if(d.line)g+=an('line','<g class="bd-new"><path d="M248 172 V138 M412 172 V138" stroke="#6d4c41" stroke-width="4"/><line x1="248" y1="142" x2="412" y2="142" stroke="#e53935" stroke-width="1.5" stroke-dasharray="5,3"/></g>');
    if(d.mark&&!d.pit)g+=an('mark','<g class="bd-new"><path d="M270 172 H390 M243 172 H267 M393 172 H417" stroke="#fff" stroke-width="3" stroke-dasharray="6,4"/></g>');
    if(d.pit)g+=an('pit','<g class="bd-rise"><rect x="270" y="170" width="120" height="85" fill="#5d4037"/></g><g class="bd-new"><path d="M418 170 Q432 150 448 170 Z" fill="#8d6e63"/></g>');
    if(d.base)g+=an('base','<g class="bd-new"><rect x="236" y="205" width="36" height="8" fill="#9e9e9e" stroke="#616161"/><rect x="388" y="205" width="36" height="8" fill="#9e9e9e" stroke="#616161"/></g>');
    if(d.bricks){var br='';for(var y=140;y<205;y+=8)br+='<path d="M238 '+y+' H270 M390 '+(y+10)+' H422" stroke="#8d4a2e" stroke-width="1"/>';
      g+=an('bricks','<g class="bd-rise"><rect x="238" y="140" width="32" height="65" fill="#d17a4a" stroke="#3e2723" stroke-width="1.5"/><rect x="390" y="150" width="32" height="55" fill="#d17a4a" stroke="#3e2723" stroke-width="1.5"/>'+br+'</g>');}
    if(d.heights)g+=an('heights','<g class="bd-new" font-size="10" font-weight="800"><line x1="226" y1="140" x2="226" y2="205" stroke="#1565c0" stroke-width="1.5"/><text x="222" y="175" text-anchor="end" fill="#1565c0">Hi</text><line x1="434" y1="150" x2="434" y2="205" stroke="#6a1b9a" stroke-width="1.5"/><text x="438" y="182" fill="#6a1b9a">Ho</text></g>');
    if(d.bagtest&&!d.bag)g+=an('bagtest','<g class="bd-new"><ellipse cx="330" cy="100" rx="45" ry="22" fill="#26a69a" stroke="#004d40" stroke-width="2"/><text x="330" y="104" text-anchor="middle" font-size="12">🫧 no bubbles</text></g>');
    if(d.bag){g+=an('bag','<g class="bd-new"><ellipse cx="330" cy="218" rx="56" ry="'+(d.gas?36:30)+'" fill="#26a69a" stroke="#004d40" stroke-width="2.5"/>'
      +'<path d="M270 200 L282 212 M390 200 L378 212" stroke="#455a64" stroke-width="5"/></g>');
      if(d.fill)g+=an('fill','<g clip-path="url(#bdbag)"><rect class="bd-rise" x="270" y="'+(d.gas?226:214)+'" width="120" height="50" fill="#827717" opacity="0.85"/></g>');
      if(d.gas)g+='<text x="330" y="205" text-anchor="middle" font-size="10" font-weight="800" fill="#e0f2f1">gas</text>';}
    if(d.covers)g+=an('covers','<g class="bd-new"><rect x="235" y="134" width="38" height="6" fill="#6d4c41"/><circle cx="238" cy="137" r="2.5" fill="#212121"/><rect x="387" y="144" width="38" height="6" fill="#6d4c41"/><circle cx="421" cy="147" r="2.5" fill="#212121"/></g>');
    if(d.pipe)g+=an('pipe','<g class="bd-new"><path d="M345 190 V118 H112 V150" fill="none" stroke="#ffb300" stroke-width="4"/>'
      +'<circle cx="320" cy="118" r="6" fill="#e53935" stroke="#3e2723"/><rect x="262" y="106" width="14" height="22" rx="4" fill="#4fc3f7" stroke="#3e2723"/><rect x="205" y="110" width="20" height="16" rx="3" fill="#b0bec5" stroke="#3e2723"/><circle cx="135" cy="118" r="6" fill="#e53935" stroke="#3e2723"/>'
      +'<text x="320" y="104" text-anchor="middle" font-size="8" fill="#263238">valve</text><text x="269" y="100" text-anchor="middle" font-size="8" fill="#263238">bubbler</text><text x="215" y="104" text-anchor="middle" font-size="8" fill="#263238">filter</text><text x="135" y="104" text-anchor="middle" font-size="8" fill="#263238">valve</text></g>');
    if(d.joints)g+=an('joints','<g class="bd-new"><text x="300" y="96" font-size="13">🫧✅</text></g>');
    if(d.family)g+=an('family','<g class="bd-new"><path d="M232 172 V160 M260 172 V160 M400 172 V160 M428 172 V160 M232 164 H428" stroke="#8d6e63" stroke-width="2.5"/><text x="20" y="200" font-size="26">👨‍👩‍👧‍👦</text><text x="62" y="226" font-size="11" font-weight="800" fill="#1b5e20">Asante sana!</text></g>');
    // you, the technician
    var wx=[330,190,330,330,330,330,400,330,330,330,330,330,330,240,300,260,330,90,140][S.step]||330;
    g+='<text x="'+(wx-10)+'" y="'+(S.step>=17?165:168)+'" font-size="22">👷</text>';
    return '<svg viewBox="0 0 640 320" role="img" aria-label="The build site">'+g+'</svg>';
  }

  function render(){
    var st=STEPS[S.step];
    var dots=STEPS.map(function(x,i){return '<div class="bd-dot'+(i<S.step||(i===S.step&&S.answered)?' done':i===S.step?' now':'')+'" title="'+x.title+'">'+x.icon+'</div>';}).join('');
    var h='<div class="bd-top"><b>🏗️ Build a Digester</b><span class="bd-hats">Step '+(S.step+1)+' of '+STEPS.length+'</span><span class="bd-hats">⭐ Score: '+S.score+'</span><span class="bd-hats">🪖 dents: '+S.hats+'</span></div>'
      +'<div class="bd-steps">'+dots+'</div><div class="bd-stage" id="bd-stage">'+scene()+'</div><div class="bd-panel">';
    h+='<div class="bd-zuri"><div class="bd-zuri-face">👩🏾‍🔧</div><div class="bd-say">'+(S.answered?'<b>'+st.icon+' '+st.title+': done!</b>':st.say)+'</div></div>';
    if(S.answered){
      h+='<div class="bd-good">✅ '+S.goodText+'</div><button class="bd-next" id="bd-next">'+(S.step<STEPS.length-1?'Next step ➜':'🎉 See how you did')+'</button>';
    } else if(!st.click){
      h+='<div class="bd-q">'+st.q+'</div>'+shuffle(st.opts.map(function(o,i){return i;}),S.step*31+7).map(function(i){return '<button class="bd-opt" data-opt="'+i+'">'+st.opts[i].t+'</button>';}).join('');
    }
    h+='</div>';
    root.innerHTML=h;
  }

  function oops(o){
    S.hats++;S.miss=true;S.mistakes.push(o.lesson);
    var stage=document.getElementById('bd-stage');
    stage.classList.remove('bd-shake');void stage.offsetWidth;stage.classList.add('bd-shake');
    stage.insertAdjacentHTML('beforeend','<div class="bd-oops"><div class="bd-oops-card"><div class="t">🛑 TWEEEET! Oops!</div><div class="s">'+o.scene+'</div><p>'+o.bad+'</p><div class="l">📘 '+o.lesson+'</div><p style="font-size:0.78rem;color:#8d6e63;">Your hard hat has a new dent. 🪖</p><button id="bd-retry">Try again</button></div></div>');
    var top=root.querySelector('.bd-top .bd-hats:last-child');if(top)top.textContent='🪖 dents: '+S.hats;
  }
  function correct(text,key){S.done[key]=true;S.fresh=key;if(key==='roots')S.done.rootsdone=true;S.answered=true;S.goodText=(S.miss?'':'⭐ +1 point! ')+text;if(!S.miss)S.score++;render();}

  function finish(){
    var n=STEPS.length,pct=S.score/n,stars=pct===1?3:pct>=0.75?2:1;
    var uniq=S.mistakes.filter(function(m,i,a){return a.indexOf(m)===i;});
    S.done.family=true;S.fresh='family';
    root.innerHTML='<div class="bd-top"><b>🏗️ Build a Digester</b><span class="bd-hats">🪖 dents: '+S.hats+'</span></div><div class="bd-stage">'+scene()+'</div>'
      +'<div class="bd-panel bd-end"><div class="stars">'+'⭐'.repeat(stars)+'<span style="opacity:0.25;">'+'⭐'.repeat(3-stars)+'</span></div>'
      +'<div style="font-size:2rem;font-weight:900;color:#ef6c00;line-height:1.1;">'+S.score+' / '+n+'</div><div style="font-size:0.8rem;color:#777;">steps right first time</div>'
      +'<div style="font-size:1.15rem;font-weight:900;color:#1b5e20;margin-top:0.3rem;">'+(stars===3?'Master builder! Every step right first time.':stars===2?'Great build! You know the process well.':'You got there! Have another go to beat your score.')+'</div>'
      +'<div class="bd-zuri" style="text-align:left;margin-top:0.6rem;"><div class="bd-zuri-face">👩🏾‍🔧</div><div class="bd-say">'+(uniq.length?'Here\'s what to remember from today:<ul>'+uniq.map(function(m){return '<li>'+m+'</li>';}).join('')+'</ul>':'Perfect work, apprentice. You remembered every step. I\'d let you build my own digester!')+'</div></div>'
      +'<button class="bd-next" id="bd-again">🔁 Build another one</button>'
      +'<p style="font-size:0.82rem;margin-top:0.6rem;">Want to design one for a real farm? Try the <a href="digester-designer.html">🧮 Digester Designer</a>.</p></div>';
  }

  root.addEventListener('click',function(e){
    var st=STEPS[S.step],t;
    if((t=e.target.closest('[data-site]'))&&!S.answered){var s=SITES[+t.getAttribute('data-site')];if(s.ok)correct(st.good,'site');else oops(s);return;}
    if((t=e.target.closest('[data-opt]'))&&!S.answered){var o=st.opts[+t.getAttribute('data-opt')];if(o.ok){S.done[st.show]=true;correct(o.good,st.show);}else oops(o);return;}
    if(e.target.closest('#bd-retry')){var ov=root.querySelector('.bd-oops');if(ov)ov.remove();return;}
    if(e.target.closest('#bd-next')){if(S.step<STEPS.length-1){S.step++;S.answered=false;S.miss=false;S.fresh=null;render();}else finish();return;}
    if(e.target.closest('#bd-again')){S={step:0,hats:0,mistakes:[],done:{},answered:false,score:0,miss:false};render();}
  });
  render();
})();
</script>
```

## What you practised

| Stage | Course session |
|---|---|
| Choosing the site: away from wells, trees and low ground; close to the cows and the kitchen | [Session 3: Siting](sessions/session3-siting.md) |
| Counting the dung and picking the size | [Session 2: Sizing](sessions/session2-sizing.md) |
| Reference line, marking out, digging, base, brickwork, heights, bag, covers, pipework | [Session 7: Building](sessions/session7-building.md) |
| Leak testing with soapy water, lighting safely, the handover | [Session 4: Safety](sessions/session4-safety.md) and [Session 1: Principles](sessions/session1-principles.md) |
