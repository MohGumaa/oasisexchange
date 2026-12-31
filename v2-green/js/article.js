Oasis.define('V2Article', `
<div class="font-manrope text-ink bg-page min-h-screen">
<template data-part="V2Header" data-active="news"></template>

<article>
  <div class="relative overflow-hidden bg-deep text-white">
    <img class="absolute inset-0 w-full h-full object-cover" src="{{post.img}}" alt="">
    <div class="absolute inset-0 [background:linear-gradient(0deg,_color-mix(in_srgb,_var(--color-deep)_96%,_transparent)_0%,_color-mix(in_srgb,_var(--color-deep)_82%,_transparent)_55%,_color-mix(in_srgb,_var(--color-deep)_66%,_transparent)_100%)]" aria-hidden="true"></div>
    <div class="relative max-w-[980px] mx-auto my-0 p-[180px_32px_80px] flex flex-col gap-[22px]">
      <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> <span class="text-accent">/</span> <a class="text-on-deep-muted no-underline" href="news.html">News</a> <span class="text-accent">/</span> <span class="text-white">{{post.cat}}</span></nav>
      <h1 class="m-0 font-fraunces font-normal text-[64px] leading-[1.04] tracking-[-0.03em]">{{post.title}}</h1>
      <p class="m-0 text-[16px] text-on-deep">{{post.date}}, {{post.time}} · {{post.read}}</p>
    </div>
  </div>
  <div class="max-w-[760px] mx-auto my-0 p-[72px_32px_0] flex flex-col gap-[24px] text-[18px] leading-[1.85] text-body">
    <p class="m-0 font-fraunces font-normal text-[27px] leading-[1.5] text-ink">{{post.intro}}</p>
    <template data-each="body" data-as="s"><section class="flex flex-col gap-[14px]" id="{{s.id}}"><h2 class="m-[22px_0_0] font-fraunces font-normal text-[36px] leading-[1.15] text-ink">{{s.h}}</h2><p class="m-0">{{s.p}}</p><template data-if="s.list"><ul class="m-0 p-0 list-none flex flex-col"><template data-each="s.list" data-as="x"><li class="p-[14px_0] [border-top:1px_solid_var(--color-line)]">{{x}}</li></template></ul></template></section></template>
    <blockquote class="m-[28px_0] font-fraunces font-normal italic text-[34px] leading-[1.35] text-brand">{{post.quote}}</blockquote>
    <div class="flex flex-wrap gap-[12px]">
      <a class="min-h-[52px] p-[0_26px] rounded-[999px] bg-accent text-deep font-extrabold text-[15px] no-underline inline-flex items-center" href="rates.html">Today’s rates</a>
      <a class="min-h-[52px] p-[0_26px] rounded-[999px] [border:1px_solid_var(--color-line)] text-ink font-bold text-[15px] no-underline inline-flex items-center gap-[10px]" href="{{share}}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg> Share on WhatsApp</a>
    </div>
  </div>
</article>
<section class="max-w-[1280px] mx-auto my-0 p-[112px_32px_128px]">
  <h2 class="m-[0_0_36px] font-fraunces font-normal text-[44px] tracking-[-0.02em]">More to read</h2>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_300px),_1fr))] gap-[28px]">
    <template data-each="related" data-as="p"><a class="v2card no-underline text-ink flex flex-col gap-[14px]" href="{{p.href}}"><span class="block overflow-hidden rounded-[26px]"><img class="block w-full h-[240px] object-cover bg-line-soft" src="{{p.img}}" alt=""></span><span class="text-[14px] text-muted">{{p.date}}, {{p.time}}</span><strong class="font-fraunces font-normal text-[26px] leading-[1.2]">{{p.title}}</strong></a></template>
  </div>
</section>

<template data-part="V2Footer"></template>
</div>
`, Oasis.pages.Article('green'));
