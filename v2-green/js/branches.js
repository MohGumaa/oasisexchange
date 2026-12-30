Oasis.define('V2Branches', `
<div class="font-manrope text-ink bg-page min-h-screen">
<template data-part="V2Header" data-active="branches"></template>

<section class="bg-deep text-white">
  <div class="max-w-[1280px] mx-auto my-0 p-[80px_32px_64px] flex flex-col gap-[36px]">
    <div class="flex flex-wrap justify-between items-end gap-[28px]">
      <div class="flex flex-col gap-[22px] max-w-[720px]">
        <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> <span class="text-accent">/</span> <span class="text-white">Branches</span></nav>
        <h1 class="m-0 font-fraunces font-normal text-[72px] leading-[1] tracking-[-0.03em]">Find your <span class="italic text-accent-soft">nearest Oasis</span></h1>
      </div>
      <p class="m-0 text-[17px] leading-[1.7] text-on-deep max-w-[400px]">Three branches with personal service, step-free access and priority help for People of Determination.</p>
    </div>
    <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(220px,_1fr))] gap-[10px]" role="group" aria-label="Choose a branch">
      <template data-each="tabs" data-as="t">
        <template data-if="t.on">
          <button class="min-h-[72px] p-[0_22px] rounded-[18px] [border:1px_solid_#C8A866] bg-accent text-deep font-inherit text-left cursor-pointer flex flex-col justify-center gap-[2px]" type="button" onClick="{{t.pick}}" aria-pressed="true"><strong class="text-[16px]">{{t.label}}</strong><span class="text-[13px] font-semibold">{{t.sub}}</span></button>
        </template>
        <template data-if="t.off">
          <button class="min-h-[72px] p-[0_22px] rounded-[18px] [border:1px_solid_rgba(255,255,255,0.16)] [background:rgba(255,255,255,0.04)] text-white font-inherit text-left cursor-pointer flex flex-col justify-center gap-[2px]" type="button" onClick="{{t.pick}}" aria-pressed="false"><strong class="text-[16px]">{{t.label}}</strong><span class="text-[13px] text-on-deep-muted">{{t.sub}}</span></button>
        </template>
      </template>
    </div>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[72px_32px_0] flex flex-col gap-[72px]">
  <template data-each="branches" data-as="b">
    <article class="relative">
      <div class="relative h-[560px] rounded-[34px] overflow-hidden bg-line-soft">
        <img class="absolute inset-0 w-full h-full object-cover" src="{{b.img}}" alt="{{b.name}}">
        <div class="absolute inset-0 [background:linear-gradient(180deg,_rgba(18,38,27,0)_50%,_rgba(18,38,27,0.6)_100%)]" aria-hidden="true"></div>
        <div class="absolute left-[36px] bottom-[36px] text-white flex flex-col gap-[8px]">
          <span class="text-[12px] font-extrabold tracking-[0.24em] uppercase text-accent-soft">{{b.city}}</span>
          <h2 class="m-0 font-fraunces font-normal text-[52px] tracking-[-0.02em]">{{b.name}}</h2>
        </div>
      </div>
      <div class="flex flex-wrap gap-[20px] mt-[-72px] p-[0_36px] justify-end relative">
        <div class="flex-[0_1_760px] bg-white rounded-[28px] p-[32px] [box-shadow:0_30px_60px_-30px_rgba(18,38,27,0.4)] flex flex-wrap gap-[28px]">
          <div class="flex-[1_1_200px] flex flex-col gap-[10px]">
            <h3 class="m-0 text-[12px] font-extrabold tracking-[0.2em] uppercase text-label">Address</h3>
            <p class="m-0 text-[15px] leading-[1.6]">{{b.address}}</p>
            <span class="inline-flex items-center gap-[8px] text-[13px] font-bold text-[#166534]"><span class="w-[7px] h-[7px] rounded-[50%] bg-[#16A34A]"></span>Open today</span>
          </div>
          <div class="flex-[1_1_200px] flex flex-col gap-[10px]">
            <h3 class="m-0 text-[12px] font-extrabold tracking-[0.2em] uppercase text-label">Opening hours</h3>
            <dl class="m-0 grid [grid-template-columns:auto_1fr] gap-[6px_14px] text-[15px] leading-[1.5]">
              <dt class="text-muted">Sat – Thu</dt><dd class="m-0 font-semibold">{{b.week}}</dd>
              <dt class="text-muted">Friday</dt><dd class="m-0 font-semibold whitespace-pre-line">{{b.fri}}</dd>
            </dl>
          </div>
          <div class="flex-[1_1_180px] flex flex-col gap-[10px]">
            <h3 class="m-0 text-[12px] font-extrabold tracking-[0.2em] uppercase text-label">Contact</h3>
            <a class="font-bold no-underline" href="{{b.tel1}}">{{b.phone1}}</a>
            <a class="font-bold no-underline" href="{{b.tel2}}">{{b.phone2}}</a>
          </div>
          <div class="flex-[1_1_100%] flex flex-wrap gap-[10px] pt-[22px] [border-top:1px_solid_#EEE9DF]">
            <a class="min-h-[52px] p-[0_26px] rounded-[999px] bg-brand text-white font-extrabold no-underline inline-flex items-center gap-[8px]" href="#"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-8-8 18-2-8z"></path></svg>Get directions</a>
            <a class="min-h-[52px] p-[0_26px] rounded-[999px] [border:1px_solid_#DCD3C1] text-ink font-extrabold no-underline inline-flex items-center" href="{{b.tel2}}">Call branch</a>
            <a class="min-h-[52px] p-[0_26px] rounded-[999px] [border:1px_solid_#DCD3C1] text-ink font-extrabold no-underline inline-flex items-center" href="https://wa.me/971504131858">WhatsApp</a>
            <span class="ml-[auto] inline-flex items-center gap-[8px] text-[13px] text-muted">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7E4F25" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="2"></circle><path d="M12 7v6h5l2 6M12 13H8a4 4 0 1 0 5 5"></path></svg>Accessible for People of Determination</span>
          </div>
        </div>
      </div>
    </article>
  </template>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[112px_32px_128px]">
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(260px,_1fr))] gap-[0] [border-top:1px_solid_#DCD3C1]">
    <div class="p-[28px_28px_0_0] flex flex-col gap-[10px]"><span class="font-fraunces text-[22px] text-label">Money transfer</span><span class="text-[15px] leading-[1.6] text-muted">Instant transfers with cash pick-up worldwide.</span></div>
    <div class="p-[28px_28px_0_0] flex flex-col gap-[10px]"><span class="font-fraunces text-[22px] text-label">Currency exchange</span><span class="text-[15px] leading-[1.6] text-muted">Most major currencies, every branch.</span></div>
    <div class="p-[28px_28px_0_0] flex flex-col gap-[10px]"><span class="font-fraunces text-[22px] text-label">Outward remittance</span><span class="text-[15px] leading-[1.6] text-muted">Through trusted correspondent houses.</span></div>
    <div class="p-[28px_28px_0_0] flex flex-col gap-[10px]"><span class="font-fraunces text-[22px] text-label">Priority assistance</span><span class="text-[15px] leading-[1.6] text-muted">For People of Determination.</span></div>
  </div>
</section>

<template data-part="V2Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { tab: 'all' }; }
  renderVals() {
    const B = [
      { key: 'baniyas', city: 'Abu Dhabi', name: 'Baniyas Branch', img: '../assets/img/store-green.jpg', address: '[Building, street], Baniyas, Abu Dhabi, UAE', week: '8:30 AM – 10:30 PM', fri: '9:00 AM – 12:00 PM\n4:30 PM – 10:00 PM', phone1: '+971 2 585 8778', tel1: 'tel:+97125858778', phone2: '+971 2 585 8444', tel2: 'tel:+97125858444' },
      { key: 'alain', city: 'Al Ain', name: 'Al Ain Branch', img: '../assets/img/reception.jpg', address: '[Building, street], Al Ain, UAE', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 8:30 PM', phone1: '+971 3 781 7773', tel1: 'tel:+97137817773', phone2: '+971 3 781 7751', tel2: 'tel:+97137817751' },
      { key: 'b3', city: 'Dubai', name: 'Downtown Dubai Branch', img: '../assets/img/floor.jpg', address: '[Building, street], Downtown Dubai, Dubai, UAE', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 10:00 PM', phone1: '+971 50 413 1858', tel1: 'tel:+971504131858', phone2: 'Call or WhatsApp', tel2: 'tel:+971504131858' }
    ];
    const tab = this.state.tab;
    const tabs = [{ key: 'all', label: 'All branches', sub: '3 locations' }].concat(B.map((b) => ({ key: b.key, label: b.name, sub: b.city })))
      .map((t) => ({ ...t, on: t.key === tab, off: t.key !== tab, pick: () => this.setState({ tab: t.key }) }));
    return { tabs, branches: B.filter((b) => tab === 'all' || b.key === tab) };
  }
});
