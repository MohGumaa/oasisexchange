Oasis.define('Rates', `
<div class="font-body text-ink bg-page min-h-screen">
<template data-part="Header" data-active="rates"></template>

<section class="bg-deep text-white relative overflow-hidden">
  <svg class="absolute inset-0" aria-hidden="true" width="100%" height="100%">
    <defs><pattern id="oxdots2" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="rgba(255,255,255,0.09)"></circle></pattern></defs>
    <rect width="100%" height="100%" fill="url(#oxdots2)"></rect>
  </svg>
  <div class="max-w-[1240px] mx-auto my-0 p-[56px_24px_150px] relative flex flex-wrap justify-between items-end gap-[28px]">
    <div class="flex flex-col gap-[14px] max-w-[640px]">
      <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> / <span class="text-white">Exchange rates</span></nav>
      <h1 class="m-0 text-[56px] leading-[1.05] font-extrabold tracking-[-0.035em]">Today's exchange rates</h1>
      <p class="m-0 text-[18px] leading-[1.6] text-on-deep">Cash buy &amp; sell rates and transfer rates for the currencies our customers use most.</p>
    </div>
    <div class="flex gap-[14px] items-center p-[16px_20px] rounded-[20px] [background:rgba(255,255,255,0.07)] [border:1px_solid_rgba(255,255,255,0.14)]">
      <span class="w-[44px] h-[44px] rounded-[14px] bg-brand grid place-items-center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg></span>
      <span class="flex flex-col gap-[2px]"><span class="text-[13px] text-on-deep-muted">Last updated</span><strong class="text-[17px]">{{stamp}}</strong></span>
    </div>
  </div>
</section>

<section class="max-w-[1240px] m-[-110px_auto_0] p-[0_24px] relative">
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(230px,_1fr))] gap-[16px]">
    <template data-each="featured" data-as="f">
      <div class="bg-white rounded-[22px] p-[22px] [box-shadow:0_24px_50px_-28px_rgba(11,29,70,0.45)] flex flex-col gap-[14px]">
        <div class="flex items-center gap-[12px]">
          <img class="flex-none w-[42px] h-[42px] rounded-[50%] object-cover [box-shadow:0_0_0_1px_#D3DEF4]" src="{{f.flag}}" alt="">
          <span class="flex flex-col"><strong class="text-[16px]">{{f.currency}}</strong><span class="text-[13px] text-muted">{{f.country}}</span></span>
        </div>
        <div class="grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[10px]">
          <span class="flex flex-col gap-[2px] p-[10px_12px] rounded-[12px] bg-page"><span class="text-[12px] text-muted">We buy</span><strong class="text-[17px] tabular-nums">{{f.buy}}</strong></span>
          <span class="flex flex-col gap-[2px] p-[10px_12px] rounded-[12px] bg-page"><span class="text-[12px] text-muted">We sell</span><strong class="text-[17px] tabular-nums">{{f.sell}}</strong></span>
        </div>
      </div>
    </template>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[32px_24px_0] flex flex-wrap gap-[24px] items-start">
  <div class="flex-[999_1_680px] min-w-0 bg-white [border:1px_solid_#D7DDE9] rounded-[28px] overflow-hidden">
    <div class="p-[22px_24px] flex flex-wrap gap-[14px] items-center justify-between [border-bottom:1px_solid_#E3E8F1]">
      <div class="flex flex-col gap-[2px]">
        <h2 class="m-0 text-[20px] font-extrabold">All currencies</h2>
        <span class="text-[13px] text-muted">{{count}} currencies · rates in AED</span>
      </div>
      <div class="flex-[0_1_320px] flex items-center gap-[10px] bg-page rounded-[14px] p-[0_14px] h-[48px]">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555A63" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
        <label class="absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0_0_0_0)]" for="q">Search country or currency</label>
        <input class="flex-[1] min-w-0 border-0 [outline:none] font-inherit text-[15px] bg-transparent text-ink" id="q" value="{{q}}" onChange="{{onQ}}" placeholder="Search country or currency">
      </div>
    </div>
    <div class="[overflow-x:auto]">
      <table class="w-full min-w-[720px] [border-collapse:collapse] text-[15px]">
        <caption class="absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0_0_0_0)]">Exchange rates against the UAE dirham</caption>
        <thead>
          <tr class="text-left bg-[#EEF2F9]">
            <th class="p-[14px_24px] text-[12px] text-muted font-extrabold tracking-[0.1em] uppercase w-[72px]" scope="col">Flag</th>
            <th class="p-[14px_16px] text-[12px] text-muted font-extrabold tracking-[0.1em] uppercase" scope="col">Country</th>
            <th class="p-[14px_16px] text-[12px] text-muted font-extrabold tracking-[0.1em] uppercase" scope="col">Currency</th>
            <th class="p-[14px_16px] text-[12px] text-muted font-extrabold tracking-[0.1em] uppercase text-right" scope="col">We buy</th>
            <th class="p-[14px_16px] text-[12px] text-muted font-extrabold tracking-[0.1em] uppercase text-right" scope="col">We sell</th>
            <th class="p-[14px_24px] text-[12px] text-brand-ink font-extrabold tracking-[0.1em] uppercase text-right" scope="col">Transfer</th>
          </tr>
        </thead>
        <tbody>
          <template data-each="rows" data-as="r">
            <tr class="ox-row [border-top:1px_solid_#E3E8F1]">
              <td class="p-[14px_24px]"><img class="flex-none w-[38px] h-[38px] rounded-[50%] object-cover [box-shadow:0_0_0_1px_#D3DEF4]" src="{{r.flag}}" alt=""></td>
              <td class="p-[14px_16px] font-bold">{{r.country}}</td>
              <td class="p-[14px_16px]"><span class="inline-flex p-[4px_10px] rounded-[8px] bg-page text-[13px] font-bold text-body">{{r.currency}}</span></td>
              <td class="p-[14px_16px] text-right tabular-nums">{{r.buy}}</td>
              <td class="p-[14px_16px] text-right tabular-nums">{{r.sell}}</td>
              <td class="p-[14px_24px] text-right tabular-nums font-extrabold text-brand-ink">{{r.transfer}}</td>
            </tr>
          </template>
        </tbody>
      </table>
      <template data-if="empty">
        <div class="p-[48px_24px] text-center text-muted">No currencies match “{{q}}”.</div>
      </template>
    </div>
    <div class="p-[18px_24px] [border-top:1px_solid_#E3E8F1] bg-[#EEF2F9] flex flex-wrap gap-[8px_24px] text-[13px] text-muted">
      <span>Rates are indicative and subject to change.</span>
      <span>Contact your nearest branch for the latest rates.</span>
      <span>Sample values shown for design.</span>
    </div>
  </div>

  <aside class="flex-[1_1_300px] min-w-0 flex flex-col gap-[18px]">
    <div class="bg-deep text-white rounded-[26px] p-[26px] flex flex-col gap-[14px]">
      <h2 class="m-0 text-[19px] font-extrabold">Reading the table</h2>
      <dl class="m-0 flex flex-col gap-[12px] text-[14px] leading-[1.55]">
        <div><dt class="font-bold text-white">We buy</dt><dd class="m-0 text-on-deep">AED we pay you for 1 unit of foreign cash.</dd></div>
        <div><dt class="font-bold text-white">We sell</dt><dd class="m-0 text-on-deep">AED you pay us for 1 unit of foreign cash.</dd></div>
        <div><dt class="font-bold text-accent">Transfer</dt><dd class="m-0 text-on-deep">Rate applied to remittances sent from our branches.</dd></div>
      </dl>
    </div>
    <div class="bg-white [border:1px_solid_#D7DDE9] rounded-[26px] p-[26px] flex flex-col gap-[14px]">
      <h2 class="m-0 text-[19px] font-extrabold">Lock in today's rate</h2>
      <p class="m-0 text-[15px] leading-[1.6] text-muted">Message the branch on WhatsApp to confirm the rate before you visit.</p>
      <a class="min-h-[50px] rounded-[14px] bg-brand text-white font-bold no-underline flex items-center justify-center" href="https://wa.me/971504131858">WhatsApp us</a>
    </div>
    <a class="bg-brand-soft [border:1px_solid_#D3DEF4] text-deep rounded-[26px] p-[24px_26px] no-underline flex justify-between items-center gap-[12px]" href="branches.html">
      <span class="flex flex-col gap-[4px]"><strong class="text-[17px]">Find your nearest branch</strong><span class="text-[14px] text-body">3 branches across the UAE</span></span>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
    </a>
  </aside>
</section>
<div class="h-[120px]"></div>
<template data-part="Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { q: '' }; }
  renderVals() {
    const F = {BH: '../assets/flags/bh.svg', EG: '../assets/flags/eg.svg', EU: '../assets/flags/eu.svg', GB: '../assets/flags/gb.svg', IN: '../assets/flags/in.svg', KW: '../assets/flags/kw.svg', LK: '../assets/flags/lk.svg', MA: '../assets/flags/ma.svg', OM: '../assets/flags/om.svg', PK: '../assets/flags/pk.svg', QA: '../assets/flags/qa.svg', SA: '../assets/flags/sa.svg', TH: '../assets/flags/th.svg', US: '../assets/flags/us.svg', YE: '../assets/flags/ye.svg', AE: '../assets/flags/ae.svg'};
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
    ].map(([flag, country, currency, buy, sell, transfer]) => ({ flag: F[flag], country, currency, buy, sell, transfer }));
    const q = this.state.q.trim().toLowerCase();
    const rows = D.filter((r) => !q || r.country.toLowerCase().includes(q) || r.currency.toLowerCase().includes(q));
    return { stamp: Oasis.stamp(),
      q: this.state.q, onQ: (e) => this.setState({ q: e.target.value }),
      featured: D.filter((r) => ['USD', 'EUR', 'GBP', 'SAR'].includes(r.currency)),
      rows, count: D.length, empty: rows.length === 0
    };
  }
});
