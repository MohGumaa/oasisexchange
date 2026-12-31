Oasis.define('Services', `
<div class="font-body text-ink bg-page min-h-screen">
<template data-part="Header" data-active="services"></template>

<section class="bg-deep text-white relative overflow-hidden">
  <svg class="absolute inset-0" aria-hidden="true" width="100%" height="100%"><defs><pattern id="oxdotsS" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="rgba(255,255,255,0.09)"></circle></pattern></defs><rect width="100%" height="100%" fill="url(#oxdotsS)"></rect></svg>
  <div class="max-w-[1240px] mx-auto my-0 p-[72px_24px_80px] flex flex-wrap gap-[56px] items-center relative">
    <div class="flex-[1_1_480px] flex flex-col gap-[20px]">
      <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> / <span class="text-white">Services</span></nav>
      <h1 class="m-0 text-[60px] leading-[1.04] font-extrabold tracking-[-0.035em]">Everything you need <span class="text-accent">at one counter.</span></h1>
      <p class="m-0 text-[18px] leading-[1.7] text-on-deep max-w-[540px]">Send money abroad, or buy and sell foreign currency, at our branches in Baniyas, Al Ain and Downtown Dubai.</p>
    </div>
    <img class="flex-[1_1_420px] min-w-0 block h-[340px] object-cover rounded-[26px] bg-surface" src="../assets/img/counter-green.jpg" alt="Customers at an Oasis Exchange counter">
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[88px_24px_0]">
  <h2 class="m-[0_0_32px] text-[44px] leading-[1.1] font-extrabold tracking-[-0.03em]">Our main services</h2>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_320px),_1fr))] gap-[20px]">
    <template data-each="services" data-as="s">
      <article class="bg-white [border:1px_solid_var(--color-line)] rounded-[28px] p-[32px] flex flex-col gap-[18px]">
        <span class="w-[60px] h-[60px] rounded-[18px] bg-brand-soft text-brand-ink grid place-items-center"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="{{s.icon}}"></path></svg></span>
        <h3 class="m-0 text-[25px] font-extrabold tracking-[-0.02em]">{{s.t}}</h3>
        <p class="m-0 text-[16px] leading-[1.65] text-muted">{{s.d}}</p>
        <ul class="m-0 p-0 list-none flex flex-col gap-[10px] text-[15px]"><template data-each="s.points" data-as="x"><li class="flex gap-[10px] items-start"><span class="text-brand-ink flex-none pt-[2px]"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"></path></svg></span>{{x}}</li></template></ul>
        <a class="mt-[auto] min-h-[50px] rounded-[14px] bg-brand text-white font-bold no-underline flex items-center justify-center gap-[8px]" href="{{s.href}}">{{s.cta}} <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
      </article></template>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[104px_24px_0] flex flex-wrap gap-[48px]">
  <div class="flex-[1_1_300px] flex flex-col gap-[14px]"><h2 class="m-0 text-[44px] leading-[1.1] font-extrabold tracking-[-0.03em]">More you can do at a branch</h2><p class="m-0 text-[17px] leading-[1.7] text-body">[Oasis to confirm which of these are offered at each branch.]</p></div>
  <div class="flex-[2_1_560px] grid [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_260px),_1fr))] gap-[14px]">
    <template data-each="more" data-as="m"><div class="bg-white [border:1px_solid_var(--color-line)] rounded-[22px] p-[20px] flex gap-[16px] items-start"><span class="text-brand-ink flex-none"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="{{m.icon}}"></path></svg></span><div class="flex flex-col gap-[4px]"><h3 class="m-0 text-[17px] font-bold">{{m.t}}</h3><p class="m-0 text-[15px] leading-[1.55] text-muted">{{m.d}}</p></div></div></template>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[104px_24px_0]">
  <div class="bg-deep text-white rounded-[34px] p-[56px_48px] flex flex-col gap-[28px]">
    <h2 class="m-0 text-[36px] leading-[1.15] font-extrabold tracking-[-0.03em]">Where you can send money</h2>
    <ul class="m-0 p-0 list-none flex flex-wrap gap-[10px]"><template data-each="places" data-as="c"><li class="min-h-[48px] p-[0_18px_0_10px] rounded-[999px] [background:rgba(255,255,255,0.08)] inline-flex items-center gap-[10px] font-semibold text-[15px]"><img class="w-[30px] h-[30px] rounded-[50%] object-cover" src="{{c.flag}}" alt="">{{c.name}}</li></template></ul>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[104px_24px_120px]">
  <div class="mb-[32px]"><h2 class="m-0 text-[44px] leading-[1.1] font-extrabold tracking-[-0.03em]">Three steps at the branch</h2></div>
  <ol class="m-0 p-0 list-none grid [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_280px),_1fr))] gap-[20px]">
    <template data-each="steps" data-as="s"><li class="flex flex-col gap-[12px]"><span class="w-[52px] h-[52px] rounded-[50%] bg-deep text-white grid place-items-center font-extrabold text-[20px]">{{s.n}}</span><h3 class="m-0 text-[21px] font-extrabold">{{s.t}}</h3><p class="m-0 text-[16px] leading-[1.65] text-muted">{{s.d}}</p></li></template>
  </ol>
</section>

<template data-part="Footer"></template>
</div>
`, Oasis.pages.Services('green'));
