Oasis.define('V2Services', `
<div class="font-manrope text-ink bg-page min-h-screen">
<template data-part="V2Header" data-active="services"></template>

<section class="relative overflow-hidden bg-deep text-white min-h-[540px] flex items-end">
  <img class="absolute inset-0 w-full h-full object-cover" src="../assets/img/reception.jpg" alt="">
  <div class="absolute inset-0 [background:linear-gradient(0deg,_color-mix(in_srgb,_var(--color-deep)_96%,_transparent)_0%,_color-mix(in_srgb,_var(--color-deep)_60%,_transparent)_55%,_color-mix(in_srgb,_var(--color-deep)_30%,_transparent)_100%)]" aria-hidden="true"></div>
  <div class="relative w-full max-w-[1280px] mx-auto my-0 p-[120px_32px_72px] flex flex-wrap justify-between items-end gap-[32px]">
    <div class="flex flex-col gap-[22px] max-w-[760px]">
      <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> <span class="text-accent">/</span> <span class="text-white">Services</span></nav>
      <h1 class="m-0 font-fraunces font-normal text-[76px] leading-[1] tracking-[-0.03em]">What we do, <span class="italic text-accent-soft">done properly.</span></h1>
    </div>
    <p class="m-0 text-[17px] leading-[1.75] text-on-deep max-w-[400px]">Money transfer and currency exchange, handled in person at three branches across the UAE.</p>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[40px_32px_0]">
  <template data-each="services" data-as="s">
    <article class="p-[72px_0] flex flex-wrap gap-[40px_72px] items-center [border-bottom:1px_solid_var(--color-line)]">
      <img class="flex-[1_1_440px] min-w-0 block h-[380px] object-cover rounded-[30px] bg-line-soft" src="{{s.img}}" alt="">
      <div class="flex-[1_1_440px] flex flex-col gap-[18px]">
        <h2 class="m-0 font-fraunces font-normal text-[44px] leading-[1.1] tracking-[-0.02em]">{{s.t}}</h2>
        <p class="m-0 text-[17px] leading-[1.8] text-body">{{s.d}}</p>
        <ul class="m-0 p-0 list-none flex flex-col"><template data-each="s.points" data-as="x"><li class="p-[13px_0] [border-top:1px_solid_var(--color-line)] text-[16px]">{{x}}</li></template></ul>
        <a class="[align-self:flex-start] min-h-[52px] p-[0_26px] rounded-[999px] bg-deep text-white font-extrabold text-[15px] no-underline inline-flex items-center gap-[10px]" href="{{s.href}}">{{s.cta}} <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
      </div>
    </article></template>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[112px_32px_0] flex flex-wrap gap-[48px_72px]">
  <div class="flex-[1_1_340px] flex flex-col gap-[18px]"><h2 class="m-0 font-fraunces font-normal text-[52px] leading-[1.08] tracking-[-0.025em] ">Also at the counter</h2><p class="m-0 text-[17px] leading-[1.75] text-muted">[Oasis to confirm which of these are offered at each branch.]</p></div>
  <dl class="m-0 flex-[1.4_1_480px] flex flex-col">
    <template data-each="more" data-as="m"><div class="p-[22px_0] [border-top:1px_solid_var(--color-line)] flex flex-wrap gap-[6px_32px] items-baseline"><dt class="flex-[1_1_220px] font-fraunces text-[23px]">{{m.t}}</dt><dd class="m-0 flex-[1_1_220px] text-[16px] leading-[1.6] text-muted">{{m.d}}</dd></div></template>
  </dl>
</section>

<section class="bg-deep text-white mt-[128px]">
  <div class="max-w-[1280px] mx-auto my-0 p-[104px_32px] flex flex-col gap-[56px]">
    <h2 class="m-0 font-fraunces font-normal text-[52px] leading-[1.08] tracking-[-0.025em] ">Where you can <span class="italic text-accent-soft">send money</span></h2>
    <ul class="m-0 p-0 list-none grid [grid-template-columns:repeat(auto-fill,_minmax(min(100%,_240px),_1fr))] gap-[0_32px]"><template data-each="places" data-as="c"><li class="min-h-[68px] flex items-center gap-[14px] [border-top:1px_solid_rgba(255,255,255,0.14)] text-[17px]"><img class="w-[30px] h-[21px] rounded-[4px] object-cover" src="{{c.flag}}" alt="">{{c.name}}</li></template></ul>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[112px_32px_128px]">
  <div class="mb-[40px]"><h2 class="m-0 font-fraunces font-normal text-[52px] leading-[1.08] tracking-[-0.025em] ">Before you visit</h2></div>
  <ol class="m-0 p-0 list-none grid [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_300px),_1fr))] gap-[32px]">
    <template data-each="steps" data-as="s"><li class="flex flex-col gap-[12px] pt-[24px] [border-top:2px_solid_var(--color-accent)]"><span class="font-fraunces text-[22px] text-label">{{s.n}}</span><h3 class="m-0 font-fraunces font-normal text-[30px]">{{s.t}}</h3><p class="m-0 text-[16px] leading-[1.7] text-muted">{{s.d}}</p></li></template>
  </ol>
</section>

<template data-part="V2Footer"></template>
</div>
`, Oasis.pages.Services('green'));
