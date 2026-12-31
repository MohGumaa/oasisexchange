/* Shared header and footer */
Oasis.define('V4Header', `
<div class="[container-type:inline-size] font-body text-ink text-[17px] leading-[1.55] bg-deep">
<header class="text-white">
  <div class="bg-deepest text-on-deep text-[14px]"><div class="max-w-[1360px] mx-auto my-0 box-border p-[8px_24px] flex flex-wrap items-center justify-between gap-[2px_24px]"><span>Licensed by the Central Bank of the UAE</span><span class="inline-flex items-center gap-[8px]"><svg class="flex-none" aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>{{stamp}}</span></div></div>
  <div class="max-w-[1360px] mx-auto my-0 box-border p-[0_24px] min-h-[96px] flex items-center justify-between gap-[16px]">
    <a class="inline-flex items-center gap-[12px] no-underline text-white" href="index.html" aria-label="Oasis Exchange home">
      <span class="w-[54px] h-[54px] rounded-[16px] bg-white grid place-items-center"><img class="w-[40px] h-[35px] object-contain" src="../assets/img/palms.png" alt="" width="40" height="35"></span>
      <span class="font-display flex flex-col leading-[1.15] font-semibold"><span class="text-[21px] tracking-[-0.01em]">Oasis</span><span class="text-[15px] font-normal text-[#C3E1C9]">Exchange</span></span>
    </a>
    <nav class="v4-wide gap-[2px] p-[5px] rounded-[16px] bg-deep-soft [border:1px_solid_#075329]" aria-label="Main"><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="rates.html">Rates</a><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="services.html">Services</a><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="branches.html">Branches</a><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="news.html">News</a><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="careers.html">Careers</a><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="about.html">About us</a><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="contact.html">Contact</a></nav>
    <div class="flex items-center gap-[4px]">
      <a class="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-white" href="search.html" aria-label="Search"><svg class="flex-none" aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path></svg></a>
      <a class="min-h-[44px] min-w-[44px] inline-flex items-center justify-center font-semibold no-underline p-[0_8px] text-white" href="ar.html" lang="ar">عربي</a>
      <a class="v4-wide min-h-[48px] p-[0_18px] rounded-[14px] bg-white text-deep text-[16px] font-semibold no-underline items-center gap-[8px]" href="https://wa.me/971504131858"><svg class="flex-none" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.500A9 9 0 1 1 21 12z"></path></svg>WhatsApp us</a>
      <button class="v4-slim min-h-[46px] p-[0_16px] rounded-[14px] border-0 bg-white text-deep font-inherit text-[16px] font-semibold items-center cursor-pointer" type="button" onClick="{{toggle}}" aria-expanded="{{open}}">{{label}}</button>
    </div>
  </div>
  <template data-if="open">
    <nav class="p-[4px_24px_28px] flex flex-col" aria-label="Menu"><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="rates.html">Rates</a><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="services.html">Services</a><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="branches.html">Branches</a><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="news.html">News</a><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="careers.html">Careers</a><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="about.html">About us</a><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="contact.html">Contact</a><a class="min-h-[52px] box-border p-[0_20px] rounded-[14px] bg-brand text-white [border:1px_solid_#07773C] font-inherit font-semibold text-[16px] no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer mt-[22px]" href="https://wa.me/971504131858"><svg class="flex-none" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.500A9 9 0 1 1 21 12z"></path></svg>WhatsApp us</a></nav>
  </template>
</header>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { open: false, now: Date.now() }; }
  componentDidMount() { this.timer = setInterval(() => this.setState({ now: Date.now() }), 30000); }
  renderVals() { return { stamp: Oasis.stamp(this.state.now, true), open: this.state.open, label: this.state.open ? 'Close' : 'Menu', toggle: () => this.setState({ open: !this.state.open }) }; }
});

Oasis.define('V4Footer', `
<div class="[container-type:inline-size] font-body text-[17px] leading-[1.55] bg-deepest text-white">
<footer class="max-w-[1288px] mx-auto my-0 box-border p-[72px_24px_32px] flex flex-col gap-[56px]">
  <div class="rounded-[28px] bg-brand p-[clamp(28px,_4cqi,_48px)] flex flex-wrap items-center justify-between gap-[24px]">
    <div class="flex-[1_1_380px]"><h2 class="font-display m-[0_0_8px] font-semibold [font-size:clamp(27px,_3cqi,_38px)] leading-[1.15] tracking-[-0.02em]">Know the rate before you leave home</h2><p class="m-0 text-[18px] text-brand-soft">Message us and a branch will tell you today’s rate.</p></div>
    <a class="min-h-[58px] box-border rounded-[14px] bg-white text-deep [border:1px_solid_#FFFFFF] font-inherit font-semibold no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer p-[0_26px] text-[18px]" href="https://wa.me/971504131858"><svg class="flex-none" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.500A9 9 0 1 1 21 12z"></path></svg><span dir="ltr">+971 50 413 1858</span></a>
  </div>
  <div class="flex flex-wrap gap-[40px_64px]">
    <div class="flex-[1_1_300px] flex flex-col gap-[14px]">
      <span class="font-display font-semibold text-[25px]">Oasis Exchange</span>
      <p class="m-0 max-w-[340px] text-[#C3E1C9]">Money transfer and currency exchange, licensed by the Central Bank of the UAE.</p>
      <p class="m-0 text-[#C3E1C9]">Licence number: [CBUAE licence number]</p>
    </div>
    <div class="flex-[2_1_520px] grid [grid-template-columns:repeat(auto-fit,_minmax(150px,_1fr))] gap-[32px]">
      <div class="flex flex-col gap-[2px]"><strong class="text-[15px] text-[#8FC99E] font-semibold mb-[8px]">Services</strong><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="rates.html">Exchange rates</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="services.html">All services</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="branches.html">Branches</a></div>
      <div class="flex flex-col gap-[2px]"><strong class="text-[15px] text-[#8FC99E] font-semibold mb-[8px]">Help</strong><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="contact.html">Contact us</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="contact.html">Make a complaint</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="mailto:info@oasisexchange.ae">info@oasisexchange.ae</a></div>
      <div class="flex flex-col gap-[2px]"><strong class="text-[15px] text-[#8FC99E] font-semibold mb-[8px]">Company</strong><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="about.html">About us</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="news.html">News</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="careers.html">Careers</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="legal.html">Terms</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="legal.html">Privacy</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="legal.html">Disclaimer</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="legal.html">Cookies</a></div>
    </div>
  </div>
  <div class="flex flex-wrap justify-between gap-[8px_24px] pt-[24px] [border-top:1px_solid_#074C25] text-[14px] text-[#BBDBC2]">
    <span>© 2026 Oasis Exchange</span>
    <a class="text-[#BBDBC2]" href="https://www.exchangerate-api.com">Rates By Exchange Rate API</a>
  </div>
</footer>
</div>
`, class Component extends Oasis.Component {
  renderVals() { return {}; }
});

Oasis.define('V4HeaderAr', `
<div class="[container-type:inline-size] font-ibmplexsansarabic text-ink text-[17px] leading-[1.55] bg-deep" dir="rtl" lang="ar">
<header class="text-white">
  <div class="bg-deepest text-on-deep text-[14px]"><div class="max-w-[1360px] mx-auto my-0 box-border p-[8px_24px] flex flex-wrap items-center justify-between gap-[2px_24px]"><span>مرخصة من مصرف الإمارات العربية المتحدة المركزي</span><span class="inline-flex items-center gap-[8px]"><svg class="flex-none" aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>{{stamp}}</span></div></div>
  <div class="max-w-[1360px] mx-auto my-0 box-border p-[0_24px] min-h-[96px] flex items-center justify-between gap-[16px]">
    <a class="inline-flex items-center gap-[12px] no-underline text-white" href="index.html" aria-label="الصفحة الرئيسية للواحة للصرافة">
      <span class="w-[54px] h-[54px] rounded-[16px] bg-white grid place-items-center"><img class="w-[40px] h-[35px] object-contain" src="../assets/img/palms.png" alt="" width="40" height="35"></span>
      <span class="font-display flex flex-col leading-[1.15] font-semibold"><span class="text-[21px] tracking-[0]">الواحة</span><span class="text-[15px] font-normal text-[#C3E1C9]">للصرافة</span></span>
    </a>
    <nav class="v4-wide gap-[2px] p-[5px] rounded-[16px] bg-deep-soft [border:1px_solid_#075329]" aria-label="الرئيسية"><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="rates.html">أسعار الصرف</a><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="services.html">خدماتنا</a><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="branches.html">الفروع</a><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="news.html">الأخبار</a><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="careers.html">الوظائف</a><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="about.html">من نحن</a><a class="v4-nav min-h-[44px] p-[0_14px] rounded-[11px] inline-flex items-center text-[15.500px] font-medium text-white no-underline" href="contact.html">تواصل معنا</a></nav>
    <div class="flex items-center gap-[4px]">
      <a class="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-white" href="search.html" aria-label="بحث"><svg class="flex-none" aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path></svg></a>
      <a class="min-h-[44px] min-w-[44px] inline-flex items-center justify-center font-semibold no-underline p-[0_8px] text-white" href="index.html" lang="en">English</a>
      <a class="v4-wide min-h-[48px] p-[0_18px] rounded-[14px] bg-white text-deep text-[16px] font-semibold no-underline items-center gap-[8px]" href="https://wa.me/971504131858"><svg class="flex-none" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.500A9 9 0 1 1 21 12z"></path></svg>راسلنا واتساب</a>
      <button class="v4-slim min-h-[46px] p-[0_16px] rounded-[14px] border-0 bg-white text-deep font-inherit text-[16px] font-semibold items-center cursor-pointer" type="button" onClick="{{toggle}}" aria-expanded="{{open}}">{{label}}</button>
    </div>
  </div>
  <template data-if="open">
    <nav class="p-[4px_24px_28px] flex flex-col" aria-label="القائمة"><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="rates.html">أسعار الصرف</a><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="services.html">خدماتنا</a><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="branches.html">الفروع</a><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="news.html">الأخبار</a><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="careers.html">الوظائف</a><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="about.html">من نحن</a><a class="v4-nav p-[15px_0] text-[19px] [border-bottom:1px_solid_#074C25] font-medium text-white no-underline" href="contact.html">تواصل معنا</a><a class="min-h-[52px] box-border p-[0_20px] rounded-[14px] bg-brand text-white [border:1px_solid_#07773C] font-inherit font-semibold text-[16px] no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer mt-[22px]" href="https://wa.me/971504131858"><svg class="flex-none" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.500A9 9 0 1 1 21 12z"></path></svg>راسلنا واتساب</a></nav>
  </template>
</header>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { open: false, now: Date.now() }; }
  componentDidMount() { this.timer = setInterval(() => this.setState({ now: Date.now() }), 30000); }
  renderVals() { return { stamp: Oasis.stamp(this.state.now, true, 'ar'), open: this.state.open, label: this.state.open ? 'إغلاق' : 'القائمة', toggle: () => this.setState({ open: !this.state.open }) }; }
});

Oasis.define('V4FooterAr', `
<div class="[container-type:inline-size] font-ibmplexsansarabic text-[17px] leading-[1.55] bg-deepest text-white" dir="rtl" lang="ar">
<footer class="max-w-[1288px] mx-auto my-0 box-border p-[72px_24px_32px] flex flex-col gap-[56px]">
  <div class="rounded-[28px] bg-brand p-[clamp(28px,_4cqi,_48px)] flex flex-wrap items-center justify-between gap-[24px]">
    <div class="flex-[1_1_380px]"><h2 class="font-display m-[0_0_8px] font-semibold [font-size:clamp(27px,_3cqi,_38px)] leading-[1.15] tracking-[0]">اعرف السعر قبل أن تخرج من المنزل</h2><p class="m-0 text-[18px] text-brand-soft">راسلنا وسيخبرك أحد الفروع بسعر اليوم.</p></div>
    <a class="min-h-[58px] box-border rounded-[14px] bg-white text-deep [border:1px_solid_#FFFFFF] font-inherit font-semibold no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer p-[0_26px] text-[18px]" href="https://wa.me/971504131858"><svg class="flex-none" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.500A9 9 0 1 1 21 12z"></path></svg><span dir="ltr">+971 50 413 1858</span></a>
  </div>
  <div class="flex flex-wrap gap-[40px_64px]">
    <div class="flex-[1_1_300px] flex flex-col gap-[14px]">
      <span class="font-display font-semibold text-[25px]">الواحة للصرافة</span>
      <p class="m-0 max-w-[340px] text-[#C3E1C9]">تحويل الأموال وصرف العملات، بترخيص من مصرف الإمارات العربية المتحدة المركزي.</p>
      <p class="m-0 text-[#C3E1C9]">رقم الترخيص: [رقم الترخيص]</p>
    </div>
    <div class="flex-[2_1_520px] grid [grid-template-columns:repeat(auto-fit,_minmax(150px,_1fr))] gap-[32px]">
      <div class="flex flex-col gap-[2px]"><strong class="text-[15px] text-[#8FC99E] font-semibold mb-[8px]">الخدمات</strong><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="rates.html">أسعار الصرف</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="services.html">خدماتنا</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="branches.html">الفروع</a></div>
      <div class="flex flex-col gap-[2px]"><strong class="text-[15px] text-[#8FC99E] font-semibold mb-[8px]">المساعدة</strong><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="contact.html">تواصل معنا</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="contact.html">تقديم شكوى</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="mailto:info@oasisexchange.ae">info@oasisexchange.ae</a></div>
      <div class="flex flex-col gap-[2px]"><strong class="text-[15px] text-[#8FC99E] font-semibold mb-[8px]">الشركة</strong><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="about.html">من نحن</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="news.html">الأخبار</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="careers.html">الوظائف</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="legal.html">الشروط</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="legal.html">الخصوصية</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="legal.html">إخلاء المسؤولية</a><a class="text-white no-underline min-h-[38px] inline-flex items-center text-[16px] [overflow-wrap:anywhere]" href="legal.html">ملفات الارتباط</a></div>
    </div>
  </div>
  <div class="flex flex-wrap justify-between gap-[8px_24px] pt-[24px] [border-top:1px_solid_#074C25] text-[14px] text-[#BBDBC2]">
    <span>© 2026 الواحة للصرافة</span>
    <a class="text-[#BBDBC2]" href="https://www.exchangerate-api.com">Rates By Exchange Rate API</a>
  </div>
</footer>
</div>
`, class Component extends Oasis.Component {
  renderVals() { return {}; }
});
