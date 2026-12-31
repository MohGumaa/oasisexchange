Oasis.define('V3Search', `
<div class="font-inter text-deep bg-page min-h-screen">
<template data-part="V3Header" data-active="none"></template>

<section class="max-w-[880px] mx-auto my-0 p-[72px_32px_40px] flex flex-col gap-[20px]">
  <h1 class="m-0 font-cormorantgaramond font-semibold text-[64px] tracking-[-0.01em]">Search</h1>
  <div class="flex items-center gap-[12px] h-[64px] p-[0_8px_0_20px] rounded-[18px] [border:1.5px_solid_#0B1D46]">
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B1D46" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
    <label class="absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0_0_0_0)]" for="sq">Search</label>
    <input class="flex-[1] min-w-0 border-0 [outline:none] font-inherit text-[18px] bg-transparent" id="sq" value="{{q}}" onChange="{{onQ}}">
    <button class="h-[48px] p-[0_22px] rounded-[12px] border-0 bg-brand text-white font-inherit font-semibold cursor-pointer" type="button">Search</button>
  </div>
  <div class="flex flex-wrap items-center justify-between gap-[12px]">
    <p class="m-0 text-[15px] text-muted" aria-live="polite"><strong class="text-deep">{{count}}</strong> results for “{{q}}”</p>
    <div class="flex gap-[4px] p-[4px] rounded-[12px] bg-surface" role="group" aria-label="Result type">
      <template data-each="tabs" data-as="t">
        <template data-if="t.on">
          <button class="min-h-[40px] p-[0_14px] rounded-[9px] border-0 bg-white text-deep font-inherit font-semibold text-[14px] cursor-pointer [box-shadow:0_1px_2px_rgba(10,15,28,0.08)]" type="button" onClick="{{t.pick}}" aria-pressed="true">{{t.label}}</button>
        </template>
        <template data-if="t.off">
          <button class="min-h-[40px] p-[0_14px] rounded-[9px] border-0 bg-transparent text-muted font-inherit font-medium text-[14px] cursor-pointer" type="button" onClick="{{t.pick}}" aria-pressed="false">{{t.label}}</button>
        </template>
      </template>
    </div>
  </div>
</section>

<section class="max-w-[880px] mx-auto my-0 p-[0_32px_120px] flex flex-col gap-[10px]">
  <template data-each="results" data-as="r">
    <a class="v3res [border:1px_solid_#D7DDE9] rounded-[18px] p-[20px_22px] no-underline text-deep flex gap-[16px] items-start [transition:border-color_.2s]" href="{{r.href}}">
      <span class="flex-none p-[5px_10px] rounded-[8px] bg-brand-soft text-brand text-[12px] font-semibold">{{r.type}}</span>
      <span class="flex-[1] flex flex-col gap-[6px] min-w-0"><strong class="font-intertight text-[19px] tracking-[-0.02em]">{{r.title}}</strong><span class="text-[15px] leading-[1.6] text-muted">{{r.ex}}</span></span>
      <svg class="flex-none mt-[4px]" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555A63" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"></path></svg>
    </a>
  </template>
  <template data-if="empty">
    <div class="p-[56px_24px] rounded-[20px] bg-surface text-center flex flex-col items-center gap-[12px]">
      <strong class="font-intertight text-[22px]">No results</strong>
      <span class="text-[15px] text-muted">Try another word, or a currency code like “INR”.</span>
      <a class="min-h-[48px] p-[0_20px] rounded-[12px] bg-deep text-white font-semibold no-underline inline-flex items-center" href="rates.html">Browse rates</a>
    </div>
  </template>
</section>

<template data-part="V3Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { q: 'India', tab: 'all' }; }
  renderVals() {
    const A = [
      { kind: 'pages', type: 'Rate', title: 'Indian Rupee (INR) — today’s rate', ex: 'Cash buy, cash sell and transfer rates for INR.', href: 'rates.html', tags: 'india inr rate rupee' },
      { kind: 'pages', type: 'Service', title: 'Send money to India from the UAE', ex: 'Instant transfers with cash pick-up or bank deposit across India.', href: 'index.html', tags: 'india send transfer remittance' },
      { kind: 'pages', type: 'FAQ', title: 'What verification do I need to send money?', ex: 'A valid Emirates ID or passport keeps every transfer to India and beyond secure.', href: 'index.html', tags: 'india verification id transfer send' },
      { kind: 'pages', type: 'Page', title: 'Services', ex: 'Cash pick-up, bank transfers and currency exchange.', href: 'services.html', tags: 'services send money transfer remittance currency exchange' },
      { kind: 'pages', type: 'Page', title: 'News and guides', ex: 'Branch updates and advice on sending money.', href: 'news.html', tags: 'news guides tips safety scams blog' },
      { kind: 'pages', type: 'Page', title: 'Careers', ex: 'Open jobs at our branches and head office.', href: 'careers.html', tags: 'careers jobs work vacancies apply cv' },
      { kind: 'branches', type: 'Branch', title: 'Baniyas Branch, Abu Dhabi', ex: 'Open Sat–Thu 8:30 AM – 10:30 PM.', href: 'branches.html', tags: 'india abu dhabi baniyas branch transfer' },
      { kind: 'branches', type: 'Branch', title: 'Al Ain Branch', ex: 'Open Sat–Thu 9:00 AM – 10:30 PM.', href: 'branches.html', tags: 'india al ain branch transfer' },
      { kind: 'branches', type: 'Branch', title: 'Downtown Dubai Branch', ex: 'Open Sat–Thu 9:00 AM – 10:30 PM.', href: 'branches.html', tags: 'india dubai downtown branch transfer' }
    ];
    const q = this.state.q.trim().toLowerCase();
    const tab = this.state.tab;
    const words = q.split(/\s+/).filter(Boolean);
    const results = A.filter((r) => (tab === 'all' || r.kind === tab) && words.every((w) => (r.tags + ' ' + r.title.toLowerCase()).includes(w)));
    return {
      q: this.state.q, onQ: (e) => this.setState({ q: e.target.value }),
      results, count: results.length, empty: results.length === 0,
      tabs: [['all', 'All'], ['pages', 'Pages & rates'], ['branches', 'Branches']].map(([k, label]) => ({ label, on: k === tab, off: k !== tab, pick: () => this.setState({ tab: k }) }))
    };
  }
});
