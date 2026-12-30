Oasis.define('V2Rates', `
<div class="font-manrope text-ink bg-page min-h-screen">
<template data-part="V2Header" data-active="rates"></template>

<section class="relative overflow-hidden bg-deep text-white">
  <img class="block w-full [aspect-ratio:1919_/_528] max-h-[520px] object-cover [object-position:left_center]" src="../assets/img/wide-green.jpg" alt="Inside an Oasis Exchange branch">
  <div class="relative max-w-[1280px] mx-auto my-0 p-[40px_32px_150px] flex flex-wrap justify-between items-end gap-[32px]">
    <div class="flex flex-col gap-[22px] max-w-[680px]">
      <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> <span class="text-accent">/</span> <span class="text-white">Exchange rates</span></nav>
      <h1 class="m-0 font-fraunces font-normal text-[52px] leading-[1.05] tracking-[-0.03em]">Today's <span class="italic text-accent-soft">exchange rates</span></h1>
      <p class="m-0 text-[18px] leading-[1.7] text-on-deep">Cash buy &amp; sell rates and transfer rates for the currencies our customers use most.</p>
    </div>
    <div class="flex flex-col gap-[6px] p-[20px_26px] rounded-[22px] [border:1px_solid_rgba(200,168,102,0.4)] [background:rgba(18,38,27,0.5)] [backdrop-filter:blur(14px)] [-webkit-backdrop-filter:blur(14px)]">
      <span class="text-[12px] font-extrabold tracking-[0.2em] uppercase text-accent">Last updated</span>
      <strong class="font-fraunces font-medium text-[22px] inline-flex items-center gap-[10px]"><span class="w-[8px] h-[8px] rounded-[50%] bg-[#4ADE80]"></span>{{stamp}}</strong>
    </div>
  </div>
</section>

<section class="max-w-[1280px] m-[-112px_auto_0] p-[0_32px] relative">
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(240px,_1fr))] gap-[18px]">
    <template data-each="featured" data-as="f">
      <div class="bg-white rounded-[24px] p-[26px] [box-shadow:0_30px_60px_-30px_rgba(18,38,27,0.4)] flex flex-col gap-[18px]">
        <div class="flex items-center justify-between gap-[12px]">
          <span class="flex items-center gap-[12px]">
            <img class="w-[48px] h-[36px] rounded-[7px] object-cover [box-shadow:0_0_0_1px_#E7E1D5]" src="{{f.img}}" alt="" width="48" height="36">
            <span class="flex flex-col"><strong class="text-[17px] tracking-[0.04em]">{{f.currency}}</strong><span class="text-[13px] text-muted">{{f.country}}</span></span>
          </span>
        </div>
        <div class="grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[12px] pt-[16px] [border-top:1px_solid_#EEE9DF]">
          <span class="flex flex-col gap-[2px]"><span class="text-[12px] font-bold tracking-[0.12em] uppercase text-muted">We buy</span><strong class="font-fraunces font-medium text-[26px] tabular-nums">{{f.buy}}</strong></span>
          <span class="flex flex-col gap-[2px]"><span class="text-[12px] font-bold tracking-[0.12em] uppercase text-muted">We sell</span><strong class="font-fraunces font-medium text-[26px] tabular-nums">{{f.sell}}</strong></span>
        </div>
      </div>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[40px_32px_128px] flex flex-wrap gap-[24px] items-start">
  <div class="flex-[999_1_700px] min-w-0 bg-white rounded-[30px] overflow-hidden [box-shadow:0_1px_0_#E7E1D5]">
    <div class="p-[26px_30px] flex flex-wrap gap-[16px] items-center justify-between">
      <div class="flex flex-col gap-[4px]">
        <h2 class="m-0 font-fraunces font-medium text-[28px]">All currencies</h2>
        <span class="text-[14px] text-muted">{{count}} currencies · rates in AED</span>
      </div>
      <div class="flex-[0_1_340px] flex items-center gap-[10px] [border:1px_solid_#DCD3C1] rounded-[999px] p-[0_18px] h-[52px]">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5F5A4E" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
        <label class="absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0_0_0_0)]" for="q">Search country or currency</label>
        <input class="flex-[1] min-w-0 border-0 [outline:none] font-inherit text-[15px] bg-transparent text-ink" id="q" value="{{q}}" onChange="{{onQ}}" placeholder="Search country or currency">
      </div>
    </div>
    <div class="[overflow-x:auto]">
      <table class="w-full min-w-[740px] [border-collapse:collapse] text-[15px]">
        <caption class="absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0_0_0_0)]">Exchange rates against the UAE dirham</caption>
        <thead>
          <tr class="text-left bg-deep text-white">
            <th class="p-[16px_30px] text-[12px] font-extrabold tracking-[0.18em] uppercase w-[72px]" scope="col">Flag</th>
            <th class="p-[16px_16px] text-[12px] font-extrabold tracking-[0.18em] uppercase" scope="col">Country</th>
            <th class="p-[16px_16px] text-[12px] font-extrabold tracking-[0.18em] uppercase" scope="col">Currency</th>
            <th class="p-[16px_16px] text-[12px] font-extrabold tracking-[0.18em] uppercase text-right" scope="col">We buy</th>
            <th class="p-[16px_16px] text-[12px] font-extrabold tracking-[0.18em] uppercase text-right" scope="col">We sell</th>
            <th class="p-[16px_30px] text-[12px] font-extrabold tracking-[0.18em] uppercase text-right text-accent-soft" scope="col">Transfer</th>
          </tr>
        </thead>
        <tbody>
          <template data-each="rows" data-as="r">
            <tr class="v2row [border-top:1px_solid_#EEE9DF]">
              <td class="p-[16px_30px]"><img class="block w-[40px] h-[30px] rounded-[5px] object-cover [box-shadow:0_0_0_1px_#E7E1D5]" src="{{r.img}}" alt="{{r.country}} flag" width="40" height="30"></td>
              <td class="p-[16px] font-bold">{{r.country}}</td>
              <td class="p-[16px] font-extrabold tracking-[0.06em] text-muted">{{r.currency}}</td>
              <td class="p-[16px] text-right font-fraunces text-[18px] tabular-nums">{{r.buy}}</td>
              <td class="p-[16px] text-right font-fraunces text-[18px] tabular-nums">{{r.sell}}</td>
              <td class="p-[16px_30px] text-right font-fraunces text-[18px] font-medium tabular-nums text-label">{{r.transfer}}</td>
            </tr>
          </template>
        </tbody>
      </table>
      <template data-if="empty">
        <div class="p-[52px_24px] text-center text-muted">No currencies match “{{q}}”.</div>
      </template>
    </div>
    <div class="p-[20px_30px] [border-top:1px_solid_#EEE9DF] bg-[#FBF9F4] flex flex-wrap gap-[8px_28px] text-[13px] text-muted">
      <span>Rates are indicative and subject to change.</span>
      <span>Contact your nearest branch for the latest rates.</span>
    </div>
  </div>

  <aside class="flex-[1_1_310px] min-w-0 flex flex-col gap-[18px]">
    <div class="bg-deep text-white rounded-[28px] p-[30px] flex flex-col gap-[18px]">
      <h2 class="m-0 font-fraunces font-medium text-[24px]">Reading the table</h2>
      <dl class="m-0 flex flex-col gap-[14px] text-[14px] leading-[1.6]">
        <div class="pt-[14px] [border-top:1px_solid_rgba(255,255,255,0.12)]"><dt class="font-extrabold text-accent-soft">We buy</dt><dd class="m-0 text-on-deep">AED we pay you for 1 unit of foreign cash.</dd></div>
        <div class="pt-[14px] [border-top:1px_solid_rgba(255,255,255,0.12)]"><dt class="font-extrabold text-accent-soft">We sell</dt><dd class="m-0 text-on-deep">AED you pay us for 1 unit of foreign cash.</dd></div>
        <div class="pt-[14px] [border-top:1px_solid_rgba(255,255,255,0.12)]"><dt class="font-extrabold text-accent-soft">Transfer</dt><dd class="m-0 text-on-deep">Rate applied to remittances sent from our branches.</dd></div>
      </dl>
    </div>
    <div class="relative rounded-[28px] overflow-hidden min-h-[300px] flex items-end bg-deep">
      <img class="absolute inset-0 w-full h-full object-cover" src="../assets/img/store-green.jpg" alt="">
      <div class="absolute inset-0 [background:linear-gradient(180deg,_rgba(18,38,27,0)_20%,_rgba(18,38,27,0.92)_100%)]" aria-hidden="true"></div>
      <div class="relative p-[26px] flex flex-col gap-[12px] text-white">
        <strong class="font-fraunces font-medium text-[24px]">Lock in today's rate</strong>
        <a class="[align-self:flex-start] min-h-[48px] p-[0_22px] rounded-[999px] bg-accent text-deep font-extrabold no-underline inline-flex items-center" href="https://wa.me/971504131858">WhatsApp a branch</a>
      </div>
    </div>
  </aside>
</section>

<template data-part="V2Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { q: '' }; }
  renderVals() {
    const F = { US: '../assets/flags/us.svg', EU: '../assets/flags/eu.svg', GB: '../assets/flags/gb.svg', IN: '../assets/flags/in.svg', PK: '../assets/flags/pk.svg', EG: '../assets/flags/eg.svg', SA: '../assets/flags/sa.svg', OM: '../assets/flags/om.svg', QA: '../assets/flags/qa.svg', KW: '../assets/flags/kw.svg', BH: '../assets/flags/bh.svg', YE: '../assets/flags/ye.svg', LK: '../assets/flags/lk.svg', MA: '../assets/flags/ma.svg', TH: '../assets/flags/th.svg' };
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
      ['KW', 'Kuwait', 'KWD', '11.8500', '12.0500', '0.0836'],
      ['BH', 'Bahrain', 'BHD', '9.6500', '9.8000', '0.1026'],
      ['YE', 'Yemen', 'YER', '0.0140', '0.0155', '68.10'],
      ['LK', 'Sri Lanka', 'LKR', '0.0118', '0.0126', '81.70'],
      ['MA', 'Morocco', 'MAD', '0.3850', '0.4050', '2.52'],
      ['TH', 'Thailand', 'THB', '0.1080', '0.1150', '8.85']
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
