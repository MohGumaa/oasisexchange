Oasis.define('V2Search', `
<div class="font-manrope text-ink bg-page min-h-screen">
<template data-part="V2Header" data-active="none"></template>

<section class="bg-deep text-white">
  <div class="max-w-[920px] mx-auto my-0 p-[72px_32px_80px] flex flex-col gap-[24px] items-center text-center">
    <h1 class="m-0 font-fraunces font-normal text-[60px] tracking-[-0.03em]">How can we <span class="italic text-accent-soft">help?</span></h1>
    <div class="w-full flex items-center gap-[12px] bg-white rounded-[999px] p-[0_8px_0_26px] h-[72px]">
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5F5A4E" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
      <label class="absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0_0_0_0)]" for="sq">Search</label>
      <input class="flex-[1] min-w-0 border-0 [outline:none] font-inherit text-[19px] text-ink bg-transparent" id="sq" value="{{q}}" onChange="{{onQ}}">
      <button class="h-[56px] p-[0_28px] rounded-[999px] border-0 bg-accent text-deep font-inherit font-extrabold cursor-pointer" type="button">Search</button>
    </div>
    <div class="flex flex-wrap gap-[8px] justify-center items-center text-[14px] text-on-deep-muted">Popular
      <template data-each="popular" data-as="p">
        <button class="min-h-[38px] p-[0_16px] rounded-[999px] [border:1px_solid_rgba(255,255,255,0.22)] bg-transparent text-white font-inherit text-[14px] cursor-pointer" type="button" onClick="{{p.pick}}">{{p.label}}</button>
      </template>
    </div>
  </div>
</section>

<section class="max-w-[920px] mx-auto my-0 p-[56px_32px_128px] flex flex-col gap-[8px]">
  <div class="flex flex-wrap justify-between items-center gap-[16px] pb-[18px] [border-bottom:1px_solid_#DCD3C1]">
    <p class="m-0 text-[16px] text-muted" aria-live="polite"><strong class="text-ink">{{count}} results</strong> for “{{q}}”</p>
    <div class="flex gap-[18px]" role="group" aria-label="Result type">
      <template data-each="tabs" data-as="t">
        <template data-if="t.on">
          <button class="min-h-[44px] p-0 border-0 bg-transparent text-ink font-inherit font-extrabold cursor-pointer" style="border-bottom: 2px solid #C8A866" type="button" onClick="{{t.pick}}" aria-pressed="true">{{t.label}}</button>
        </template>
        <template data-if="t.off">
          <button class="min-h-[44px] p-0 border-0 bg-transparent text-muted font-inherit font-semibold cursor-pointer" style="border-bottom: 2px solid transparent" type="button" onClick="{{t.pick}}" aria-pressed="false">{{t.label}}</button>
        </template>
      </template>
    </div>
  </div>
  <template data-each="results" data-as="r">
    <a class="v2res flex gap-[24px] p-[28px_0] [border-bottom:1px_solid_#DCD3C1] no-underline text-ink" href="{{r.href}}">
      <span class="flex-none w-[90px] text-[12px] font-extrabold tracking-[0.16em] uppercase text-label pt-[6px]">{{r.type}}</span>
      <span class="flex flex-col gap-[8px] min-w-0">
        <strong class="font-fraunces font-medium text-[24px] leading-[1.3]">{{r.title}}</strong>
        <span class="text-[15px] leading-[1.65] text-muted">{{r.ex}}</span>
      </span>
    </a>
  </template>
  <template data-if="empty">
    <div class="p-[64px_0] flex flex-col items-center gap-[14px] text-center">
      <strong class="font-fraunces font-normal text-[32px]">Nothing found</strong>
      <span class="text-[15px] text-muted">Try another word or a currency code like “INR”.</span>
      <a class="min-h-[52px] p-[0_26px] rounded-[999px] bg-brand text-white font-extrabold no-underline inline-flex items-center" href="rates.html">Browse exchange rates</a>
    </div>
  </template>
</section>

<template data-part="V2Footer"></template>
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
      { kind: 'branches', type: 'Branch', title: 'Baniyas Branch, Abu Dhabi', ex: 'Send to India and 12+ destinations. Open Sat–Thu 8:30 AM – 10:30 PM.', href: 'branches.html', tags: 'india abu dhabi baniyas branch transfer' },
      { kind: 'branches', type: 'Branch', title: 'Al Ain Branch', ex: 'Walk-in transfers and currency exchange. Open Sat–Thu 9:00 AM – 10:30 PM.', href: 'branches.html', tags: 'india al ain branch transfer' },
      { kind: 'branches', type: 'Branch', title: 'Downtown Dubai Branch', ex: 'Transfers and currency exchange in the heart of Dubai. Open Sat–Thu 9:00 AM – 10:30 PM.', href: 'branches.html', tags: 'india dubai downtown branch transfer' }
    ];
    const q = this.state.q.trim().toLowerCase();
    const tab = this.state.tab;
    const words = q.split(/\s+/).filter(Boolean);
    const results = A.filter((r) => (tab === 'all' || r.kind === tab) && words.every((w) => (r.tags + ' ' + r.title.toLowerCase()).includes(w)));
    return {
      q: this.state.q, onQ: (e) => this.setState({ q: e.target.value }),
      results, count: results.length, empty: results.length === 0,
      tabs: [['all', 'All'], ['pages', 'Pages & rates'], ['branches', 'Branches']].map(([k, label]) => ({ label, on: k === tab, off: k !== tab, pick: () => this.setState({ tab: k }) })),
      popular: ['India', 'Pakistan', 'Branch', 'Transfer'].map((label) => ({ label, pick: () => this.setState({ q: label }) }))
    };
  }
});
