Oasis.define('V2Contact', `
<div class="font-manrope text-ink bg-page min-h-screen">
<template data-part="V2Header" data-active="contact"></template>

<section class="bg-deep text-white">
  <div class="max-w-[1280px] mx-auto my-0 p-[80px_32px_150px] flex flex-wrap justify-between items-end gap-[28px]">
    <div class="flex flex-col gap-[22px] max-w-[720px]">
      <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> <span class="text-accent">/</span> <span class="text-white">Contact</span></nav>
      <h1 class="m-0 font-fraunces font-normal text-[72px] leading-[1] tracking-[-0.03em]">We're here <span class="italic text-accent-soft">to help.</span></h1>
    </div>
    <p class="m-0 text-[17px] leading-[1.7] text-on-deep max-w-[400px]">Reach any branch directly, message us on WhatsApp, or send a note — we usually reply within one business day.</p>
  </div>
</section>

<section class="max-w-[1280px] m-[-96px_auto_0] p-[0_32px] relative">
  <div class="bg-white rounded-[28px] [box-shadow:0_30px_60px_-30px_rgba(18,38,27,0.4)] grid [grid-template-columns:repeat(auto-fit,_minmax(260px,_1fr))]">
    <a class="p-[30px_32px] no-underline text-ink flex flex-col gap-[8px] [border-right:1px_solid_#EEE9DF]" href="mailto:info@oasisexchange.ae">
      <span class="text-[12px] font-extrabold tracking-[0.2em] uppercase text-label">General email</span>
      <strong class="font-fraunces font-medium text-[24px]">info@oasisexchange.ae</strong>
    </a>
    <a class="p-[30px_32px] no-underline text-ink flex flex-col gap-[8px] [border-right:1px_solid_#EEE9DF]" href="https://wa.me/971504131858">
      <span class="text-[12px] font-extrabold tracking-[0.2em] uppercase text-label">WhatsApp</span>
      <strong class="font-fraunces font-medium text-[24px]">+971 50 413 1858</strong>
    </a>
    <a class="p-[30px_32px] no-underline text-ink flex flex-col gap-[8px]" href="mailto:complaints@oasisexchange.ae">
      <span class="text-[12px] font-extrabold tracking-[0.2em] uppercase text-label">Complaints</span>
      <strong class="font-fraunces font-medium text-[24px]">complaints@oasisexchange.ae</strong>
    </a>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[112px_32px_0]">
  <div class="flex flex-col gap-[16px] mb-[40px]">
    <span class="inline-flex items-center gap-[14px] text-[12px] font-extrabold tracking-[0.24em] uppercase text-label"><span class="w-[40px] h-[1px] bg-label"></span>Branch directory</span>
    <h2 class="m-0 font-fraunces font-normal text-[52px] tracking-[-0.025em]">Contact a branch</h2>
  </div>
  <div class="flex flex-col gap-[18px]">
    <template data-each="branches" data-as="b">
      <article class="bg-white rounded-[28px] overflow-hidden flex flex-wrap">
        <img class="flex-[0_1_340px] min-w-[260px] min-h-[260px] object-cover bg-line-soft" src="{{b.img}}" alt="{{b.name}}">
        <div class="flex-[1_1_520px] p-[32px_36px] flex flex-wrap gap-[28px]">
          <div class="flex-[1_1_100%] flex flex-wrap justify-between items-center gap-[12px]">
            <div class="flex flex-col gap-[4px]">
              <span class="text-[12px] font-extrabold tracking-[0.2em] uppercase text-label">{{b.city}}</span>
              <h3 class="m-0 font-fraunces font-medium text-[30px]">{{b.name}}</h3>
            </div>
            <div class="flex gap-[10px]">
              <a class="min-h-[50px] p-[0_24px] rounded-[999px] bg-brand text-white font-extrabold no-underline inline-flex items-center" href="{{b.tel2}}">Call now</a>
              <a class="min-h-[50px] p-[0_24px] rounded-[999px] [border:1px_solid_#DCD3C1] text-ink font-extrabold no-underline inline-flex items-center" href="#">Directions</a>
            </div>
          </div>
          <div class="flex-[1_1_200px] flex flex-col gap-[6px] text-[15px] leading-[1.6]"><span class="text-[12px] font-extrabold tracking-[0.16em] uppercase text-muted">Address</span>{{b.address}}</div>
          <div class="flex-[1_1_160px] flex flex-col gap-[6px] text-[15px]"><span class="text-[12px] font-extrabold tracking-[0.16em] uppercase text-muted">Phone</span><a class="font-bold no-underline" href="{{b.tel1}}">{{b.phone1}}</a><a class="font-bold no-underline" href="{{b.tel2}}">{{b.phone2}}</a></div>
          <div class="flex-[1_1_200px] flex flex-col gap-[6px] text-[15px] leading-[1.6]"><span class="text-[12px] font-extrabold tracking-[0.16em] uppercase text-muted">Hours</span><span>Sat–Thu · {{b.week}}</span><span class="whitespace-pre-line">Fri · {{b.fri}}</span></div>
        </div>
      </article>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[112px_32px_128px] flex flex-wrap gap-[24px] items-stretch">
  <form class="flex-[999_1_600px] min-w-0 bg-white rounded-[32px] p-[48px] flex flex-col gap-[24px]">
    <h2 class="m-0 font-fraunces font-normal text-[40px] tracking-[-0.02em]">Send us a message</h2>
    <fieldset class="border-0 p-0 m-0">
      <legend class="text-[12px] font-extrabold tracking-[0.16em] uppercase text-muted p-[0_0_12px]">Inquiry type</legend>
      <div class="flex flex-wrap gap-[8px]">
        <template data-each="types" data-as="t">
          <template data-if="t.on">
            <button class="min-h-[48px] p-[0_22px] rounded-[999px] [border:1px_solid_#0B5E2C] bg-brand text-white font-inherit font-bold cursor-pointer" type="button" onClick="{{t.pick}}" aria-pressed="true">{{t.label}}</button>
          </template>
          <template data-if="t.off">
            <button class="min-h-[48px] p-[0_22px] rounded-[999px] [border:1px_solid_#DCD3C1] bg-transparent text-ink font-inherit font-semibold cursor-pointer" type="button" onClick="{{t.pick}}" aria-pressed="false">{{t.label}}</button>
          </template>
        </template>
      </div>
    </fieldset>
    <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(240px,_1fr))] gap-[22px_20px]">
      <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-bold text-muted" for="n">Full name</label><input class="h-[50px] border-0 p-[0_2px] font-inherit text-[17px] bg-transparent" style="border-bottom: 1px solid #C9BFA9" id="n"></div>
      <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-bold text-muted" for="p">Mobile number</label><input class="h-[50px] border-0 p-[0_2px] font-inherit text-[17px] bg-transparent" style="border-bottom: 1px solid #C9BFA9" id="p" type="tel" placeholder="+971"></div>
      <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-bold text-muted" for="e">Email</label><input class="h-[50px] border-0 p-[0_2px] font-inherit text-[17px] bg-transparent" style="border-bottom: 1px solid #C9BFA9" id="e" type="email"></div>
      <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-bold text-muted" for="br">Branch</label><select class="h-[50px] border-0 p-0 font-inherit text-[17px] bg-transparent" style="border-bottom: 1px solid #C9BFA9" id="br"><option>Baniyas Branch, Abu Dhabi</option><option>Al Ain Branch</option><option>Downtown Dubai Branch</option><option>Not branch-specific</option></select></div>
    </div>
    <template data-if="isComplaint">
      <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-bold text-muted" for="ref">Transaction reference (optional)</label><input class="h-[50px] border-0 p-[0_2px] font-inherit text-[17px] bg-transparent" style="border-bottom: 1px solid #C9BFA9" id="ref" placeholder="As shown on your receipt"></div>
    </template>
    <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-bold text-muted" for="m">Message</label><textarea class="border-0 p-[10px_2px] font-inherit text-[17px] [resize:vertical] bg-transparent" style="border-bottom: 1px solid #C9BFA9" id="m" rows="4"></textarea></div>
    <label class="flex gap-[10px] items-start text-[14px] leading-[1.5] text-muted"><input class="w-[20px] h-[20px] m-0 flex-none [accent-color:#0B5E2C]" type="checkbox"> I agree to Oasis Exchange processing my data as described in the <a href="legal.html">Privacy Policy</a>.</label>
    <button class="[align-self:flex-start] min-h-[58px] p-[0_34px] rounded-[999px] border-0 bg-accent text-deep font-inherit font-extrabold text-[16px] cursor-pointer" type="button">Send message</button>
  </form>

  <aside class="flex-[1_1_340px] min-w-0 bg-deep text-white rounded-[32px] p-[44px] flex flex-col gap-[26px]">
    <h2 class="m-0 font-fraunces font-normal text-[32px]">Making a complaint</h2>
    <ol class="m-0 p-0 list-none flex flex-col">
      <template data-each="steps" data-as="s">
        <li class="flex gap-[16px] items-baseline p-[14px_0] [border-bottom:1px_solid_rgba(255,255,255,0.1)]">
          <span class="font-fraunces text-[18px] text-accent-soft w-[22px] flex-none">{{s.n}}</span>
          <span class="text-[15px] leading-[1.55] text-on-deep">{{s.t}}</span>
        </li>
      </template>
    </ol>
    <div class="grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[14px] mt-[auto]">
      <div class="flex flex-col gap-[4px]"><strong class="font-fraunces font-normal text-[40px] text-accent-soft">2</strong><span class="text-[13px] text-on-deep-muted">Business days to acknowledge</span></div>
      <div class="flex flex-col gap-[4px]"><strong class="font-fraunces font-normal text-[40px] text-accent-soft">~6</strong><span class="text-[13px] text-on-deep-muted">Business days to respond, on average</span></div>
    </div>
  </aside>
</section>

<template data-part="V2Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { type: 'query' }; }
  renderVals() {
    const t = this.state.type;
    return {
      types: [['query', 'Customer query'], ['complaint', 'Customer complaint'], ['tech', 'Technical support']]
        .map(([k, label]) => ({ label, on: k === t, off: k !== t, pick: () => this.setState({ type: k }) })),
      isComplaint: t === 'complaint',
      branches: [
        { city: 'Abu Dhabi', name: 'Baniyas Branch', img: '../assets/img/store-green.jpg', address: '[Building, street], Baniyas, Abu Dhabi, UAE', phone1: '+971 2 585 8778', tel1: 'tel:+97125858778', phone2: '+971 2 585 8444', tel2: 'tel:+97125858444', week: '8:30 AM – 10:30 PM', fri: '9:00 AM – 12:00 PM, 4:30 PM – 10:00 PM' },
        { city: 'Al Ain', name: 'Al Ain Branch', img: '../assets/img/reception.jpg', address: '[Building, street], Al Ain, UAE', phone1: '+971 3 781 7773', tel1: 'tel:+97137817773', phone2: '+971 3 781 7751', tel2: 'tel:+97137817751', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 8:30 PM' },
        { city: 'Dubai', name: 'Downtown Dubai Branch', img: '../assets/img/floor.jpg', address: '[Building, street], Downtown Dubai, Dubai, UAE', phone1: '+971 50 413 1858', tel1: 'tel:+971504131858', phone2: 'Call or WhatsApp', tel2: 'tel:+971504131858', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 10:00 PM' }
      ],
      steps: [
        { n: '1', t: 'Visit any of our branches' },
        { n: '2', t: 'Call +971 3 781 7751 (Al Ain) or +971 2 585 8444 (Baniyas)' },
        { n: '3', t: 'WhatsApp +971 50 413 1858' },
        { n: '4', t: 'Email complaints@oasisexchange.ae' },
        { n: '5', t: 'Use the form on this page' }
      ]
    };
  }
});
