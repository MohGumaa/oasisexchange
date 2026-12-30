Oasis.define('M2Rates', `
<div class="w-[390px] font-manrope text-ink bg-page">
<template data-part="M2Header"></template>

<section class="relative overflow-hidden bg-deep text-white">
  <img class="absolute inset-0 w-full h-full object-cover [object-position:left_center]" src="../../assets/img/wide-green.jpg" alt="">
  <div class="absolute inset-0 [background:linear-gradient(180deg,_rgba(18,38,27,0.55)_0%,_rgba(18,38,27,0.92)_70%)]" aria-hidden="true"></div>
  <div class="relative p-[40px_20px_110px] flex flex-col gap-[14px]">
    <span class="inline-flex items-center gap-[8px] text-[11px] font-extrabold tracking-[0.16em] uppercase text-accent"><span class="w-[6px] h-[6px] rounded-[50%] bg-[#4ADE80]"></span>Updated {{stamp}}</span>
    <h1 class="m-0 font-fraunces font-normal text-[42px] leading-[1.02] tracking-[-0.025em]">Today's <span class="italic text-accent-soft">exchange rates</span></h1>
    <p class="m-0 text-[15px] leading-[1.6] text-on-deep">Cash buy &amp; sell and transfer rates, in AED.</p>
  </div>
</section>

<section class="mt-[-80px] relative">
  <div class="m2scroll flex gap-[12px] [overflow-x:auto] p-[0_16px] [scroll-snap-type:x_mandatory]">
    <template data-each="featured" data-as="f">
      <div class="flex-none w-[220px] [scroll-snap-align:start] bg-white rounded-[22px] p-[18px] [box-shadow:0_24px_40px_-26px_rgba(18,38,27,0.45)] flex flex-col gap-[14px]">
        <div class="flex items-center gap-[10px]">
          <img class="w-[40px] h-[30px] rounded-[6px] object-cover [box-shadow:0_0_0_1px_#E7E1D5]" src="{{f.img}}" alt="" width="40" height="30">
          <span class="flex flex-col"><strong class="text-[15px]">{{f.currency}}</strong><span class="text-[12px] text-muted">{{f.country}}</span></span>
        </div>
        <div class="grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[8px] pt-[12px] [border-top:1px_solid_#EEE9DF]">
          <span class="flex flex-col"><span class="text-[10px] font-extrabold tracking-[0.12em] uppercase text-muted">Buy</span><strong class="font-fraunces font-medium text-[21px]">{{f.buy}}</strong></span>
          <span class="flex flex-col"><span class="text-[10px] font-extrabold tracking-[0.12em] uppercase text-muted">Sell</span><strong class="font-fraunces font-medium text-[21px]">{{f.sell}}</strong></span>
        </div>
      </div>
    </template>
  </div>
</section>

<section class="p-[32px_16px_0] flex flex-col gap-[14px]">
  <div class="flex items-center gap-[10px] bg-white [border:1px_solid_#DCD3C1] rounded-[999px] p-[0_18px] h-[52px]">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5F5A4E" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
    <label class="absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0_0_0_0)]" for="mq">Search country or currency</label>
    <input class="flex-[1] min-w-0 border-0 [outline:none] font-inherit text-[15px] bg-transparent" id="mq" value="{{q}}" onChange="{{onQ}}" placeholder="Search country or currency">
  </div>
  <div class="flex justify-between p-[6px_4px_0] text-[11px] font-extrabold tracking-[0.14em] uppercase text-muted"><span>{{count}} currencies</span><span>AED</span></div>
  <div class="flex flex-col gap-[10px]">
    <template data-each="rows" data-as="r">
      <div class="bg-white rounded-[20px] p-[16px] flex flex-col gap-[14px]">
        <div class="flex items-center gap-[12px]">
          <img class="flex-none w-[40px] h-[30px] rounded-[6px] object-cover [box-shadow:0_0_0_1px_#E7E1D5]" src="{{r.img}}" alt="{{r.country}} flag" width="40" height="30">
          <span class="flex-[1] flex flex-col"><strong class="text-[16px]">{{r.country}}</strong><span class="text-[12px] font-extrabold tracking-[0.08em] text-muted">{{r.currency}}</span></span>
        </div>
        <div class="grid [grid-template-columns:repeat(3,_minmax(0,_1fr))] gap-[8px] pt-[12px] [border-top:1px_solid_#EEE9DF]">
          <span class="flex flex-col gap-[2px]"><span class="text-[10px] font-extrabold tracking-[0.12em] uppercase text-muted">We buy</span><strong class="font-fraunces font-medium text-[17px]">{{r.buy}}</strong></span>
          <span class="flex flex-col gap-[2px]"><span class="text-[10px] font-extrabold tracking-[0.12em] uppercase text-muted">We sell</span><strong class="font-fraunces font-medium text-[17px]">{{r.sell}}</strong></span>
          <span class="flex flex-col gap-[2px] text-right"><span class="text-[10px] font-extrabold tracking-[0.12em] uppercase text-label">Transfer</span><strong class="font-fraunces font-medium text-[17px] text-label">{{r.transfer}}</strong></span>
        </div>
      </div>
    </template>
    <template data-if="empty">
      <p class="m-0 p-[32px_0] text-center text-muted">No currencies match “{{q}}”.</p>
    </template>
  </div>
  <p class="m-[4px_4px_0] text-[12px] leading-[1.6] text-muted">Rates are indicative and subject to change. Contact your nearest branch for the latest rates.</p>
</section>

<section class="p-[32px_16px_48px]">
  <div class="bg-deep text-white rounded-[24px] p-[24px] flex flex-col gap-[14px]">
    <strong class="font-fraunces font-normal text-[26px]">Lock in today's rate</strong>
    <span class="text-[14px] leading-[1.6] text-on-deep">Message a branch on WhatsApp before you visit.</span>
    <a class="min-h-[52px] rounded-[999px] bg-accent text-deep font-extrabold no-underline flex items-center justify-center" href="https://wa.me/971504131858">WhatsApp us</a>
  </div>
</section>

<template data-part="M2Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { q: '' }; }
  renderVals() {
    const F = { US: '../../assets/flags/us.svg', EU: '../../assets/flags/eu.svg', GB: '../../assets/flags/gb.svg', IN: '../../assets/flags/in.svg', PK: '../../assets/flags/pk.svg', EG: '../../assets/flags/eg.svg', SA: '../../assets/flags/sa.svg', OM: '../../assets/flags/om.svg', QA: '../../assets/flags/qa.svg', KW: '../../assets/flags/kw.svg' };
    const now = new Date();
    const stamp = now.toLocaleDateString('en-GB', { timeZone: 'Asia/Dubai', day: '2-digit', month: 'short', year: 'numeric' }) + ' · ' + now.toLocaleTimeString('en-US', { timeZone: 'Asia/Dubai', hour: 'numeric', minute: '2-digit' }) + ' GST';
    const D = [
      ['US', 'United States', 'USD', '3.6550', '3.6800', '3.6725'],
      ['EU', 'European Union', 'EUR', '3.9400', '4.0300', '3.9850'],
      ['GB', 'United Kingdom', 'GBP', '4.6200', '4.7600', '4.6900'],
      ['IN', 'India', 'INR', '0.0410', '0.0430', '23.95'],
      ['PK', 'Pakistan', 'PKR', '0.0128', '0.0136', '76.40'],
      ['EG', 'Egypt', 'EGP', '0.0740', '0.0780', '13.20'],
      ['SA', 'Saudi Arabia', 'SAR', '0.9700', '0.9850', '1.0210'],
      ['OM', 'Oman', 'OMR', '9.4500', '9.6000', '0.1048'],
      ['QA', 'Qatar', 'QAR', '0.9950', '1.0150', '0.9912'],
      ['KW', 'Kuwait', 'KWD', '11.8500', '12.0500', '0.0836']
    ].map(([flag, country, currency, buy, sell, transfer]) => ({ flag, img: F[flag], country, currency, buy, sell, transfer }));
    const q = this.state.q.trim().toLowerCase();
    const rows = D.filter((r) => !q || r.country.toLowerCase().includes(q) || r.currency.toLowerCase().includes(q));
    return {
      stamp,
      q: this.state.q, onQ: (e) => this.setState({ q: e.target.value }),
      featured: ['USD', 'EUR', 'SAR', 'INR'].map((c) => D.find((r) => r.currency === c)),
      rows, count: D.length, empty: rows.length === 0
    };
  }
});
