/* Shared header and footer */
Oasis.define('V2Header', `
<header class="font-manrope text-white bg-deep w-full">
  <div class="bg-[#051439] [border-bottom:1px_solid_rgba(200,168,102,0.14)]">
    <div class="max-w-[1280px] mx-auto my-0 p-[10px_32px] flex flex-wrap items-center justify-between gap-[8px_28px] text-[13px]">
      <span class="inline-flex items-center gap-[12px] text-[11px] font-extrabold tracking-[0.22em] uppercase text-accent">
        <span class="w-[28px] h-[1px] bg-accent"></span>
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
        Licensed by the Central Bank of the UAE
      </span>
      <div class="flex flex-wrap items-center gap-[6px_22px] text-on-deep-muted">
        <span class="inline-flex items-center gap-[8px]"><img class="w-[18px] h-[13px] rounded-[2px] object-cover" src="../assets/flags/us.svg" alt="" width="18" height="13">USD/AED <strong class="text-white font-bold">3.6725</strong></span>
        <span class="inline-flex items-center gap-[8px]"><span class="w-[6px] h-[6px] rounded-[50%] bg-[#4ADE80]"></span>{{stamp}}</span>
        <a class="text-on-deep no-underline min-h-[28px] inline-flex items-center" href="tel:+97125858444">+971 2 585 8444</a>
        <a class="text-on-deep no-underline min-h-[28px] inline-flex items-center" href="https://wa.me/971504131858">WhatsApp</a>
      </div>
    </div>
  </div>
  <nav class="max-w-[1280px] mx-auto my-0 p-[18px_32px] flex flex-wrap items-center justify-between gap-[16px_32px]" aria-label="Main">
    <a class="inline-flex items-center gap-[14px] no-underline text-white" href="index.html" aria-label="Oasis Exchange home">
      <span class="w-[54px] h-[54px] rounded-[50%] bg-page grid place-items-center [box-shadow:0_0_0_1px_rgba(200,168,102,0.7),_0_0_0_6px_rgba(200,168,102,0.12)]"><img class="block w-[36px] h-[32px] object-contain" src="../assets/img/palms.png" alt="" width="36" height="32"></span>
      <span class="flex flex-col leading-[1]">
        <span class="font-fraunces text-[26px] font-medium tracking-[0.14em]">OASIS</span>
        <span class="text-[10px] font-bold tracking-[0.5em] text-accent pt-[5px]">EXCHANGE</span>
      </span>
    </a>
    <div class="flex flex-wrap items-center gap-[4px] p-[5px] rounded-[999px] [background:rgba(255,255,255,0.05)] [border:1px_solid_rgba(255,255,255,0.08)]">
      <template data-each="items" data-as="item">
        <template data-if="item.on">
          <a class="min-h-[42px] inline-flex items-center p-[0_14px] rounded-[999px] bg-page text-deep font-extrabold text-[14px] no-underline" href="{{item.href}}" aria-current="page">{{item.label}}</a>
        </template>
        <template data-if="item.off">
          <a class="min-h-[42px] inline-flex items-center p-[0_14px] rounded-[999px] [color:rgba(255,255,255,0.82)] font-semibold text-[14px] no-underline" href="{{item.href}}">{{item.label}}</a>
        </template>
      </template>
    </div>
    <div class="flex items-center gap-[10px]">
      <a class="min-h-[46px] p-[0_12px] inline-flex items-center [color:rgba(255,255,255,0.85)] no-underline text-[15px]" href="#" lang="ar">عربي</a>
      <a class="w-[46px] h-[46px] rounded-[50%] [border:1px_solid_rgba(255,255,255,0.18)] grid place-items-center text-white" href="search.html" aria-label="Search">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
      </a>
      <a class="min-h-[46px] p-[0_22px] rounded-[999px] bg-accent text-deep font-extrabold text-[14px] no-underline inline-flex items-center gap-[8px]" href="rates.html">Today's rates
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"></path></svg></a>
    </div>
  </nav>
</header>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { now: Date.now() }; }
  componentDidMount() { this.timer = setInterval(() => this.setState({ now: Date.now() }), 30000); }
  componentWillUnmount() { clearInterval(this.timer); }
  renderVals() {
    const now = new Date(this.state.now);
    const d = now.toLocaleDateString('en-GB', { timeZone: 'Asia/Dubai', weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
    const t = now.toLocaleTimeString('en-US', { timeZone: 'Asia/Dubai', hour: 'numeric', minute: '2-digit' });
    const a = this.props.active ?? 'home';
    const items = [
      ['home', 'Home', 'index.html'],
      ['rates', 'Rates', 'rates.html'],
      ['services', 'Services', 'services.html'],
      ['branches', 'Branches', 'branches.html'],
      ['news', 'News', 'news.html'],
      ['careers', 'Careers', 'careers.html'],
      ['about', 'About', 'about.html'],
      ['contact', 'Contact', 'contact.html']
    ].map(([k, label, href]) => ({ label, href, on: k === a, off: k !== a }));
    return { items, stamp: d + ' · ' + t + ' GST' };
  }
});

Oasis.define('V2Footer', `
<footer class="font-manrope bg-[#051439] text-on-deep-muted w-full">
  <div class="max-w-[1280px] mx-auto my-0 p-[80px_32px_0]">
    <div class="flex flex-wrap justify-between items-end gap-[32px] pb-[56px] [border-bottom:1px_solid_rgba(200,168,102,0.2)]">
      <h2 class="m-0 font-fraunces font-normal text-[52px] leading-[1.05] tracking-[-0.02em] text-white max-w-[640px]">Need today's rate?<br><span class="italic text-accent">We reply in minutes.</span></h2>
      <div class="flex flex-wrap gap-[12px]">
        <a class="min-h-[56px] p-[0_26px] rounded-[999px] bg-accent text-deep font-extrabold no-underline inline-flex items-center gap-[10px]" href="https://wa.me/971504131858">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg>
          WhatsApp +971 50 413 1858</a>
        <a class="min-h-[56px] p-[0_26px] rounded-[999px] [border:1px_solid_rgba(255,255,255,0.25)] text-white font-bold no-underline inline-flex items-center" href="mailto:info@oasisexchange.ae">info@oasisexchange.ae</a>
      </div>
    </div>
    <div class="flex flex-wrap gap-[48px] p-[56px_0]">
      <div class="flex-[1.5_1_300px] flex flex-col gap-[20px]">
        <a class="inline-flex items-center gap-[14px] no-underline text-white" href="index.html" aria-label="Oasis Exchange home">
          <span class="w-[52px] h-[52px] rounded-[50%] bg-page grid place-items-center [box-shadow:0_0_0_1px_rgba(200,168,102,0.6)]"><img class="block w-[34px] h-[30px] object-contain" src="../assets/img/palms.png" alt="" width="34" height="30"></span>
          <span class="flex flex-col leading-[1]">
            <span class="font-fraunces text-[25px] font-medium tracking-[0.14em]">OASIS</span>
            <span class="text-[10px] font-bold tracking-[0.5em] text-accent pt-[5px]">EXCHANGE</span>
          </span>
        </a>
        <p class="m-0 text-[15px] leading-[1.75] max-w-[360px]">Money transfer and foreign exchange for individuals across the UAE. Licensed by the Central Bank of the UAE.</p>
        <div class="flex gap-[10px]">
          <a class="w-[44px] h-[44px] rounded-[50%] [border:1px_solid_rgba(255,255,255,0.16)] grid place-items-center text-white" href="#" aria-label="Instagram"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle></svg></a>
          <a class="w-[44px] h-[44px] rounded-[50%] [border:1px_solid_rgba(255,255,255,0.16)] grid place-items-center text-white" href="#" aria-label="Facebook"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"></path></svg></a>
          <a class="w-[44px] h-[44px] rounded-[50%] [border:1px_solid_rgba(255,255,255,0.16)] grid place-items-center text-white" href="#" aria-label="LinkedIn"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="4" height="12"></rect><circle cx="5" cy="4" r="2"></circle><path d="M11 21v-7a4 4 0 0 1 8 0v7M11 9v12"></path></svg></a>
        </div>
      </div>
      <nav class="flex-[1_1_150px] flex flex-col gap-[14px]" aria-label="Explore">
        <h2 class="m-[0_0_4px] text-[12px] font-extrabold tracking-[0.2em] uppercase text-accent">Explore</h2>
        <a class="text-on-deep no-underline" href="rates.html">Exchange rates</a>
        <a class="text-on-deep no-underline" href="services.html">Services</a>
        <a class="text-on-deep no-underline" href="branches.html">Our branches</a>
        <a class="text-on-deep no-underline" href="news.html">News</a>
        <a class="text-on-deep no-underline" href="careers.html">Careers</a>
        <a class="text-on-deep no-underline" href="about.html">About us</a>
        <a class="text-on-deep no-underline" href="contact.html">Contact</a>
      </nav>
      <nav class="flex-[1_1_150px] flex flex-col gap-[14px]" aria-label="Legal">
        <h2 class="m-[0_0_4px] text-[12px] font-extrabold tracking-[0.2em] uppercase text-accent">Legal</h2>
        <a class="text-on-deep no-underline" href="legal.html">Terms &amp; conditions</a>
        <a class="text-on-deep no-underline" href="legal.html">Privacy policy</a>
        <a class="text-on-deep no-underline" href="legal.html">Disclaimer</a>
        <a class="text-on-deep no-underline" href="legal.html">Cookie policy</a>
      </nav>
      <div class="flex-[1.3_1_240px] flex flex-col gap-[14px]">
        <h2 class="m-[0_0_4px] text-[12px] font-extrabold tracking-[0.2em] uppercase text-accent">Branches</h2>
        <span class="flex justify-between gap-[12px]"><span class="text-on-deep">Baniyas, Abu Dhabi</span><a class="text-white no-underline" href="tel:+97125858444">+971 2 585 8444</a></span>
        <span class="flex justify-between gap-[12px]"><span class="text-on-deep">Al Ain</span><a class="text-white no-underline" href="tel:+97137817773">+971 3 781 7773</a></span>
        <span class="flex justify-between gap-[12px]"><span class="text-on-deep">Downtown Dubai</span><a class="text-white no-underline" href="tel:+971504131858">+971 50 413 1858</a></span>
      </div>
    </div>
  </div>
  <div class="[border-top:1px_solid_rgba(255,255,255,0.08)]">
    <div class="max-w-[1280px] mx-auto my-0 p-[22px_32px] flex flex-wrap justify-between gap-[12px] text-[13px]">
      <span>© 2026 Oasis Exchange. All rights reserved.</span>
      <span>Licensed and regulated by the Central Bank of the UAE · Licence no. [LICENCE NO.]</span>
    </div>
  </div>
</footer>
`, class Component extends Oasis.Component {
  renderVals() { return {}; }
});
