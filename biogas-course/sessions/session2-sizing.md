# Session 2: Sizing Your Digester

## Learning Objectives

By the end of this session, you will be able to:

1. Understand why correct sizing is critical.
2. Determine the amount of available feedstock and calculate the daily feeding rate.
3. Understand retention time and its impact on biogas production.
4. Perform basic calculations to determine slurry and gas volume.
5. Select an appropriate digester size.

---

## Case Study: Sizing a Digester

*Sanile walks through how to size a biodigester correctly for a typical farm.*

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;margin-bottom:1rem;">
  <iframe src="https://www.youtube.com/embed/3cJF69M_zv8"
    style="position:absolute;top:0;left:0;width:100%;height:100%;"
    frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen></iframe>
</div>

---

## Why Does Sizing Matter?

It is vitally important that the digester is sized correctly:

- **Too small** → not enough gas for your needs.
- **Too large** → excess gas vents to atmosphere. Methane has **20× the global warming potential of CO₂** — venting it is actively harmful.

Start with what the farmer wants to *use* the biogas for, then work backwards to determine the size needed.

---

```{figure} ../assets/gas-volume-how-it-works.png
:alt: Gas volume — how it works, daily gas production, storage in the digester, and calculating Vg
:width: 100%

How gas volume works: daily production rate, storage in the bag, and the Vg = 0.04 × daily dung input formula.
```

## Step 1: Assess Your Feedstock and Gas Needs

Start by answering two simple questions:

**1. How much waste can you collect each day?**
(e.g. number of cows × kg of dung per day, or buckets of dung per day. A typical 20-litre bucket of cow dung weighs approximately 20 kg.)

```{note}
**How much dung does one cow give the digester?** A cow makes about **10 kg** of dung a day, but you can only collect it while the cows are in the kraal or shed, and you won't collect every last bit. If the cows are penned for 16 hours a day and you collect 90% of it:

**10 kg × 16 ÷ 24 × 90% = 6 kg of dung per cow per day.**

That's the figure we use in this course, in CREATIVenergie's plant spreadsheet and in the Digester Designer. If your cows are kept in all day, you'll collect more; if they graze all day, much less. Mixed 1:1 with water, 6 kg of dung makes **12 kg of slurry** a day.
```

**2. How much gas do you want to use?**
(e.g. cooking time per day)

```{tip}
A simple guide: a small biogas stove (2″ burner) uses about **0.33 m³ of gas per hour**, and a bigger one (4″) about 0.44 m³.
So cooking for **2 hours per day** on a small stove needs about **0.66 m³ of gas per day**. One cow's dung (6 kg × 0.04 = 0.24 m³) gives about **45 minutes** of cooking.
```

Compare what you *have* (available feedstock) against what you *need* (desired gas use).

```{raw} html
<div style="background:#fff8e1;border:2px solid #ffe082;border-radius:10px;padding:1.25rem;margin:1.25rem 0;">
  <h4 style="margin:0 0 0.5rem;color:#e65100;font-size:1rem;">⚖️ Supply vs Demand — Does your feedstock meet your gas needs?</h4>
  <p style="margin:0 0 1rem;font-size:0.875rem;color:#555;">Move the sliders to match your situation, then see if supply and demand balance.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1.2rem;margin-bottom:1rem;">
    <div style="background:#e8f5e9;border-radius:8px;padding:0.9rem;">
      <div style="font-weight:700;color:#1b5e20;margin-bottom:0.5rem;">🐄 Supply — Daily Dung</div>
      <label style="font-size:0.85rem;color:#333;">Cows: <strong id="sd-cows-val">2</strong></label><br>
      <input type="range" id="sd-cows" min="1" max="20" value="2" step="1"
             style="width:100%;margin:0.4rem 0;" oninput="sdCalc()">
      <div style="font-size:0.82rem;color:#2e7d32;">≈ <strong id="sd-dung-kg">12</strong> kg dung collected/day → <strong id="sd-supply">0.48</strong> m³ gas/day</div>
    </div>
    <div style="background:#fce4ec;border-radius:8px;padding:0.9rem;">
      <div style="font-weight:700;color:#880e4f;margin-bottom:0.5rem;">🔥 Demand — Daily Cooking</div>
      <label style="font-size:0.85rem;color:#333;">Cooking time: <strong id="sd-cook-val">2</strong> hrs/day</label><br>
      <input type="range" id="sd-cook" min="0.5" max="6" value="2" step="0.5"
             style="width:100%;margin:0.4rem 0;" oninput="sdCalc()">
      <div style="font-size:0.82rem;color:#880e4f;">Needs: <strong id="sd-demand">0.66</strong> m³ gas/day (small stove)</div>
    </div>
  </div>
  <div id="sd-bar-wrap" style="margin-bottom:0.75rem;">
    <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#555;margin-bottom:0.2rem;">
      <span>Supply</span><span>Demand</span>
    </div>
    <div style="background:#e0e0e0;border-radius:6px;height:18px;overflow:hidden;position:relative;">
      <div id="sd-bar-supply" style="height:100%;background:#4caf50;transition:width 0.3s;position:absolute;left:0;"></div>
      <div id="sd-bar-demand" style="height:100%;background:rgba(233,30,99,0.35);border-right:3px solid #e91e63;transition:width 0.3s;position:absolute;left:0;"></div>
    </div>
  </div>
  <div id="sd-verdict" style="padding:0.7rem 1rem;border-radius:7px;font-size:0.9rem;font-weight:600;"></div>
</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/js-yaml/4.1.0/js-yaml.min.js"></script>
<script>
// Course figures. They are replaced by the values in _static/digester-config.yml when it loads.
var BGC={dung:6,gas:0.04,stove:0.33,store:0.66};
(function(){
  if(!window.fetch||!window.jsyaml)return;
  fetch('../_static/digester-config.yml',{cache:'no-cache'}).then(function(r){return r.ok?r.text():Promise.reject();}).then(function(t){
    var c=jsyaml.load(t);
    if(c.course){BGC.dung=c.course.dung_per_cow_kg||BGC.dung;BGC.gas=c.course.gas_per_kg_dung||BGC.gas;BGC.stove=c.course.stove_m3_per_hour||BGC.stove;}
    if(c.bag_design)BGC.store=c.bag_design.gas_stored_share||BGC.store;
    if(window.sdCalc)sdCalc();if(window.dvCalc)dvCalc();
  }).catch(function(){});
})();
function sdCalc(){
  var cows=parseInt(document.getElementById('sd-cows').value)||1;
  var cook=parseFloat(document.getElementById('sd-cook').value)||2;
  var dungKg=cows*BGC.dung;
  var supply=Math.round(dungKg*BGC.gas*100)/100;
  var demand=Math.round(cook*BGC.stove*100)/100;
  document.getElementById('sd-cows-val').textContent=cows;
  document.getElementById('sd-dung-kg').textContent=dungKg;
  document.getElementById('sd-supply').textContent=supply.toFixed(2);
  document.getElementById('sd-cook-val').textContent=cook % 1===0 ? cook : cook.toFixed(1);
  document.getElementById('sd-demand').textContent=demand.toFixed(2);
  var maxVal=Math.max(supply,demand,0.1);
  document.getElementById('sd-bar-supply').style.width=(supply/maxVal*100)+'%';
  document.getElementById('sd-bar-demand').style.width=(demand/maxVal*100)+'%';
  var el=document.getElementById('sd-verdict');
  var surplus=Math.round((supply-demand)*100)/100;
  if(supply>=demand*0.95){
    el.style.cssText='padding:0.7rem 1rem;border-radius:7px;font-size:0.9rem;font-weight:600;background:#e8f5e9;color:#1b5e20;border:1.5px solid #a5d6a7;';
    el.innerHTML= surplus>0.05
      ? '✅ Supply exceeds demand by <strong>'+surplus.toFixed(2)+'&nbsp;m³/day</strong> — you have surplus gas to explore productive uses.'
      : '✅ Supply and demand are balanced — a good match.';
  } else {
    var shortfall=Math.abs(surplus);
    var extraCows=Math.ceil(shortfall/(BGC.dung*BGC.gas));
    el.style.cssText='padding:0.7rem 1rem;border-radius:7px;font-size:0.9rem;font-weight:600;background:#ffebee;color:#b71c1c;border:1.5px solid #ef9a9a;';
    el.innerHTML='⚠️ Demand exceeds supply by <strong>'+shortfall.toFixed(2)+'&nbsp;m³/day</strong>. Add ~<strong>'+extraCows+' more cow(s)</strong>, reduce cooking time, or consider a smaller stove.';
  }
}
sdCalc();
</script>
```

---

## Step 2: Daily Feeding Rate

A biogas plant must be fed **daily** with a consistent amount of feedstock mixed with water to form a slurry.

**General mixing ratio:** 1 bucket of cow dung : ½ bucket of water (or 1:1 where water is plentiful).

The material must remain inside the digester long enough for complete breakdown — typically **40 days** at 30–40°C. The larger the daily feeding amount, the larger the digester must be.

---

## Step 3: Calculate Slurry Volume (Vs)

Inside the digester there are two parts:
- **Slurry volume (Vs)** — the liquid mixture of waste and water
- **Gas volume (Vg)** — the space where biogas collects

**Total Volume = Slurry Volume (Vs) + the gas stored (about two-thirds of a day's gas, Vg)**

The slurry volume formula is:

```
Vs = Daily slurry input (m³) × Retention time (days)
```

### Worked Example

**Given:** 20 kg of cow dung per day, 1:1 mixing ratio, 40 days retention time.

| Step | Calculation | Result |
|---|---|---|
| Total daily slurry | 20 kg dung + 20 kg water | **40 kg/day** |
| Convert to volume (1000 kg = 1 m³) | 40 ÷ 1000 | **0.04 m³/day** |
| Multiply by retention time | 0.04 × 40 | **Vs = 1.6 m³** |

---

## Step 4: Calculate Gas Volume (Vg)

Cow dung produces approximately **0.04 m³ of biogas per kg of dung added** per day (at 30–40°C with 40-day retention).

```
Vg = 0.04 m³/kg × Daily dung input (kg)
```

For the example above (20 kg/day):

```
Vg = 0.04 × 20 = 0.8 m³/day
```

Because gas is used every day, the bag doesn't need to hold a whole day's gas. CREATIVenergie's design stores about **two-thirds (0.66) of a day's gas**: enough for a meal, while more gas is being made.

```
Gas stored = 0.66 × Vg
```

For the example: 0.66 × 0.8 = **0.53 m³**.

---

## Step 5: Total Digester Volume

```
Total Volume = Vs + gas stored = Vs + 0.66 × Vg
```

For our example: **1.6 + 0.53 = 2.1 m³**

```{figure} ../assets/image14.png
:alt: Digester cross-section showing Vs, Vg, inlet height (Hi) and outlet height (Ho)
:width: 90%

Cross-section diagram of the CE Expanding Bag Digester showing slurry volume (Vs), gas volume (Vg), and the critical inlet/outlet height relationship.
```

```{raw} html
<div style="background:#f1f8e9;border:2px solid #a5d6a7;border-radius:12px;padding:1.5rem;margin:1.5rem 0;font-family:sans-serif;">
  <h4 style="margin:0 0 0.2rem;color:#1b5e20;font-size:1.05rem;">🧮 Interactive Sizing — Steps 3, 4 &amp; 5</h4>
  <p style="margin:0 0 1.2rem;color:#555;font-size:0.85rem;">Adjust the sliders to see how Vs, Vg and total digester volume change in real time.</p>

  <!-- Inputs -->
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:0.9rem;margin-bottom:1.2rem;">
    <div style="background:white;border:1.5px solid #c8e6c9;border-radius:8px;padding:0.85rem;">
      <div style="font-size:0.8rem;font-weight:700;color:#1b5e20;margin-bottom:0.4rem;">🐄 Daily dung input</div>
      <input type="range" id="dv-dung" min="5" max="200" value="20" step="5" oninput="dvCalc()" style="width:100%;margin:0.2rem 0;">
      <div style="text-align:right;font-weight:700;color:#1b5e20;font-size:0.9rem;"><span id="dv-dung-val">20</span> kg/day</div>
    </div>
    <div style="background:white;border:1.5px solid #c8e6c9;border-radius:8px;padding:0.85rem;">
      <div style="font-size:0.8rem;font-weight:700;color:#1b5e20;margin-bottom:0.4rem;">💧 Water ratio</div>
      <input type="range" id="dv-water" min="0.5" max="2" value="1" step="0.5" oninput="dvCalc()" style="width:100%;margin:0.2rem 0;">
      <div style="text-align:right;font-weight:700;color:#1b5e20;font-size:0.9rem;"><span id="dv-water-val">1</span> part water : 1 part dung</div>
    </div>
    <div style="background:white;border:1.5px solid #c8e6c9;border-radius:8px;padding:0.85rem;">
      <div style="font-size:0.8rem;font-weight:700;color:#1b5e20;margin-bottom:0.4rem;">⏱ Retention time</div>
      <input type="range" id="dv-rt" min="20" max="60" value="40" step="5" oninput="dvCalc()" style="width:100%;margin:0.2rem 0;">
      <div style="text-align:right;font-weight:700;color:#1b5e20;font-size:0.9rem;"><span id="dv-rt-val">40</span> days</div>
    </div>
  </div>

  <!-- Steps 3 & 4 cards -->
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0.9rem;margin-bottom:1.2rem;">
    <div style="background:#e3f2fd;border:1.5px solid #90caf9;border-radius:8px;padding:1rem;">
      <div style="font-size:0.75rem;font-weight:700;color:#1565c0;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:0.6rem;">Step 3 — Slurry Volume (Vs)</div>
      <table style="font-size:0.82rem;width:100%;border-collapse:collapse;color:#333;line-height:1.8;">
        <tr><td>Dung + water</td><td style="text-align:right;"><span id="dv-s3-dung">20</span> + <span id="dv-s3-water-kg">20</span> kg</td></tr>
        <tr><td>Daily slurry</td><td style="text-align:right;"><span id="dv-s3-slurry-kg">40</span> kg = <span id="dv-s3-slurry-m3">0.040</span> m³</td></tr>
        <tr><td>× retention time</td><td style="text-align:right;">× <span id="dv-s3-rt">40</span> days</td></tr>
      </table>
      <div style="font-size:1.15rem;font-weight:900;color:#1565c0;margin-top:0.5rem;border-top:2px solid #90caf9;padding-top:0.4rem;">Vs = <span id="dv-vs-result">1.60</span> m³</div>
    </div>
    <div style="background:#f3e5f5;border:1.5px solid #ce93d8;border-radius:8px;padding:1rem;">
      <div style="font-size:0.75rem;font-weight:700;color:#6a1b9a;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:0.6rem;">Step 4 — Gas Volume (Vg)</div>
      <table style="font-size:0.82rem;width:100%;border-collapse:collapse;color:#333;line-height:1.8;">
        <tr><td>Formula</td><td style="text-align:right;">0.04 m³ × kg/day</td></tr>
        <tr><td>Daily dung</td><td style="text-align:right;"><span id="dv-s4-dung">20</span> kg/day</td></tr>
        <tr><td>Gas stored</td><td style="text-align:right;">0.66 × Vg = <span id="dv-s4-stored">0.53</span> m³</td></tr>
      </table>
      <div style="font-size:1.15rem;font-weight:900;color:#6a1b9a;margin-top:0.5rem;border-top:2px solid #ce93d8;padding-top:0.4rem;">Vg = <span id="dv-vg-result">0.80</span> m³</div>
    </div>
  </div>

  <!-- Step 5: visual digester -->
  <div style="background:white;border:1.5px solid #a5d6a7;border-radius:8px;padding:1rem;margin-bottom:0.9rem;">
    <div style="font-size:0.75rem;font-weight:700;color:#1b5e20;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:0.9rem;">Step 5 — Total Volume = Vs + gas stored (0.66 × Vg)</div>
    <div style="display:flex;align-items:flex-start;gap:1.2rem;flex-wrap:wrap;">
      <svg viewBox="0 0 110 185" width="100" height="175" style="flex:0 0 100px;display:block;">
        <defs>
          <clipPath id="dv-digester-clip">
            <rect x="15" y="15" width="80" height="150" rx="12" ry="12"/>
          </clipPath>
        </defs>
        <rect x="15" y="15" width="80" height="150" rx="12" ry="12" fill="#f5f5f5" stroke="#9e9e9e" stroke-width="2"/>
        <rect id="dv-fill-vs" x="15" y="65" width="80" height="100" fill="#64b5f6" clip-path="url(#dv-digester-clip)"/>
        <rect id="dv-fill-vg" x="15" y="15" width="80" height="50" fill="#aed581" clip-path="url(#dv-digester-clip)"/>
        <line id="dv-divide-line" x1="15" y1="65" x2="95" y2="65" stroke="rgba(255,255,255,0.9)" stroke-width="2"/>
        <text id="dv-label-vg" x="55" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#2e7d32">Vg</text>
        <text id="dv-label-vs" x="55" y="118" text-anchor="middle" font-size="11" font-weight="bold" fill="#0d47a1">Vs</text>
        <text x="55" y="9" text-anchor="middle" font-size="8" fill="#888">gas ↑</text>
        <text x="55" y="178" text-anchor="middle" font-size="8" fill="#888">↓ slurry</text>
      </svg>
      <div style="flex:1;min-width:150px;">
        <div style="font-size:0.88rem;line-height:2.2;color:#333;">
          <div><span style="display:inline-block;width:13px;height:13px;background:#aed581;border-radius:3px;vertical-align:middle;margin-right:5px;"></span>Gas stored = <strong style="color:#1b5e20;font-size:1rem;"><span id="dv-total-vg">0.53</span> m³</strong></div>
          <div><span style="display:inline-block;width:13px;height:13px;background:#64b5f6;border-radius:3px;vertical-align:middle;margin-right:5px;"></span>Vs (slurry) = <strong style="color:#1565c0;font-size:1rem;"><span id="dv-total-vs">1.60</span> m³</strong></div>
          <div style="border-top:2px solid #e0e0e0;margin:0.3rem 0 0.4rem;"></div>
          <div><strong style="font-size:1.25rem;color:#1b5e20;">Total = <span id="dv-total-result">2.13</span> m³</strong></div>
        </div>
        <div style="margin-top:1rem;">
          <div style="font-size:0.75rem;color:#888;margin-bottom:0.25rem;">Volume split: <span id="dv-vg-pct">33</span>% gas · <span id="dv-vs-pct">67</span>% slurry</div>
          <div style="height:16px;border-radius:6px;overflow:hidden;display:flex;background:#eee;">
            <div id="dv-bar-vg" style="background:#aed581;transition:width 0.3s;width:33%;"></div>
            <div id="dv-bar-vs" style="background:#64b5f6;transition:width 0.3s;width:67%;"></div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Recommendation -->
  <div id="dv-rec" style="background:#e8f5e9;border:1.5px solid #4caf50;border-radius:8px;padding:0.75rem 1rem;font-size:0.9rem;"></div>
</div>
<script>
function dvCalc(){
  var dung=parseInt(document.getElementById('dv-dung').value)||20;
  var water=parseFloat(document.getElementById('dv-water').value)||1;
  var rt=parseInt(document.getElementById('dv-rt').value)||40;
  document.getElementById('dv-dung-val').textContent=dung;
  document.getElementById('dv-water-val').textContent=water%1===0?water:water.toFixed(1);
  document.getElementById('dv-rt-val').textContent=rt;
  var waterKg=Math.round(dung*water);
  var slurryKg=dung+waterKg;
  var slurryM3=slurryKg/1000;
  var Vs=slurryM3*rt;
  var Vg=BGC.gas*dung;
  var stored=BGC.store*Vg;
  var total=Vs+stored;
  var vsPct=Math.round(Vs/total*100);
  var vgPct=100-vsPct;
  document.getElementById('dv-s3-dung').textContent=dung;
  document.getElementById('dv-s3-water-kg').textContent=waterKg;
  document.getElementById('dv-s3-slurry-kg').textContent=slurryKg;
  document.getElementById('dv-s3-slurry-m3').textContent=slurryM3.toFixed(3);
  document.getElementById('dv-s3-rt').textContent=rt;
  document.getElementById('dv-vs-result').textContent=Vs.toFixed(2);
  document.getElementById('dv-s4-dung').textContent=dung;
  document.getElementById('dv-vg-result').textContent=Vg.toFixed(2);
  document.getElementById('dv-total-vs').textContent=Vs.toFixed(2);
  document.getElementById('dv-total-vg').textContent=stored.toFixed(2);
  document.getElementById('dv-s4-stored').textContent=stored.toFixed(2);
  document.getElementById('dv-total-result').textContent=total.toFixed(2);
  document.getElementById('dv-vs-pct').textContent=vsPct;
  document.getElementById('dv-vg-pct').textContent=vgPct;
  document.getElementById('dv-bar-vs').style.width=vsPct+'%';
  document.getElementById('dv-bar-vg').style.width=vgPct+'%';
  var H=150,top=15,base=165;
  var slurryH=Math.max(Math.round(H*vsPct/100),15);
  var gasH=H-slurryH;
  document.getElementById('dv-fill-vs').setAttribute('y',base-slurryH);
  document.getElementById('dv-fill-vs').setAttribute('height',slurryH);
  document.getElementById('dv-fill-vg').setAttribute('y',top);
  document.getElementById('dv-fill-vg').setAttribute('height',gasH);
  document.getElementById('dv-divide-line').setAttribute('y1',base-slurryH);
  document.getElementById('dv-divide-line').setAttribute('y2',base-slurryH);
  document.getElementById('dv-label-vg').setAttribute('y',top+gasH/2+4);
  document.getElementById('dv-label-vs').setAttribute('y',base-slurryH/2+4);
  // the full design (bag size, drawings, build guide and costs) is in the Digester Designer
  var cows=Math.max(1,Math.round(dung/BGC.dung));
  var html='<strong style="color:#1b5e20;font-size:1rem;">Your digester needs about '+total.toFixed(1)+' m³.</strong><br>'
    +'<span style="color:#2e7d32;font-size:0.85rem;">That\'s about '+cows+' cow'+(cows>1?'s':'')+'\' dung ('+BGC.dung+' kg each a day). For the bag size, drawings with every measurement, a step-by-step build guide and costs, <a href="../digester-designer.html#d=f.cowCount%3D'+(dung/BGC.dung).toFixed(1)+'%26s.water%3D'+water+'%26s.ret%3D'+rt+'%26a.stove2%3D1x2">open this design in the Digester Designer</a>.</span>';
  document.getElementById('dv-rec').innerHTML=html;
}
dvCalc();
</script>
```

```{tip}
**Design a digester for a real farm:** the [🧮 Digester Designer](../digester-designer.md) takes your animals, waste, cooking needs and climate, then suggests the plant size, the gas it will make, and the materials and labour to build it. You can share a link to any design.
```

### Quick Reference: Common Digester Sizes

These are CREATIVenergie Expanding Bag Digesters, sized the way this session teaches: **6 kg of dung per cow**, mixed **1:1 with water**, kept **40 days**, plus about two-thirds of a day's gas (0.04 m³ of gas per kg of dung). The bag sizes come from CREATIVenergie's plant spreadsheet, the same as the [🧮 Digester Designer](../digester-designer.md).

| Cows | Dung a day | Water a day | Bag size | Bag (across × long) | Gas a day | Cooking time (small stove) |
|---|---|---|---|---|---|---|
| **1** | 6 kg | 6 litres | **0.6 m³** | 1.20 × 0.56 m | 0.24 m³ | 44 min |
| **2** | 12 kg | 12 litres | **1.3 m³** | 1.20 × 1.13 m | 0.48 m³ | 1.5 hours |
| **3** | 18 kg | 18 litres | **1.9 m³** | 1.20 × 1.69 m | 0.72 m³ | 2 hours |
| **4** | 24 kg | 24 litres | **2.6 m³** | 1.30 × 1.92 m | 0.96 m³ | 3 hours |
| **6** | 36 kg | 36 litres | **3.8 m³** | 1.50 × 2.17 m | 1.44 m³ | 4.5 hours |
| **8** | 48 kg | 48 litres | **5.1 m³** | 1.60 × 2.54 m | 1.92 m³ | 6 hours |
| **10** | 60 kg | 60 litres | **6.4 m³** | 1.70 × 2.81 m | 2.40 m³ | 7.5 hours |
| **15** | 90 kg | 90 litres | **9.6 m³** | 2.00 × 3.05 m | 3.60 m³ | 11 hours |
| **20** | 120 kg | 120 litres | **12.8 m³** | 2.16 × 3.48 m | 4.80 m³ | 14.5 hours |

Cooking time is on a small (2″) stove using 0.33 m³ an hour. In cooler places the slurry needs longer in the digester, so the bag must be bigger: the Digester Designer works this out for you, with the full materials list and a step-by-step build guide.

```{figure} ../assets/feedstock-worksheet.jpg
:alt: Feedstock and Biogas Needs Worksheet — daily feedstock available, current energy use, target biogas use
:width: 90%

Use this worksheet to record your daily feedstock, current energy use, and target biogas needs before sizing your digester.
```

---

## Session 2 Quiz

```{raw} html
<div class="quiz-container" id="quiz-session2">

  <div class="quiz-question" data-question="s2q1" data-type="mc" data-answer="b">
    <p><strong><span class="q-type-badge mc">MC</span> Q1. Why is it harmful to oversize a biogas digester?</strong></p>
    <label><input type="radio" name="s2q1" value="a"> It uses too much water</label>
    <label><input type="radio" name="s2q1" value="b"> Excess gas vents to the atmosphere, releasing potent methane</label>
    <label><input type="radio" name="s2q1" value="c"> The bag will burst</label>
    <label><input type="radio" name="s2q1" value="d"> It produces too much fertiliser</label>
    <p class="feedback" id="s2q1-feedback"></p>
  </div>

  <div class="quiz-question" data-question="s2q2" data-type="number"
       data-answer="0.33" data-tolerance="0.03"
       data-hint="A small (2″) biogas stove burns about 0.33 m³ per hour.">
    <p><strong><span class="q-type-badge num">Number</span> Q2. How many cubic metres (m³) of biogas does a small (2″) biogas stove use per hour?</strong></p>
    <input type="number" data-number="s2q2" placeholder="Enter m³" step="0.1" min="0" max="10">
    <p class="quiz-input-hint">Enter a decimal, e.g. 0.25</p>
    <p class="feedback" id="s2q2-feedback"></p>
  </div>

  <div class="quiz-question" data-question="s2q3" data-type="tf" data-answer="true"
       data-hint="The retention time is 40 days — same as Session 1.">
    <p><strong><span class="q-type-badge tf">True / False</span> Q3. The typical retention time for cow dung in a biogas digester is 40 days.</strong></p>
    <label><input type="radio" name="s2q3" value="true"> True</label>
    <label><input type="radio" name="s2q3" value="false"> False</label>
    <p class="feedback" id="s2q3-feedback"></p>
  </div>

  <div class="quiz-question" data-question="s2q4" data-type="number"
       data-answer="0.8" data-tolerance="0.05"
       data-hint="20 litres/day × 40 days = 800 litres = 0.8 m³.">
    <p><strong><span class="q-type-badge num">Number</span> Q4. A farmer adds 10 kg dung + 10 kg water daily (1:1 mix) with a 40-day retention time. Calculate Vs in m³.</strong></p>
    <input type="number" data-number="s2q4" placeholder="Enter m³" step="0.1" min="0" max="20">
    <p class="quiz-input-hint">Vs = daily slurry input (m³/day) × retention time (days). 1 kg liquid ≈ 1 litre = 0.001 m³.</p>
    <p class="feedback" id="s2q4-feedback"></p>
  </div>

  <div class="quiz-question" data-question="s2q5" data-type="fill"
       data-answer="0.4|0.40"
       data-hint="Vg = 0.04 m³ × kg/day. 10 × 0.04 = 0.4 m³/day.">
    <p><strong><span class="q-type-badge fill">Fill in</span> Q5. Using Vg = 0.04 m³ × kg of dung per day, what is the daily gas volume for 10 kg of dung? (m³/day)</strong></p>
    <input type="text" data-fill="s2q5" placeholder="e.g. 0.4">
    <p class="quiz-input-hint">Enter a decimal number.</p>
    <p class="feedback" id="s2q5-feedback"></p>
  </div>

  <div class="quiz-question" data-question="s2q6" data-type="mc" data-answer="b">
    <p><strong><span class="q-type-badge mc">MC</span> Q6. Why should you start with what the farmer wants to <em>use</em> the biogas for when sizing a digester?</strong></p>
    <label><input type="radio" name="s2q6" value="a"> To comply with government regulations</label>
    <label><input type="radio" name="s2q6" value="b"> So the digester produces enough gas for their actual needs without being oversized</label>
    <label><input type="radio" name="s2q6" value="c"> To determine the best location</label>
    <label><input type="radio" name="s2q6" value="d"> Because feedstock costs vary by use</label>
    <p class="feedback" id="s2q6-feedback"></p>
  </div>

  <button class="quiz-check-btn"
    onclick="checkQuiz('session2', ['s2q1','s2q2','s2q3','s2q4','s2q5','s2q6'])">
    Check My Answers
  </button>

  <div id="session2-result"></div>
  <div id="session2-submit-section" class="quiz-submit-section" style="display:none;">
    <p>Submit your score to receive credit for this session:</p>
    <a id="session2-form-link" href="#" target="_blank" class="quiz-submit-btn">
      Submit Score via Google Forms →
    </a>
  </div>
</div>
```

---

## Summary

- Size the digester based on **available feedstock** and **desired gas use**. You can collect about **6 kg of dung per cow per day** (10 kg × 16 h ÷ 24 × 90%).
- Use the formula: **Vs = daily slurry input × retention time**
- Gas volume: **Vg = 0.04 m³ × daily kg of dung**
- Total volume = Vs + gas stored (about **0.66 × Vg**)
- A small stove uses about **0.33 m³ an hour**, so one cow gives about 45 minutes of cooking

In the next session we will learn how to **site** your digester correctly.
