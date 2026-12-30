Oasis.define('Main', `
<div class="font-body text-ink bg-page min-h-screen">

<template data-part="Header" data-active="home"></template>

<section class="bg-deep text-white relative overflow-hidden">
  <img class="absolute left-[0] bottom-[0] w-full h-[545px] object-cover [object-position:0_0]" src="../assets/img/hero-green.jpg" alt="Customers being served at an Oasis Exchange counter">
  <div class="max-w-[1240px] mx-auto my-0 p-[64px_24px_72px] min-h-[940px] box-border flex flex-wrap gap-[64px] items-start relative">
    <div class="flex-[1_1_500px] min-w-0 flex flex-col gap-[26px]">
      <span class="[align-self:flex-start] inline-flex items-center gap-[10px] p-[6px_14px_6px_6px] rounded-[999px] [background:rgba(255,255,255,0.08)] [border:1px_solid_rgba(255,255,255,0.14)] text-[14px] font-semibold text-[#E7EFE2]">
        <span class="p-[4px_10px] rounded-[999px] bg-brand text-white text-[12px] font-bold">CBUAE</span>
        Licensed &amp; regulated exchange house
      </span>
      <h1 class="m-0 text-[64px] leading-[1.02] font-extrabold tracking-[-0.035em]">Money moves<br>better with <span class="text-accent">Oasis.</span></h1>
      <p class="m-0 text-[19px] leading-[1.6] text-on-deep max-w-[520px]">Send money to your loved ones in minutes and exchange currency at great rates — with no hidden fees, at three branches across the UAE.</p>
      <div class="flex flex-wrap gap-[12px]">
        <a class="inline-flex items-center gap-[10px] min-h-[56px] p-[0_28px] rounded-[16px] bg-brand text-white font-bold text-[16px] no-underline [box-shadow:0_14px_30px_-12px_rgba(11,122,53,0.9)]" href="rates.html">Check today's rates
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
        <a class="inline-flex items-center gap-[10px] min-h-[56px] p-[0_26px] rounded-[16px] [background:rgba(255,255,255,0.08)] [border:1px_solid_rgba(255,255,255,0.22)] text-white font-bold text-[16px] no-underline" href="branches.html">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>
          Find a branch</a>
      </div>
    </div>

    
    <div class="flex-[1_1_420px] max-w-[480px] min-w-0 relative">
      <div class="absolute left-[-40px] bottom-[-34px] z-[2] bg-white text-ink rounded-[16px] p-[12px_16px] flex items-center gap-[12px] [box-shadow:0_20px_40px_-18px_rgba(0,0,0,0.5)]">
        <span class="w-[36px] h-[36px] rounded-[50%] bg-[#E3F6E9] text-[#0A7A2F] grid place-items-center"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg></span>
        <span class="flex flex-col"><strong class="text-[14px]">Funds available in minutes</strong><span class="text-[12px] text-muted">Cash pick-up worldwide</span></span>
      </div>
      <div class="bg-white text-ink rounded-[28px] p-[28px] [box-shadow:0_40px_80px_-30px_rgba(0,0,0,0.6)] flex flex-col gap-[18px]">
        <div class="grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[4px] p-[4px] bg-surface rounded-[14px]" role="group" aria-label="Calculator mode">
          <template data-each="modes" data-as="m">
            <template data-if="m.on">
              <button class="min-h-[44px] border-0 rounded-[11px] bg-white text-deep font-inherit font-bold text-[14px] cursor-pointer [box-shadow:0_2px_6px_rgba(18,38,27,0.12)]" type="button" onClick="{{m.pick}}" aria-pressed="true">{{m.label}}</button>
            </template>
            <template data-if="m.off">
              <button class="min-h-[44px] border-0 rounded-[11px] bg-transparent text-muted font-inherit font-semibold text-[14px] cursor-pointer" type="button" onClick="{{m.pick}}" aria-pressed="false">{{m.label}}</button>
            </template>
          </template>
        </div>
        <div class="[border:1.5px_solid_#E6DCC8] rounded-[18px] p-[14px_16px] flex flex-col gap-[4px]">
          <label class="text-[13px] font-semibold text-muted" for="send">You give</label>
          <div class="flex items-center gap-[12px]">
            <input class="flex-[1] min-w-0 border-0 [outline:none] font-inherit text-[30px] font-extrabold tracking-[-0.02em] text-ink bg-transparent p-0" id="send" inputmode="decimal" value="{{amount}}" onChange="{{onAmount}}">
            <span class="inline-flex items-center gap-[8px] font-bold p-[8px_12px] rounded-[12px] bg-surface"><img class="flex-none w-[26px] h-[26px] rounded-[50%] object-cover [box-shadow:0_0_0_1px_#D3E3D3]" src="../assets/flags/ae.svg" alt="">AED</span>
          </div>
        </div>
        <div class="flex flex-col gap-[8px]">
          <span class="text-[13px] font-semibold text-muted">They receive in</span>
          <div class="grid [grid-template-columns:repeat(3,_minmax(0,_1fr))] gap-[8px]">
            <template data-each="chips" data-as="c">
              <template data-if="c.on">
                <button class="min-h-[46px] rounded-[12px] [border:1.5px_solid_#0B7A35] bg-brand-soft text-brand-ink font-inherit font-extrabold text-[14px] cursor-pointer inline-flex items-center justify-center gap-[8px]" type="button" onClick="{{c.pick}}" aria-pressed="true"><img class="flex-none w-[24px] h-[24px] rounded-[50%] object-cover [box-shadow:0_0_0_1px_#D3E3D3]" src="{{c.flag}}" alt="">{{c.code}}</button>
              </template>
              <template data-if="c.off">
                <button class="min-h-[46px] rounded-[12px] [border:1.5px_solid_#E6DCC8] bg-white text-ink font-inherit font-semibold text-[14px] cursor-pointer inline-flex items-center justify-center gap-[8px]" type="button" onClick="{{c.pick}}" aria-pressed="false"><img class="flex-none w-[24px] h-[24px] rounded-[50%] object-cover [box-shadow:0_0_0_1px_#D3E3D3]" src="{{c.flag}}" alt="">{{c.code}}</button>
              </template>
            </template>
          </div>
        </div>
        <div class="bg-deep text-white rounded-[18px] p-[18px_20px] flex flex-col gap-[6px]">
          <span class="text-[13px] text-on-deep-muted">{{resultLabel}}</span>
          <span class="text-[34px] font-extrabold tracking-[-0.02em]">{{received}} <span class="text-[18px] text-accent">{{cur}}</span></span>
          <span class="text-[13px] text-on-deep-muted">{{rateLine}}</span>
        </div>
        <a class="flex justify-center items-center gap-[8px] min-h-[56px] rounded-[16px] bg-brand text-white font-bold text-[16px] no-underline" href="branches.html">Visit a branch to complete</a>
        <p class="m-0 text-[12px] leading-[1.5] text-muted text-center">Indicative sample rates. Final rate confirmed at the counter.</p>
      </div>
    </div>
  </div>
</section>

<section class="bg-deep text-white" aria-label="Oasis at a glance"><div class="max-w-[1240px] mx-auto my-0 p-[26px_24px] flex flex-wrap justify-between gap-[20px_40px]"><div class="flex items-baseline gap-[10px]"><strong class="text-[26px] font-extrabold text-accent">0</strong><span class="text-[15px] text-on-deep">Hidden fees</span></div><div class="flex items-baseline gap-[10px]"><strong class="text-[26px] font-extrabold text-accent">3</strong><span class="text-[15px] text-on-deep">Branches in the UAE</span></div><div class="flex items-baseline gap-[10px]"><strong class="text-[26px] font-extrabold text-accent">12+</strong><span class="text-[15px] text-on-deep">Popular destinations</span></div><div class="flex items-baseline gap-[10px]"><strong class="text-[26px] font-extrabold text-accent">7 days</strong><span class="text-[15px] text-on-deep">Open every week</span></div></div></section>

<section class="bg-[#0C1C13] [border-top:1px_solid_rgba(255,255,255,0.06)] overflow-hidden" aria-label="Today's transfer rates">
  <div class="ox-ticker flex w-[max-content] gap-[0]">
    <template data-each="ticker" data-as="t">
      <span class="inline-flex items-center gap-[10px] p-[16px_28px] [border-right:1px_solid_rgba(255,255,255,0.08)] text-[#E7EFE2] text-[14px] whitespace-nowrap">
        <img class="flex-none w-[22px] h-[22px] rounded-[50%] object-cover [box-shadow:none]" src="{{t.flag}}" alt=""><strong class="text-white">{{t.code}}</strong>{{t.rate}}
        <span class="text-[#3DDC84] text-[12px]">▲</span>
      </span>
    </template>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[104px_24px_0]">
  <div class="flex flex-wrap justify-between items-end gap-[16px] mb-[36px]">
    <div class="flex flex-col gap-[12px] max-w-[620px]">
      <span class="text-[13px] font-extrabold text-brand-ink tracking-[0.14em] uppercase">Popular destinations</span>
      <h2 class="m-0 text-[44px] leading-[1.1] font-extrabold tracking-[-0.03em]">Where our customers send money</h2>
    </div>
    <a class="font-bold no-underline inline-flex gap-[8px] items-center min-h-[48px] p-[0_20px] rounded-[14px] bg-white [border:1px_solid_#E6DCC8]" href="rates.html">All rates <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fill,_minmax(270px,_1fr))] gap-[14px]">
    <template data-each="corridors" data-as="c">
      <a class="bg-white [border:1px_solid_#E6DCC8] rounded-[20px] p-[18px_20px] flex items-center gap-[14px] no-underline text-ink" href="rates.html">
        <img class="flex-none w-[48px] h-[48px] rounded-[50%] object-cover [box-shadow:0_0_0_1px_#D3E3D3]" src="{{c.flag}}" alt="">
        <span class="flex-[1] min-w-0 flex flex-col gap-[2px]">
          <strong class="text-[16px]">{{c.country}}</strong>
          <span class="text-[13px] text-muted">1 AED = <strong class="text-ink">{{c.rate}}</strong> {{c.code}}</span>
        </span>
        <span class="flex-none w-[36px] h-[36px] rounded-[50%] bg-page text-brand-ink grid place-items-center"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"></path></svg></span>
      </a>
    </template>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[120px_24px_0]">
  <div class="flex flex-col gap-[12px] mb-[36px] max-w-[640px]">
    <span class="text-[13px] font-extrabold text-brand-ink tracking-[0.14em] uppercase">What we do</span>
    <h2 class="m-0 text-[44px] leading-[1.1] font-extrabold tracking-[-0.03em]">All your money needs, one trusted place</h2>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(300px,_1fr))] gap-[18px]">
    <article class="[grid-column:span_2] min-w-0 bg-deep text-white rounded-[28px] p-[36px] flex flex-wrap gap-[28px] relative overflow-hidden">
      <div class="flex-[1_1_280px] flex flex-col gap-[16px] relative">
        <span class="w-[56px] h-[56px] rounded-[16px] bg-brand grid place-items-center"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"></path></svg></span>
        <h3 class="m-0 text-[28px] font-extrabold tracking-[-0.02em]">Instant money transfers</h3>
        <p class="m-0 text-[16px] leading-[1.65] text-on-deep">Transfer money to your loved ones within minutes through cash pay-outs at agent outlets worldwide — no bank account needed.</p>
        <a class="[align-self:flex-start] text-accent font-bold no-underline min-h-[44px] inline-flex items-center gap-[6px]" href="branches.html">Send from a branch <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
      </div>
      <div class="flex-[1_1_260px] flex flex-col gap-[10px] justify-center relative">
        <div class="[background:rgba(255,255,255,0.07)] [border:1px_solid_rgba(255,255,255,0.1)] rounded-[16px] p-[14px_16px] flex justify-between items-center"><span class="flex gap-[10px] items-center"><img class="flex-none w-[32px] h-[32px] rounded-[50%] object-cover [box-shadow:none]" src="../assets/flags/in.svg" alt=""><span class="text-[14px]">To India</span></span><span class="text-[12px] font-bold text-[#3DDC84]">Delivered</span></div>
        <div class="[background:rgba(255,255,255,0.07)] [border:1px_solid_rgba(255,255,255,0.1)] rounded-[16px] p-[14px_16px] flex justify-between items-center"><span class="flex gap-[10px] items-center"><img class="flex-none w-[32px] h-[32px] rounded-[50%] object-cover [box-shadow:none]" src="../assets/flags/eg.svg" alt=""><span class="text-[14px]">To Egypt</span></span><span class="text-[12px] font-bold text-[#3DDC84]">Delivered</span></div>
        <div class="[background:rgba(255,255,255,0.07)] [border:1px_solid_rgba(255,255,255,0.1)] rounded-[16px] p-[14px_16px] flex justify-between items-center"><span class="flex gap-[10px] items-center"><img class="flex-none w-[32px] h-[32px] rounded-[50%] object-cover [box-shadow:none]" src="../assets/flags/pk.svg" alt=""><span class="text-[14px]">To Pakistan</span></span><span class="text-[12px] font-bold text-accent">In progress</span></div>
      </div>
    </article>
    <article class="bg-white [border:1px_solid_#E6DCC8] rounded-[28px] p-[32px] flex flex-col gap-[16px]">
      <span class="w-[56px] h-[56px] rounded-[16px] bg-brand-soft text-brand grid place-items-center"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"></path></svg></span>
      <h3 class="m-0 text-[22px] font-extrabold">Outward remittances</h3>
      <p class="m-0 text-[15px] leading-[1.65] text-muted">Globally accepted remittance systems through our correspondent exchange houses — funds available within minutes.</p>
    </article>
    <article class="bg-white [border:1px_solid_#E6DCC8] rounded-[28px] p-[32px] flex flex-col gap-[16px]">
      <span class="w-[56px] h-[56px] rounded-[16px] bg-brand-soft text-brand grid place-items-center"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h11l-3-3M17 17H6l3 3"></path></svg></span>
      <h3 class="m-0 text-[22px] font-extrabold">Foreign currency exchange</h3>
      <p class="m-0 text-[15px] leading-[1.65] text-muted">Buy and sell most major currencies at every branch at competitive rates, licensed by the Central Bank of the UAE.</p>
    </article>
    <article class="[grid-column:span_2] min-w-0 bg-brand-soft [border:1px_solid_#D3E3D3] rounded-[28px] p-[32px] flex flex-wrap gap-[20px] items-center">
      <span class="flex-none w-[64px] h-[64px] rounded-[18px] bg-brand text-white grid place-items-center"><svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="2"></circle><path d="M12 7v6h5l2 6M12 13H8a4 4 0 1 0 5 5"></path></svg></span>
      <div class="flex-[1_1_300px] flex flex-col gap-[6px]">
        <h3 class="m-0 text-[22px] font-extrabold">Welcoming People of Determination</h3>
        <p class="m-0 text-[15px] leading-[1.65] text-body">Appropriate access and conveniences at all of our branches, with priority assistance from our team.</p>
      </div>
    </article>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[120px_24px_0] flex flex-wrap gap-[56px] items-center">
  <div class="flex-[1_1_440px] min-w-0 relative">
    <img class="block w-full [aspect-ratio:5_/_4] object-cover rounded-[32px] bg-[#E7EFE2]" src="../assets/img/counter-green.jpg" alt="Staff helping customers at an Oasis Exchange counter">
    <div class="absolute right-[-16px] bottom-[-28px] bg-white rounded-[20px] p-[18px_20px] [box-shadow:0_24px_50px_-20px_rgba(18,38,27,0.35)] flex gap-[14px] items-center max-w-[300px]">
      <span class="flex-none w-[46px] h-[46px] rounded-[14px] bg-deep grid place-items-center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E3C9A0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg></span>
      <span class="flex flex-col gap-[2px]"><strong class="text-[15px]">Regulated by CBUAE</strong><span class="text-[13px] text-muted">Licence no. [LICENCE NO.]</span></span>
    </div>
  </div>
  <div class="flex-[1_1_440px] flex flex-col gap-[24px]">
    <span class="text-[13px] font-extrabold text-brand-ink tracking-[0.14em] uppercase">Why Oasis</span>
    <h2 class="m-0 text-[44px] leading-[1.1] font-extrabold tracking-[-0.03em]">Built on trust, value and simplicity</h2>
    <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(220px,_1fr))] gap-[22px]">
      <template data-each="why" data-as="w">
        <div class="flex flex-col gap-[8px]">
          <span class="w-[40px] h-[40px] rounded-[12px] bg-brand-soft text-brand-ink grid place-items-center font-extrabold text-[14px]">{{w.n}}</span>
          <strong class="text-[17px]">{{w.t}}</strong>
          <span class="text-[15px] leading-[1.6] text-muted">{{w.d}}</span>
        </div>
      </template>
    </div>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[140px_24px_0]">
  <div class="bg-white [border:1px_solid_#E6DCC8] rounded-[32px] p-[56px_48px]">
    <div class="flex flex-col gap-[12px] items-center text-center mb-[44px]">
      <span class="text-[13px] font-extrabold text-brand-ink tracking-[0.14em] uppercase">How it works</span>
      <h2 class="m-0 text-[40px] font-extrabold tracking-[-0.03em]">Send money in three simple steps</h2>
    </div>
    <ol class="m-0 p-0 list-none grid [grid-template-columns:repeat(auto-fit,_minmax(240px,_1fr))] gap-[32px] relative">
      <li class="flex flex-col items-center text-center gap-[14px]">
        <span class="w-[72px] h-[72px] rounded-[50%] bg-deep text-white grid place-items-center [box-shadow:0_0_0_10px_#E8F3EA]"><svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"></rect><circle cx="9" cy="12" r="2"></circle><path d="M14 10h4M14 14h3"></path></svg></span>
        <strong class="text-[19px] pt-[6px]">1. Bring your ID</strong>
        <span class="text-[15px] leading-[1.6] text-muted max-w-[280px]">A valid Emirates ID or passport to verify and protect your transaction.</span>
      </li>
      <li class="flex flex-col items-center text-center gap-[14px]">
        <span class="w-[72px] h-[72px] rounded-[50%] bg-deep text-white grid place-items-center [box-shadow:0_0_0_10px_#E8F3EA]"><svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg></span>
        <strong class="text-[19px] pt-[6px]">2. Share recipient details</strong>
        <span class="text-[15px] leading-[1.6] text-muted max-w-[280px]">Recipient's name, contact number and location — or their bank details.</span>
      </li>
      <li class="flex flex-col items-center text-center gap-[14px]">
        <span class="w-[72px] h-[72px] rounded-[50%] bg-brand text-white grid place-items-center [box-shadow:0_0_0_10px_#E8F3EA]"><svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"></path></svg></span>
        <strong class="text-[19px] pt-[6px]">3. Money arrives fast</strong>
        <span class="text-[15px] leading-[1.6] text-muted max-w-[280px]">Funds are typically available within minutes. Keep your receipt to track it.</span>
      </li>
    </ol>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[120px_24px_0]">
  <div class="flex flex-wrap justify-between items-end gap-[16px] mb-[36px]">
    <div class="flex flex-col gap-[12px]">
      <span class="text-[13px] font-extrabold text-brand-ink tracking-[0.14em] uppercase">Visit us</span>
      <h2 class="m-0 text-[44px] font-extrabold tracking-[-0.03em]">Three branches, one standard</h2>
    </div>
    <a class="font-bold no-underline min-h-[48px] p-[0_20px] rounded-[14px] bg-white [border:1px_solid_#E6DCC8] inline-flex items-center" href="branches.html">All branch details</a>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(320px,_1fr))] gap-[20px]">
    <template data-each="branches" data-as="b">
      <article class="bg-white [border:1px_solid_#E6DCC8] rounded-[26px] overflow-hidden flex flex-col">
        <div class="[aspect-ratio:16_/_10] bg-[#E7EFE2] relative overflow-hidden">
          <img class="absolute inset-0 w-full h-full object-cover" src="{{b.img}}" alt="{{b.name}}">
          <span class="absolute left-[16px] top-[16px] text-[12px] font-bold text-white bg-deep p-[6px_12px] rounded-[999px]">{{b.city}}</span>
        </div>
        <div class="p-[24px] flex flex-col gap-[16px] flex-[1]">
          <h3 class="m-0 text-[22px] font-extrabold">{{b.name}}</h3>
          <div class="flex flex-col gap-[8px] text-[14px] text-body">
            <span class="flex gap-[10px]"><strong class="w-[72px] flex-none text-muted font-semibold">Sat–Thu</strong>{{b.week}}</span>
            <span class="flex gap-[10px]"><strong class="w-[72px] flex-none text-muted font-semibold">Friday</strong><span class="whitespace-pre-line">{{b.fri}}</span></span>
          </div>
          <div class="flex flex-wrap gap-[10px] mt-[auto]">
            <a class="flex-[1] min-h-[46px] p-[0_16px] rounded-[12px] bg-brand text-white font-bold text-[14px] no-underline inline-flex items-center justify-center" href="{{b.tel}}">Call branch</a>
            <a class="flex-[1] min-h-[46px] p-[0_16px] rounded-[12px] [border:1.5px_solid_#E6DCC8] text-ink font-bold text-[14px] no-underline inline-flex items-center justify-center" href="branches.html">Directions</a>
          </div>
        </div>
      </article>
    </template>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[120px_24px_0] flex flex-wrap gap-[56px]">
  <div class="flex-[1_1_300px] flex flex-col gap-[14px]">
    <span class="text-[13px] font-extrabold text-brand-ink tracking-[0.14em] uppercase">FAQ</span>
    <h2 class="m-0 text-[44px] leading-[1.1] font-extrabold tracking-[-0.03em]">Questions, answered</h2>
    <p class="m-0 text-[16px] leading-[1.6] text-muted">Can't find what you need? Our team is one message away.</p>
    <a class="[align-self:flex-start] min-h-[50px] p-[0_22px] rounded-[14px] bg-deep text-white font-bold no-underline inline-flex items-center" href="contact.html">Contact us</a>
  </div>
  <div class="flex-[2_1_560px] flex flex-col gap-[12px]">
    <template data-each="faqs" data-as="f">
      <details class="bg-white [border:1px_solid_#E6DCC8] rounded-[20px] p-[0_26px]">
        <summary class="flex justify-between items-center gap-[16px] min-h-[76px] text-[17px] font-bold">{{f.q}}
          <span class="flex-none w-[36px] h-[36px] rounded-[50%] bg-brand-soft grid place-items-center"><svg class="faq-plus [transition:transform_.2s]" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B6B30" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg></span>
        </summary>
        <p class="m-[0_0_24px] text-[15px] leading-[1.7] text-muted whitespace-pre-line">{{f.a}}</p>
      </details>
    </template>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[120px_24px]">
  <div class="bg-deep rounded-[32px] p-[56px_56px_300px] flex flex-wrap justify-between items-center gap-[28px] relative overflow-hidden">
    <img class="absolute inset-0 w-full h-full object-cover [object-position:50%_86%]" src="../assets/img/oasis-green.svg" alt="">
    <div class="flex flex-col gap-[10px] max-w-[620px] relative">
      <h2 class="m-0 text-[40px] leading-[1.1] font-extrabold tracking-[-0.03em] text-white">Your nearest Oasis is closer than you think</h2>
      <p class="m-0 text-[17px] text-[#E2EEDF]">Walk in today — friendly staff, great rates and no hidden fees.</p>
    </div>
    <div class="flex flex-wrap gap-[12px] relative">
      <a class="min-h-[56px] p-[0_26px] rounded-[16px] bg-white text-deep font-bold no-underline inline-flex items-center" href="branches.html">Find a branch</a>
      <a class="min-h-[56px] p-[0_26px] rounded-[16px] bg-brand text-white font-bold no-underline inline-flex items-center" href="https://wa.me/971504131858">WhatsApp us</a>
    </div>
  </div>
</section>

<template data-part="Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { amount: '1,000', cur: 'INR', mode: 'send' }; }
  renderVals() {
    const F = {BH: '../assets/flags/bh.svg', EG: '../assets/flags/eg.svg', EU: '../assets/flags/eu.svg', GB: '../assets/flags/gb.svg', IN: '../assets/flags/in.svg', KW: '../assets/flags/kw.svg', LK: '../assets/flags/lk.svg', MA: '../assets/flags/ma.svg', OM: '../assets/flags/om.svg', PK: '../assets/flags/pk.svg', QA: '../assets/flags/qa.svg', SA: '../assets/flags/sa.svg', TH: '../assets/flags/th.svg', US: '../assets/flags/us.svg', YE: '../assets/flags/ye.svg', AE: '../assets/flags/ae.svg'};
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
    ].map((r) => ({ ...r, flag: F[r.cc] }));
    const { cur, mode } = this.state;
    const sel = R.find((r) => r.code === cur) || R[0];
    const amt = parseFloat(String(this.state.amount).replace(/,/g, '')) || 0;
    const rate = mode === 'send' ? sel.rate : sel.rate * 0.988;
    const ticker = R.concat(R).map((r) => ({ flag: r.flag, code: r.code, rate: r.rate.toLocaleString('en-US', { maximumFractionDigits: 4 }) }));
    return {
      amount: this.state.amount,
      onAmount: (e) => this.setState({ amount: e.target.value.replace(/[^0-9.,]/g, '') }),
      modes: [['send', 'Send money'], ['cash', 'Buy currency']].map(([k, label]) => ({ label, on: k === mode, off: k !== mode, pick: () => this.setState({ mode: k }) })),
      chips: ['INR', 'PKR', 'EGP', 'LKR', 'YER', 'SAR'].map((code) => ({ code, flag: R.find((r) => r.code === code).flag, on: code === cur, off: code !== cur, pick: () => this.setState({ cur: code }) })),
      cur,
      resultLabel: mode === 'send' ? 'Recipient gets in ' + sel.country : 'You receive in cash',
      received: (amt * rate).toLocaleString('en-US', { maximumFractionDigits: 2 }),
      rateLine: '1 AED = ' + rate.toLocaleString('en-US', { maximumFractionDigits: 4 }) + ' ' + cur + (mode === 'send' ? ' · transfer rate' : ' · cash rate'),
      ticker, corridors: R,
      why: [
        { n: '01', t: 'Licensed & regulated', d: 'Every transaction follows Central Bank of the UAE standards.' },
        { n: '02', t: 'Great rates', d: 'Competitive rates on transfers and cash, updated daily.' },
        { n: '03', t: 'No hidden fees', d: 'What you see at the counter is what you pay.' },
        { n: '04', t: 'Real people', d: 'Friendly branch teams and quick WhatsApp replies.' }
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
        { q: 'How do I make a complaint?', a: 'Visit any branch, call +971 3 781 7751 (Al Ain) or +971 2 585 8444 (Baniyas), WhatsApp +971 50 413 1858, or email complaints@oasisexchange.ae.\nWe acknowledge complaints within 2 business days and aim to respond within 6 business days on average.' }
      ],
      posts: [
        { title: 'How to get the best rate when sending money to India', cat: 'Guides', read: '5 min read' },
        { title: 'Remittance checklist: what to bring to the branch', cat: 'Tips', read: '3 min read' },
        { title: 'Cash pick-up vs bank deposit: which is right for you?', cat: 'Guides', read: '4 min read' }
      ]
    };
  }
});
