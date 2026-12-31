Oasis.define('V2News', `
<div class="font-manrope text-ink bg-page min-h-screen">
<template data-part="V2Header" data-active="news"></template>

<section class="max-w-[1280px] mx-auto my-0 p-[72px_32px_0] flex flex-wrap justify-between items-end gap-[28px]">
  <div class="flex flex-col gap-[18px]">
    <nav class="text-[14px] text-muted" aria-label="Breadcrumb"><a class="text-muted no-underline" href="index.html">Home</a> / <span class="text-ink">News</span></nav>
    <h1 class="m-0 font-fraunces font-normal text-[76px] leading-[1] tracking-[-0.03em]">News and <span class="italic text-brand">guides</span></h1>
  </div>
  <div class="flex flex-wrap gap-[8px]" role="group" aria-label="Show posts about"><template data-each="cats" data-as="c">
      <template data-if="c.on"><button class="min-h-[46px] p-[0_20px] rounded-[999px] [border:1px_solid_var(--color-deep)] bg-deep text-white font-inherit font-bold text-[14px] cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="true">{{c.label}}</button></template>
      <template data-if="c.off"><button class="min-h-[46px] p-[0_20px] rounded-[999px] [border:1px_solid_var(--color-line)] bg-transparent text-ink font-inherit font-semibold text-[14px] cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="false">{{c.label}}</button></template>
    </template></div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[40px_32px_0]">
  <a class="v2card relative overflow-hidden rounded-[34px] bg-deep text-white no-underline min-h-[540px] flex items-end" href="{{lead.href}}">
    <img class="absolute inset-0 w-full h-full object-cover" src="{{lead.img}}" alt="">
    <span class="absolute inset-0 [background:linear-gradient(0deg,_color-mix(in_srgb,_var(--color-deep)_96%,_transparent)_0%,_color-mix(in_srgb,_var(--color-deep)_60%,_transparent)_55%,_color-mix(in_srgb,_var(--color-deep)_30%,_transparent)_100%)]" aria-hidden="true"></span>
    <span class="relative p-[clamp(24px,_4vw,_56px)] flex flex-col gap-[16px] max-w-[780px]">
      <span class="text-[15px] text-accent-soft font-bold">{{lead.cat}}</span>
      <strong class="font-fraunces font-normal text-[clamp(30px,_4vw,_52px)] leading-[1.08] tracking-[-0.02em]">{{lead.title}}</strong>
      <span class="text-[17px] leading-[1.7] text-on-deep">{{lead.ex}}</span>
      <span class="text-[14px] text-on-deep-muted">{{lead.date}}, {{lead.time}} · {{lead.read}}</span>
    </span>
  </a>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[56px_32px_128px]">
  <template data-each="posts" data-as="p">
    <a class="v2card flex flex-wrap items-center gap-[24px_48px] p-[32px_0] [border-bottom:1px_solid_var(--color-line)] no-underline text-ink" href="{{p.href}}">
      <span class="flex-[0_0_170px] flex flex-col gap-[4px] text-[14px] text-muted"><strong class="font-fraunces font-medium text-[21px] text-ink">{{p.date}}</strong>{{p.time}}</span>
      <span class="flex-[1_1_380px] flex flex-col gap-[8px]"><span class="text-[14px] font-bold text-label">{{p.cat}} · {{p.read}}</span><strong class="font-fraunces font-normal text-[30px] leading-[1.15] tracking-[-0.01em]">{{p.title}}</strong><span class="text-[16px] leading-[1.65] text-muted">{{p.ex}}</span></span>
      <span class="flex-[0_0_240px] overflow-hidden rounded-[20px]"><img class="block w-full h-[150px] object-cover bg-line-soft" src="{{p.img}}" alt=""></span>
    </a></template>
</section>

<template data-part="V2Footer"></template>
</div>
`, Oasis.pages.News('green'));
