Oasis.define('V2Home', `
<div class="font-manrope text-ink bg-page min-h-screen">
<template data-part="V2Header" data-active="home"></template>

<section class="relative overflow-hidden bg-deep text-white">
  <img class="absolute inset-0 w-full h-full object-cover" src="../assets/img/atrium.jpg" alt="">
  <div class="absolute inset-0 [background:linear-gradient(90deg,_rgba(18,38,27,0.96)_0%,_rgba(18,38,27,0.82)_45%,_rgba(18,38,27,0.35)_100%)]" aria-hidden="true"></div>
  <div class="relative max-w-[1280px] mx-auto my-0 p-[96px_32px_168px] flex flex-wrap gap-[56px] items-center">
    <div class="flex-[1.2_1_520px] min-w-0 flex flex-col gap-[28px]">
      <span class="[align-self:flex-start] inline-flex items-center gap-[10px] p-[6px_16px_6px_6px] rounded-[999px] [background:rgba(255,255,255,0.08)] [border:1px_solid_rgba(200,168,102,0.4)] text-[13px] font-semibold text-accent-soft"><span class="p-[5px_11px] rounded-[999px] bg-accent text-deep text-[11px] font-extrabold tracking-[0.14em]">CBUAE</span>Licensed money transfer &amp; exchange</span>
      <h1 class="m-0 font-fraunces font-normal text-[80px] leading-[1] tracking-[-0.03em]">Your money,<br><span class="italic text-accent-soft">moved with care.</span></h1>
      <p class="m-0 text-[19px] leading-[1.7] text-on-deep max-w-[540px]">International transfers and foreign currency exchange with great rates and no hidden fees — delivered with personal service at three branches across the UAE.</p>
      <div class="flex flex-wrap gap-[14px] pt-[6px]">
        <a class="min-h-[58px] p-[0_30px] rounded-[999px] bg-accent text-deep font-extrabold text-[16px] no-underline inline-flex items-center gap-[10px]" href="rates.html">View today's rates
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
        <a class="min-h-[58px] p-[0_30px] rounded-[999px] [border:1px_solid_rgba(255,255,255,0.4)] text-white font-bold text-[16px] no-underline inline-flex items-center" href="branches.html">Find a branch</a>
      </div>
      <ul class="m-0 p-[22px_0_0] list-none flex flex-wrap gap-[14px_30px] [border-top:1px_solid_rgba(255,255,255,0.14)] text-[14px] text-on-deep">
        <li class="inline-flex items-center gap-[10px]"><span class="w-[30px] h-[30px] rounded-[50%] [border:1px_solid_rgba(200,168,102,0.5)] grid place-items-center"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E6CF9C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg></span>No hidden fees</li>
        <li class="inline-flex items-center gap-[10px]"><span class="w-[30px] h-[30px] rounded-[50%] [border:1px_solid_rgba(200,168,102,0.5)] grid place-items-center"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E6CF9C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path><circle cx="12" cy="10" r="2.5"></circle></svg></span>Abu Dhabi · Al Ain · Downtown Dubai</li>
        <li class="inline-flex items-center gap-[10px]"><span class="w-[30px] h-[30px] rounded-[50%] [border:1px_solid_rgba(200,168,102,0.5)] grid place-items-center"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E6CF9C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg></span>Open 7 days a week</li>
      </ul>
    </div>

    <div class="flex-[1_1_400px] max-w-[460px] min-w-0 rounded-[28px] p-[30px] [background:rgba(18,38,27,0.55)] [border:1px_solid_rgba(255,255,255,0.18)] [backdrop-filter:blur(18px)] [-webkit-backdrop-filter:blur(18px)] [box-shadow:0_40px_80px_-30px_rgba(0,0,0,0.6)] flex flex-col gap-[20px]">
      <div class="flex justify-between items-center">
        <h2 class="m-0 font-fraunces font-medium text-[24px]">Rate calculator</h2>
        <span class="inline-flex items-center gap-[8px] text-[12px] font-bold text-accent-soft tracking-[0.08em] uppercase"><span class="w-[7px] h-[7px] rounded-[50%] bg-[#4ADE80]"></span>Today</span>
      </div>
      <div class="flex flex-col gap-[8px] p-[16px_18px] rounded-[18px] [background:rgba(255,255,255,0.07)] [border:1px_solid_rgba(255,255,255,0.12)]">
        <label class="text-[12px] font-bold tracking-[0.12em] uppercase text-on-deep-muted" for="amt">You send</label>
        <div class="flex items-center gap-[12px]">
          <input class="flex-[1] min-w-0 border-0 [outline:none] bg-transparent text-white font-fraunces text-[38px] font-medium p-0" id="amt" inputmode="decimal" value="{{amount}}" onChange="{{onAmount}}">
          <span class="inline-flex items-center gap-[8px] font-extrabold text-[15px] tracking-[0.06em]"><img class="w-[24px] h-[18px] rounded-[3px] object-cover" src="../assets/flags/ae.svg" alt="" width="24" height="18">AED</span>
        </div>
      </div>
      <div class="flex flex-col gap-[10px]">
        <span class="text-[12px] font-bold tracking-[0.12em] uppercase text-on-deep-muted">They receive in</span>
        <div class="grid [grid-template-columns:repeat(3,_minmax(0,_1fr))] gap-[8px]">
          <template data-each="chips" data-as="c">
            <template data-if="c.on">
              <button class="min-h-[46px] rounded-[999px] [border:1px_solid_#C8A866] bg-accent text-deep font-inherit font-extrabold text-[14px] cursor-pointer inline-flex items-center justify-center gap-[8px]" type="button" onClick="{{c.pick}}" aria-pressed="true"><img class="w-[20px] h-[15px] rounded-[3px] object-cover" src="{{c.flag}}" alt="" width="20" height="15">{{c.code}}</button>
            </template>
            <template data-if="c.off">
              <button class="min-h-[46px] rounded-[999px] [border:1px_solid_rgba(255,255,255,0.2)] bg-transparent text-white font-inherit font-semibold text-[14px] cursor-pointer inline-flex items-center justify-center gap-[8px]" type="button" onClick="{{c.pick}}" aria-pressed="false"><img class="w-[20px] h-[15px] rounded-[3px] object-cover" src="{{c.flag}}" alt="" width="20" height="15">{{c.code}}</button>
            </template>
          </template>
        </div>
      </div>
      <div class="pt-[18px] [border-top:1px_solid_rgba(255,255,255,0.14)] flex flex-col gap-[4px]">
        <span class="text-[14px] text-on-deep-muted">Recipient gets approx. · {{curName}}</span>
        <span class="font-fraunces text-[44px] font-medium tracking-[-0.02em] leading-[1.1]">{{received}} <span class="font-manrope text-[16px] font-extrabold text-accent-soft">{{cur}}</span></span>
        <span class="text-[13px] text-on-deep-muted">1 AED = {{rate}} {{cur}} · indicative</span>
      </div>
      <a class="min-h-[56px] rounded-[999px] bg-white text-deep font-extrabold no-underline flex items-center justify-center" href="branches.html">Complete at a branch</a>
    </div>
  </div>
</section>

<section class="max-w-[1280px] m-[-88px_auto_0] p-[0_32px] relative">
  <div class="bg-white rounded-[26px] [box-shadow:0_30px_60px_-30px_rgba(18,38,27,0.35)] flex flex-wrap overflow-hidden">
    <div class="flex-[1_1_220px] p-[28px_30px] bg-brand text-white flex flex-col justify-center gap-[6px]">
      <span class="text-[12px] font-extrabold tracking-[0.2em] uppercase text-accent">Cash rates</span>
      <strong class="font-fraunces font-medium text-[24px]">Today in AED</strong>
      <span class="inline-flex items-center gap-[8px] text-[12px] text-on-deep-muted"><span class="w-[6px] h-[6px] rounded-[50%] bg-[#4ADE80]"></span>{{stamp}}</span>
      <a class="text-accent-soft font-bold text-[14px] no-underline min-h-[32px] inline-flex items-center gap-[6px]" href="rates.html">All currencies <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
    </div>
    <template data-each="strip" data-as="s">
      <div class="flex-[1_1_210px] p-[26px_28px] [border-left:1px_solid_#EEE9DF] flex flex-col gap-[14px]">
        <div class="flex items-center gap-[10px]">
          <img class="w-[40px] h-[30px] rounded-[6px] object-cover [box-shadow:0_0_0_1px_#E7E1D5]" src="{{s.flag}}" alt="" width="40" height="30">
          <span class="flex flex-col leading-[1.25]"><strong class="text-[16px] tracking-[0.04em]">{{s.code}}</strong><span class="text-[12px] text-muted">{{s.name}}</span></span>
        </div>
        <div class="flex gap-[18px] text-[13px] text-muted">
          <span class="flex flex-col gap-[2px]">Buy<strong class="text-[17px] text-ink tabular-nums">{{s.buy}}</strong></span>
          <span class="flex flex-col gap-[2px]">Sell<strong class="text-[17px] text-ink tabular-nums">{{s.sell}}</strong></span>
        </div>
      </div>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[128px_32px_0] flex flex-wrap gap-[64px] items-end">
  <div class="flex-[1.3_1_520px] flex flex-col gap-[22px]">
    <span class="inline-flex items-center gap-[14px] text-[12px] font-extrabold tracking-[0.24em] uppercase text-label"><span class="w-[40px] h-[1px] bg-label"></span>About Oasis</span>
    <h2 class="m-0 font-fraunces font-normal text-[56px] leading-[1.08] tracking-[-0.025em]">A modern exchange house built on <span class="italic text-label">trust, value</span> and simplicity.</h2>
  </div>
  <div class="flex-[1_1_380px] flex flex-col gap-[22px]">
    <p class="m-0 text-[17px] leading-[1.8] text-body">We help families and businesses across the UAE send money home and exchange currency — quickly, transparently and with the personal attention you deserve.</p>
    <a class="[align-self:flex-start] font-extrabold no-underline inline-flex items-center gap-[10px] min-h-[44px] [border-bottom:1px_solid_#0B5E2C]" href="about.html">Our story <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
  </div>
</section>
<section class="max-w-[1280px] mx-auto my-0 p-[56px_32px_0]">
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(220px,_1fr))] [border-top:1px_solid_#DCD3C1]">
    <template data-each="stats" data-as="s">
      <div class="p-[28px_24px_0_0] flex flex-col gap-[6px]">
        <strong class="font-fraunces font-normal text-[56px] leading-[1] text-brand">{{s.v}}</strong>
        <span class="text-[15px] text-muted">{{s.l}}</span>
      </div>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[128px_32px_0]">
  <div class="flex flex-wrap justify-between items-end gap-[20px] mb-[40px]">
    <div class="flex flex-col gap-[16px] max-w-[640px]">
      <span class="inline-flex items-center gap-[14px] text-[12px] font-extrabold tracking-[0.24em] uppercase text-label"><span class="w-[40px] h-[1px] bg-label"></span>Services</span>
      <h2 class="m-0 font-fraunces font-normal text-[52px] leading-[1.08] tracking-[-0.025em]">Everything you need, under one roof</h2>
    </div>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(320px,_1fr))] gap-[20px]">
    <template data-each="services" data-as="s">
      <article class="v2card relative h-[520px] rounded-[28px] overflow-hidden bg-brand text-white">
        <img class="absolute inset-0 w-full h-full object-cover" src="{{s.img}}" alt="">
        <div class="absolute inset-0 [background:linear-gradient(180deg,_rgba(18,38,27,0.05)_30%,_rgba(18,38,27,0.92)_100%)]" aria-hidden="true"></div>
        <div class="absolute left-[0] right-[0] bottom-[0] p-[32px] flex flex-col gap-[12px]">
          <span class="font-fraunces text-[18px] text-accent-soft">{{s.n}}</span>
          <h3 class="m-0 font-fraunces font-medium text-[30px] leading-[1.15]">{{s.t}}</h3>
          <p class="m-0 text-[15px] leading-[1.65] text-on-deep">{{s.d}}</p>
        </div>
      </article>
    </template>
  </div>
</section>

<section class="bg-deep text-white mt-[128px]">
  <div class="max-w-[1280px] mx-auto my-0 p-[112px_32px] flex flex-wrap gap-[64px]">
    <div class="flex-[1_1_340px] flex flex-col gap-[22px]">
      <span class="inline-flex items-center gap-[14px] text-[12px] font-extrabold tracking-[0.24em] uppercase text-accent"><span class="w-[40px] h-[1px] bg-accent"></span>Destinations</span>
      <h2 class="m-0 font-fraunces font-normal text-[52px] leading-[1.08] tracking-[-0.025em]">Where our customers send money</h2>
      <p class="m-0 text-[16px] leading-[1.75] text-on-deep-muted">Indicative transfer rates for our most popular corridors. Confirm the live rate at any branch.</p>
      <a class="[align-self:flex-start] min-h-[54px] p-[0_26px] rounded-[999px] [border:1px_solid_#C8A866] text-accent-soft font-extrabold no-underline inline-flex items-center" href="rates.html">Full rates table</a>
    </div>
    <div class="flex-[1.6_1_560px] grid [grid-template-columns:repeat(auto-fit,_minmax(260px,_1fr))] [column-gap:48px]">
      <template data-each="corridors" data-as="c">
        <a class="flex items-center gap-[16px] p-[18px_0] [border-bottom:1px_solid_rgba(255,255,255,0.1)] no-underline text-white" href="rates.html">
          <img class="flex-none w-[36px] h-[27px] rounded-[5px] object-cover [box-shadow:0_0_0_1px_rgba(200,168,102,0.4)]" src="{{c.flag}}" alt="" width="36" height="27">
          <span class="flex-[1] text-[17px] font-semibold">{{c.country}}</span>
          <span class="font-fraunces text-[20px] tabular-nums">{{c.rate}}</span>
          <span class="w-[38px] text-[12px] font-extrabold text-on-deep-muted">{{c.code}}</span>
        </a>
      </template>
    </div>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[128px_32px_0]">
  <div class="flex flex-wrap justify-between items-end gap-[20px] mb-[40px]">
    <div class="flex flex-col gap-[16px] max-w-[640px]">
      <span class="inline-flex items-center gap-[14px] text-[12px] font-extrabold tracking-[0.24em] uppercase text-label"><span class="w-[40px] h-[1px] bg-label"></span>Visit us</span>
      <h2 class="m-0 font-fraunces font-normal text-[52px] leading-[1.08] tracking-[-0.025em]">Three branches. One standard.</h2>
    </div>
    <a class="font-extrabold no-underline inline-flex items-center gap-[10px] min-h-[44px] [border-bottom:1px_solid_#0B5E2C]" href="branches.html">All branch details <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(330px,_1fr))] gap-[20px]">
    <template data-each="branches" data-as="b">
      <article class="v2card bg-white rounded-[28px] overflow-hidden flex flex-col [box-shadow:0_1px_0_#E7E1D5]">
        <div class="h-[300px] relative overflow-hidden bg-line-soft">
          <img class="absolute inset-0 w-full h-full object-cover" src="{{b.img}}" alt="{{b.name}}">
          <span class="absolute left-[18px] top-[18px] p-[7px_14px] rounded-[999px] [background:rgba(247,244,238,0.92)] text-deep text-[12px] font-extrabold tracking-[0.12em] uppercase">{{b.city}}</span>
        </div>
        <div class="p-[28px] flex flex-col gap-[18px] flex-[1]">
          <h3 class="m-0 font-fraunces font-medium text-[28px]">{{b.name}}</h3>
          <dl class="m-0 grid [grid-template-columns:80px_1fr] gap-[8px_14px] text-[14px] leading-[1.5]">
            <dt class="text-muted">Sat – Thu</dt><dd class="m-0 font-semibold">{{b.week}}</dd>
            <dt class="text-muted">Friday</dt><dd class="m-0 font-semibold whitespace-pre-line">{{b.fri}}</dd>
          </dl>
          <div class="flex gap-[10px] mt-[auto]">
            <a class="flex-[1] min-h-[50px] rounded-[999px] bg-brand text-white font-extrabold text-[14px] no-underline inline-flex items-center justify-center" href="{{b.tel}}">Call</a>
            <a class="flex-[1] min-h-[50px] rounded-[999px] [border:1px_solid_#DCD3C1] text-ink font-extrabold text-[14px] no-underline inline-flex items-center justify-center" href="branches.html">Directions</a>
          </div>
        </div>
      </article>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[128px_32px_0]">
  <div class="bg-white rounded-[32px] p-[56px] flex flex-wrap gap-[56px] items-center">
    <div class="flex-[0_0_auto] grid place-items-center">
      <svg role="img" aria-label="Licensed by the Central Bank of the UAE" width="200" height="200" viewBox="0 0 200 200">
        <defs><path id="v2ring" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0"></path></defs>
        <circle cx="100" cy="100" r="96" fill="#12261B"></circle>
        <circle cx="100" cy="100" r="88" fill="none" stroke="#C8A866" stroke-width="1"></circle>
        <circle cx="100" cy="100" r="56" fill="none" stroke="#C8A866" stroke-width="1"></circle>
        <text font-family="Manrope, sans-serif" font-size="11" font-weight="800" letter-spacing="3.6" fill="#E6CF9C"><textPath href="#v2ring">LICENSED · CENTRAL BANK OF THE UAE ·</textPath></text>
        <path d="M84 100l11 11 22-24" fill="none" stroke="#E6CF9C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    </div>
    <div class="flex-[1_1_520px] flex flex-col gap-[30px]">
      <h2 class="m-0 font-fraunces font-normal text-[42px] leading-[1.12] tracking-[-0.02em]">Send money in three simple steps</h2>
      <ol class="m-0 p-0 list-none grid [grid-template-columns:repeat(auto-fit,_minmax(200px,_1fr))] gap-[28px]">
        <li class="flex flex-col gap-[10px] pt-[18px] [border-top:1px_solid_#C8A866]">
          <span class="font-fraunces text-[18px] text-label">01</span>
          <strong class="text-[18px]">Bring your ID</strong>
          <span class="text-[15px] leading-[1.6] text-muted">Emirates ID or passport to keep every transfer secure.</span>
        </li>
        <li class="flex flex-col gap-[10px] pt-[18px] [border-top:1px_solid_#C8A866]">
          <span class="font-fraunces text-[18px] text-label">02</span>
          <strong class="text-[18px]">Share recipient details</strong>
          <span class="text-[15px] leading-[1.6] text-muted">Name, contact number and location — or bank details.</span>
        </li>
        <li class="flex flex-col gap-[10px] pt-[18px] [border-top:1px_solid_#C8A866]">
          <span class="font-fraunces text-[18px] text-label">03</span>
          <strong class="text-[18px]">Money arrives fast</strong>
          <span class="text-[15px] leading-[1.6] text-muted">Usually within minutes. Keep your receipt to track it.</span>
        </li>
      </ol>
    </div>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[128px_32px_0] flex flex-wrap gap-[64px]">
  <div class="flex-[1_1_320px] flex flex-col gap-[18px]">
    <span class="inline-flex items-center gap-[14px] text-[12px] font-extrabold tracking-[0.24em] uppercase text-label"><span class="w-[40px] h-[1px] bg-label"></span>FAQ</span>
    <h2 class="m-0 font-fraunces font-normal text-[52px] leading-[1.08] tracking-[-0.025em]">Questions, <span class="italic">answered</span></h2>
    <a class="[align-self:flex-start] min-h-[54px] p-[0_26px] rounded-[999px] bg-brand text-white font-extrabold no-underline inline-flex items-center mt-[8px]" href="contact.html">Ask our team</a>
  </div>
  <div class="flex-[1.6_1_560px] flex flex-col [border-top:1px_solid_#DCD3C1]">
    <template data-each="faqs" data-as="f">
      <details class="[border-bottom:1px_solid_#DCD3C1]">
        <summary class="flex justify-between items-center gap-[20px] min-h-[84px] font-fraunces text-[22px] font-medium">{{f.q}}
          <svg class="v2plus flex-none [transition:transform_.25s]" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7E4F25" stroke-width="1.8" stroke-linecap="round"><path d="M12 4v16M4 12h16"></path></svg>
        </summary>
        <p class="m-[0_0_26px] text-[16px] leading-[1.75] text-muted whitespace-pre-line max-w-[680px]">{{f.a}}</p>
      </details>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[128px_32px]">
  <div class="relative rounded-[36px] overflow-hidden min-h-[420px] flex items-center bg-deep">
    <img class="absolute inset-0 w-full h-full object-cover" src="../assets/img/store-green.jpg" alt="">
    <div class="absolute inset-0 [background:linear-gradient(90deg,_rgba(18,38,27,0.94)_0%,_rgba(18,38,27,0.7)_55%,_rgba(18,38,27,0.2)_100%)]" aria-hidden="true"></div>
    <div class="relative p-[64px] flex flex-col gap-[22px] max-w-[640px] text-white">
      <h2 class="m-0 font-fraunces font-normal text-[56px] leading-[1.05] tracking-[-0.025em]">Visit your nearest <span class="italic text-accent-soft">Oasis</span></h2>
      <p class="m-0 text-[17px] leading-[1.7] text-on-deep">Friendly experts, great rates and no hidden fees — seven days a week.</p>
      <div class="flex flex-wrap gap-[12px]">
        <a class="min-h-[56px] p-[0_28px] rounded-[999px] bg-accent text-deep font-extrabold no-underline inline-flex items-center" href="branches.html">Find a branch</a>
        <a class="min-h-[56px] p-[0_28px] rounded-[999px] [border:1px_solid_rgba(255,255,255,0.4)] text-white font-bold no-underline inline-flex items-center" href="https://wa.me/971504131858">WhatsApp us</a>
      </div>
    </div>
  </div>
</section>

<template data-part="V2Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { amount: '1,000', cur: 'INR' }; }
  renderVals() {
    const R = [
      { cc: 'IN', country: 'India', code: 'INR', rate: 23.95 },
      { cc: 'PK', country: 'Pakistan', code: 'PKR', rate: 76.40 },
      { cc: 'EG', country: 'Egypt', code: 'EGP', rate: 13.20 },
      { cc: 'LK', country: 'Sri Lanka', code: 'LKR', rate: 81.70 },
      { cc: 'YE', country: 'Yemen', code: 'YER', rate: 68.10 },
      { cc: 'SA', country: 'Saudi Arabia', code: 'SAR', rate: 1.0210 },
      { cc: 'OM', country: 'Oman', code: 'OMR', rate: 0.1048 },
      { cc: 'QA', country: 'Qatar', code: 'QAR', rate: 0.9912 },
      { cc: 'KW', country: 'Kuwait', code: 'KWD', rate: 0.0836 },
      { cc: 'BH', country: 'Bahrain', code: 'BHD', rate: 0.1026 },
      { cc: 'MA', country: 'Morocco', code: 'MAD', rate: 2.52 },
      { cc: 'TH', country: 'Thailand', code: 'THB', rate: 8.85 }
    ];
    const F = { US: '../assets/flags/us.svg', EU: '../assets/flags/eu.svg', GB: '../assets/flags/gb.svg', IN: '../assets/flags/in.svg', PK: '../assets/flags/pk.svg', EG: '../assets/flags/eg.svg', SA: '../assets/flags/sa.svg', OM: '../assets/flags/om.svg', QA: '../assets/flags/qa.svg', KW: '../assets/flags/kw.svg', BH: '../assets/flags/bh.svg', YE: '../assets/flags/ye.svg', LK: '../assets/flags/lk.svg', MA: '../assets/flags/ma.svg', TH: '../assets/flags/th.svg' };
    R.forEach((r) => { r.flag = F[r.cc]; });
    const cur = this.state.cur;
    const sel = R.find((r) => r.code === cur) || R[0];
    const now = new Date();
    const stamp = now.toLocaleDateString('en-GB', { timeZone: 'Asia/Dubai', day: '2-digit', month: 'short', year: 'numeric' }) + ' · ' + now.toLocaleTimeString('en-US', { timeZone: 'Asia/Dubai', hour: 'numeric', minute: '2-digit' }) + ' GST';
    const amt = parseFloat(String(this.state.amount).replace(/,/g, '')) || 0;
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
      stats: [
        { v: '0', l: 'Hidden fees, ever' },
        { v: '3', l: 'Branches across the UAE' },
        { v: '12+', l: 'Popular destinations' },
        { v: '7', l: 'Days a week' }
      ],
      services: [
        { n: 'I', t: 'Instant money transfers', d: 'Send to loved ones within minutes with cash pay-outs at agent outlets worldwide — no bank account needed.', img: '../assets/img/floor.jpg' },
        { n: 'II', t: 'Outward remittances', d: 'Globally accepted remittance systems through our correspondent exchange houses.', img: '../assets/img/reception.jpg' },
        { n: 'III', t: 'Foreign currency exchange', d: 'Buy and sell most major currencies at every branch at competitive rates.', img: '../assets/img/counter-green.jpg' }
      ],
      branches: [
        { name: 'Baniyas Branch', city: 'Abu Dhabi', img: '../assets/img/store-green.jpg', week: '8:30 AM – 10:30 PM', fri: '9:00 AM – 12:00 PM\n4:30 PM – 10:00 PM', tel: 'tel:+97125858444' },
        { name: 'Al Ain Branch', city: 'Al Ain', img: '../assets/img/reception.jpg', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 8:30 PM', tel: 'tel:+97137817751' },
        { name: 'Downtown Dubai Branch', city: 'Dubai', img: '../assets/img/floor.jpg', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 10:00 PM', tel: 'tel:+971504131858' }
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
