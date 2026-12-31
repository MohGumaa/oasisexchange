/* Shared header and footer */
Oasis.define('Header', `
<header class="font-body text-ink w-full">
  <div class="bg-[#051439] text-on-deep-muted text-[13px]">
    <div class="max-w-[1240px] mx-auto my-0 p-[9px_24px] flex flex-wrap justify-between items-center gap-[8px_24px]">
      <div class="flex flex-wrap items-center gap-[6px_20px]">
        <span class="inline-flex items-center gap-[8px]">
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E3C9A0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
          Licensed by the Central Bank of the UAE
        </span>
        <span class="inline-flex items-center gap-[8px]"><span class="w-[6px] h-[6px] rounded-[50%] bg-[#3DDC84]"></span>USD/AED <strong class="text-white font-bold">3.6725</strong></span>
        <span class="inline-flex items-center gap-[8px]"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>{{stamp}}</span>
      </div>
      <div class="flex flex-wrap items-center gap-[4px_20px]">
        <a class="text-[#E2E8F6] no-underline min-h-[28px] inline-flex items-center" href="tel:+97137817773">+971 3 781 7773</a>
        <a class="text-[#E2E8F6] no-underline min-h-[28px] inline-flex items-center" href="https://wa.me/971504131858">WhatsApp</a>
        <span class="inline-flex [background:rgba(255,255,255,0.08)] rounded-[999px] p-[3px]">
          <a class="p-[3px_12px] rounded-[999px] bg-white text-deep font-bold no-underline" href="#">EN</a>
          <a class="p-[3px_12px] text-[#E2E8F6] no-underline" href="#" lang="ar">عربي</a>
        </span>
      </div>
    </div>
  </div>
  <div class="[background:rgba(255,255,255,0.96)] [border-bottom:1px_solid_#D7DDE9]">
    <nav class="max-w-[1240px] mx-auto my-0 p-[14px_24px] flex flex-wrap items-center justify-between gap-[12px_24px]" aria-label="Main">
      <a class="inline-flex items-center gap-[12px] no-underline" href="index.html" aria-label="Oasis Exchange home">
        <img class="block w-[52px] h-[46px] object-contain" src="../assets/img/palms.png" alt="" width="52" height="46">
        <span class="flex flex-col leading-[1]">
          <span class="text-[22px] font-extrabold tracking-[-0.03em] text-[#3C5A92]">Oasis</span>
          <span class="text-[11px] font-extrabold tracking-[0.32em] uppercase text-brand pt-[3px]">Exchange</span>
        </span>
      </a>
      <div class="flex flex-wrap items-center gap-[2px]">
        <template data-each="items" data-as="item">
          <template data-if="item.on">
            <a class="relative min-h-[44px] inline-flex items-center p-[0_13px] rounded-[12px] bg-brand-soft text-brand-ink font-bold text-[15px] no-underline" href="{{item.href}}" aria-current="page">{{item.label}}</a>
          </template>
          <template data-if="item.off">
            <a class="min-h-[44px] inline-flex items-center p-[0_13px] rounded-[12px] text-body font-semibold text-[15px] no-underline" href="{{item.href}}">{{item.label}}</a>
          </template>
        </template>
      </div>
      <div class="flex items-center gap-[10px]">
        <a class="w-[46px] h-[46px] rounded-[14px] bg-page grid place-items-center text-ink" href="search.html" aria-label="Search">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
        </a>
        <a class="min-h-[46px] p-[0_20px] rounded-[14px] bg-brand text-white font-bold text-[15px] no-underline inline-flex items-center gap-[8px] [box-shadow:0_8px_20px_-8px_rgba(38,88,214,0.6)]" href="rates.html">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"></path><path d="M14 7h7v7"></path></svg>
          Today's rates</a>
      </div>
    </nav>
  </div>
</header>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { now: Date.now() }; }
  componentDidMount() { this.timer = setInterval(() => this.setState({ now: Date.now() }), 30000); }
  renderVals() {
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
    return { items, stamp: Oasis.stamp(this.state.now, true) };
  }
});

Oasis.define('Footer', `
<footer class="font-body bg-[#051439] text-on-deep-muted w-full">
  <div class="max-w-[1240px] mx-auto my-0 p-[64px_24px_0]">
    <div class="flex flex-wrap justify-between items-center gap-[20px] p-[28px_32px] rounded-[24px] bg-deep mb-[56px]">
      <div class="flex flex-col gap-[4px]">
        <strong class="text-[22px] text-white">Need today's rate?</strong>
        <span class="text-[15px]">Message any branch on WhatsApp — we reply in minutes.</span>
      </div>
      <a class="min-h-[52px] p-[0_24px] rounded-[14px] bg-white text-deep font-bold no-underline inline-flex items-center gap-[10px]" href="https://wa.me/971504131858">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg>
        +971 50 413 1858</a>
    </div>
    <div class="flex flex-wrap gap-[48px] pb-[48px]">
      <div class="flex-[1.4_1_280px] flex flex-col gap-[18px]">
        <a class="inline-flex items-center gap-[12px] no-underline" href="index.html" aria-label="Oasis Exchange home">
          <span class="w-[56px] h-[56px] rounded-[16px] bg-white grid place-items-center"><img class="block w-[42px] h-[37px] object-contain" src="../assets/img/palms.png" alt="" width="42" height="37"></span>
          <span class="flex flex-col leading-[1]">
            <span class="text-[22px] font-extrabold text-white tracking-[-0.03em]">Oasis</span>
            <span class="text-[11px] font-extrabold tracking-[0.32em] uppercase text-accent pt-[3px]">Exchange</span>
          </span>
        </a>
        <p class="m-0 text-[15px] leading-[1.7] max-w-[340px]">A fast-growing money transfer and foreign exchange brand for individuals in the UAE, with three branches across the UAE.</p>
        <div class="flex gap-[10px]">
          <a class="w-[44px] h-[44px] rounded-[12px] [background:rgba(255,255,255,0.07)] grid place-items-center text-white" href="#" aria-label="Instagram"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle></svg></a>
          <a class="w-[44px] h-[44px] rounded-[12px] [background:rgba(255,255,255,0.07)] grid place-items-center text-white" href="#" aria-label="Facebook"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"></path></svg></a>
          <a class="w-[44px] h-[44px] rounded-[12px] [background:rgba(255,255,255,0.07)] grid place-items-center text-white" href="#" aria-label="LinkedIn"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="4" height="12"></rect><circle cx="5" cy="4" r="2"></circle><path d="M11 21v-7a4 4 0 0 1 8 0v7M11 9v12"></path></svg></a>
        </div>
      </div>
      <nav class="flex-[1_1_150px] flex flex-col gap-[12px]" aria-label="Company">
        <h2 class="m-[0_0_6px] text-[13px] font-bold tracking-[0.12em] uppercase text-white">Company</h2>
        <a class="text-on-deep-muted no-underline" href="about.html">About us</a>
        <a class="text-on-deep-muted no-underline" href="rates.html">Exchange rates</a>
        <a class="text-on-deep-muted no-underline" href="services.html">Services</a>
        <a class="text-on-deep-muted no-underline" href="branches.html">Our branches</a>
        <a class="text-on-deep-muted no-underline" href="news.html">News</a>
        <a class="text-on-deep-muted no-underline" href="careers.html">Careers</a>
      </nav>
      <nav class="flex-[1_1_150px] flex flex-col gap-[12px]" aria-label="Support">
        <h2 class="m-[0_0_6px] text-[13px] font-bold tracking-[0.12em] uppercase text-white">Support</h2>
        <a class="text-on-deep-muted no-underline" href="contact.html">Contact us</a>
        <a class="text-on-deep-muted no-underline" href="contact.html">Make a complaint</a>
        <a class="text-on-deep-muted no-underline" href="index.html">FAQ</a>
        <a class="text-on-deep-muted no-underline" href="search.html">Search</a>
      </nav>
      <nav class="flex-[1_1_150px] flex flex-col gap-[12px]" aria-label="Legal">
        <h2 class="m-[0_0_6px] text-[13px] font-bold tracking-[0.12em] uppercase text-white">Legal</h2>
        <a class="text-on-deep-muted no-underline" href="legal.html">Terms &amp; conditions</a>
        <a class="text-on-deep-muted no-underline" href="legal.html">Privacy policy</a>
        <a class="text-on-deep-muted no-underline" href="legal.html">Disclaimer</a>
        <a class="text-on-deep-muted no-underline" href="legal.html">Cookie policy</a>
      </nav>
      <div class="flex-[1.2_1_220px] flex flex-col gap-[12px]">
        <h2 class="m-[0_0_6px] text-[13px] font-bold tracking-[0.12em] uppercase text-white">Get in touch</h2>
        <a class="text-white no-underline font-semibold" href="mailto:info@oasisexchange.ae">info@oasisexchange.ae</a>
        <span>Baniyas · <a class="text-white no-underline" href="tel:+97125858444">+971 2 585 8444</a></span>
        <span>Al Ain · <a class="text-white no-underline" href="tel:+97137817773">+971 3 781 7773</a></span>
        <span>Downtown Dubai · <a class="text-white no-underline" href="tel:+971504131858">+971 50 413 1858</a></span>
      </div>
    </div>
  </div>
  <div class="[border-top:1px_solid_rgba(255,255,255,0.08)]">
    <div class="max-w-[1240px] mx-auto my-0 p-[20px_24px] flex flex-wrap justify-between gap-[12px] text-[13px]">
      <span>© 2026 Oasis Exchange. All rights reserved.</span>
      <span>Licensed and regulated by the Central Bank of the UAE · Licence no. [LICENCE NO.]</span>
    </div>
  </div>
</footer>
`, class Component extends Oasis.Component {
  renderVals() { return {}; }
});
