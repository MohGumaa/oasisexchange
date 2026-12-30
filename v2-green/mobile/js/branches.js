Oasis.define('M2Branches', `
<div class="w-[390px] font-manrope text-ink bg-page">
<template data-part="M2Header"></template>

<section class="bg-deep text-white p-[40px_20px_28px] flex flex-col gap-[16px]">
  <h1 class="m-0 font-fraunces font-normal text-[42px] leading-[1.02] tracking-[-0.025em]">Find your <span class="italic text-accent-soft">nearest Oasis</span></h1>
  <p class="m-0 text-[15px] leading-[1.6] text-on-deep">Three branches with personal service and step-free access.</p>
  <div class="m2scroll flex gap-[8px] [overflow-x:auto] m-[6px_-20px_0] p-[0_20px]" role="group" aria-label="Choose a branch">
    <template data-each="tabs" data-as="t">
      <template data-if="t.on">
        <button class="flex-none min-h-[44px] p-[0_18px] rounded-[999px] [border:1px_solid_#C8A866] bg-accent text-deep font-inherit font-extrabold text-[14px]" type="button" onClick="{{t.pick}}" aria-pressed="true">{{t.label}}</button>
      </template>
      <template data-if="t.off">
        <button class="flex-none min-h-[44px] p-[0_18px] rounded-[999px] [border:1px_solid_rgba(255,255,255,0.22)] bg-transparent text-white font-inherit font-semibold text-[14px]" type="button" onClick="{{t.pick}}" aria-pressed="false">{{t.label}}</button>
      </template>
    </template>
  </div>
</section>

<section class="p-[24px_16px_48px] flex flex-col gap-[24px]">
  <template data-each="branches" data-as="b">
    <article class="bg-white rounded-[26px] overflow-hidden">
      <div class="h-[260px] relative overflow-hidden bg-line-soft">
        <img class="absolute inset-0 w-full h-full object-cover" src="{{b.img}}" alt="{{b.name}}">
        <div class="absolute inset-0 [background:linear-gradient(180deg,_rgba(18,38,27,0)_45%,_rgba(18,38,27,0.85)_100%)]" aria-hidden="true"></div>
        <div class="absolute left-[20px] bottom-[18px] text-white flex flex-col gap-[4px]">
          <span class="text-[11px] font-extrabold tracking-[0.2em] uppercase text-accent-soft">{{b.city}}</span>
          <h2 class="m-0 font-fraunces font-normal text-[30px]">{{b.name}}</h2>
        </div>
        <span class="absolute right-[14px] top-[14px] inline-flex items-center gap-[6px] p-[6px_12px] rounded-[999px] [background:rgba(247,244,238,0.94)] text-[#166534] text-[11px] font-extrabold"><span class="w-[6px] h-[6px] rounded-[50%] bg-[#16A34A]"></span>Open today</span>
      </div>
      <div class="p-[20px] flex flex-col gap-[16px]">
        <p class="m-0 text-[14px] leading-[1.6] text-body flex gap-[8px]"><svg class="flex-none mt-[3px]" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7E4F25" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>{{b.address}}</p>
        <dl class="m-0 grid [grid-template-columns:74px_1fr] gap-[8px_12px] text-[14px] leading-[1.5] p-[14px_0] [border-top:1px_solid_#EEE9DF] [border-bottom:1px_solid_#EEE9DF]">
          <dt class="text-muted">Sat – Thu</dt><dd class="m-0 font-bold">{{b.week}}</dd>
          <dt class="text-muted">Friday</dt><dd class="m-0 font-bold whitespace-pre-line">{{b.fri}}</dd>
          <dt class="text-muted">Phone</dt><dd class="m-0 flex flex-col"><a class="font-bold no-underline" href="{{b.tel1}}">{{b.phone1}}</a><a class="font-bold no-underline" href="{{b.tel2}}">{{b.phone2}}</a></dd>
        </dl>
        <div class="grid [grid-template-columns:repeat(3,_minmax(0,_1fr))] gap-[8px]">
          <a class="min-h-[56px] rounded-[16px] bg-brand text-white no-underline flex flex-col items-center justify-center gap-[2px] text-[12px] font-extrabold" href="#"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E6CF9C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-8-8 18-2-8z"></path></svg>Directions</a>
          <a class="min-h-[56px] rounded-[16px] bg-page text-ink no-underline flex flex-col items-center justify-center gap-[2px] text-[12px] font-extrabold" href="{{b.tel2}}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5E2C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"></path></svg>Call</a>
          <a class="min-h-[56px] rounded-[16px] bg-page text-ink no-underline flex flex-col items-center justify-center gap-[2px] text-[12px] font-extrabold" href="https://wa.me/971504131858"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5E2C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg>WhatsApp</a>
        </div>
      </div>
    </article>
  </template>
</section>

<template data-part="M2Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { tab: 'all' }; }
  renderVals() {
    const B = [
      { key: 'baniyas', city: 'Abu Dhabi', name: 'Baniyas Branch', img: '../../assets/img/store-green.jpg', address: '[Building, street], Baniyas, Abu Dhabi, UAE', week: '8:30 AM – 10:30 PM', fri: '9:00 AM – 12:00 PM\n4:30 PM – 10:00 PM', phone1: '+971 2 585 8778', tel1: 'tel:+97125858778', phone2: '+971 2 585 8444', tel2: 'tel:+97125858444' },
      { key: 'alain', city: 'Al Ain', name: 'Al Ain Branch', img: '../../assets/img/reception.jpg', address: '[Building, street], Al Ain, UAE', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 8:30 PM', phone1: '+971 3 781 7773', tel1: 'tel:+97137817773', phone2: '+971 3 781 7751', tel2: 'tel:+97137817751' },
      { key: 'b3', city: 'Dubai', name: 'Downtown Dubai Branch', img: '../../assets/img/floor.jpg', address: '[Building, street], Downtown Dubai, Dubai, UAE', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 10:00 PM', phone1: '+971 50 413 1858', tel1: 'tel:+971504131858', phone2: 'Call or WhatsApp', tel2: 'tel:+971504131858' }
    ];
    const tab = this.state.tab;
    const tabs = [['all', 'All']].concat(B.map((b) => [b.key, b.name]))
      .map(([k, label]) => ({ label, on: k === tab, off: k !== tab, pick: () => this.setState({ tab: k }) }));
    return { tabs, branches: B.filter((b) => tab === 'all' || b.key === tab) };
  }
});
