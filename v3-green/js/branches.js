Oasis.define('V3Branches', `
<div class="font-inter text-deep bg-page min-h-screen">
<template data-part="V3Header" data-active="branches"></template>

<section class="max-w-[1280px] mx-auto my-0 p-[56px_32px_32px] flex flex-wrap justify-between items-end gap-[20px]">
  <div class="flex flex-col gap-[12px]">
    <nav class="text-[14px] text-muted" aria-label="Breadcrumb"><a class="text-muted no-underline" href="index.html">Home</a> / <span class="text-deep">Branches</span></nav>
    <h1 class="m-0 font-cormorantgaramond font-semibold text-[76px] leading-[0.96] tracking-[-0.015em]">Our branches</h1>
  </div>
  <p class="m-0 text-[17px] leading-[1.6] text-muted max-w-[420px]">Three locations across Abu Dhabi, Al Ain and Downtown Dubai — each with step-free access and friendly, multilingual staff.</p>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[0_32px_120px] flex flex-wrap gap-[20px] items-start">
  <div class="flex-[1_1_340px] min-w-0 flex flex-col gap-[10px]" role="list">
    <template data-each="list" data-as="b">
      <div role="listitem">
        <template data-if="b.on">
          <button class="w-full flex items-center gap-[14px] p-[12px] rounded-[20px] [border:1.5px_solid_#0B7A35] bg-[#F0F6F0] font-inherit text-deep text-left cursor-pointer" type="button" onClick="{{b.pick}}" aria-pressed="true">
            <img class="flex-none w-[84px] h-[72px] rounded-[14px] object-cover" src="{{b.img}}" alt="" width="84" height="72">
            <span class="flex-[1] flex flex-col gap-[4px]"><strong class="font-intertight text-[17px] tracking-[-0.02em]">{{b.name}}</strong><span class="text-[13px] text-muted">{{b.city}} · {{b.week}}</span></span>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B7A35" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"></path></svg>
          </button>
        </template>
        <template data-if="b.off">
          <button class="w-full flex items-center gap-[14px] p-[12px] rounded-[20px] [border:1px_solid_#E6DCC8] bg-white font-inherit text-deep text-left cursor-pointer" type="button" onClick="{{b.pick}}" aria-pressed="false">
            <img class="flex-none w-[84px] h-[72px] rounded-[14px] object-cover" src="{{b.img}}" alt="" width="84" height="72">
            <span class="flex-[1] flex flex-col gap-[4px]"><strong class="font-intertight text-[17px] tracking-[-0.02em]">{{b.name}}</strong><span class="text-[13px] text-muted">{{b.city}} · {{b.week}}</span></span>
          </button>
        </template>
      </div>
    </template>
    <div class="mt-[10px] p-[20px] rounded-[20px] bg-surface flex gap-[14px] items-start">
      <span class="flex-none w-[40px] h-[40px] rounded-[12px] bg-deep text-white grid place-items-center"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="2"></circle><path d="M12 7v6h5l2 6M12 13H8a4 4 0 1 0 5 5"></path></svg></span>
      <span class="flex flex-col gap-[4px]"><strong class="text-[15px]">People of Determination</strong><span class="text-[14px] leading-[1.55] text-muted">Step-free access and priority assistance at every branch.</span></span>
    </div>
  </div>

  <article class="flex-[2_1_640px] min-w-0 [border:1px_solid_#E6DCC8] rounded-[28px] overflow-hidden">
    <div class="relative h-[380px] bg-surface">
      <img class="absolute inset-0 w-full h-full object-cover" src="{{sel.img}}" alt="{{sel.name}}">
      <span class="absolute left-[20px] top-[20px] inline-flex items-center gap-[6px] p-[7px_12px] rounded-[999px] bg-white text-[#087A2C] text-[13px] font-semibold"><span class="w-[7px] h-[7px] rounded-[50%] bg-[#16A34A]"></span>Open today</span>
    </div>
    <div class="p-[32px] flex flex-col gap-[28px]">
      <div class="flex flex-wrap justify-between items-start gap-[16px]">
        <div class="flex flex-col gap-[6px]">
          <span class="text-[13px] font-semibold text-brand">{{sel.city}}</span>
          <h2 class="m-0 font-intertight font-bold text-[38px] tracking-[-0.035em]">{{sel.name}}</h2>
          <p class="m-0 text-[15px] text-muted">{{sel.address}}</p>
        </div>
        <div class="flex flex-wrap gap-[8px]">
          <a class="min-h-[48px] p-[0_18px] rounded-[12px] bg-brand text-white font-semibold no-underline inline-flex items-center gap-[8px]" href="#"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-8-8 18-2-8z"></path></svg>Directions</a>
          <a class="min-h-[48px] p-[0_18px] rounded-[12px] bg-deep text-white font-semibold no-underline inline-flex items-center" href="{{sel.tel}}">Call</a>
          <a class="min-h-[48px] p-[0_18px] rounded-[12px] [border:1px_solid_#D9CDB5] text-deep font-semibold no-underline inline-flex items-center" href="https://wa.me/971504131858">WhatsApp</a>
        </div>
      </div>
      <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(220px,_1fr))] gap-[16px]">
        <div class="p-[20px] rounded-[18px] bg-surface flex flex-col gap-[12px]">
          <h3 class="m-0 text-[13px] font-semibold text-muted">Opening hours</h3>
          <dl class="m-0 grid [grid-template-columns:auto_1fr] gap-[8px_16px] text-[15px]">
            <dt class="font-semibold">Sat – Thu</dt><dd class="m-0">{{sel.week}}</dd>
            <dt class="font-semibold">Friday</dt><dd class="m-0 whitespace-pre-line">{{sel.fri}}</dd>
          </dl>
        </div>
        <div class="p-[20px] rounded-[18px] bg-surface flex flex-col gap-[10px]">
          <h3 class="m-0 text-[13px] font-semibold text-muted">Contact</h3>
          <a class="text-[15px] font-semibold no-underline" href="{{sel.tel}}">{{sel.phone1}}</a>
          <span class="text-[15px]">{{sel.phone2}}</span>
          <a class="text-[14px] no-underline text-muted" href="mailto:info@oasisexchange.ae">info@oasisexchange.ae</a>
        </div>
      </div>
      <div class="flex flex-wrap gap-[8px]">
        <span class="p-[8px_12px] rounded-[10px] [border:1px_solid_#E6DCC8] text-[13px] font-medium">Money transfer</span>
        <span class="p-[8px_12px] rounded-[10px] [border:1px_solid_#E6DCC8] text-[13px] font-medium">Outward remittance</span>
        <span class="p-[8px_12px] rounded-[10px] [border:1px_solid_#E6DCC8] text-[13px] font-medium">Currency exchange</span>
        <span class="p-[8px_12px] rounded-[10px] [border:1px_solid_#E6DCC8] text-[13px] font-medium">Accessible entrance</span>
      </div>
      <div class="relative h-[220px] rounded-[18px] overflow-hidden bg-[#EFE7D6]">
        <svg class="absolute inset-0" aria-hidden="true" width="100%" height="100%" viewBox="0 0 800 220" preserveAspectRatio="xMidYMid slice">
          <rect width="800" height="220" fill="#EFE7D6"></rect>
          <path d="M0 150 L800 70" stroke="#fff" stroke-width="18"></path>
          <path d="M240 0 L320 220" stroke="#fff" stroke-width="12"></path>
          <path d="M600 0 L540 220" stroke="#fff" stroke-width="10"></path>
          <path d="M0 50 L800 170" stroke="#E2D7C2" stroke-width="6"></path>
          <rect x="380" y="20" width="120" height="50" rx="8" fill="#E2D7C2"></rect>
        </svg>
        <span class="absolute left-[50%] top-[50%] [transform:translate(-50%,_-100%)] flex flex-col items-center gap-[6px]">
          <span class="p-[6px_12px] rounded-[10px] bg-deep text-white text-[13px] font-semibold whitespace-nowrap">{{sel.name}}</span>
          <span class="w-[16px] h-[16px] rounded-[50%] bg-brand [border:3px_solid_#fff] [box-shadow:0_0_0_6px_rgba(11,122,53,0.2)]"></span>
        </span>
        <span class="absolute right-[12px] bottom-[12px] p-[6px_10px] rounded-[8px] bg-white text-[12px] text-muted">Map</span>
      </div>
    </div>
  </article>
</section>

<template data-part="V3Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { sel: 'baniyas' }; }
  renderVals() {
    const B = [
      { key: 'baniyas', city: 'Abu Dhabi', name: 'Baniyas Branch', img: '../assets/img/store-green.jpg', address: '[Building, street], Baniyas, Abu Dhabi, UAE', week: '8:30 AM – 10:30 PM', fri: '9:00 AM – 12:00 PM\n4:30 PM – 10:00 PM', phone1: '+971 2 585 8444', phone2: '+971 2 585 8778', tel: 'tel:+97125858444' },
      { key: 'alain', city: 'Al Ain', name: 'Al Ain Branch', img: '../assets/img/reception.jpg', address: '[Building, street], Al Ain, UAE', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 8:30 PM', phone1: '+971 3 781 7751', phone2: '+971 3 781 7773', tel: 'tel:+97137817751' },
      { key: 'dxb', city: 'Dubai', name: 'Downtown Dubai Branch', img: '../assets/img/floor.jpg', address: '[Building, street], Downtown Dubai, Dubai, UAE', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 10:00 PM', phone1: '+971 50 413 1858', phone2: 'Call or WhatsApp', tel: 'tel:+971504131858' }
    ];
    const s = this.state.sel;
    return {
      list: B.map((b) => ({ ...b, on: b.key === s, off: b.key !== s, pick: () => this.setState({ sel: b.key }) })),
      sel: B.find((b) => b.key === s) || B[0]
    };
  }
});
