Oasis.define('M2Contact', `
<div class="w-[390px] font-manrope text-ink bg-page">
<template data-part="M2Header"></template>

<section class="bg-deep text-white p-[40px_20px_96px] flex flex-col gap-[14px]">
  <h1 class="m-0 font-fraunces font-normal text-[44px] leading-[1.02] tracking-[-0.025em]">We're here <span class="italic text-accent-soft">to help.</span></h1>
  <p class="m-0 text-[15px] leading-[1.6] text-on-deep">Reach a branch, message us on WhatsApp, or send a note.</p>
</section>

<section class="mt-[-64px] p-[0_16px]">
  <div class="bg-white rounded-[24px] [box-shadow:0_24px_40px_-26px_rgba(18,38,27,0.45)] overflow-hidden">
    <a class="flex items-center gap-[14px] p-[18px_20px] no-underline text-ink [border-bottom:1px_solid_#EEE9DF]" href="https://wa.me/971504131858">
      <span class="flex-none w-[44px] h-[44px] rounded-[50%] bg-deep grid place-items-center"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E6CF9C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg></span>
      <span class="flex-[1] flex flex-col"><span class="text-[11px] font-extrabold tracking-[0.16em] uppercase text-label">WhatsApp</span><strong class="text-[16px]">+971 50 413 1858</strong></span>
    </a>
    <a class="flex items-center gap-[14px] p-[18px_20px] no-underline text-ink [border-bottom:1px_solid_#EEE9DF]" href="mailto:info@oasisexchange.ae">
      <span class="flex-none w-[44px] h-[44px] rounded-[50%] bg-page grid place-items-center"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0B5E2C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></svg></span>
      <span class="flex-[1] flex flex-col"><span class="text-[11px] font-extrabold tracking-[0.16em] uppercase text-label">General email</span><strong class="text-[16px]">info@oasisexchange.ae</strong></span>
    </a>
    <a class="flex items-center gap-[14px] p-[18px_20px] no-underline text-ink" href="mailto:complaints@oasisexchange.ae">
      <span class="flex-none w-[44px] h-[44px] rounded-[50%] bg-page grid place-items-center"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0B5E2C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4M12 16h.01"></path></svg></span>
      <span class="flex-[1] flex flex-col"><span class="text-[11px] font-extrabold tracking-[0.16em] uppercase text-label">Complaints</span><strong class="text-[16px]">complaints@oasisexchange.ae</strong></span>
    </a>
  </div>
</section>

<section class="p-[44px_0_0]">
  <h2 class="m-[0_20px_16px] font-fraunces font-normal text-[30px]">Contact a branch</h2>
  <div class="m2scroll flex gap-[12px] [overflow-x:auto] p-[0_16px] [scroll-snap-type:x_mandatory]">
    <template data-each="branches" data-as="b">
      <article class="flex-none w-[310px] [scroll-snap-align:start] bg-white rounded-[24px] overflow-hidden">
        <img class="block w-full h-[170px] object-cover bg-line-soft" src="{{b.img}}" alt="{{b.name}}">
        <div class="p-[18px_20px_20px] flex flex-col gap-[12px]">
          <div class="flex flex-col gap-[2px]"><span class="text-[11px] font-extrabold tracking-[0.18em] uppercase text-label">{{b.city}}</span><h3 class="m-0 font-fraunces font-medium text-[22px]">{{b.name}}</h3></div>
          <span class="text-[13px] leading-[1.55] text-body">{{b.address}}</span>
          <span class="text-[13px] text-muted">Sat–Thu · {{b.week}}</span>
          <div class="flex flex-col gap-[2px] text-[14px]"><a class="font-bold no-underline" href="{{b.tel1}}">{{b.phone1}}</a><a class="font-bold no-underline" href="{{b.tel2}}">{{b.phone2}}</a></div>
          <a class="min-h-[48px] rounded-[999px] bg-brand text-white font-extrabold no-underline flex items-center justify-center" href="{{b.tel2}}">Call branch</a>
        </div>
      </article>
    </template>
  </div>
</section>

<section class="p-[44px_16px_0]">
  <form class="bg-white rounded-[26px] p-[24px_20px] flex flex-col gap-[20px]">
    <h2 class="m-0 font-fraunces font-normal text-[28px]">Send us a message</h2>
    <fieldset class="border-0 p-0 m-0">
      <legend class="text-[11px] font-extrabold tracking-[0.16em] uppercase text-muted p-[0_0_10px]">Inquiry type</legend>
      <div class="flex flex-col gap-[8px]">
        <template data-each="types" data-as="t">
          <template data-if="t.on">
            <button class="min-h-[48px] p-[0_18px] rounded-[14px] [border:1px_solid_#0B5E2C] bg-brand text-white font-inherit font-bold text-left flex justify-between items-center" type="button" onClick="{{t.pick}}" aria-pressed="true">{{t.label}}<span class="w-[8px] h-[8px] rounded-[50%] bg-accent"></span></button>
          </template>
          <template data-if="t.off">
            <button class="min-h-[48px] p-[0_18px] rounded-[14px] [border:1px_solid_#DCD3C1] bg-transparent text-ink font-inherit font-semibold text-left" type="button" onClick="{{t.pick}}" aria-pressed="false">{{t.label}}</button>
          </template>
        </template>
      </div>
    </fieldset>
    <div class="flex flex-col gap-[6px]"><label class="text-[12px] font-bold text-muted" for="mn">Full name</label><input class="h-[48px] border-0 font-inherit text-[16px] bg-transparent" style="border-bottom: 1px solid #C9BFA9" id="mn"></div>
    <div class="flex flex-col gap-[6px]"><label class="text-[12px] font-bold text-muted" for="mp">Mobile number</label><input class="h-[48px] border-0 font-inherit text-[16px] bg-transparent" style="border-bottom: 1px solid #C9BFA9" id="mp" type="tel" placeholder="+971"></div>
    <div class="flex flex-col gap-[6px]"><label class="text-[12px] font-bold text-muted" for="mb">Branch</label><select class="h-[48px] border-0 font-inherit text-[16px] bg-transparent" style="border-bottom: 1px solid #C9BFA9" id="mb"><option>Baniyas Branch, Abu Dhabi</option><option>Al Ain Branch</option><option>Downtown Dubai Branch</option></select></div>
    <template data-if="isComplaint">
      <div class="flex flex-col gap-[6px]"><label class="text-[12px] font-bold text-muted" for="mr">Transaction reference (optional)</label><input class="h-[48px] border-0 font-inherit text-[16px] bg-transparent" style="border-bottom: 1px solid #C9BFA9" id="mr"></div>
    </template>
    <div class="flex flex-col gap-[6px]"><label class="text-[12px] font-bold text-muted" for="mm">Message</label><textarea class="border-0 font-inherit text-[16px] bg-transparent [resize:vertical]" style="border-bottom: 1px solid #C9BFA9" id="mm" rows="4"></textarea></div>
    <button class="min-h-[56px] rounded-[999px] border-0 bg-accent text-deep font-inherit font-extrabold text-[16px]" type="button">Send message</button>
  </form>
</section>

<section class="p-[32px_16px_48px]">
  <div class="bg-deep text-white rounded-[24px] p-[24px_20px] flex flex-col gap-[12px]">
    <h2 class="m-0 font-fraunces font-normal text-[24px]">Making a complaint</h2>
    <p class="m-0 text-[14px] leading-[1.65] text-on-deep">Visit a branch, call, WhatsApp or email complaints@oasisexchange.ae.</p>
    <div class="grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[12px] pt-[12px] [border-top:1px_solid_rgba(255,255,255,0.12)]">
      <span class="flex flex-col"><strong class="font-fraunces font-normal text-[32px] text-accent-soft">2</strong><span class="text-[12px] text-on-deep-muted">Business days to acknowledge</span></span>
      <span class="flex flex-col"><strong class="font-fraunces font-normal text-[32px] text-accent-soft">~6</strong><span class="text-[12px] text-on-deep-muted">Business days to respond</span></span>
    </div>
  </div>
</section>

<template data-part="M2Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { type: 'query' }; }
  renderVals() {
    const t = this.state.type;
    return {
      types: [['query', 'Customer query'], ['complaint', 'Customer complaint'], ['tech', 'Technical support']]
        .map(([k, label]) => ({ label, on: k === t, off: k !== t, pick: () => this.setState({ type: k }) })),
      isComplaint: t === 'complaint',
      branches: [
        { city: 'Abu Dhabi', name: 'Baniyas Branch', img: '../../assets/img/store-green.jpg', address: '[Building, street], Baniyas, Abu Dhabi', phone1: '+971 2 585 8778', tel1: 'tel:+97125858778', phone2: '+971 2 585 8444', tel2: 'tel:+97125858444', week: '8:30 AM – 10:30 PM' },
        { city: 'Al Ain', name: 'Al Ain Branch', img: '../../assets/img/reception.jpg', address: '[Building, street], Al Ain', phone1: '+971 3 781 7773', tel1: 'tel:+97137817773', phone2: '+971 3 781 7751', tel2: 'tel:+97137817751', week: '9:00 AM – 10:30 PM' },
        { city: 'Dubai', name: 'Downtown Dubai Branch', img: '../../assets/img/floor.jpg', address: '[Building, street], Downtown Dubai', phone1: '+971 50 413 1858', tel1: 'tel:+971504131858', phone2: 'Call or WhatsApp', tel2: 'tel:+971504131858', week: '9:00 AM – 10:30 PM' }
      ]
    };
  }
});
