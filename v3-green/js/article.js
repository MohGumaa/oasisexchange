Oasis.define('V3Article', `
<div class="font-inter text-deep bg-page min-h-screen">
<template data-part="V3Header" data-active="news"></template>

<article class="max-w-[1280px] mx-auto my-0 p-[56px_32px_0]">
  <div class="flex flex-col gap-[18px] max-w-[900px]">
    <nav class="text-[14px] text-muted" aria-label="Breadcrumb"><a class="text-muted no-underline" href="index.html">Home</a> / <a class="text-muted no-underline" href="news.html">News</a> / <span class="text-deep">{{post.cat}}</span></nav>
    <h1 class="m-0 font-cormorantgaramond font-semibold text-[68px] leading-[1] tracking-[-0.015em]">{{post.title}}</h1>
    <p class="m-0 text-[15px] text-muted">{{post.date}}, {{post.time}} · {{post.read}}</p>
  </div>
  <img class="block w-full h-[440px] object-cover rounded-[28px] bg-surface mt-[36px]" src="{{post.img}}" alt="">
  <div class="pt-[56px] flex flex-wrap gap-[40px_80px] items-start">
    <div class="flex-[999_1_560px] min-w-0 max-w-[740px] flex flex-col gap-[20px] text-[17px] leading-[1.8] text-body">
      <p class="m-0 text-[21px] leading-[1.6] text-deep">{{post.intro}}</p>
      <template data-each="body" data-as="s"><section class="flex flex-col gap-[12px]" id="{{s.id}}"><h2 class="m-[18px_0_0] font-intertight font-bold text-[27px] leading-[1.2] tracking-[-0.03em] text-deep">{{s.h}}</h2><p class="m-0">{{s.p}}</p><template data-if="s.list"><ul class="m-0 pl-[20px] flex flex-col gap-[8px]"><template data-each="s.list" data-as="x"><li>{{x}}</li></template></ul></template></section></template>
      <blockquote class="m-[20px_0_0] p-[32px] rounded-[24px] bg-brand-soft font-cormorantgaramond font-semibold italic text-[32px] leading-[1.25] text-deep">{{post.quote}}</blockquote>
    </div>
    <aside class="flex-[1_1_260px] flex flex-col gap-[12px]">
      <nav class="flex flex-col p-[22px] rounded-[20px] bg-white [border:1px_solid_var(--color-line)]" aria-label="In this article"><h2 class="m-[0_0_8px] font-intertight font-bold text-[16px]">In this article</h2><template data-each="body" data-as="s"><a class="p-[9px_0] text-[15px] no-underline text-muted" href="{{s.link}}">{{s.h}}</a></template></nav>
      <a class="min-h-[50px] rounded-[14px] bg-deep text-white font-semibold text-[15px] no-underline flex items-center justify-center" href="rates.html">See today’s rates</a>
      <a class="min-h-[50px] rounded-[14px] [border:1px_solid_var(--color-line)] bg-white text-deep font-semibold text-[15px] no-underline flex items-center justify-center gap-[10px]" href="{{share}}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg> Share on WhatsApp</a>
    </aside>
  </div>
</article>
<section class="max-w-[1280px] mx-auto my-0 p-[110px_32px_120px]">
  <div class="mb-[28px]"><h2 class="m-0 font-cormorantgaramond font-semibold text-[54px] leading-[1.02] tracking-[-0.01em]">More to read</h2></div>
  <div class="grid [grid-template-columns:repeat(auto-fill,_minmax(min(100%,_320px),_1fr))] gap-[16px]">
    <template data-each="related" data-as="p">
      <a class="v3tile bg-white [border:1px_solid_var(--color-line)] rounded-[24px] p-[10px] no-underline text-deep flex flex-col" href="{{p.href}}">
        <img class="block w-full h-[200px] object-cover rounded-[16px] bg-surface" src="{{p.img}}" alt="">
        <span class="p-[18px_12px_12px] flex flex-col gap-[8px] flex-[1]"><span class="text-[13px] text-muted"><strong class="font-semibold text-brand">{{p.cat}}</strong> · {{p.date}}, {{p.time}}</span><strong class="font-intertight font-bold text-[20px] leading-[1.25] tracking-[-0.02em]">{{p.title}}</strong><span class="text-[15px] leading-[1.6] text-muted">{{p.ex}}</span></span>
      </a></template>
  </div>
</section>

<template data-part="V3Footer"></template>
</div>
`, Oasis.pages.Article('green'));
