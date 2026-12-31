Oasis.define('V4Article', `
<div class="[container-type:inline-size] font-body text-ink bg-white text-[17px] leading-[1.55]">
<template data-part="V4Header"></template>
<article>
<div class="bg-deep text-white"><div class="max-w-[1200px] mx-auto my-0 box-border pl-[24px] pr-[24px] pt-[56px] pb-[64px] flex flex-wrap gap-[40px_64px] items-center"><div class="flex-[1.200_1_440px] flex flex-col gap-[18px]"><a class="text-on-deep no-underline min-h-[44px] inline-flex items-center gap-[8px] [align-self:flex-start]" href="news.html"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"></path></svg> All news</a><h1 class="font-display font-semibold m-0 [font-size:clamp(34px,_4.500cqi,_54px)] leading-[1.08] tracking-[-0.03em] text-balance">{{post.title}}</h1><p class="m-0 text-on-deep">{{post.cat}} · {{post.date}}, {{post.time}} · {{post.read}}</p></div><img class="flex-[1_1_380px] min-w-0 block h-[320px] object-cover rounded-[24px]" src="{{post.img}}" alt=""></div></div>
<div class="max-w-[1200px] mx-auto my-0 box-border pl-[24px] pr-[24px] pt-[64px] flex flex-wrap gap-[40px_72px] items-start">
  <div class="flex-[999_1_540px] min-w-0 max-w-[740px] flex flex-col gap-[20px] text-[18px] leading-[1.75] text-body">
    <p class="m-0 text-[22px] leading-[1.55] text-ink">{{post.intro}}</p>
    <template data-each="body" data-as="s"><section class="flex flex-col gap-[12px]" id="{{s.id}}"><h2 class="font-display font-semibold m-[18px_0_0] text-[28px] leading-[1.2] text-ink">{{s.h}}</h2><p class="m-0">{{s.p}}</p><template data-if="s.list"><ul class="m-0 pl-[22px] flex flex-col gap-[8px]"><template data-each="s.list" data-as="x"><li>{{x}}</li></template></ul></template></section></template>
    <blockquote class="m-[20px_0_0] rounded-[24px] bg-brand text-white p-[32px_36px] font-display font-semibold text-[25px] leading-[1.4]">{{post.quote}}</blockquote>
  </div>
  <aside class="flex-[1_1_270px] rounded-[24px] bg-surface p-[28px] flex flex-col gap-[14px]"><h2 class="font-display font-semibold m-0 text-[22px]">Know today’s rate</h2><p class="m-0 text-body">Check the figure before you visit, or ask a branch.</p><a class="min-h-[52px] box-border p-[0_22px] rounded-[14px] bg-brand text-white border-0 font-inherit font-semibold text-[16px] no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer" href="rates.html">See exchange rates</a><a class="min-h-[52px] rounded-[14px] bg-white text-brand [border:1px_solid_var(--color-line-strong)] font-semibold no-underline inline-flex items-center justify-center gap-[10px]" href="{{share}}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg> Share this post</a></aside>
</div></article>
<section class="max-w-[1200px] mx-auto my-0 box-border pl-[24px] pr-[24px] pt-[104px] pb-[112px]"><h2 class="font-display font-semibold [font-size:clamp(30px,_4cqi,_46px)] leading-[1.12] tracking-[-0.02em] m-0 text-balance mb-[28px]">More to read</h2><div class="grid [grid-template-columns:repeat(auto-fill,_minmax(min(100%,_320px),_1fr))] gap-[24px]">
    <template data-each="related" data-as="p"><a class="v4-lift rounded-[22px] overflow-hidden bg-surface text-ink no-underline flex flex-col" href="{{p.href}}"><img class="block w-full [aspect-ratio:16_/_9] object-cover" src="{{p.img}}" alt=""><span class="p-[22px_24px_26px] flex flex-col gap-[8px]"><span class="text-[15px] text-muted">{{p.date}}, {{p.time}}</span><strong class="font-display font-semibold text-[21px] leading-[1.25]">{{p.title}}</strong><span class="text-body">{{p.ex}}</span></span></a></template>
  </div></section>

<template data-part="V4Footer"></template>
</div>
`, Oasis.pages.Article('green'));
