/* Shared header and footer */
Oasis.define('M2Header', `
<header class="font-manrope bg-deep text-white w-full h-[72px] box-border p-[0_16px] flex items-center justify-between [border-bottom:1px_solid_rgba(200,168,102,0.18)]">
  <a class="inline-flex items-center gap-[10px] no-underline text-white" href="index.html" aria-label="Oasis Exchange home">
    <span class="w-[40px] h-[40px] rounded-[50%] bg-page grid place-items-center [box-shadow:0_0_0_1px_rgba(200,168,102,0.6)]"><img class="block w-[26px] h-[23px] object-contain" src="../../assets/img/palms.png" alt="" width="26" height="23"></span>
    <span class="flex flex-col leading-[1]">
      <span class="font-fraunces text-[19px] font-medium tracking-[0.14em]">OASIS</span>
      <span class="text-[8px] font-bold tracking-[0.5em] text-accent pt-[4px]">EXCHANGE</span>
    </span>
  </a>
  <div class="flex items-center gap-[8px]">
    <a class="min-h-[40px] p-[0_14px] rounded-[999px] bg-accent text-deep font-extrabold text-[13px] no-underline inline-flex items-center" href="rates.html">Rates</a>
    <a class="w-[44px] h-[44px] rounded-[50%] [border:1px_solid_rgba(255,255,255,0.2)] grid place-items-center text-white" href="menu.html" aria-label="Open menu">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8h16M4 16h10"></path></svg>
    </a>
  </div>
</header>
`, class Component extends Oasis.Component {
  renderVals() { return {}; }
});

Oasis.define('M2Footer', `
<footer class="font-manrope bg-[#0C1C13] text-on-deep-muted w-full box-border p-[48px_20px_28px] flex flex-col gap-[32px]">
  <div class="flex flex-col gap-[18px]">
    <h2 class="m-0 font-fraunces font-normal text-[34px] leading-[1.1] text-white">Need today's rate? <span class="italic text-accent">We reply in minutes.</span></h2>
    <a class="min-h-[54px] rounded-[999px] bg-accent text-deep font-extrabold no-underline flex items-center justify-center gap-[10px]" href="https://wa.me/971504131858">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg>
      WhatsApp +971 50 413 1858</a>
  </div>
  <div class="grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[24px_16px] pt-[28px] [border-top:1px_solid_rgba(200,168,102,0.2)]">
    <nav class="flex flex-col gap-[12px] text-[15px]" aria-label="Explore">
      <h3 class="m-0 text-[11px] font-extrabold tracking-[0.2em] uppercase text-accent">Explore</h3>
      <a class="text-on-deep no-underline" href="rates.html">Exchange rates</a>
      <a class="text-on-deep no-underline" href="../services.html">Services</a>
      <a class="text-on-deep no-underline" href="branches.html">Branches</a>
      <a class="text-on-deep no-underline" href="../news.html">News</a>
      <a class="text-on-deep no-underline" href="../careers.html">Careers</a>
      <a class="text-on-deep no-underline" href="contact.html">Contact</a>
    </nav>
    <nav class="flex flex-col gap-[12px] text-[15px]" aria-label="Legal">
      <h3 class="m-0 text-[11px] font-extrabold tracking-[0.2em] uppercase text-accent">Legal</h3>
      <a class="text-on-deep no-underline" href="#">Terms</a>
      <a class="text-on-deep no-underline" href="#">Privacy</a>
      <a class="text-on-deep no-underline" href="#">Disclaimer</a>
      <a class="text-on-deep no-underline" href="#">Cookies</a>
    </nav>
  </div>
  <div class="flex flex-col gap-[10px] text-[14px]">
    <span class="flex justify-between"><span>Baniyas, Abu Dhabi</span><a class="text-white no-underline" href="tel:+97125858444">+971 2 585 8444</a></span>
    <span class="flex justify-between"><span>Al Ain</span><a class="text-white no-underline" href="tel:+97137817773">+971 3 781 7773</a></span>
    <span class="flex justify-between"><span>Downtown Dubai</span><a class="text-white no-underline" href="tel:+971504131858">+971 50 413 1858</a></span>
  </div>
  <div class="flex items-center gap-[12px] pt-[24px] [border-top:1px_solid_rgba(255,255,255,0.08)]">
    <span class="w-[40px] h-[40px] rounded-[50%] bg-page grid place-items-center flex-none"><img class="block w-[26px] h-[23px] object-contain" src="../../assets/img/palms.png" alt="" width="26" height="23"></span>
    <span class="text-[12px] leading-[1.5]">© 2026 Oasis Exchange. Licensed by the Central Bank of the UAE · [LICENCE NO.]</span>
  </div>
</footer>
`, class Component extends Oasis.Component {
  renderVals() { return {}; }
});
