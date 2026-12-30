Oasis.define('V3Home', `
<div class="font-inter text-deep bg-page min-h-screen">
<template data-part="V3Header" data-active="home"></template>

<section class="max-w-[1280px] mx-auto my-0 p-[72px_32px_0] flex flex-wrap gap-[56px] items-center">
  <div class="flex-[1_1_500px] min-w-0 flex flex-col gap-[28px]">
    <span class="[align-self:flex-start] inline-flex items-center gap-[8px] p-[6px_12px_6px_6px] rounded-[999px] [border:1px_solid_#E6DCC8] text-[13px] font-medium text-muted">
      <span class="inline-flex items-center gap-[6px] p-[4px_10px] rounded-[999px] bg-brand-soft text-brand font-bold text-[12px]"><svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>CBUAE</span>
      Licensed by the Central Bank of the UAE
    </span>
    <h1 class="m-0 font-cormorantgaramond font-semibold text-[88px] leading-[0.95] tracking-[-0.015em]">Send money home.<br><span class="italic text-brand">Exchange with clarity.</span></h1>
    <p class="m-0 text-[19px] leading-[1.6] text-muted max-w-[520px]">Fast transfers and fair currency exchange, with no hidden fees — at three branches in Abu Dhabi, Al Ain and Downtown Dubai.</p>
    <div class="flex flex-wrap gap-[12px]">
      <a class="min-h-[56px] p-[0_26px] rounded-[14px] bg-brand text-white font-semibold text-[16px] no-underline inline-flex items-center gap-[10px]" href="rates.html">See today's rates
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
      <a class="min-h-[56px] p-[0_24px] rounded-[14px] [border:1px_solid_#D9CDB5] text-deep font-semibold text-[16px] no-underline inline-flex items-center" href="branches.html">Find a branch</a>
    </div>
    <div class="grid [grid-template-columns:repeat(3,_minmax(0,_1fr))] gap-[0] [border-top:1px_solid_#E6DCC8] pt-[22px] max-w-[520px]">
      <div class="flex flex-col gap-[2px]"><strong class="font-intertight text-[28px] tracking-[-0.03em]">0</strong><span class="text-[13px] text-muted">Hidden fees</span></div>
      <div class="flex flex-col gap-[2px] pl-[20px] [border-left:1px_solid_#E6DCC8]"><strong class="font-intertight text-[28px] tracking-[-0.03em]">3</strong><span class="text-[13px] text-muted">UAE branches</span></div>
      <div class="flex flex-col gap-[2px] pl-[20px] [border-left:1px_solid_#E6DCC8]"><strong class="font-intertight text-[28px] tracking-[-0.03em]">7 days</strong><span class="text-[13px] text-muted">Open weekly</span></div>
    </div>
  </div>

  <div class="flex-[1_1_460px] min-w-0 flex flex-col">
    <img class="block w-full h-[320px] object-cover rounded-[28px] bg-surface" src="../assets/img/store-green.jpg" alt="An Oasis Exchange branch">
    <div class="m-[-96px_24px_0] relative bg-white [border:1px_solid_#E6DCC8] rounded-[24px] p-[24px] [box-shadow:0_24px_48px_-24px_rgba(10,15,28,0.25)] flex flex-col gap-[18px]">
      <div class="flex justify-between items-center gap-[12px]">
        <h2 class="m-0 font-intertight font-bold text-[18px] tracking-[-0.02em]">Rate calculator</h2>
        <span class="inline-flex items-center gap-[6px] text-[12px] text-muted"><span class="w-[6px] h-[6px] rounded-[50%] bg-[#16A34A]"></span>{{stamp}}</span>
      </div>
      <div class="grid [grid-template-columns:1fr_auto] items-center gap-[12px] p-[14px_16px] rounded-[16px] bg-surface">
        <div class="flex flex-col gap-[2px] min-w-0">
          <label class="text-[12px] font-semibold text-muted" for="v3amt">You send</label>
          <input class="border-0 [outline:none] bg-transparent font-intertight text-[30px] font-bold tracking-[-0.03em] text-deep p-0 w-full min-w-0" id="v3amt" inputmode="decimal" value="{{amount}}" onChange="{{onAmount}}">
        </div>
        <span class="inline-flex items-center gap-[8px] h-[40px] p-[0_12px] rounded-[10px] bg-white [border:1px_solid_#E6DCC8] font-bold text-[14px]"><img class="w-[20px] h-[15px] rounded-[3px] object-cover" src="../assets/flags/ae.svg" alt="" width="20" height="15">AED</span>
      </div>
      <div class="grid [grid-template-columns:repeat(3,_minmax(0,_1fr))] gap-[8px]" role="group" aria-label="Receive currency">
        <template data-each="chips" data-as="c">
          <template data-if="c.on">
            <button class="min-h-[44px] rounded-[12px] [border:1.5px_solid_#0B7A35] bg-brand-soft text-brand font-inherit font-bold text-[14px] cursor-pointer inline-flex items-center justify-center gap-[8px]" type="button" onClick="{{c.pick}}" aria-pressed="true"><img class="w-[20px] h-[15px] rounded-[3px] object-cover" src="{{c.flag}}" alt="" width="20" height="15">{{c.code}}</button>
          </template>
          <template data-if="c.off">
            <button class="min-h-[44px] rounded-[12px] [border:1px_solid_#E6DCC8] bg-white text-deep font-inherit font-semibold text-[14px] cursor-pointer inline-flex items-center justify-center gap-[8px]" type="button" onClick="{{c.pick}}" aria-pressed="false"><img class="w-[20px] h-[15px] rounded-[3px] object-cover" src="{{c.flag}}" alt="" width="20" height="15">{{c.code}}</button>
          </template>
        </template>
      </div>
      <div class="flex justify-between items-end gap-[12px] pt-[16px] [border-top:1px_dashed_#D9CDB5]">
        <div class="flex flex-col gap-[2px]">
          <span class="text-[13px] text-muted">Recipient gets · {{curName}}</span>
          <strong class="font-intertight text-[34px] font-bold tracking-[-0.03em]">{{received}} <span class="text-[16px] text-brand">{{cur}}</span></strong>
        </div>
        <span class="text-[12px] text-muted text-right">1 AED = {{rate}} {{cur}}<br>indicative</span>
      </div>
      <a class="min-h-[52px] rounded-[14px] bg-deep text-white font-semibold no-underline flex items-center justify-center" href="branches.html">Complete at a branch</a>
    </div>
  </div>
</section>

<div class="max-w-[1280px] mx-auto my-0 p-[88px_32px_0] flex items-center justify-center gap-[22px]" aria-hidden="true">
  <svg width="220" height="22" viewBox="0 0 220 22" fill="none" stroke="#B08A5E" stroke-width="1.2" stroke-linecap="round"><path d="M0 5c18-5 37 5 55 0s37-5 55 0 37 5 55 0 37-5 55 0"></path><path d="M0 11c18-5 37 5 55 0s37-5 55 0 37 5 55 0 37-5 55 0"></path><path d="M0 17c18-5 37 5 55 0s37-5 55 0 37 5 55 0 37-5 55 0"></path></svg>
  <img class="w-[46px] h-[40px] object-contain" src="../assets/img/palms.png" alt="" width="46" height="40">
  <svg width="220" height="22" viewBox="0 0 220 22" fill="none" stroke="#B08A5E" stroke-width="1.2" stroke-linecap="round"><path d="M0 5c18-5 37 5 55 0s37-5 55 0 37 5 55 0 37-5 55 0"></path><path d="M0 11c18-5 37 5 55 0s37-5 55 0 37 5 55 0 37-5 55 0"></path><path d="M0 17c18-5 37 5 55 0s37-5 55 0 37 5 55 0 37-5 55 0"></path></svg>
</div>

<section class="max-w-[1280px] mx-auto my-0 p-[56px_32px_0]">
  <div class="flex flex-wrap justify-between items-end gap-[16px] mb-[28px]">
    <div class="flex flex-col gap-[10px]">
      <span class="inline-flex items-center gap-[10px] text-[12px] font-bold tracking-[0.2em] uppercase text-label"><span class="w-[24px] h-[1px] bg-label"></span>Cash rates</span>
      <h2 class="m-0 font-cormorantgaramond font-semibold text-[54px] leading-[1.02] tracking-[-0.01em]">Today in AED</h2>
    </div>
    <span class="inline-flex items-center gap-[8px] text-[14px] text-muted"><span class="w-[7px] h-[7px] rounded-[50%] bg-[#16A34A]"></span>Updated {{stamp}}</span>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(240px,_1fr))] gap-[16px]">
    <template data-each="strip" data-as="s">
      <div class="v3tile [border:1px_solid_#E6DCC8] rounded-[24px] p-[24px] flex flex-col gap-[22px] [transition:border-color_.2s]">
        <div class="flex items-center gap-[12px]">
          <img class="w-[44px] h-[33px] rounded-[6px] object-cover [box-shadow:0_0_0_1px_#E6DCC8]" src="{{s.flag}}" alt="" width="44" height="33">
          <span class="flex flex-col"><strong class="font-intertight text-[18px] tracking-[-0.02em]">{{s.code}}</strong><span class="text-[13px] text-muted">{{s.name}}</span></span>
        </div>
        <div class="grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[10px]">
          <span class="flex flex-col gap-[2px] p-[12px_14px] rounded-[14px] bg-surface"><span class="text-[12px] text-muted">We buy</span><strong class="font-intertight text-[22px] tracking-[-0.02em]">{{s.buy}}</strong></span>
          <span class="flex flex-col gap-[2px] p-[12px_14px] rounded-[14px] bg-surface"><span class="text-[12px] text-muted">We sell</span><strong class="font-intertight text-[22px] tracking-[-0.02em]">{{s.sell}}</strong></span>
        </div>
      </div>
    </template>
    <a class="rounded-[24px] p-[24px] bg-brand text-white no-underline flex flex-col justify-between gap-[22px]" href="rates.html">
      <span class="w-[44px] h-[44px] rounded-[12px] [background:rgba(255,255,255,0.16)] grid place-items-center"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"></path><path d="M14 7h7v7"></path></svg></span>
      <span class="flex justify-between items-end gap-[12px]"><strong class="font-intertight text-[22px] leading-[1.2] tracking-[-0.02em]">All 15 currencies<br>&amp; transfer rates</strong><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"></path></svg></span>
    </a>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px_0]">
  <div class="flex flex-col gap-[10px] mb-[28px] max-w-[640px]">
    <span class="inline-flex items-center gap-[10px] text-[12px] font-bold tracking-[0.2em] uppercase text-label"><span class="w-[24px] h-[1px] bg-label"></span>Services</span>
    <h2 class="m-0 font-cormorantgaramond font-semibold text-[54px] leading-[1.02] tracking-[-0.01em]">Everything you need to move money, done properly.</h2>
  </div>
  <div class="flex flex-wrap gap-[16px]">
    <article class="flex-[2_1_560px] min-w-0 min-h-[460px] relative rounded-[28px] overflow-hidden bg-deep text-white flex items-end">
      <img class="absolute inset-0 w-full h-full object-cover" src="../assets/img/floor.jpg" alt="">
      <div class="absolute inset-0 [background:linear-gradient(180deg,_rgba(10,15,28,0)_35%,_rgba(10,15,28,0.88)_100%)]" aria-hidden="true"></div>
      <div class="relative p-[32px] flex flex-col gap-[10px] max-w-[520px]">
        <span class="[align-self:flex-start] p-[6px_12px] rounded-[999px] [background:rgba(255,255,255,0.16)] text-[12px] font-semibold">Most popular</span>
        <h3 class="m-0 font-intertight font-bold text-[32px] tracking-[-0.03em]">Instant money transfers</h3>
        <p class="m-0 text-[16px] leading-[1.6] text-[#DCE4D8]">Send to your loved ones within minutes with cash pay-outs at agent outlets worldwide — no bank account needed.</p>
      </div>
    </article>
    <div class="flex-[1_1_320px] min-w-0 flex flex-col gap-[16px]">
      <article class="flex-[1] [border:1px_solid_#E6DCC8] rounded-[28px] p-[28px] flex flex-col gap-[14px]">
        <span class="w-[48px] h-[48px] rounded-[14px] bg-brand-soft text-brand grid place-items-center"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"></path></svg></span>
        <h3 class="m-0 font-intertight font-bold text-[22px] tracking-[-0.02em]">Outward remittances</h3>
        <p class="m-0 text-[15px] leading-[1.6] text-muted">Globally accepted remittance systems through trusted correspondent exchange houses.</p>
      </article>
      <article class="flex-[1] [border:1px_solid_#E6DCC8] rounded-[28px] p-[28px] flex flex-col gap-[14px]">
        <span class="w-[48px] h-[48px] rounded-[14px] bg-brand-soft text-brand grid place-items-center"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h11l-3-3M17 17H6l3 3"></path></svg></span>
        <h3 class="m-0 font-intertight font-bold text-[22px] tracking-[-0.02em]">Foreign currency exchange</h3>
        <p class="m-0 text-[15px] leading-[1.6] text-muted">Buy and sell most major currencies at every branch, at competitive rates.</p>
      </article>
    </div>
    <article class="flex-[1_1_100%] rounded-[28px] p-[28px_32px] bg-surface flex flex-wrap items-center gap-[24px]">
      <span class="flex-none w-[56px] h-[56px] rounded-[16px] bg-deep text-white grid place-items-center"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="2"></circle><path d="M12 7v6h5l2 6M12 13H8a4 4 0 1 0 5 5"></path></svg></span>
      <div class="flex-[1_1_360px] flex flex-col gap-[4px]">
        <h3 class="m-0 font-intertight font-bold text-[20px] tracking-[-0.02em]">Accessible for People of Determination</h3>
        <p class="m-0 text-[15px] leading-[1.6] text-muted">Step-free access, priority queueing and staff assistance at every branch.</p>
      </div>
      <a class="min-h-[48px] p-[0_20px] rounded-[12px] bg-white [border:1px_solid_#D9CDB5] text-deep font-semibold no-underline inline-flex items-center" href="branches.html">View branches</a>
    </article>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px_0]">
  <div class="flex flex-wrap justify-between items-end gap-[16px] mb-[28px]">
    <div class="flex flex-col gap-[10px]">
      <span class="inline-flex items-center gap-[10px] text-[12px] font-bold tracking-[0.2em] uppercase text-label"><span class="w-[24px] h-[1px] bg-label"></span>Destinations</span>
      <h2 class="m-0 font-cormorantgaramond font-semibold text-[54px] leading-[1.02] tracking-[-0.01em]">Where our customers send money</h2>
    </div>
    <span class="text-[14px] text-muted">Indicative transfer rate · 1 AED =</span>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fill,_minmax(190px,_1fr))] gap-[12px]">
    <template data-each="corridors" data-as="c">
      <a class="v3tile [border:1px_solid_#E6DCC8] rounded-[18px] p-[16px] no-underline text-deep flex flex-col gap-[14px] [transition:border-color_.2s]" href="rates.html">
        <span class="flex justify-between items-center"><img class="w-[36px] h-[27px] rounded-[5px] object-cover [box-shadow:0_0_0_1px_#E6DCC8]" src="{{c.flag}}" alt="" width="36" height="27"><span class="text-[12px] font-bold text-muted">{{c.code}}</span></span>
        <span class="flex flex-col gap-[2px]"><strong class="text-[15px] font-semibold">{{c.country}}</strong><span class="font-intertight text-[22px] font-bold tracking-[-0.02em]">{{c.rate}}</span></span>
      </a>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px_0]">
  <div class="flex flex-wrap gap-[48px] items-start">
    <div class="flex-[1_1_300px] flex flex-col gap-[10px]">
      <span class="inline-flex items-center gap-[10px] text-[12px] font-bold tracking-[0.2em] uppercase text-label"><span class="w-[24px] h-[1px] bg-label"></span>How it works</span>
      <h2 class="m-0 font-cormorantgaramond font-semibold text-[54px] leading-[1.02] tracking-[-0.01em]">Three steps. About ten minutes.</h2>
    </div>
    <ol class="flex-[2_1_640px] m-0 p-0 list-none grid [grid-template-columns:repeat(auto-fit,_minmax(200px,_1fr))] gap-[16px]">
      <li class="[border-top:2px_solid_#0B7A35] pt-[20px] flex flex-col gap-[8px]"><span class="font-intertight text-[14px] font-bold text-brand">01</span><strong class="text-[18px]">Bring your ID</strong><span class="text-[15px] leading-[1.6] text-muted">Emirates ID or passport to keep every transfer secure.</span></li>
      <li class="[border-top:2px_solid_#D9CDB5] pt-[20px] flex flex-col gap-[8px]"><span class="font-intertight text-[14px] font-bold text-muted">02</span><strong class="text-[18px]">Share recipient details</strong><span class="text-[15px] leading-[1.6] text-muted">Name, number and location — or their bank details.</span></li>
      <li class="[border-top:2px_solid_#D9CDB5] pt-[20px] flex flex-col gap-[8px]"><span class="font-intertight text-[14px] font-bold text-muted">03</span><strong class="text-[18px]">Money arrives fast</strong><span class="text-[15px] leading-[1.6] text-muted">Usually within minutes. Keep your receipt to track it.</span></li>
    </ol>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px_0]">
  <div class="flex flex-wrap justify-between items-end gap-[16px] mb-[28px]">
    <div class="flex flex-col gap-[10px]">
      <span class="inline-flex items-center gap-[10px] text-[12px] font-bold tracking-[0.2em] uppercase text-label"><span class="w-[24px] h-[1px] bg-label"></span>Branches</span>
      <h2 class="m-0 font-cormorantgaramond font-semibold text-[54px] leading-[1.02] tracking-[-0.01em]">Visit us in person</h2>
    </div>
    <a class="font-semibold no-underline min-h-[44px] inline-flex items-center gap-[6px]" href="branches.html">All branch details <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(320px,_1fr))] gap-[16px]">
    <template data-each="branches" data-as="b">
      <article class="[border:1px_solid_#E6DCC8] rounded-[24px] p-[10px] flex flex-col">
        <img class="block w-full h-[220px] object-cover rounded-[16px] bg-surface" src="{{b.img}}" alt="{{b.name}}">
        <div class="p-[18px_12px_12px] flex flex-col gap-[14px] flex-[1]">
          <div class="flex justify-between items-start gap-[10px]">
            <div class="flex flex-col gap-[2px]"><h3 class="m-0 font-intertight font-bold text-[21px] tracking-[-0.02em]">{{b.name}}</h3><span class="text-[14px] text-muted">{{b.city}}</span></div>
            <span class="inline-flex items-center gap-[6px] p-[5px_10px] rounded-[999px] bg-[#ECFDF3] text-[#087A2C] text-[12px] font-semibold"><span class="w-[6px] h-[6px] rounded-[50%] bg-[#16A34A]"></span>Open</span>
          </div>
          <dl class="m-0 grid [grid-template-columns:72px_1fr] gap-[6px_10px] text-[14px] leading-[1.5]">
            <dt class="text-muted">Sat–Thu</dt><dd class="m-0 font-medium">{{b.week}}</dd>
            <dt class="text-muted">Friday</dt><dd class="m-0 font-medium whitespace-pre-line">{{b.fri}}</dd>
            <dt class="text-muted">Phone</dt><dd class="m-0 font-medium">{{b.phone}}</dd>
          </dl>
          <div class="flex gap-[8px] mt-[auto]">
            <a class="flex-[1] min-h-[46px] rounded-[12px] bg-deep text-white font-semibold text-[14px] no-underline flex items-center justify-center" href="{{b.tel}}">Call</a>
            <a class="flex-[1] min-h-[46px] rounded-[12px] [border:1px_solid_#D9CDB5] text-deep font-semibold text-[14px] no-underline flex items-center justify-center" href="branches.html">Directions</a>
          </div>
        </div>
      </article>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px_0] flex flex-wrap gap-[48px]">
  <div class="flex-[1_1_300px] flex flex-col gap-[14px]">
    <span class="inline-flex items-center gap-[10px] text-[12px] font-bold tracking-[0.2em] uppercase text-label"><span class="w-[24px] h-[1px] bg-label"></span>FAQ</span>
    <h2 class="m-0 font-cormorantgaramond font-semibold text-[54px] leading-[1.02] tracking-[-0.01em]">Good questions, clear answers.</h2>
    <a class="[align-self:flex-start] font-semibold no-underline min-h-[44px] inline-flex items-center gap-[6px]" href="contact.html">Still unsure? Contact us <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
  </div>
  <div class="flex-[2_1_600px] flex flex-col gap-[10px]">
    <template data-each="faqs" data-as="f">
      <details class="[border:1px_solid_#E6DCC8] rounded-[18px] p-[0_22px]">
        <summary class="flex justify-between items-center gap-[16px] min-h-[68px] text-[17px] font-semibold">{{f.q}}
          <svg class="v3plus flex-none [transition:transform_.2s]" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0B7A35" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg>
        </summary>
        <p class="m-[0_0_20px] text-[15px] leading-[1.7] text-muted whitespace-pre-line">{{f.a}}</p>
      </details>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px]">
  <div class="rounded-[32px] bg-deep text-white overflow-hidden flex flex-wrap">
    <div class="flex-[1.2_1_480px] p-[56px] flex flex-col gap-[20px] justify-center relative overflow-hidden">
      <img class="absolute right-[-40px] bottom-[-40px] w-[260px] h-[auto] [filter:brightness(0)_invert(1)] [opacity:0.06] pointer-events-none" src="../assets/img/palms.png" alt="">
      <h2 class="m-0 font-cormorantgaramond font-semibold text-[58px] leading-[1] tracking-[-0.01em]">Need today's rate?<br><span class="italic text-[#E3C9A0]">Ask us on WhatsApp.</span></h2>
      <p class="m-0 text-[17px] text-[#BFCBBD]">Our team replies in minutes, seven days a week.</p>
      <div class="flex flex-wrap gap-[12px]">
        <a class="min-h-[54px] p-[0_24px] rounded-[14px] bg-white text-deep font-semibold no-underline inline-flex items-center gap-[10px]" href="https://wa.me/971504131858"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg>+971 50 413 1858</a>
        <a class="min-h-[54px] p-[0_24px] rounded-[14px] [border:1px_solid_rgba(255,255,255,0.25)] text-white font-semibold no-underline inline-flex items-center" href="branches.html">Find a branch</a>
      </div>
    </div>
    <img class="flex-[1_1_380px] min-w-0 min-h-[340px] object-cover" src="../assets/img/kiosks.jpg" alt="">
  </div>
</section>

<template data-part="V3Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { amount: '1,000', cur: 'INR' }; }
  renderVals() {
    const F = { US: '../assets/flags/us.svg', IN: '../assets/flags/in.svg', PK: '../assets/flags/pk.svg', EG: '../assets/flags/eg.svg', SA: '../assets/flags/sa.svg', OM: '../assets/flags/om.svg', QA: '../assets/flags/qa.svg', KW: '../assets/flags/kw.svg', BH: '../assets/flags/bh.svg', YE: '../assets/flags/ye.svg', LK: '../assets/flags/lk.svg', MA: '../assets/flags/ma.svg', TH: '../assets/flags/th.svg' };
    const R = [
      ['IN', 'India', 'INR', 23.95], ['PK', 'Pakistan', 'PKR', 76.40], ['EG', 'Egypt', 'EGP', 13.20], ['LK', 'Sri Lanka', 'LKR', 81.70],
      ['YE', 'Yemen', 'YER', 68.10], ['SA', 'Saudi Arabia', 'SAR', 1.0210], ['OM', 'Oman', 'OMR', 0.1048], ['QA', 'Qatar', 'QAR', 0.9912],
      ['KW', 'Kuwait', 'KWD', 0.0836], ['BH', 'Bahrain', 'BHD', 0.1026], ['MA', 'Morocco', 'MAD', 2.52], ['TH', 'Thailand', 'THB', 8.85]
    ].map(([cc, country, code, rate]) => ({ cc, country, code, rate, flag: F[cc] }));
    const cur = this.state.cur;
    const sel = R.find((r) => r.code === cur) || R[0];
    const amt = parseFloat(String(this.state.amount).replace(/,/g, '')) || 0;
    const now = new Date();
    const stamp = now.toLocaleDateString('en-GB', { timeZone: 'Asia/Dubai', day: '2-digit', month: 'short', year: 'numeric' }) + ' · ' + now.toLocaleTimeString('en-US', { timeZone: 'Asia/Dubai', hour: 'numeric', minute: '2-digit' }) + ' GST';
    return {
      stamp,
      amount: this.state.amount,
      onAmount: (e) => this.setState({ amount: e.target.value.replace(/[^0-9.,]/g, '') }),
      chips: ['INR', 'PKR', 'EGP', 'LKR', 'YER', 'SAR'].map((code) => ({ code, flag: (R.find((r) => r.code === code) || {}).flag, on: code === cur, off: code !== cur, pick: () => this.setState({ cur: code }) })),
      cur, curName: sel.country, rate: sel.rate,
      received: (amt * sel.rate).toLocaleString('en-US', { maximumFractionDigits: 2 }),
      corridors: R.map((r) => ({ ...r, rate: r.rate.toLocaleString('en-US', { maximumFractionDigits: 4 }) })),
      strip: [
        { flag: F.US, code: 'USD', name: 'US Dollar', buy: '3.6550', sell: '3.6800' },
        { flag: F.SA, code: 'SAR', name: 'Saudi Riyal', buy: '0.9700', sell: '0.9850' },
        { flag: F.IN, code: 'INR', name: 'Indian Rupee', buy: '0.0410', sell: '0.0430' }
      ],
      branches: [
        { name: 'Baniyas Branch', city: 'Abu Dhabi', img: '../assets/img/store-green.jpg', week: '8:30 AM – 10:30 PM', fri: '9:00 AM – 12:00 PM\n4:30 PM – 10:00 PM', phone: '+971 2 585 8444', tel: 'tel:+97125858444' },
        { name: 'Al Ain Branch', city: 'Al Ain', img: '../assets/img/reception.jpg', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 8:30 PM', phone: '+971 3 781 7751', tel: 'tel:+97137817751' },
        { name: 'Downtown Dubai Branch', city: 'Dubai', img: '../assets/img/floor.jpg', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 10:00 PM', phone: '+971 50 413 1858', tel: 'tel:+971504131858' }
      ],
      faqs: [
        { q: 'How do I send money?', a: 'Visit any Oasis branch with a valid ID and your recipient’s name, contact details and location (or bank details). Our team completes the transfer for you.' },
        { q: 'Is my money safe with Oasis Exchange?', a: 'Yes. We are licensed by the Central Bank of the UAE and follow strict security, compliance and anti-money-laundering standards on every transaction.' },
        { q: 'What verification do I need?', a: 'A valid government-issued ID such as your Emirates ID or passport.' },
        { q: 'How do I make a complaint?', a: 'Visit any branch, call +971 3 781 7751 (Al Ain) or +971 2 585 8444 (Baniyas), WhatsApp +971 50 413 1858, or email complaints@oasisexchange.ae.\nWe acknowledge within 2 business days and aim to respond within 6 business days on average.' }
      ]
    };
  }
});
