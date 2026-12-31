Oasis.define('V3Services', `
<div class="font-inter text-deep bg-page min-h-screen">
<template data-part="V3Header" data-active="services"></template>

<section class="max-w-[1280px] mx-auto my-0 p-[56px_32px_0] flex flex-col gap-[40px]">
  <div class="flex flex-wrap justify-between items-end gap-[24px]">
    <div class="flex flex-col gap-[12px] max-w-[780px]">
      <nav class="text-[14px] text-muted" aria-label="Breadcrumb"><a class="text-muted no-underline" href="index.html">Home</a> / <span class="text-deep">Services</span></nav>
      <h1 class="m-0 font-cormorantgaramond font-semibold text-[80px] leading-[0.98] tracking-[-0.015em]">Simple services, <span class="italic text-brand">clearly explained.</span></h1>
    </div>
    <p class="m-0 text-[17px] leading-[1.65] text-muted max-w-[400px]">Send money abroad or exchange currency at any of our three branches. We tell you the rate before you pay.</p>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_320px),_1fr))] gap-[16px]">
    <template data-each="services" data-as="s">
      <article class="v3tile bg-white [border:1px_solid_var(--color-line)] rounded-[28px] p-[12px] flex flex-col">
        <img class="block w-full h-[230px] object-cover rounded-[18px] bg-surface" src="{{s.img}}" alt="">
        <div class="p-[24px_14px_14px] flex flex-col gap-[14px] flex-[1]">
          <h2 class="m-0 font-intertight font-bold text-[25px] tracking-[-0.03em]">{{s.t}}</h2>
          <p class="m-0 text-[15px] leading-[1.65] text-muted">{{s.d}}</p>
          <ul class="m-0 p-0 list-none flex flex-col gap-[9px] text-[15px]"><template data-each="s.points" data-as="x"><li class="flex gap-[10px] items-start"><span class="text-brand flex-none pt-[2px]"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"></path></svg></span>{{x}}</li></template></ul>
          <a class="mt-[auto] pt-[10px] min-h-[44px] font-semibold text-[15px] no-underline inline-flex items-center gap-[8px] text-brand" href="{{s.href}}">{{s.cta}} <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
        </div>
      </article></template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px_0] flex flex-wrap gap-[40px_72px]">
  <div class="flex-[1_1_320px] flex flex-col gap-[14px]"><h2 class="m-0 font-cormorantgaramond font-semibold text-[54px] leading-[1.02] tracking-[-0.01em]">More at our branches</h2><p class="m-0 text-[16px] leading-[1.7] text-muted">[Oasis to confirm which of these are offered at each branch.]</p></div>
  <div class="flex-[1.6_1_520px] flex flex-col [border-top:1px_solid_var(--color-line)]">
    <template data-each="more" data-as="m"><div class="flex items-center gap-[20px] p-[18px_0] [border-bottom:1px_solid_var(--color-line)]"><span class="flex-none w-[48px] h-[48px] rounded-[14px] bg-brand-soft text-brand grid place-items-center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="{{m.icon}}"></path></svg></span><div class="flex flex-col gap-[2px]"><h3 class="m-0 font-intertight font-semibold text-[19px] tracking-[-0.02em]">{{m.t}}</h3><p class="m-0 text-[15px] text-muted">{{m.d}}</p></div></div></template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px_0]">
  <div class="rounded-[32px] bg-surface p-[clamp(24px,_4vw,_52px)] flex flex-col gap-[30px]">
    <h2 class="m-0 font-cormorantgaramond font-semibold text-[54px] leading-[1.02] tracking-[-0.01em]">Where you can send money</h2>
    <ul class="m-0 p-0 list-none grid [grid-template-columns:repeat(auto-fill,_minmax(min(100%,_190px),_1fr))] gap-[10px]"><template data-each="places" data-as="c"><li class="min-h-[58px] p-[0_16px] rounded-[14px] bg-white flex items-center gap-[12px] text-[15px] font-medium"><img class="w-[28px] h-[20px] rounded-[4px] object-cover" src="{{c.flag}}" alt="">{{c.name}}</li></template></ul>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px]">
  <div class="mb-[32px]"><h2 class="m-0 font-cormorantgaramond font-semibold text-[54px] leading-[1.02] tracking-[-0.01em]">How it works</h2></div>
  <ol class="m-0 p-0 list-none grid [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_280px),_1fr))] gap-[16px]">
    <template data-each="steps" data-as="s"><li class="[border:1px_solid_var(--color-line)] rounded-[24px] p-[28px] flex flex-col gap-[10px]"><span class="font-cormorantgaramond font-semibold text-[44px] leading-[1] text-brand">{{s.n}}</span><h3 class="m-0 font-intertight font-bold text-[22px] tracking-[-0.02em]">{{s.t}}</h3><p class="m-0 text-[15px] leading-[1.65] text-muted">{{s.d}}</p></li></template>
  </ol>
</section>

<template data-part="V3Footer"></template>
</div>
`, Oasis.pages.Services('green'));
