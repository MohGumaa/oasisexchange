Oasis.define('M2Home', `
<div class="w-[390px] font-manrope text-ink bg-page relative">
<template data-part="M2Header"></template>

<section class="relative overflow-hidden bg-deep text-white">
  <img class="absolute inset-0 w-full h-full object-cover [object-position:35%_center]" src="../../assets/img/atrium.jpg" alt="">
  <div class="absolute inset-0 [background:linear-gradient(180deg,_rgba(18,38,27,0.55)_0%,_rgba(18,38,27,0.92)_60%,_#12261B_100%)]" aria-hidden="true"></div>
  <div class="relative p-[56px_20px_120px] flex flex-col gap-[18px]">
    <span class="inline-flex items-center gap-[10px] text-[11px] font-extrabold tracking-[0.2em] uppercase text-accent"><span class="w-[28px] h-[1px] bg-accent"></span>Licensed by CBUAE</span>
    <h1 class="m-0 font-fraunces font-normal text-[46px] leading-[1.02] tracking-[-0.025em]">Your money,<br><span class="italic text-accent-soft">moved with care.</span></h1>
    <p class="m-0 text-[16px] leading-[1.65] text-on-deep">Transfers and currency exchange with great rates and no hidden fees, at three branches across the UAE.</p>
  </div>
</section>

<section class="p-[0_16px] mt-[-88px] relative">
  <div class="bg-white rounded-[26px] p-[22px] [box-shadow:0_30px_50px_-28px_rgba(18,38,27,0.45)] flex flex-col gap-[16px]">
    <div class="flex justify-between items-center">
      <h2 class="m-0 font-fraunces font-medium text-[21px]">Rate calculator</h2>
      <span class="inline-flex items-center gap-[6px] text-[11px] font-extrabold tracking-[0.1em] uppercase text-label"><span class="w-[6px] h-[6px] rounded-[50%] bg-[#16A34A]"></span>Today</span>
    </div>
    <div class="[border-bottom:1px_solid_#DCD3C1] pb-[10px] flex flex-col gap-[4px]">
      <label class="inline-flex items-center gap-[8px] text-[11px] font-extrabold tracking-[0.14em] uppercase text-muted" for="mamt"><img class="w-[20px] h-[15px] rounded-[3px] object-cover" src="../../assets/flags/ae.svg" alt="" width="20" height="15">You send · AED</label>
      <input class="border-0 [outline:none] bg-transparent font-fraunces text-[34px] font-medium text-ink p-0 w-full" id="mamt" inputmode="decimal" value="{{amount}}" onChange="{{onAmount}}">
    </div>
    <div class="m2scroll flex gap-[8px] [overflow-x:auto] m-[0_-22px] p-[0_22px]">
      <template data-each="chips" data-as="c">
        <template data-if="c.on">
          <button class="flex-none min-h-[44px] p-[0_16px_0_12px] rounded-[999px] [border:1px_solid_#0B5E2C] bg-brand text-white font-inherit font-extrabold text-[14px] inline-flex items-center gap-[8px]" type="button" onClick="{{c.pick}}" aria-pressed="true"><img class="w-[20px] h-[15px] rounded-[3px] object-cover" src="{{c.flag}}" alt="" width="20" height="15">{{c.code}}</button>
        </template>
        <template data-if="c.off">
          <button class="flex-none min-h-[44px] p-[0_16px_0_12px] rounded-[999px] [border:1px_solid_#DCD3C1] bg-white text-ink font-inherit font-semibold text-[14px] inline-flex items-center gap-[8px]" type="button" onClick="{{c.pick}}" aria-pressed="false"><img class="w-[20px] h-[15px] rounded-[3px] object-cover" src="{{c.flag}}" alt="" width="20" height="15">{{c.code}}</button>
        </template>
      </template>
    </div>
    <div class="bg-deep text-white rounded-[18px] p-[16px_18px] flex flex-col gap-[2px]">
      <span class="text-[13px] text-on-deep-muted">Recipient gets · {{curName}}</span>
      <span class="font-fraunces text-[34px] font-medium tracking-[-0.02em]">{{received}} <span class="font-manrope text-[14px] font-extrabold text-accent-soft">{{cur}}</span></span>
      <span class="text-[12px] text-on-deep-muted">1 AED = {{rate}} {{cur}} · indicative</span>
    </div>
    <a class="min-h-[52px] rounded-[999px] bg-accent text-deep font-extrabold no-underline flex items-center justify-center" href="branches.html">Complete at a branch</a>
  </div>
</section>

<section class="p-[48px_0_0]">
  <div class="p-[0_20px_16px] flex justify-between items-end">
    <div class="flex flex-col gap-[4px]"><h2 class="m-0 font-fraunces font-normal text-[28px]">Cash rates today</h2><span class="inline-flex items-center gap-[6px] text-[12px] text-muted"><span class="w-[6px] h-[6px] rounded-[50%] bg-[#16A34A]"></span>{{stamp}}</span></div>
    <a class="text-[14px] font-extrabold no-underline min-h-[44px] inline-flex items-center" href="rates.html">See all</a>
  </div>
  <div class="m2scroll flex gap-[12px] [overflow-x:auto] p-[0_20px] [scroll-snap-type:x_mandatory]">
    <template data-each="strip" data-as="s">
      <div class="flex-none w-[150px] [scroll-snap-align:start] bg-white rounded-[20px] p-[16px] flex flex-col gap-[12px]">
        <div class="flex items-center gap-[8px]">
          <img class="w-[32px] h-[24px] rounded-[5px] object-cover [box-shadow:0_0_0_1px_#E7E1D5]" src="{{s.flag}}" alt="" width="32" height="24">
          <strong class="text-[15px] tracking-[0.04em]">{{s.code}}</strong>
        </div>
        <div class="flex justify-between text-[11px] text-muted">
          <span class="flex flex-col gap-[2px]">Buy<strong class="font-fraunces text-[17px] font-medium text-ink">{{s.buy}}</strong></span>
          <span class="flex flex-col gap-[2px] text-right">Sell<strong class="font-fraunces text-[17px] font-medium text-ink">{{s.sell}}</strong></span>
        </div>
      </div>
    </template>
  </div>
</section>

<section class="p-[56px_20px_0] flex flex-col gap-[18px]">
  <span class="inline-flex items-center gap-[10px] text-[11px] font-extrabold tracking-[0.2em] uppercase text-label"><span class="w-[28px] h-[1px] bg-label"></span>About Oasis</span>
  <h2 class="m-0 font-fraunces font-normal text-[32px] leading-[1.15] tracking-[-0.02em]">A modern exchange house built on <span class="italic text-label">trust</span>, value and simplicity.</h2>
  <div class="grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[0] [border-top:1px_solid_#DCD3C1] mt-[6px]">
    <template data-each="stats" data-as="s">
      <div class="p-[18px_12px_18px_0] [border-bottom:1px_solid_#DCD3C1] flex flex-col gap-[2px]">
        <strong class="font-fraunces font-normal text-[40px] leading-[1] text-brand">{{s.v}}</strong>
        <span class="text-[13px] text-muted">{{s.l}}</span>
      </div>
    </template>
  </div>
</section>

<section class="p-[56px_0_0]">
  <h2 class="m-[0_20px_18px] font-fraunces font-normal text-[32px] tracking-[-0.02em]">Our services</h2>
  <div class="m2scroll flex gap-[12px] [overflow-x:auto] p-[0_20px] [scroll-snap-type:x_mandatory]">
    <template data-each="services" data-as="s">
      <article class="flex-none w-[290px] h-[380px] [scroll-snap-align:start] relative rounded-[24px] overflow-hidden bg-brand text-white">
        <img class="absolute inset-0 w-full h-full object-cover" src="{{s.img}}" alt="">
        <div class="absolute inset-0 [background:linear-gradient(180deg,_rgba(18,38,27,0)_25%,_rgba(18,38,27,0.94)_100%)]" aria-hidden="true"></div>
        <div class="absolute left-[0] right-[0] bottom-[0] p-[22px] flex flex-col gap-[8px]">
          <span class="font-fraunces text-accent-soft">{{s.n}}</span>
          <h3 class="m-0 font-fraunces font-medium text-[24px] leading-[1.15]">{{s.t}}</h3>
          <p class="m-0 text-[14px] leading-[1.55] text-on-deep">{{s.d}}</p>
        </div>
      </article>
    </template>
  </div>
</section>

<section class="bg-deep text-white mt-[56px] p-[52px_20px]">
  <span class="inline-flex items-center gap-[10px] text-[11px] font-extrabold tracking-[0.2em] uppercase text-accent"><span class="w-[28px] h-[1px] bg-accent"></span>Destinations</span>
  <h2 class="m-[14px_0_20px] font-fraunces font-normal text-[32px] leading-[1.12]">Where our customers send money</h2>
  <div class="flex flex-col">
    <template data-each="corridors" data-as="c">
      <div class="flex items-center gap-[14px] p-[14px_0] [border-bottom:1px_solid_rgba(255,255,255,0.1)]">
        <img class="flex-none w-[32px] h-[24px] rounded-[4px] object-cover [box-shadow:0_0_0_1px_rgba(200,168,102,0.4)]" src="{{c.flag}}" alt="" width="32" height="24">
        <span class="flex-[1] text-[16px] font-semibold">{{c.country}}</span>
        <span class="font-fraunces text-[18px]">{{c.rate}}</span>
        <span class="w-[34px] text-[11px] font-extrabold text-on-deep-muted">{{c.code}}</span>
      </div>
    </template>
  </div>
  <a class="mt-[24px] min-h-[52px] rounded-[999px] [border:1px_solid_#C8A866] text-accent-soft font-extrabold no-underline flex items-center justify-center" href="rates.html">Full rates table</a>
</section>

<section class="p-[56px_0_0]">
  <div class="p-[0_20px_18px] flex justify-between items-end">
    <h2 class="m-0 font-fraunces font-normal text-[32px] tracking-[-0.02em]">Our branches</h2>
    <a class="text-[14px] font-extrabold no-underline min-h-[44px] inline-flex items-center" href="branches.html">All</a>
  </div>
  <div class="m2scroll flex gap-[12px] [overflow-x:auto] p-[0_20px] [scroll-snap-type:x_mandatory]">
    <template data-each="branches" data-as="b">
      <article class="flex-none w-[300px] [scroll-snap-align:start] bg-white rounded-[24px] overflow-hidden">
        <div class="h-[190px] relative overflow-hidden bg-line-soft">
          <img class="absolute inset-0 w-full h-full object-cover" src="{{b.img}}" alt="{{b.name}}">
          <span class="absolute left-[14px] top-[14px] p-[6px_12px] rounded-[999px] [background:rgba(247,244,238,0.92)] text-deep text-[11px] font-extrabold tracking-[0.12em] uppercase">{{b.city}}</span>
        </div>
        <div class="p-[18px_20px_20px] flex flex-col gap-[12px]">
          <h3 class="m-0 font-fraunces font-medium text-[22px]">{{b.name}}</h3>
          <span class="text-[13px] text-muted">Sat–Thu · {{b.week}}</span>
          <div class="flex gap-[8px]">
            <a class="flex-[1] min-h-[46px] rounded-[999px] bg-brand text-white font-extrabold text-[14px] no-underline flex items-center justify-center" href="{{b.tel}}">Call</a>
            <a class="flex-[1] min-h-[46px] rounded-[999px] [border:1px_solid_#DCD3C1] text-ink font-extrabold text-[14px] no-underline flex items-center justify-center" href="branches.html">Directions</a>
          </div>
        </div>
      </article>
    </template>
  </div>
</section>

<section class="p-[56px_20px_0]">
  <div class="bg-white rounded-[26px] p-[26px_22px] flex flex-col gap-[20px]">
    <h2 class="m-0 font-fraunces font-normal text-[28px] leading-[1.15]">Send money in three simple steps</h2>
    <ol class="m-0 p-0 list-none flex flex-col gap-[18px]">
      <li class="flex gap-[14px] pt-[16px] [border-top:1px_solid_#C8A866]"><span class="font-fraunces text-label w-[26px] flex-none">01</span><span class="flex flex-col gap-[4px]"><strong>Bring your ID</strong><span class="text-[14px] leading-[1.55] text-muted">Emirates ID or passport.</span></span></li>
      <li class="flex gap-[14px] pt-[16px] [border-top:1px_solid_#C8A866]"><span class="font-fraunces text-label w-[26px] flex-none">02</span><span class="flex flex-col gap-[4px]"><strong>Share recipient details</strong><span class="text-[14px] leading-[1.55] text-muted">Name, number and location, or bank details.</span></span></li>
      <li class="flex gap-[14px] pt-[16px] [border-top:1px_solid_#C8A866]"><span class="font-fraunces text-label w-[26px] flex-none">03</span><span class="flex flex-col gap-[4px]"><strong>Money arrives fast</strong><span class="text-[14px] leading-[1.55] text-muted">Usually within minutes.</span></span></li>
    </ol>
  </div>
</section>

<section class="p-[56px_20px_0]">
  <h2 class="m-[0_0_12px] font-fraunces font-normal text-[32px]">Questions, <span class="italic">answered</span></h2>
  <div class="[border-top:1px_solid_#DCD3C1]">
    <template data-each="faqs" data-as="f">
      <details class="[border-bottom:1px_solid_#DCD3C1]">
        <summary class="flex justify-between items-center gap-[14px] min-h-[68px] font-fraunces text-[18px] font-medium">{{f.q}}
          <svg class="m2plus flex-none [transition:transform_.25s]" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7E4F25" stroke-width="2" stroke-linecap="round"><path d="M12 4v16M4 12h16"></path></svg>
        </summary>
        <p class="m-[0_0_20px] text-[15px] leading-[1.7] text-muted">{{f.a}}</p>
      </details>
    </template>
  </div>
</section>

<section class="p-[56px_16px_56px]">
  <div class="relative rounded-[28px] overflow-hidden min-h-[360px] flex items-end bg-deep">
    <img class="absolute inset-0 w-full h-full object-cover" src="../../assets/img/store-green.jpg" alt="">
    <div class="absolute inset-0 [background:linear-gradient(180deg,_rgba(18,38,27,0.15)_0%,_rgba(18,38,27,0.94)_70%)]" aria-hidden="true"></div>
    <div class="relative p-[26px] flex flex-col gap-[14px] text-white">
      <h2 class="m-0 font-fraunces font-normal text-[34px] leading-[1.05]">Visit your nearest <span class="italic text-accent-soft">Oasis</span></h2>
      <a class="min-h-[52px] rounded-[999px] bg-accent text-deep font-extrabold no-underline flex items-center justify-center" href="branches.html">Find a branch</a>
    </div>
  </div>
</section>

<template data-part="M2Footer"></template>

<nav class="sticky bottom-[0] z-[5] p-[10px_12px_14px] [background:rgba(247,244,238,0.94)] [backdrop-filter:blur(12px)] [-webkit-backdrop-filter:blur(12px)] [border-top:1px_solid_#E7E1D5] grid [grid-template-columns:repeat(3,_minmax(0,_1fr))] gap-[8px]" aria-label="Quick actions">
  <a class="min-h-[52px] rounded-[16px] bg-deep text-white no-underline flex flex-col items-center justify-center gap-[2px] text-[12px] font-extrabold" href="rates.html">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E6CF9C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"></path><path d="M14 7h7v7"></path></svg>Rates</a>
  <a class="min-h-[52px] rounded-[16px] bg-white text-ink no-underline flex flex-col items-center justify-center gap-[2px] text-[12px] font-extrabold [box-shadow:inset_0_0_0_1px_#E7E1D5]" href="branches.html">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5E2C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>Branches</a>
  <a class="min-h-[52px] rounded-[16px] bg-white text-ink no-underline flex flex-col items-center justify-center gap-[2px] text-[12px] font-extrabold [box-shadow:inset_0_0_0_1px_#E7E1D5]" href="https://wa.me/971504131858">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5E2C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg>WhatsApp</a>
</nav>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { amount: '1,000', cur: 'INR' }; }
  renderVals() {
    const R = [
      { cc: 'IN', country: 'India', code: 'INR', rate: 23.95 },
      { cc: 'PK', country: 'Pakistan', code: 'PKR', rate: 76.40 },
      { cc: 'EG', country: 'Egypt', code: 'EGP', rate: 13.20 },
      { cc: 'LK', country: 'Sri Lanka', code: 'LKR', rate: 81.70 },
      { cc: 'YE', country: 'Yemen', code: 'YER', rate: 68.10 },
      { cc: 'SA', country: 'Saudi Arabia', code: 'SAR', rate: 1.0210 },
      { cc: 'OM', country: 'Oman', code: 'OMR', rate: 0.1048 },
      { cc: 'QA', country: 'Qatar', code: 'QAR', rate: 0.9912 }
    ];
    const F = { US: '../../assets/flags/us.svg', EU: '../../assets/flags/eu.svg', IN: '../../assets/flags/in.svg', PK: '../../assets/flags/pk.svg', EG: '../../assets/flags/eg.svg', SA: '../../assets/flags/sa.svg', OM: '../../assets/flags/om.svg', QA: '../../assets/flags/qa.svg', YE: '../../assets/flags/ye.svg', LK: '../../assets/flags/lk.svg' };
    R.forEach((r) => { r.flag = F[r.cc]; });
    const now = new Date();
    const stamp = now.toLocaleDateString('en-GB', { timeZone: 'Asia/Dubai', day: '2-digit', month: 'short', year: 'numeric' }) + ' · ' + now.toLocaleTimeString('en-US', { timeZone: 'Asia/Dubai', hour: 'numeric', minute: '2-digit' }) + ' GST';
    const cur = this.state.cur;
    const sel = R.find((r) => r.code === cur) || R[0];
    const amt = parseFloat(String(this.state.amount).replace(/,/g, '')) || 0;
    return {
      stamp,
      amount: this.state.amount,
      onAmount: (e) => this.setState({ amount: e.target.value.replace(/[^0-9.,]/g, '') }),
      chips: ['INR', 'PKR', 'EGP', 'LKR', 'YER', 'SAR'].map((code) => ({ code, flag: (R.find((r) => r.code === code) || {}).flag, on: code === cur, off: code !== cur, pick: () => this.setState({ cur: code }) })),
      cur, curName: sel.country, rate: sel.rate,
      received: (amt * sel.rate).toLocaleString('en-US', { maximumFractionDigits: 2 }),
      corridors: R.map((r) => ({ ...r, rate: r.rate.toLocaleString('en-US', { maximumFractionDigits: 4 }) })),
      strip: [
        { flag: F.US, code: 'USD', buy: '3.6550', sell: '3.6800' },
        { flag: F.SA, code: 'SAR', buy: '0.9700', sell: '0.9850' },
        { flag: F.IN, code: 'INR', buy: '0.0410', sell: '0.0430' }
      ],
      stats: [
        { v: '0', l: 'Hidden fees' },
        { v: '3', l: 'Branches in the UAE' },
        { v: '12+', l: 'Destinations' },
        { v: '7', l: 'Days a week' }
      ],
      services: [
        { n: 'I', t: 'Instant money transfers', d: 'Cash pay-outs worldwide within minutes.', img: '../../assets/img/floor.jpg' },
        { n: 'II', t: 'Outward remittances', d: 'Through trusted correspondent exchange houses.', img: '../../assets/img/reception.jpg' },
        { n: 'III', t: 'Foreign currency exchange', d: 'Most major currencies at every branch.', img: '../../assets/img/counter-green.jpg' }
      ],
      branches: [
        { name: 'Baniyas Branch', city: 'Abu Dhabi', img: '../../assets/img/store-green.jpg', week: '8:30 AM – 10:30 PM', tel: 'tel:+97125858444' },
        { name: 'Al Ain Branch', city: 'Al Ain', img: '../../assets/img/reception.jpg', week: '9:00 AM – 10:30 PM', tel: 'tel:+97137817751' },
        { name: 'Downtown Dubai Branch', city: 'Dubai', img: '../../assets/img/floor.jpg', week: '9:00 AM – 10:30 PM', tel: 'tel:+971504131858' }
      ],
      faqs: [
        { q: 'How do I send money?', a: 'Visit any branch with a valid ID and your recipient’s details. Our team completes the transfer for you.' },
        { q: 'Is my money safe?', a: 'Yes. We are licensed by the Central Bank of the UAE and follow strict security and compliance standards.' },
        { q: 'What verification do I need?', a: 'A valid Emirates ID or passport.' },
        { q: 'How do I make a complaint?', a: 'Visit a branch, call us, WhatsApp +971 50 413 1858 or email complaints@oasisexchange.ae. We acknowledge within 2 business days.' }
      ]
    };
  }
});
