Oasis.define('Article', `
<div class="font-body text-ink bg-page min-h-screen">
<template data-part="Header" data-active="news"></template>

<article>
  <div class="max-w-[880px] mx-auto my-0 p-[56px_24px_36px] flex flex-col gap-[18px] items-center text-center">
    <nav class="text-[14px] text-muted" aria-label="Breadcrumb"><a class="text-muted no-underline" href="index.html">Home</a> / <a class="text-muted no-underline" href="news.html">News</a> / <span class="text-ink">{{post.cat}}</span></nav>
    <h1 class="m-0 text-[52px] leading-[1.08] font-extrabold tracking-[-0.035em]">{{post.title}}</h1>
    <p class="m-0 text-[20px] leading-[1.6] text-muted max-w-[680px]">{{post.ex}}</p>
    <p class="m-0 text-[15px] font-semibold">{{post.date}}, {{post.time}} · {{post.read}}</p>
  </div>
  <div class="max-w-[1240px] mx-auto my-0 p-[0_24px]"><img class="block w-full h-[460px] object-cover rounded-[32px] bg-surface" src="{{post.img}}" alt=""></div>
  <div class="max-w-[1240px] mx-auto my-0 p-[56px_24px_0] flex flex-wrap gap-[56px] items-start">
    <aside class="flex-[1_1_250px] flex flex-col gap-[14px]">
      <nav class="bg-white [border:1px_solid_var(--color-line)] flex flex-col gap-[4px] p-[20px] rounded-[22px]" aria-label="In this article"><h2 class="m-[0_0_8px] text-[15px] font-extrabold">In this article</h2><template data-each="body" data-as="s"><a class="p-[8px_0] text-[15px] font-semibold no-underline text-brand-ink" href="{{s.link}}">{{s.h}}</a></template></nav>
      <a class="min-h-[48px] rounded-[14px] bg-white [border:1px_solid_var(--color-line)] font-bold text-ink no-underline inline-flex items-center justify-center gap-[10px]" href="{{share}}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg> Share on WhatsApp</a>
    </aside>
    <div class="flex-[999_1_560px] min-w-0 max-w-[760px] text-[18px] leading-[1.8] text-body flex flex-col gap-[20px]">
      <p class="m-0 text-[20px] text-ink">{{post.intro}}</p>
      <template data-each="body" data-as="s"><section class="flex flex-col gap-[14px]" id="{{s.id}}"><h2 class="m-[16px_0_0] text-[30px] leading-[1.25] font-extrabold text-ink tracking-[-0.02em]">{{s.h}}</h2><p class="m-0">{{s.p}}</p><template data-if="s.list"><ul class="m-0 pl-[22px] flex flex-col gap-[8px]"><template data-each="s.list" data-as="x"><li>{{x}}</li></template></ul></template></section></template>
      <blockquote class="m-[16px_0] p-[28px_32px] rounded-[24px] bg-deep text-white text-[24px] leading-[1.5] font-semibold">{{post.quote}}</blockquote>
      <p class="m-0">For today’s figures, see our <a href="rates.html">exchange rates</a> or message a branch on <a href="https://wa.me/971504131858">WhatsApp</a>.</p>
    </div>
  </div>
</article>
<section class="max-w-[1240px] mx-auto my-0 p-[100px_24px_120px]">
  <h2 class="m-[0_0_28px] text-[34px] font-extrabold tracking-[-0.03em]">More to read</h2>
  <div class="grid [grid-template-columns:repeat(auto-fill,_minmax(min(100%,_330px),_1fr))] gap-[20px]">
    <template data-each="related" data-as="p">
      <a class="bg-white [border:1px_solid_var(--color-line)] rounded-[26px] p-[12px] no-underline text-ink flex flex-col" href="{{p.href}}">
        <img class="block w-full [aspect-ratio:16_/_10] object-cover rounded-[18px] bg-surface" src="{{p.img}}" alt="">
        <div class="p-[18px_12px_12px] flex flex-col gap-[10px] flex-[1]">
          <span class="[align-self:flex-start] text-[12px] font-bold text-brand-ink bg-brand-soft p-[4px_10px] rounded-[999px]">{{p.cat}}</span>
          <h3 class="m-0 text-[19px] leading-[1.35] font-bold">{{p.title}}</h3>
          <p class="m-0 text-[15px] leading-[1.6] text-muted">{{p.ex}}</p>
          <span class="mt-[auto] pt-[8px] text-[13px] text-muted">{{p.date}}, {{p.time}} · {{p.read}}</span>
        </div>
      </a></template>
  </div>
</section>

<template data-part="Footer"></template>
</div>
`, Oasis.pages.Article('green'));
