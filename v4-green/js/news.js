Oasis.define('V4News', `
<div class="[container-type:inline-size] font-body text-ink bg-white text-[17px] leading-[1.55]">
<template data-part="V4Header"></template>
<section class="bg-deep text-white"><div class="max-w-[1200px] mx-auto my-0 box-border pl-[24px] pr-[24px] pt-[72px] pb-[230px]"><h1 class="font-display font-semibold m-0 [font-size:clamp(38px,_5cqi,_60px)] leading-[1.06] tracking-[-0.03em]">News and guides</h1><p class="m-[18px_0_0] text-[20px] max-w-[560px] text-on-deep">What is new at our branches, and how to send money without surprises.</p></div></section>
<section class="max-w-[1200px] mx-auto my-0 box-border pl-[24px] pr-[24px] mt-[-170px] relative">
  <a class="rounded-[28px] overflow-hidden bg-white [box-shadow:0_24px_60px_-28px_rgba(4,14,48,0.45)] text-ink no-underline flex flex-wrap" href="{{lead.href}}"><img class="flex-[1.300_1_460px] min-w-0 block h-[420px] object-cover" src="{{lead.img}}" alt=""><span class="flex-[1_1_340px] box-border p-[clamp(26px,_4cqi,_48px)] flex flex-col justify-center gap-[14px]"><span class="text-[15px] text-muted">{{lead.cat}} · {{lead.date}}, {{lead.time}}</span><strong class="font-display font-semibold [font-size:clamp(26px,_3cqi,_36px)] leading-[1.15] tracking-[-0.02em]">{{lead.title}}</strong><span class="text-body">{{lead.ex}}</span><span class="text-brand font-semibold inline-flex items-center gap-[8px]">Read more <span class="v4-arr inline-flex"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span></span></span></a>
</section>
<section class="max-w-[1200px] mx-auto my-0 box-border pl-[24px] pr-[24px] pt-[56px] pb-[112px]"><div class="flex flex-wrap gap-[8px] mb-[28px]" role="group" aria-label="Show posts about"><template data-each="cats" data-as="c">
      <template data-if="c.on"><button class="min-h-[46px] p-[0_18px] rounded-[12px] [border:1px_solid_var(--color-deep)] bg-deep text-white font-inherit font-semibold text-[15px] cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="true">{{c.label}}</button></template>
      <template data-if="c.off"><button class="v4-chip min-h-[46px] p-[0_18px] rounded-[12px] [border:1px_solid_var(--color-line-strong)] bg-white text-ink font-inherit font-semibold text-[15px] cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="false">{{c.label}}</button></template>
    </template></div>
  <div class="grid [grid-template-columns:repeat(auto-fill,_minmax(min(100%,_320px),_1fr))] gap-[24px]">
    <template data-each="posts" data-as="p"><a class="v4-lift rounded-[22px] overflow-hidden bg-surface text-ink no-underline flex flex-col" href="{{p.href}}"><img class="block w-full [aspect-ratio:16_/_9] object-cover" src="{{p.img}}" alt=""><span class="p-[22px_24px_26px] flex flex-col gap-[8px]"><span class="text-[15px] text-muted">{{p.date}}, {{p.time}}</span><strong class="font-display font-semibold text-[21px] leading-[1.25]">{{p.title}}</strong><span class="text-body">{{p.ex}}</span></span></a></template>
  </div>
</section>

<template data-part="V4Footer"></template>
</div>
`, Oasis.pages.News('green'));
