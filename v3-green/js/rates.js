Oasis.define('V3Rates', `
<div class="font-inter text-deep bg-page min-h-screen">
<template data-part="V3Header" data-active="rates"></template>

<section class="max-w-[1280px] mx-auto my-0 p-[56px_32px_0] flex flex-col gap-[28px]">
  <div class="flex flex-wrap justify-between items-end gap-[20px]">
    <div class="flex flex-col gap-[12px]">
      <nav class="text-[14px] text-muted" aria-label="Breadcrumb"><a class="text-muted no-underline" href="index.html">Home</a> / <span class="text-deep">Rates</span></nav>
      <h1 class="m-0 font-cormorantgaramond font-semibold text-[76px] leading-[0.96] tracking-[-0.015em]">Exchange rates</h1>
      <p class="m-0 text-[17px] text-muted">Cash and transfer rates against the UAE dirham.</p>
    </div>
    <span class="inline-flex items-center gap-[10px] h-[48px] p-[0_16px] rounded-[14px] [border:1px_solid_#E6DCC8] text-[14px] text-muted"><span class="w-[8px] h-[8px] rounded-[50%] bg-[#16A34A] [box-shadow:0_0_0_4px_#DCFCE7]"></span>Last updated <strong class="text-deep font-semibold">{{stamp}}</strong></span>
  </div>
  <img class="block w-full [aspect-ratio:1919_/_528] object-cover rounded-[28px] bg-surface" src="../assets/img/wide-green.jpg" alt="Inside an Oasis Exchange branch">
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[32px_32px_0]">
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(260px,_1fr))] gap-[16px]">
    <template data-each="featured" data-as="f">
      <div class="[border:1px_solid_#E6DCC8] rounded-[22px] p-[22px] flex items-center gap-[16px]">
        <img class="flex-none w-[52px] h-[39px] rounded-[7px] object-cover [box-shadow:0_0_0_1px_#E6DCC8]" src="{{f.img}}" alt="" width="52" height="39">
        <span class="flex-[1] flex flex-col"><strong class="font-intertight text-[18px] tracking-[-0.02em]">{{f.currency}}</strong><span class="text-[13px] text-muted">{{f.country}}</span></span>
        <span class="flex flex-col items-end gap-[2px] text-[12px] text-muted">Buy · Sell<strong class="font-intertight text-[18px] text-deep tracking-[-0.02em]">{{f.buy}} · {{f.sell}}</strong></span>
      </div>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[32px_32px_0]">
  <div class="[border:1px_solid_#E6DCC8] rounded-[28px] overflow-hidden">
    <div class="p-[18px_20px] flex flex-wrap gap-[12px] items-center justify-between [border-bottom:1px_solid_#E6DCC8]">
      <div class="flex flex-wrap gap-[4px] p-[4px] rounded-[14px] bg-surface" role="group" aria-label="Region">
        <template data-each="regions" data-as="r">
          <template data-if="r.on">
            <button class="min-h-[40px] p-[0_16px] rounded-[10px] border-0 bg-white text-deep font-inherit font-semibold text-[14px] cursor-pointer [box-shadow:0_1px_2px_rgba(10,15,28,0.08)]" type="button" onClick="{{r.pick}}" aria-pressed="true">{{r.label}}</button>
          </template>
          <template data-if="r.off">
            <button class="min-h-[40px] p-[0_16px] rounded-[10px] border-0 bg-transparent text-muted font-inherit font-medium text-[14px] cursor-pointer" type="button" onClick="{{r.pick}}" aria-pressed="false">{{r.label}}</button>
          </template>
        </template>
      </div>
      <div class="flex-[0_1_320px] flex items-center gap-[10px] h-[48px] p-[0_14px] rounded-[12px] [border:1px_solid_#E6DCC8]">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5F594D" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
        <label class="absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0_0_0_0)]" for="q">Search country or currency</label>
        <input class="flex-[1] min-w-0 border-0 [outline:none] font-inherit text-[15px] bg-transparent" id="q" value="{{q}}" onChange="{{onQ}}" placeholder="Search country or currency">
      </div>
    </div>
    <div class="[overflow-x:auto]">
      <table class="w-full min-w-[760px] [border-collapse:collapse] text-[15px]">
        <caption class="absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0_0_0_0)]">Exchange rates against the UAE dirham</caption>
        <thead>
          <tr class="text-left">
            <th class="p-[14px_24px] text-[12px] font-semibold text-muted w-[64px]" scope="col">Flag</th>
            <th class="p-[14px_16px] text-[12px] font-semibold text-muted" scope="col">Country</th>
            <th class="p-[14px_16px] text-[12px] font-semibold text-muted" scope="col">Currency</th>
            <th class="p-[14px_16px] text-[12px] font-semibold text-muted text-right" scope="col">We buy</th>
            <th class="p-[14px_16px] text-[12px] font-semibold text-muted text-right" scope="col">We sell</th>
            <th class="p-[14px_24px] text-[12px] font-semibold text-brand text-right" scope="col">Transfer · 1 AED =</th>
          </tr>
        </thead>
        <tbody>
          <template data-each="rows" data-as="r">
            <tr class="v3row [border-top:1px_solid_#EFE7D8]">
              <td class="p-[14px_24px]"><img class="block w-[36px] h-[27px] rounded-[5px] object-cover [box-shadow:0_0_0_1px_#E6DCC8]" src="{{r.img}}" alt="{{r.country}} flag" width="36" height="27"></td>
              <td class="p-[14px_16px] font-semibold">{{r.country}}</td>
              <td class="p-[14px_16px]"><span class="inline-flex p-[4px_9px] rounded-[8px] bg-surface text-[13px] font-semibold text-body">{{r.currency}}</span></td>
              <td class="p-[14px_16px] text-right font-intertight font-semibold tabular-nums">{{r.buy}}</td>
              <td class="p-[14px_16px] text-right font-intertight font-semibold tabular-nums">{{r.sell}}</td>
              <td class="p-[14px_24px] text-right font-intertight font-bold tabular-nums text-brand">{{r.transfer}}</td>
            </tr>
          </template>
        </tbody>
      </table>
      <template data-if="empty">
        <div class="p-[48px_24px] text-center text-muted">No currencies match your search.</div>
      </template>
    </div>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[32px_32px_120px]">
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(240px,_1fr))] gap-[16px]">
    <div class="p-[22px] rounded-[20px] bg-surface flex flex-col gap-[6px]"><strong class="font-intertight text-[16px]">We buy</strong><span class="text-[14px] leading-[1.6] text-muted">AED we pay you for 1 unit of foreign cash.</span></div>
    <div class="p-[22px] rounded-[20px] bg-surface flex flex-col gap-[6px]"><strong class="font-intertight text-[16px]">We sell</strong><span class="text-[14px] leading-[1.6] text-muted">AED you pay us for 1 unit of foreign cash.</span></div>
    <div class="p-[22px] rounded-[20px] bg-surface flex flex-col gap-[6px]"><strong class="font-intertight text-[16px] text-brand">Transfer</strong><span class="text-[14px] leading-[1.6] text-muted">Rate applied to remittances sent from our branches.</span></div>
    <a class="p-[22px] rounded-[20px] bg-deep text-white no-underline flex flex-col justify-between gap-[6px]" href="https://wa.me/971504131858"><strong class="font-intertight text-[16px]">Confirm before you visit</strong><span class="text-[14px] text-[#BFCBBD]">WhatsApp +971 50 413 1858 →</span></a>
  </div>
  <p class="m-[20px_0_0] text-[13px] text-muted">Rates are indicative and subject to change. Contact your nearest branch for the latest rates.</p>
</section>

<template data-part="V3Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { q: '', region: 'all' }; }
  renderVals() {
    const F = { US: '../assets/flags/us.svg', EU: '../assets/flags/eu.svg', GB: '../assets/flags/gb.svg', IN: '../assets/flags/in.svg', PK: '../assets/flags/pk.svg', EG: '../assets/flags/eg.svg', SA: '../assets/flags/sa.svg', OM: '../assets/flags/om.svg', QA: '../assets/flags/qa.svg', KW: '../assets/flags/kw.svg', BH: '../assets/flags/bh.svg', YE: '../assets/flags/ye.svg', LK: '../assets/flags/lk.svg', MA: '../assets/flags/ma.svg', TH: '../assets/flags/th.svg' };
    const now = new Date();
    const stamp = now.toLocaleDateString('en-GB', { timeZone: 'Asia/Dubai', day: '2-digit', month: 'short', year: 'numeric' }) + ' · ' + now.toLocaleTimeString('en-US', { timeZone: 'Asia/Dubai', hour: 'numeric', minute: '2-digit' }) + ' GST';
    const D = [
      ['US', 'United States', 'USD', '3.6550', '3.6800', '3.6725', 'west'],
      ['EU', 'European Union', 'EUR', '3.9400', '4.0300', '3.9850', 'west'],
      ['GB', 'United Kingdom', 'GBP', '4.6200', '4.7600', '4.6900', 'west'],
      ['SA', 'Saudi Arabia', 'SAR', '0.9700', '0.9850', '1.0210', 'gcc'],
      ['OM', 'Oman', 'OMR', '9.4500', '9.6000', '0.1048', 'gcc'],
      ['QA', 'Qatar', 'QAR', '0.9950', '1.0150', '0.9912', 'gcc'],
      ['KW', 'Kuwait', 'KWD', '11.8500', '12.0500', '0.0836', 'gcc'],
      ['BH', 'Bahrain', 'BHD', '9.6500', '9.8000', '0.1026', 'gcc'],
      ['YE', 'Yemen', 'YER', '0.0140', '0.0155', '68.10', 'gcc'],
      ['IN', 'India', 'INR', '0.0410', '0.0430', '23.95', 'asia'],
      ['PK', 'Pakistan', 'PKR', '0.0128', '0.0136', '76.40', 'asia'],
      ['LK', 'Sri Lanka', 'LKR', '0.0118', '0.0126', '81.70', 'asia'],
      ['TH', 'Thailand', 'THB', '0.1080', '0.1150', '8.85', 'asia'],
      ['EG', 'Egypt', 'EGP', '0.0740', '0.0780', '13.20', 'africa'],
      ['MA', 'Morocco', 'MAD', '0.3850', '0.4050', '2.52', 'africa']
    ].map(([flag, country, currency, buy, sell, transfer, region]) => ({ flag, img: F[flag], country, currency, buy, sell, transfer, region }));
    const q = this.state.q.trim().toLowerCase();
    const reg = this.state.region;
    const rows = D.filter((r) => (reg === 'all' || r.region === reg) && (!q || r.country.toLowerCase().includes(q) || r.currency.toLowerCase().includes(q)));
    return {
      stamp,
      q: this.state.q, onQ: (e) => this.setState({ q: e.target.value }),
      featured: ['USD', 'SAR', 'INR'].map((c) => D.find((r) => r.currency === c)),
      regions: [['all', 'All'], ['gcc', 'GCC & Yemen'], ['asia', 'Asia'], ['west', 'US & Europe'], ['africa', 'Africa']].map(([k, label]) => ({ label, on: k === reg, off: k !== reg, pick: () => this.setState({ region: k }) })),
      rows, empty: rows.length === 0
    };
  }
});
