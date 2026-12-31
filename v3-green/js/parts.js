/* Shared header and footer */
Oasis.define('V3Header', `
<header class="font-inter text-deep bg-page w-full [border-bottom:1px_solid_#E6DCC8]">
  <div class="bg-surface text-muted text-[13px]">
    <div class="max-w-[1280px] mx-auto my-0 p-[9px_32px] flex flex-wrap items-center justify-between gap-[4px_24px]">
      <span>Licensed by the Central Bank of the UAE</span>
      <span class="inline-flex flex-wrap items-center gap-[4px_18px]">
        <span class="inline-flex items-center gap-[8px]"><img class="w-[20px] h-[15px] rounded-[3px] object-cover" src="../assets/flags/us.svg" alt="" width="20" height="15">USD/AED <strong class="text-deep font-bold">3.6725</strong></span>
        <span class="inline-flex items-center gap-[7px]"><span class="w-[6px] h-[6px] rounded-[50%] bg-[#16A34A]"></span>{{time}}</span>
      </span>
    </div>
  </div>
  <nav class="max-w-[1280px] mx-auto my-0 p-[16px_32px] flex flex-wrap items-center justify-between gap-[14px_28px]" aria-label="Main">
    <a class="inline-flex items-center gap-[10px] no-underline text-deep" href="index.html" aria-label="Oasis Exchange home">
      <img class="block w-[44px] h-[39px] object-contain" src="../assets/img/palms.png" alt="" width="44" height="39">
      <span class="flex flex-col leading-[1]"><span class="font-cormorantgaramond text-[27px] font-bold tracking-[0.24em] text-label">OASIS</span><span class="font-cormorantgaramond text-[12px] font-bold tracking-[0.42em] text-label pt-[3px]">EXCHANGE</span></span>
    </a>
    <div class="flex flex-wrap items-center gap-[2px]">
      <template data-each="items" data-as="item">
        <template data-if="item.on">
          <a class="min-h-[44px] inline-flex items-center gap-[8px] p-[0_14px] text-deep font-semibold text-[15px] no-underline" href="{{item.href}}" aria-current="page"><span class="w-[6px] h-[6px] rounded-[50%] bg-brand"></span>{{item.label}}</a>
        </template>
        <template data-if="item.off">
          <a class="min-h-[44px] inline-flex items-center p-[0_14px] text-muted font-medium text-[15px] no-underline" href="{{item.href}}">{{item.label}}</a>
        </template>
      </template>
    </div>
    <div class="flex items-center gap-[10px]">
      <a class="min-h-[44px] p-[0_10px] inline-flex items-center text-deep no-underline text-[15px] font-medium" href="#" lang="ar">عربي</a>
      <a class="min-h-[44px] p-[0_18px] rounded-[12px] bg-deep text-white font-semibold text-[14px] no-underline inline-flex items-center" href="branches.html">Find a branch</a>
    </div>
  </nav>
</header>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { now: Date.now() }; }
  componentDidMount() { this.timer = setInterval(() => this.setState({ now: Date.now() }), 30000); }
  componentWillUnmount() { clearInterval(this.timer); }
  renderVals() {
    const t = Oasis.stamp(this.state.now, true);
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
    return { items, time: t };
  }
});

Oasis.define('V3Footer', `
<footer class="font-inter bg-surface text-muted w-full [border-top:1px_solid_#E6DCC8]">
  <div class="max-w-[1280px] mx-auto my-0 p-[64px_32px_40px] grid [grid-template-columns:repeat(auto-fit,_minmax(180px,_1fr))] gap-[40px]">
    <div class="[grid-column:span_2] min-w-0 flex flex-col gap-[18px] max-w-[380px]">
      <a class="inline-flex items-center gap-[10px] no-underline text-deep" href="index.html" aria-label="Oasis Exchange home">
        <img class="block w-[44px] h-[39px] object-contain" src="../assets/img/palms.png" alt="" width="44" height="39">
        <span class="flex flex-col leading-[1]"><span class="font-cormorantgaramond text-[27px] font-bold tracking-[0.24em] text-label">OASIS</span><span class="font-cormorantgaramond text-[12px] font-bold tracking-[0.42em] text-label pt-[3px]">EXCHANGE</span></span>
      </a>
      <p class="m-0 text-[15px] leading-[1.7]">Money transfer and foreign exchange for individuals across the UAE. Licensed by the Central Bank of the UAE.</p>
      <span class="[align-self:flex-start] inline-flex items-center gap-[8px] p-[8px_12px] rounded-[10px] bg-white [border:1px_solid_#E6DCC8] text-[13px] font-semibold text-deep">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B7A35" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
        CBUAE licence no. [LICENCE NO.]</span>
    </div>
    <nav class="flex flex-col gap-[12px] text-[15px]" aria-label="Explore">
      <h2 class="m-[0_0_4px] font-intertight text-[14px] font-bold text-deep">Explore</h2>
      <a class="text-muted no-underline" href="rates.html">Exchange rates</a>
      <a class="text-muted no-underline" href="services.html">Services</a>
      <a class="text-muted no-underline" href="branches.html">Branches</a>
      <a class="text-muted no-underline" href="news.html">News</a>
      <a class="text-muted no-underline" href="careers.html">Careers</a>
      <a class="text-muted no-underline" href="about.html">About us</a>
      <a class="text-muted no-underline" href="contact.html">Contact</a>
    </nav>
    <nav class="flex flex-col gap-[12px] text-[15px]" aria-label="Legal">
      <h2 class="m-[0_0_4px] font-intertight text-[14px] font-bold text-deep">Legal</h2>
      <a class="text-muted no-underline" href="legal.html">Terms</a>
      <a class="text-muted no-underline" href="legal.html">Privacy</a>
      <a class="text-muted no-underline" href="legal.html">Disclaimer</a>
      <a class="text-muted no-underline" href="legal.html">Cookies</a>
    </nav>
    <div class="flex flex-col gap-[12px] text-[15px]">
      <h2 class="m-[0_0_4px] font-intertight text-[14px] font-bold text-deep">Contact</h2>
      <a class="text-deep no-underline font-semibold" href="https://wa.me/971504131858">WhatsApp +971 50 413 1858</a>
      <a class="text-muted no-underline" href="mailto:info@oasisexchange.ae">info@oasisexchange.ae</a>
      <a class="text-muted no-underline" href="tel:+97125858444">Baniyas · +971 2 585 8444</a>
      <a class="text-muted no-underline" href="tel:+97137817773">Al Ain · +971 3 781 7773</a>
      <a class="text-muted no-underline" href="tel:+971504131858">Downtown Dubai · +971 50 413 1858</a>
    </div>
  </div>
  <div class="max-w-[1280px] mx-auto my-0 p-[20px_32px_28px] [border-top:1px_solid_#E6DCC8] flex flex-wrap justify-between gap-[12px] text-[13px]">
    <span>© 2026 Oasis Exchange. All rights reserved.</span>
    <span class="inline-flex gap-[16px]"><a class="text-muted no-underline" href="#">Instagram</a><a class="text-muted no-underline" href="#">Facebook</a><a class="text-muted no-underline" href="#">LinkedIn</a></span>
  </div>
</footer>
`, class Component extends Oasis.Component {
  renderVals() { return {}; }
});
