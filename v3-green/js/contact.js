Oasis.define('V3Contact', `
<div class="font-inter text-deep bg-page min-h-screen">
<template data-part="V3Header" data-active="contact"></template>

<section class="max-w-[1280px] mx-auto my-0 p-[56px_32px_40px] flex flex-wrap justify-between items-end gap-[20px]">
  <div class="flex flex-col gap-[12px]">
    <nav class="text-[14px] text-muted" aria-label="Breadcrumb"><a class="text-muted no-underline" href="index.html">Home</a> / <span class="text-deep">Contact</span></nav>
    <h1 class="m-0 font-cormorantgaramond font-semibold text-[76px] leading-[0.96] tracking-[-0.015em]">Talk to us</h1>
  </div>
  <p class="m-0 text-[17px] leading-[1.6] text-muted max-w-[420px]">Questions about rates, transfers or a complaint — reach the right team in one step.</p>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[0_32px] flex flex-wrap gap-[20px] items-start">
  <div class="flex-[1_1_420px] min-w-0 flex flex-col gap-[16px]">
    <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(190px,_1fr))] gap-[12px]">
      <a class="rounded-[20px] p-[20px] bg-deep text-white no-underline flex flex-col gap-[14px]" href="https://wa.me/971504131858">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg>
        <span class="flex flex-col gap-[2px]"><span class="text-[13px] text-[#BFCBBD]">WhatsApp · fastest</span><strong class="text-[16px]">+971 50 413 1858</strong></span>
      </a>
      <a class="rounded-[20px] p-[20px] [border:1px_solid_#E6DCC8] text-deep no-underline flex flex-col gap-[14px]" href="mailto:info@oasisexchange.ae">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B7A35" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></svg>
        <span class="flex flex-col gap-[2px]"><span class="text-[13px] text-muted">General email</span><strong class="text-[16px]">info@oasisexchange.ae</strong></span>
      </a>
    </div>
    <div class="[border:1px_solid_#E6DCC8] rounded-[24px] overflow-hidden">
      <div class="p-[18px_20px] [border-bottom:1px_solid_#E6DCC8] flex justify-between items-center"><h2 class="m-0 font-intertight font-bold text-[18px] tracking-[-0.02em]">Branch contacts</h2><a class="text-[14px] font-semibold no-underline min-h-[44px] inline-flex items-center" href="branches.html">Map &amp; details</a></div>
      <template data-each="branches" data-as="b">
        <div class="p-[18px_20px] [border-bottom:1px_solid_#EFE7D8] flex gap-[14px] items-start">
          <img class="flex-none w-[64px] h-[64px] rounded-[14px] object-cover" src="{{b.img}}" alt="" width="64" height="64">
          <div class="flex-[1] min-w-0 flex flex-col gap-[6px]">
            <div class="flex justify-between gap-[10px]"><strong class="font-intertight text-[16px] tracking-[-0.01em]">{{b.name}}</strong><span class="text-[12px] font-semibold text-[#087A2C]">Open</span></div>
            <span class="text-[13px] text-muted">{{b.address}}</span>
            <span class="text-[13px] text-muted">Sat–Thu {{b.week}} · Fri {{b.fri}}</span>
            <div class="flex flex-wrap gap-[6px_16px] text-[14px] font-semibold"><a class="no-underline" href="{{b.tel}}">{{b.phone1}}</a><span class="text-body">{{b.phone2}}</span></div>
          </div>
        </div>
      </template>
    </div>
  </div>

  <form class="flex-[1.2_1_520px] min-w-0 [border:1px_solid_#E6DCC8] rounded-[28px] p-[32px] flex flex-col gap-[20px] [box-shadow:0_24px_48px_-32px_rgba(10,15,28,0.25)]">
    <div class="flex flex-col gap-[6px]"><h2 class="m-0 font-intertight font-bold text-[28px] tracking-[-0.03em]">Send a message</h2><p class="m-0 text-[15px] text-muted">We usually reply within one business day.</p></div>
    <fieldset class="border-0 p-0 m-0">
      <legend class="text-[13px] font-semibold text-body p-[0_0_10px]">What can we help with?</legend>
      <div class="grid [grid-template-columns:repeat(3,_minmax(0,_1fr))] gap-[4px] p-[4px] rounded-[14px] bg-surface" role="group">
        <template data-each="types" data-as="t">
          <template data-if="t.on">
            <button class="min-h-[44px] rounded-[10px] border-0 bg-white text-deep font-inherit font-semibold text-[14px] cursor-pointer [box-shadow:0_1px_2px_rgba(10,15,28,0.08)]" type="button" onClick="{{t.pick}}" aria-pressed="true">{{t.label}}</button>
          </template>
          <template data-if="t.off">
            <button class="min-h-[44px] rounded-[10px] border-0 bg-transparent text-muted font-inherit font-medium text-[14px] cursor-pointer" type="button" onClick="{{t.pick}}" aria-pressed="false">{{t.label}}</button>
          </template>
        </template>
      </div>
    </fieldset>
    <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(220px,_1fr))] gap-[16px]">
      <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-semibold text-body" for="n">Full name</label><input class="h-[50px] [border:1px_solid_#D9CDB5] rounded-[12px] p-[0_14px] font-inherit" id="n"></div>
      <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-semibold text-body" for="p">Mobile</label><input class="h-[50px] [border:1px_solid_#D9CDB5] rounded-[12px] p-[0_14px] font-inherit" id="p" type="tel" placeholder="+971"></div>
      <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-semibold text-body" for="e">Email</label><input class="h-[50px] [border:1px_solid_#D9CDB5] rounded-[12px] p-[0_14px] font-inherit" id="e" type="email"></div>
      <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-semibold text-body" for="br">Branch</label><select class="h-[50px] [border:1px_solid_#D9CDB5] rounded-[12px] p-[0_12px] font-inherit bg-white" id="br"><option>Baniyas Branch, Abu Dhabi</option><option>Al Ain Branch</option><option>Downtown Dubai Branch</option><option>Not branch-specific</option></select></div>
    </div>
    <template data-if="isComplaint">
      <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-semibold text-body" for="ref">Transaction reference (optional)</label><input class="h-[50px] [border:1px_solid_#D9CDB5] rounded-[12px] p-[0_14px] font-inherit" id="ref" placeholder="As shown on your receipt"></div>
    </template>
    <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-semibold text-body" for="m">Message</label><textarea class="[border:1px_solid_#D9CDB5] rounded-[12px] p-[12px_14px] font-inherit [resize:vertical]" id="m" rows="5"></textarea></div>
    <label class="flex gap-[10px] items-start text-[14px] leading-[1.5] text-muted"><input class="w-[18px] h-[18px] m-[2px_0_0] flex-none [accent-color:#0B7A35]" type="checkbox"> I agree to my data being processed as described in the <a href="legal.html">Privacy Policy</a>.</label>
    <button class="min-h-[54px] rounded-[14px] border-0 bg-brand text-white font-inherit font-semibold text-[16px] cursor-pointer" type="button">Send message</button>
  </form>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[80px_32px_120px]">
  <div class="rounded-[28px] bg-surface p-[36px] flex flex-col gap-[28px]">
    <div class="flex flex-wrap justify-between items-end gap-[16px]">
      <h2 class="m-0 font-intertight font-bold text-[30px] tracking-[-0.03em]">Making a complaint</h2>
      <a class="font-semibold no-underline min-h-[44px] inline-flex items-center" href="mailto:complaints@oasisexchange.ae">complaints@oasisexchange.ae</a>
    </div>
    <ol class="m-0 p-0 list-none grid [grid-template-columns:repeat(auto-fit,_minmax(200px,_1fr))] gap-[16px]">
      <li class="bg-white rounded-[18px] p-[20px] flex flex-col gap-[8px]"><span class="font-intertight font-bold text-brand">Day 0</span><strong class="text-[16px]">You reach out</strong><span class="text-[14px] leading-[1.55] text-muted">At a branch, by phone, WhatsApp, email or this form.</span></li>
      <li class="bg-white rounded-[18px] p-[20px] flex flex-col gap-[8px]"><span class="font-intertight font-bold text-brand">Within 2 days</span><strong class="text-[16px]">We acknowledge</strong><span class="text-[14px] leading-[1.55] text-muted">You receive confirmation and a reference.</span></li>
      <li class="bg-white rounded-[18px] p-[20px] flex flex-col gap-[8px]"><span class="font-intertight font-bold text-brand">~6 days</span><strong class="text-[16px]">We respond</strong><span class="text-[14px] leading-[1.55] text-muted">Average time to a full response, in business days.</span></li>
    </ol>
  </div>
</section>

<template data-part="V3Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { type: 'query' }; }
  renderVals() {
    const t = this.state.type;
    return {
      types: [['query', 'Question'], ['complaint', 'Complaint'], ['tech', 'Tech support']].map(([k, label]) => ({ label, on: k === t, off: k !== t, pick: () => this.setState({ type: k }) })),
      isComplaint: t === 'complaint',
      branches: [
        { name: 'Baniyas Branch', img: '../assets/img/store-green.jpg', address: '[Building, street], Baniyas, Abu Dhabi', week: '8:30 AM – 10:30 PM', fri: '9 AM – 12 PM, 4:30 – 10 PM', phone1: '+971 2 585 8444', phone2: '+971 2 585 8778', tel: 'tel:+97125858444' },
        { name: 'Al Ain Branch', img: '../assets/img/reception.jpg', address: '[Building, street], Al Ain', week: '9:00 AM – 10:30 PM', fri: '4:30 – 8:30 PM', phone1: '+971 3 781 7751', phone2: '+971 3 781 7773', tel: 'tel:+97137817751' },
        { name: 'Downtown Dubai Branch', img: '../assets/img/floor.jpg', address: '[Building, street], Downtown Dubai', week: '9:00 AM – 10:30 PM', fri: '4:30 – 10 PM', phone1: '+971 50 413 1858', phone2: 'Call or WhatsApp', tel: 'tel:+971504131858' }
      ]
    };
  }
});
