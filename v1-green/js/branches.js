Oasis.define('Branches', `
<div class="font-body text-ink bg-page min-h-screen">
<template data-part="Header" data-active="branches"></template>

<section class="bg-deep text-white relative overflow-hidden">
  <svg class="absolute inset-0" aria-hidden="true" width="100%" height="100%">
    <defs><pattern id="oxdots3" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="rgba(255,255,255,0.09)"></circle></pattern></defs>
    <rect width="100%" height="100%" fill="url(#oxdots3)"></rect>
  </svg>
  <div class="max-w-[1240px] mx-auto my-0 p-[56px_24px_64px] relative flex flex-wrap justify-between items-end gap-[28px]">
    <div class="flex flex-col gap-[14px] max-w-[640px]">
      <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> / <span class="text-white">Branches</span></nav>
      <h1 class="m-0 text-[56px] leading-[1.05] font-extrabold tracking-[-0.035em]">Find your nearest Oasis</h1>
      <p class="m-0 text-[18px] leading-[1.6] text-on-deep">Three branches for transfers and currency exchange, each with step-free access and priority help for People of Determination.</p>
    </div>
    <div class="flex flex-wrap gap-[4px] p-[5px] [background:rgba(255,255,255,0.08)] [border:1px_solid_rgba(255,255,255,0.14)] rounded-[16px]" role="group" aria-label="Filter by branch">
      <template data-each="tabs" data-as="c">
        <template data-if="c.on">
          <button class="min-h-[44px] p-[0_18px] rounded-[12px] border-0 bg-white text-deep font-inherit font-bold cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="true">{{c.label}}</button>
        </template>
        <template data-if="c.off">
          <button class="min-h-[44px] p-[0_18px] rounded-[12px] border-0 bg-transparent text-[#E7EFE2] font-inherit font-semibold cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="false">{{c.label}}</button>
        </template>
      </template>
    </div>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[48px_24px_0] flex flex-col gap-[28px]">
  <template data-each="branches" data-as="b">
    <article class="bg-white [border:1px_solid_#E6DCC8] rounded-[32px] overflow-hidden flex flex-wrap">
      <div class="flex-[1_1_460px] min-w-0 p-[14px] flex flex-col gap-[10px]">
        <div class="[aspect-ratio:16_/_10] rounded-[22px] bg-[#E7EFE2] relative overflow-hidden">
          <img class="absolute inset-0 w-full h-full object-cover" src="{{b.img}}" alt="{{b.name}}">
          <span class="absolute left-[16px] top-[16px] text-[12px] font-bold text-white bg-deep p-[6px_12px] rounded-[999px]">{{b.city}}</span>
        </div>
        <div class="grid [grid-template-columns:repeat(3,_minmax(0,_1fr))] gap-[10px]">
          <img class="block w-full [aspect-ratio:4_/_3] object-cover rounded-[14px] bg-[#EAF1E6]" src="{{b.g1}}" alt="">
          <img class="block w-full [aspect-ratio:4_/_3] object-cover rounded-[14px] bg-[#EAF1E6]" src="{{b.g2}}" alt="">
          <div class="[aspect-ratio:4_/_3] rounded-[14px] bg-[#EAF1E6] grid place-items-center text-brand-ink text-[11px] font-bold">Map</div>
        </div>
      </div>
      <div class="flex-[1.1_1_460px] min-w-0 p-[32px_36px_36px_22px] flex flex-col gap-[24px]">
        <div class="flex flex-col gap-[10px]">
          <div class="flex flex-wrap gap-[8px] items-center">
            <span class="inline-flex items-center gap-[6px] text-[12px] font-bold text-[#0A7A2F] bg-[#E3F6E9] p-[5px_10px] rounded-[999px]"><span class="w-[7px] h-[7px] rounded-[50%] bg-[#0C8E36]"></span>Open today</span>
            <span class="text-[12px] font-bold text-brand-ink bg-brand-soft p-[5px_10px] rounded-[999px]">Accessible</span>
          </div>
          <h2 class="m-0 text-[34px] font-extrabold tracking-[-0.03em]">{{b.name}}</h2>
          <p class="m-0 text-[16px] leading-[1.6] text-muted flex gap-[8px] items-start">
            <svg class="flex-none mt-[3px]" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B6B30" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>{{b.address}}</p>
        </div>
        <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(220px,_1fr))] gap-[16px]">
          <div class="bg-page rounded-[18px] p-[18px] flex flex-col gap-[10px]">
            <h3 class="m-0 text-[12px] font-extrabold text-muted tracking-[0.12em] uppercase">Opening hours</h3>
            <dl class="m-0 grid [grid-template-columns:auto_1fr] gap-[8px_14px] text-[15px]">
              <dt class="font-bold">Sat – Thu</dt><dd class="m-0">{{b.week}}</dd>
              <dt class="font-bold">Friday</dt><dd class="m-0 whitespace-pre-line">{{b.fri}}</dd>
            </dl>
          </div>
          <div class="bg-page rounded-[18px] p-[18px] flex flex-col gap-[8px]">
            <h3 class="m-[0_0_2px] text-[12px] font-extrabold text-muted tracking-[0.12em] uppercase">Contact</h3>
            <a class="text-[15px] font-bold no-underline" href="{{b.tel1}}">{{b.phone1}}</a>
            <a class="text-[15px] font-bold no-underline" href="{{b.tel2}}">{{b.phone2}}</a>
            <a class="text-[14px] no-underline" href="mailto:info@oasisexchange.ae">info@oasisexchange.ae</a>
          </div>
        </div>
        <div class="flex flex-wrap gap-[8px]">
          <span class="p-[8px_12px] rounded-[10px] [border:1px_solid_#E6DCC8] text-[13px] font-semibold">Money transfer</span>
          <span class="p-[8px_12px] rounded-[10px] [border:1px_solid_#E6DCC8] text-[13px] font-semibold">Outward remittance</span>
          <span class="p-[8px_12px] rounded-[10px] [border:1px_solid_#E6DCC8] text-[13px] font-semibold">Currency exchange</span>
          <span class="p-[8px_12px] rounded-[10px] [border:1px_solid_#E6DCC8] text-[13px] font-semibold">People of Determination access</span>
        </div>
        <div class="flex flex-wrap gap-[10px] mt-[auto]">
          <a class="min-h-[52px] p-[0_24px] rounded-[14px] bg-brand text-white font-bold no-underline inline-flex items-center gap-[8px]" href="#">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-8-8 18-2-8z"></path></svg>Get directions</a>
          <a class="min-h-[52px] p-[0_22px] rounded-[14px] bg-deep text-white font-bold no-underline inline-flex items-center" href="{{b.tel2}}">Call branch</a>
          <a class="min-h-[52px] p-[0_22px] rounded-[14px] [border:1.5px_solid_#E6DCC8] text-ink font-bold no-underline inline-flex items-center" href="https://wa.me/971504131858">WhatsApp</a>
        </div>
      </div>
    </article>
  </template>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[56px_24px_120px]">
  <div class="bg-brand-soft [border:1px_solid_#D3E3D3] rounded-[28px] p-[36px] flex flex-wrap gap-[24px] items-center justify-between">
    <div class="flex gap-[18px] items-center max-w-[720px]">
      <span class="flex-none w-[60px] h-[60px] rounded-[18px] bg-brand text-white grid place-items-center"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="2"></circle><path d="M12 7v6h5l2 6M12 13H8a4 4 0 1 0 5 5"></path></svg></span>
      <div class="flex flex-col gap-[4px]">
        <h2 class="m-0 text-[22px] font-extrabold">Designed for People of Determination</h2>
        <p class="m-0 text-[15px] leading-[1.6] text-body">Step-free access, priority queueing and staff assistance at every branch.</p>
      </div>
    </div>
    <a class="min-h-[52px] p-[0_24px] rounded-[14px] bg-deep text-white font-bold no-underline inline-flex items-center" href="contact.html">Request assistance</a>
  </div>
</section>

<template data-part="Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { tab: 'all' }; }
  renderVals() {
    const B = [
      { key: 'baniyas', img: '../assets/img/store-green.jpg', g1: '../assets/img/counter-green.jpg', g2: '../assets/img/kiosks.jpg', city: 'Abu Dhabi', name: 'Baniyas Branch', address: '[Building, street], Baniyas, Abu Dhabi, UAE', week: '8:30 AM – 10:30 PM', fri: '9:00 AM – 12:00 PM\n4:30 PM – 10:00 PM', phone1: '+971 2 585 8778', tel1: 'tel:+97125858778', phone2: '+971 2 585 8444', tel2: 'tel:+97125858444' },
      { key: 'alain', img: '../assets/img/reception.jpg', g1: '../assets/img/kiosks.jpg', g2: '../assets/img/floor.jpg', city: 'Al Ain', name: 'Al Ain Branch', address: '[Building, street], Al Ain, UAE', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 8:30 PM', phone1: '+971 3 781 7773', tel1: 'tel:+97137817773', phone2: '+971 3 781 7751', tel2: 'tel:+97137817751' },
      { key: 'b3', img: '../assets/img/floor.jpg', g1: '../assets/img/reception.jpg', g2: '../assets/img/kiosks.jpg', city: 'Dubai', name: 'Downtown Dubai Branch', address: '[Building, street], Downtown Dubai, Dubai, UAE', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 10:00 PM', phone1: '+971 50 413 1858', tel1: 'tel:+971504131858', phone2: 'Call or WhatsApp', tel2: 'tel:+971504131858' }
    ];
    const tab = this.state.tab;
    const tabs = [['all', 'All branches']].concat(B.map((b) => [b.key, b.name]))
      .map(([k, label]) => ({ label, on: k === tab, off: k !== tab, pick: () => this.setState({ tab: k }) }));
    return { tabs, branches: B.filter((b) => tab === 'all' || b.key === tab) };
  }
});
