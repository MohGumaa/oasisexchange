Oasis.define('NotFound', `
<div class="font-body text-ink bg-page min-h-screen">
<template data-part="Header" data-active="none"></template>

<section class="max-w-[1140px] mx-auto my-0 p-[72px_24px_120px] flex flex-wrap gap-[56px] items-center">
  <div class="flex-[1_1_420px] flex justify-center">
    <div class="relative w-[420px] max-w-[100%] [aspect-ratio:1_/_1] rounded-[50%] bg-brand-soft grid place-items-center overflow-hidden">
      <img class="absolute inset-0 w-full h-full object-cover [object-position:47%_100%]" src="../assets/img/oasis-green.svg" alt="">
    </div>
  </div>
  <div class="flex-[1_1_420px] flex flex-col gap-[18px]">
    <span class="[align-self:flex-start] text-[13px] font-extrabold text-brand-ink bg-brand-soft p-[6px_12px] rounded-[999px] tracking-[0.12em]">ERROR 404</span>
    <h1 class="m-0 text-[48px] font-extrabold tracking-[-0.035em] leading-[1.08]">This page vanished like a desert mirage</h1>
    <p class="m-0 text-[17px] leading-[1.65] text-muted">The page you're looking for may have moved or no longer exists. Try a search, or head somewhere useful below.</p>
    <form class="flex items-center gap-[10px] bg-white [border:1.5px_solid_#E6DCC8] rounded-[16px] p-[0_6px_0_16px] h-[60px]" action="search.html">
      <label class="absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0_0_0_0)]" for="nf">Search the site</label>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5F594D" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
      <input class="flex-[1] min-w-0 border-0 [outline:none] font-inherit bg-transparent" id="nf" placeholder="Search rates, branches, articles…">
      <a class="min-h-[48px] p-[0_18px] rounded-[12px] bg-brand text-white font-bold text-[14px] no-underline inline-flex items-center" href="search.html">Search</a>
    </form>
    <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(150px,_1fr))] gap-[10px] pt-[4px]">
      <a class="min-h-[54px] rounded-[16px] bg-deep text-white font-bold no-underline flex items-center justify-center" href="index.html">Back to home</a>
      <a class="min-h-[54px] rounded-[16px] bg-white [border:1px_solid_#E6DCC8] text-ink font-bold no-underline flex items-center justify-center" href="rates.html">Exchange rates</a>
      <a class="min-h-[54px] rounded-[16px] bg-white [border:1px_solid_#E6DCC8] text-ink font-bold no-underline flex items-center justify-center" href="branches.html">Our branches</a>
    </div>
  </div>
</section>

<template data-part="Footer"></template>
</div>
`, class Component extends Oasis.Component {
  renderVals() { return {}; }
});
