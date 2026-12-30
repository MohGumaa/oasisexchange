Oasis.define('V2NotFound', `
<div class="font-manrope text-white bg-deep min-h-screen">
<template data-part="V2Header" data-active="none"></template>

<section class="relative overflow-hidden min-h-[680px] flex items-center">
  <img class="absolute inset-0 w-full h-full object-cover [filter:saturate(0.6)]" src="../assets/img/atrium.jpg" alt="">
  <div class="absolute inset-0 [background:rgba(18,38,27,0.86)]" aria-hidden="true"></div>
  <div class="relative w-full max-w-[1280px] mx-auto my-0 p-[96px_32px] flex flex-col items-center text-center gap-[22px]">
    <span class="font-fraunces font-normal text-[200px] leading-[0.9] tracking-[-0.04em] text-accent-soft">404</span>
    <h1 class="m-0 font-fraunces font-normal text-[46px] tracking-[-0.02em]">This page vanished <span class="italic">like a mirage</span></h1>
    <p class="m-0 text-[17px] leading-[1.7] text-on-deep max-w-[520px]">The page you're looking for may have moved or no longer exists. Let's get you back on course.</p>
    <div class="flex flex-wrap gap-[12px] justify-center pt-[10px]">
      <a class="min-h-[56px] p-[0_28px] rounded-[999px] bg-accent text-deep font-extrabold no-underline inline-flex items-center" href="index.html">Back to home</a>
      <a class="min-h-[56px] p-[0_28px] rounded-[999px] [border:1px_solid_rgba(255,255,255,0.35)] text-white font-bold no-underline inline-flex items-center" href="rates.html">Exchange rates</a>
      <a class="min-h-[56px] p-[0_28px] rounded-[999px] [border:1px_solid_rgba(255,255,255,0.35)] text-white font-bold no-underline inline-flex items-center" href="search.html">Search the site</a>
    </div>
  </div>
</section>

<template data-part="V2Footer"></template>
</div>
`, class Component extends Oasis.Component {
  renderVals() { return {}; }
});
