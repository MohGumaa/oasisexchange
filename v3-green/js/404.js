Oasis.define('V3NotFound', `
<div class="font-inter text-deep bg-page min-h-screen">
<template data-part="V3Header" data-active="none"></template>

<section class="max-w-[1280px] mx-auto my-0 p-[96px_32px_120px] flex flex-wrap gap-[56px] items-center">
  <div class="flex-[1_1_460px] flex flex-col gap-[22px]">
    <span class="[align-self:flex-start] p-[6px_12px] rounded-[999px] bg-brand-soft text-brand text-[13px] font-semibold">Error 404</span>
    <h1 class="m-0 font-cormorantgaramond font-semibold text-[84px] leading-[0.95] tracking-[-0.015em]">This page has<br>moved on.</h1>
    <p class="m-0 text-[18px] leading-[1.6] text-muted max-w-[460px]">The link may be broken or the page may have been removed. Here are some places to start instead.</p>
    <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(170px,_1fr))] gap-[10px] max-w-[560px]">
      <a class="min-h-[54px] rounded-[14px] bg-brand text-white font-semibold no-underline flex items-center justify-center" href="index.html">Back to home</a>
      <a class="min-h-[54px] rounded-[14px] [border:1px_solid_#D9CDB5] text-deep font-semibold no-underline flex items-center justify-center" href="rates.html">Exchange rates</a>
      <a class="min-h-[54px] rounded-[14px] [border:1px_solid_#D9CDB5] text-deep font-semibold no-underline flex items-center justify-center" href="search.html">Search the site</a>
    </div>
  </div>
  <div class="flex-[1_1_420px] relative grid place-items-center min-h-[420px] rounded-[32px] bg-surface overflow-hidden">
    <span class="font-intertight font-extrabold text-[240px] tracking-[-0.06em] text-[#E8DDC6] leading-[1]" aria-hidden="true">404</span>
    <img class="absolute w-[150px] h-[auto] bottom-[64px] left-[50%] [transform:translateX(-50%)]" src="../assets/img/palms.png" alt="">
  </div>
</section>

<template data-part="V3Footer"></template>
</div>
`, class Component extends Oasis.Component {
  renderVals() { return {}; }
});
