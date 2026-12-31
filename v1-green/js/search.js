Oasis.define('Search', `
<div class="font-body text-ink bg-page min-h-screen">
<template data-part="Header" data-active="none"></template>

<section class="bg-deep text-white relative overflow-hidden">
  <svg class="absolute inset-0" aria-hidden="true" width="100%" height="100%">
    <defs><pattern id="oxdots6" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="rgba(255,255,255,0.09)"></circle></pattern></defs>
    <rect width="100%" height="100%" fill="url(#oxdots6)"></rect>
  </svg>
  <div class="max-w-[900px] mx-auto my-0 p-[60px_24px] flex flex-col gap-[20px] relative">
    <h1 class="m-0 text-[44px] font-extrabold tracking-[-0.03em] text-center">Search Oasis Exchange</h1>
    <div class="flex items-center gap-[12px] bg-white rounded-[20px] p-[0_8px_0_20px] h-[68px] [box-shadow:0_24px_50px_-24px_rgba(0,0,0,0.5)]">
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5F594D" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
      <label class="absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0_0_0_0)]" for="sq">Search</label>
      <input class="flex-[1] min-w-0 border-0 [outline:none] font-inherit text-[18px] text-ink bg-transparent" id="sq" value="{{q}}" onChange="{{onQ}}">
      <button class="h-[52px] p-[0_24px] rounded-[14px] border-0 bg-brand text-white font-inherit font-bold cursor-pointer" type="button">Search</button>
    </div>
    <div class="flex flex-wrap gap-[8px] text-[14px] text-on-deep-muted items-center justify-center">
      Popular:
      <template data-each="popular" data-as="p">
        <button class="min-h-[36px] p-[0_14px] rounded-[999px] [border:1px_solid_rgba(255,255,255,0.2)] [background:rgba(255,255,255,0.05)] text-[#E3EBE0] font-inherit text-[14px] cursor-pointer" type="button" onClick="{{p.pick}}">{{p.label}}</button>
      </template>
    </div>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[48px_24px_120px] flex flex-wrap gap-[32px] items-start">
  <div class="flex-[999_1_600px] min-w-0 flex flex-col gap-[16px]">
    <div class="flex flex-wrap justify-between items-center gap-[12px] pb-[6px]">
      <p class="m-0 text-[16px] text-muted" aria-live="polite"><strong class="text-ink">{{count}} results</strong> for “{{q}}”</p>
      <div class="flex flex-wrap gap-[4px] p-[4px] bg-white [border:1px_solid_#E6DCC8] rounded-[14px]" role="group" aria-label="Result type">
        <template data-each="tabs" data-as="t">
          <template data-if="t.on">
            <button class="min-h-[40px] p-[0_14px] rounded-[10px] border-0 bg-deep text-white font-inherit font-bold text-[14px] cursor-pointer" type="button" onClick="{{t.pick}}" aria-pressed="true">{{t.label}}</button>
          </template>
          <template data-if="t.off">
            <button class="min-h-[40px] p-[0_14px] rounded-[10px] border-0 bg-transparent text-body font-inherit font-semibold text-[14px] cursor-pointer" type="button" onClick="{{t.pick}}" aria-pressed="false">{{t.label}}</button>
          </template>
        </template>
      </div>
    </div>
    <template data-each="results" data-as="r">
      <a class="bg-white [border:1px_solid_#E6DCC8] rounded-[22px] p-[22px_24px] no-underline text-ink flex gap-[18px] items-start" href="{{r.href}}">
        <span class="flex-none w-[50px] h-[50px] rounded-[16px] bg-brand-soft text-brand-ink grid place-items-center font-extrabold text-[12px]">{{r.icon}}</span>
        <span class="flex flex-col gap-[6px] min-w-0">
          <span class="text-[12px] font-extrabold text-brand-ink tracking-[0.1em] uppercase">{{r.type}}</span>
          <strong class="text-[19px] leading-[1.35]">{{r.title}}</strong>
          <span class="text-[15px] leading-[1.6] text-muted">{{r.ex}}</span>
          <span class="text-[13px] text-[#0A7A2F]">oasisexchange.ae{{r.path}}</span>
        </span>
      </a>
    </template>
    <template data-if="empty">
      <div class="bg-white [border:1.5px_dashed_#D6CBB4] rounded-[22px] p-[52px_24px] flex flex-col items-center gap-[12px] text-center">
        <span class="w-[56px] h-[56px] rounded-[50%] bg-brand-soft text-brand-ink grid place-items-center"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg></span>
        <strong class="text-[20px]">No results found</strong>
        <span class="text-[15px] text-muted max-w-[420px]">Try another word, a currency code like “INR”, or browse rates and branches.</span>
        <div class="flex gap-[10px] pt-[6px]">
          <a class="min-h-[46px] p-[0_18px] rounded-[12px] bg-brand text-white font-bold no-underline inline-flex items-center" href="rates.html">Exchange rates</a>
          <a class="min-h-[46px] p-[0_18px] rounded-[12px] [border:1.5px_solid_#E6DCC8] text-ink font-bold no-underline inline-flex items-center" href="branches.html">Branches</a>
        </div>
      </div>
    </template>
  </div>
  <aside class="flex-[1_1_280px] min-w-0 flex flex-col gap-[18px]">
    <div class="bg-white [border:1px_solid_#E6DCC8] rounded-[24px] p-[24px] flex flex-col gap-[12px]">
      <h2 class="m-0 text-[17px] font-extrabold">Quick links</h2>
      <a class="no-underline font-semibold" href="rates.html">Today's exchange rates</a>
      <a class="no-underline font-semibold" href="branches.html">Branch locations &amp; hours</a>
      <a class="no-underline font-semibold" href="contact.html">Make a complaint</a>
      <a class="no-underline font-semibold" href="legal.html">Privacy policy</a>
    </div>
    <div class="bg-deep text-white rounded-[24px] p-[24px] flex flex-col gap-[12px]">
      <h2 class="m-0 text-[17px] font-extrabold">Can't find it?</h2>
      <p class="m-0 text-[14px] leading-[1.6] text-on-deep">Our team replies quickly on WhatsApp.</p>
      <a class="min-h-[48px] rounded-[14px] bg-brand text-white font-bold no-underline flex items-center justify-center" href="https://wa.me/971504131858">Chat with us</a>
    </div>
  </aside>
</section>

<template data-part="Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { q: 'India', tab: 'all' }; }
  renderVals() {
    const A = [
      { kind: 'pages', type: 'Exchange rate', icon: 'INR', title: 'Indian Rupee (INR) — today’s rate', ex: 'Cash buy, cash sell and transfer rates for INR.', path: '/currency-exchange-rates', href: 'rates.html', tags: 'india inr rate rupee' },
      { kind: 'pages', type: 'Page', icon: 'PAGE', title: 'Send money to India from the UAE', ex: 'Instant transfers with cash pick-up or bank deposit across India.', path: '/', href: 'index.html', tags: 'india send transfer remittance' },
      { kind: 'pages', type: 'FAQ', icon: 'FAQ', title: 'What verification do I need to send money?', ex: 'A valid Emirates ID or passport keeps every transfer to India and beyond secure.', path: '/#faq', href: 'index.html', tags: 'india verification id transfer send' },
      { kind: 'pages', type: 'Page', icon: 'PAGE', title: 'Services', ex: 'Cash pick-up, bank transfers and currency exchange.', path: '/services', href: 'services.html', tags: 'services send money transfer remittance currency exchange' },
      { kind: 'pages', type: 'Page', icon: 'PAGE', title: 'News and guides', ex: 'Branch updates and advice on sending money.', path: '/news', href: 'news.html', tags: 'news guides tips safety scams blog' },
      { kind: 'pages', type: 'Page', icon: 'PAGE', title: 'Careers', ex: 'Open jobs at our branches and head office.', path: '/careers', href: 'careers.html', tags: 'careers jobs work vacancies apply cv' },
      { kind: 'branches', type: 'Branch', icon: 'AUH', title: 'Baniyas Branch, Abu Dhabi', ex: 'Send to India and 12+ destinations. Open Sat–Thu 8:30 AM – 10:30 PM.', path: '/branches/baniyas', href: 'branches.html', tags: 'india abu dhabi baniyas branch transfer' },
      { kind: 'branches', type: 'Branch', icon: 'AAN', title: 'Al Ain Branch', ex: 'Walk-in transfers and currency exchange. Open Sat–Thu 9:00 AM – 10:30 PM.', path: '/branches/al-ain', href: 'branches.html', tags: 'india al ain branch transfer' },
      { kind: 'branches', type: 'Branch', icon: 'DXB', title: 'Downtown Dubai Branch', ex: 'Transfers and currency exchange in the heart of Dubai. Open Sat–Thu 9:00 AM – 10:30 PM.', path: '/branches/downtown-dubai', href: 'branches.html', tags: 'india dubai downtown branch transfer' }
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
