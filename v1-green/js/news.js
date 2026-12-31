Oasis.define('News', `
<div class="font-body text-ink bg-page min-h-screen">
<template data-part="Header" data-active="news"></template>

<section class="max-w-[1240px] mx-auto my-0 p-[56px_24px_0] flex flex-col gap-[14px]">
  <nav class="text-[14px] text-muted" aria-label="Breadcrumb"><a class="text-muted no-underline" href="index.html">Home</a> / <span class="text-ink">News</span></nav>
  <h1 class="m-0 text-[56px] leading-[1.05] font-extrabold tracking-[-0.035em]">News and guides</h1>
  <p class="m-0 text-[18px] leading-[1.6] text-muted max-w-[620px]">Updates from our branches, and practical advice on sending money and staying safe.</p>
  <div class="flex flex-wrap gap-[8px] pt-[14px]" role="group" aria-label="Show posts about"><template data-each="cats" data-as="c">
      <template data-if="c.on"><button class="min-h-[44px] p-[0_18px] rounded-[999px] border-0 bg-deep text-white font-inherit font-bold text-[14px] cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="true">{{c.label}}</button></template>
      <template data-if="c.off"><button class="min-h-[44px] p-[0_18px] rounded-[999px] [border:1px_solid_var(--color-line)] bg-white text-ink font-inherit font-semibold text-[14px] cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="false">{{c.label}}</button></template>
    </template></div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[32px_24px_0]">
  <a class="bg-deep text-white rounded-[32px] overflow-hidden flex flex-wrap no-underline p-[14px]" href="{{lead.href}}">
    <img class="flex-[1.2_1_440px] min-w-0 block h-[400px] object-cover rounded-[22px] bg-surface" src="{{lead.img}}" alt="">
    <div class="flex-[1_1_380px] box-border p-[36px_40px] flex flex-col justify-center gap-[18px]">
      <span class="[align-self:flex-start] text-[13px] font-bold text-white bg-brand p-[6px_12px] rounded-[999px]">{{lead.cat}}</span>
      <h2 class="m-0 text-[36px] leading-[1.15] font-extrabold tracking-[-0.03em]">{{lead.title}}</h2>
      <p class="m-0 text-[16px] leading-[1.65] text-on-deep">{{lead.ex}}</p>
      <span class="text-[14px] text-on-deep-muted">{{lead.date}}, {{lead.time}} · {{lead.read}}</span>
    </div>
  </a>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[20px_24px_120px]">
  <div class="grid [grid-template-columns:repeat(auto-fill,_minmax(min(100%,_330px),_1fr))] gap-[20px]">
    <template data-each="posts" data-as="p">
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
`, Oasis.pages.News('green'));
