Oasis.define('M2Menu', `
<div class="w-[390px] h-[844px] box-border font-manrope text-white bg-deep flex flex-col relative overflow-hidden">
  <img class="absolute right-[-60px] bottom-[90px] w-[300px] h-[auto] [filter:brightness(0)_invert(1)] [opacity:0.05] pointer-events-none" src="../../assets/img/palms.png" alt="">
  <div class="h-[72px] p-[0_16px] flex items-center justify-between [border-bottom:1px_solid_rgba(200,168,102,0.18)]">
    <span class="inline-flex items-center gap-[10px]">
      <span class="w-[40px] h-[40px] rounded-[50%] bg-page grid place-items-center"><img class="block w-[26px] h-[23px] object-contain" src="../../assets/img/palms.png" alt="" width="26" height="23"></span>
      <span class="flex flex-col leading-[1]"><span class="font-fraunces text-[19px] font-medium tracking-[0.14em]">OASIS</span><span class="text-[8px] font-bold tracking-[0.5em] text-accent pt-[4px]">EXCHANGE</span></span>
    </span>
    <a class="w-[44px] h-[44px] rounded-[50%] [border:1px_solid_rgba(255,255,255,0.2)] grid place-items-center text-white" href="index.html" aria-label="Close menu">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"></path></svg>
    </a>
  </div>
  <nav class="p-[16px_20px_0] flex flex-col" aria-label="Main">
    <a class="flex justify-between items-center p-[9px_0] [border-bottom:1px_solid_rgba(255,255,255,0.1)] text-accent-soft no-underline font-fraunces text-[27px] italic" href="index.html">Home<span class="font-manrope text-[12px] [font-style:normal] text-on-deep-muted">01</span></a>
    <a class="flex justify-between items-center p-[9px_0] [border-bottom:1px_solid_rgba(255,255,255,0.1)] text-white no-underline font-fraunces text-[27px]" href="rates.html">Exchange rates<span class="font-manrope text-[12px] text-on-deep-muted">02</span></a>
    <a class="flex justify-between items-center p-[9px_0] [border-bottom:1px_solid_rgba(255,255,255,0.1)] text-white no-underline font-fraunces text-[27px]" href="../services.html">Services<span class="font-manrope text-[12px] text-on-deep-muted">03</span></a>
    <a class="flex justify-between items-center p-[9px_0] [border-bottom:1px_solid_rgba(255,255,255,0.1)] text-white no-underline font-fraunces text-[27px]" href="branches.html">Branches<span class="font-manrope text-[12px] text-on-deep-muted">04</span></a>
    <a class="flex justify-between items-center p-[9px_0] [border-bottom:1px_solid_rgba(255,255,255,0.1)] text-white no-underline font-fraunces text-[27px]" href="../news.html">News<span class="font-manrope text-[12px] text-on-deep-muted">05</span></a>
    <a class="flex justify-between items-center p-[9px_0] [border-bottom:1px_solid_rgba(255,255,255,0.1)] text-white no-underline font-fraunces text-[27px]" href="../careers.html">Careers<span class="font-manrope text-[12px] text-on-deep-muted">06</span></a>
    <a class="flex justify-between items-center p-[9px_0] [border-bottom:1px_solid_rgba(255,255,255,0.1)] text-white no-underline font-fraunces text-[27px]" href="../about.html">About us<span class="font-manrope text-[12px] text-on-deep-muted">07</span></a>
    <a class="flex justify-between items-center p-[9px_0] [border-bottom:1px_solid_rgba(255,255,255,0.1)] text-white no-underline font-fraunces text-[27px]" href="contact.html">Contact<span class="font-manrope text-[12px] text-on-deep-muted">08</span></a>
  </nav>
  <div class="mt-[auto] p-[20px] flex flex-col gap-[14px] relative">
    <div class="flex gap-[8px]">
      <a class="flex-[1] min-h-[46px] rounded-[999px] bg-white text-deep font-extrabold no-underline flex items-center justify-center" href="#">English</a>
      <a class="flex-[1] min-h-[46px] rounded-[999px] [border:1px_solid_rgba(255,255,255,0.25)] text-white font-bold no-underline flex items-center justify-center" href="#" lang="ar">عربي</a>
    </div>
    <a class="min-h-[54px] rounded-[999px] bg-accent text-deep font-extrabold no-underline flex items-center justify-center gap-[10px]" href="https://wa.me/971504131858">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg>WhatsApp us</a>
    <span class="text-[12px] text-on-deep-muted text-center">Licensed by the Central Bank of the UAE</span>
  </div>
</div>
`, class Component extends Oasis.Component {
  renderVals() { return {}; }
});
