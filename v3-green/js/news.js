Oasis.define('V3News', `
<div class="font-inter text-deep bg-page min-h-screen">
<template data-part="V3Header" data-active="news"></template>

<section class="max-w-[1280px] mx-auto my-0 p-[56px_32px_0] flex flex-col gap-[32px]">
  <div class="flex flex-wrap justify-between items-end gap-[24px]">
    <div class="flex flex-col gap-[12px] max-w-[780px]">
      <nav class="text-[14px] text-muted" aria-label="Breadcrumb"><a class="text-muted no-underline" href="index.html">Home</a> / <span class="text-deep">News</span></nav>
      <h1 class="m-0 font-cormorantgaramond font-semibold text-[80px] leading-[0.98] tracking-[-0.015em]">News and <span class="italic text-brand">useful guides.</span></h1>
    </div>
    <p class="m-0 text-[17px] leading-[1.65] text-muted max-w-[400px]">Updates from our branches, and plain advice on sending money safely.</p>
  </div>
  <div class="inline-flex flex-wrap gap-[4px] p-[4px] rounded-[14px] bg-surface [align-self:flex-start]" role="group" aria-label="Show posts about"><template data-each="cats" data-as="c">
      <template data-if="c.on"><button class="min-h-[44px] p-[0_16px] rounded-[10px] border-0 bg-white text-deep font-inherit font-semibold text-[14px] cursor-pointer [box-shadow:0_1px_2px_rgba(10,15,28,0.12)]" type="button" onClick="{{c.pick}}" aria-pressed="true">{{c.label}}</button></template>
      <template data-if="c.off"><button class="min-h-[44px] p-[0_16px] rounded-[10px] border-0 bg-transparent text-muted font-inherit font-medium text-[14px] cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="false">{{c.label}}</button></template>
    </template></div>
  <a class="flex flex-wrap gap-[32px_56px] items-center no-underline text-deep" href="{{lead.href}}">
    <img class="flex-[1.4_1_520px] min-w-0 block h-[440px] object-cover rounded-[28px] bg-surface" src="{{lead.img}}" alt="">
    <span class="flex-[1_1_360px] flex flex-col gap-[16px]">
      <span class="text-[14px] text-muted"><strong class="font-semibold text-brand">{{lead.cat}}</strong> · {{lead.date}}, {{lead.time}}</span>
      <strong class="font-cormorantgaramond font-semibold text-[clamp(34px,_4vw,_50px)] leading-[1.04] tracking-[-0.01em]">{{lead.title}}</strong>
      <span class="text-[17px] leading-[1.65] text-muted">{{lead.ex}}</span>
      <span class="text-brand font-semibold inline-flex items-center gap-[8px]">Read more <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span>
    </span>
  </a>
</section>
<section class="max-w-[1280px] mx-auto my-0 p-[56px_32px_120px]">
  <div class="grid [grid-template-columns:repeat(auto-fill,_minmax(min(100%,_320px),_1fr))] gap-[16px]">
    <template data-each="posts" data-as="p">
      <a class="v3tile bg-white [border:1px_solid_var(--color-line)] rounded-[24px] p-[10px] no-underline text-deep flex flex-col" href="{{p.href}}">
        <img class="block w-full h-[200px] object-cover rounded-[16px] bg-surface" src="{{p.img}}" alt="">
        <span class="p-[18px_12px_12px] flex flex-col gap-[8px] flex-[1]"><span class="text-[13px] text-muted"><strong class="font-semibold text-brand">{{p.cat}}</strong> · {{p.date}}, {{p.time}}</span><strong class="font-intertight font-bold text-[20px] leading-[1.25] tracking-[-0.02em]">{{p.title}}</strong><span class="text-[15px] leading-[1.6] text-muted">{{p.ex}}</span></span>
      </a></template>
  </div>
</section>

<template data-part="V3Footer"></template>
</div>
`, Oasis.pages.News('green'));
