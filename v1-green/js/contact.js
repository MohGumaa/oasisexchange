Oasis.define('Contact', `
<div class="font-body text-ink bg-page min-h-screen">
<template data-part="Header" data-active="contact"></template>

<section class="bg-deep text-white relative overflow-hidden">
  <svg class="absolute inset-0" aria-hidden="true" width="100%" height="100%">
    <defs><pattern id="oxdots5" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="rgba(255,255,255,0.09)"></circle></pattern></defs>
    <rect width="100%" height="100%" fill="url(#oxdots5)"></rect>
  </svg>
  <div class="max-w-[1240px] mx-auto my-0 p-[56px_24px_140px] flex flex-col gap-[14px] relative">
    <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> / <span class="text-white">Contact us</span></nav>
    <h1 class="m-0 text-[56px] leading-[1.05] font-extrabold tracking-[-0.035em]">We're here to help</h1>
    <p class="m-0 text-[18px] leading-[1.6] text-on-deep max-w-[600px]">Reach any of our three branches directly, chat on WhatsApp, or send a message and we'll get back to you.</p>
  </div>
</section>

<section class="max-w-[1240px] m-[-96px_auto_0] p-[0_24px] relative">
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(260px,_1fr))] gap-[16px]">
    <a class="bg-white rounded-[24px] p-[26px] no-underline text-ink flex flex-col gap-[12px] [box-shadow:0_24px_50px_-28px_rgba(18,38,27,0.45)]" href="mailto:info@oasisexchange.ae">
      <span class="w-[50px] h-[50px] rounded-[16px] bg-brand-soft text-brand grid place-items-center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></svg></span>
      <span class="text-[14px] text-muted">General email</span><strong class="text-[18px]">info@oasisexchange.ae</strong>
    </a>
    <a class="bg-white rounded-[24px] p-[26px] no-underline text-ink flex flex-col gap-[12px] [box-shadow:0_24px_50px_-28px_rgba(18,38,27,0.45)]" href="https://wa.me/971504131858">
      <span class="w-[50px] h-[50px] rounded-[16px] bg-[#E3F6E9] text-[#0A7A2F] grid place-items-center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"></path></svg></span>
      <span class="text-[14px] text-muted">WhatsApp</span><strong class="text-[18px]">+971 50 413 1858</strong>
    </a>
    <a class="bg-white rounded-[24px] p-[26px] no-underline text-ink flex flex-col gap-[12px] [box-shadow:0_24px_50px_-28px_rgba(18,38,27,0.45)]" href="mailto:complaints@oasisexchange.ae">
      <span class="w-[50px] h-[50px] rounded-[16px] bg-[#FFF1E6] text-[#A34B00] grid place-items-center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4M12 16h.01"></path></svg></span>
      <span class="text-[14px] text-muted">Complaints</span><strong class="text-[18px]">complaints@oasisexchange.ae</strong>
    </a>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[88px_24px_0]">
  <div class="flex flex-col gap-[12px] mb-[32px]">
    <span class="text-[13px] font-extrabold text-brand-ink tracking-[0.14em] uppercase">Contact a branch</span>
    <h2 class="m-0 text-[42px] font-extrabold tracking-[-0.03em]">Branch contact details</h2>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(340px,_1fr))] gap-[20px]">
    <template data-each="branches" data-as="b">
      <article class="bg-white [border:1px_solid_#E6DCC8] rounded-[28px] overflow-hidden flex flex-col">
        <div class="[aspect-ratio:16_/_9] bg-[#E7EFE2] relative overflow-hidden">
          <img class="absolute inset-0 w-full h-full object-cover" src="{{b.img}}" alt="{{b.name}}">
          <span class="absolute left-[16px] top-[16px] text-[12px] font-bold text-white bg-deep p-[6px_12px] rounded-[999px]">{{b.city}}</span>
        </div>
        <div class="p-[26px] flex flex-col gap-[20px] flex-[1]">
          <h3 class="m-0 text-[24px] font-extrabold">{{b.name}}</h3>
          <dl class="m-0 grid [grid-template-columns:96px_1fr] gap-[12px_14px] text-[14px] leading-[1.5]">
            <dt class="text-muted font-semibold">Address</dt><dd class="m-0">{{b.address}}</dd>
            <dt class="text-muted font-semibold">Phone</dt><dd class="m-0 flex flex-col gap-[2px]"><a class="font-bold no-underline" href="{{b.tel1}}">{{b.phone1}}</a><a class="font-bold no-underline" href="{{b.tel2}}">{{b.phone2}}</a></dd>
            <dt class="text-muted font-semibold">Email</dt><dd class="m-0"><a class="no-underline" href="mailto:info@oasisexchange.ae">info@oasisexchange.ae</a></dd>
            <dt class="text-muted font-semibold">Sat – Thu</dt><dd class="m-0">{{b.week}}</dd>
            <dt class="text-muted font-semibold">Friday</dt><dd class="m-0 whitespace-pre-line">{{b.fri}}</dd>
            <dt class="text-muted font-semibold">Manager</dt><dd class="m-0">[Manager name]</dd>
          </dl>
          <div class="flex gap-[10px] mt-[auto]">
            <a class="flex-[1] min-h-[48px] rounded-[14px] bg-brand text-white font-bold no-underline inline-flex items-center justify-center" href="{{b.tel2}}">Call now</a>
            <a class="flex-[1] min-h-[48px] rounded-[14px] [border:1.5px_solid_#E6DCC8] text-ink font-bold no-underline inline-flex items-center justify-center" href="#">Directions</a>
          </div>
        </div>
      </article>
    </template>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[88px_24px_120px] flex flex-wrap gap-[24px] items-start">
  <form class="flex-[999_1_580px] min-w-0 bg-white [border:1px_solid_#E6DCC8] rounded-[30px] p-[40px] flex flex-col gap-[22px]">
    <div class="flex flex-col gap-[6px]">
      <h2 class="m-0 text-[30px] font-extrabold tracking-[-0.02em]">Send us a message</h2>
      <p class="m-0 text-[15px] text-muted">We usually reply within one business day.</p>
    </div>
    <fieldset class="border-0 p-0 m-0">
      <legend class="text-[14px] font-bold text-body p-[0_0_10px]">Inquiry type</legend>
      <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(160px,_1fr))] gap-[8px]">
        <template data-each="types" data-as="t">
          <template data-if="t.on">
            <button class="min-h-[50px] rounded-[14px] [border:1.5px_solid_#0B7A35] bg-brand-soft text-brand-ink font-inherit font-bold cursor-pointer" type="button" onClick="{{t.pick}}" aria-pressed="true">{{t.label}}</button>
          </template>
          <template data-if="t.off">
            <button class="min-h-[50px] rounded-[14px] [border:1.5px_solid_#E6DCC8] bg-white text-ink font-inherit font-semibold cursor-pointer" type="button" onClick="{{t.pick}}" aria-pressed="false">{{t.label}}</button>
          </template>
        </template>
      </div>
    </fieldset>
    <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(220px,_1fr))] gap-[16px]">
      <div class="flex flex-col gap-[8px]"><label class="text-[14px] font-semibold" for="n">Full name</label><input class="h-[52px] [border:1.5px_solid_#E6DCC8] rounded-[14px] p-[0_14px] font-inherit bg-[#FBF8F2]" id="n"></div>
      <div class="flex flex-col gap-[8px]"><label class="text-[14px] font-semibold" for="p">Mobile number</label><input class="h-[52px] [border:1.5px_solid_#E6DCC8] rounded-[14px] p-[0_14px] font-inherit bg-[#FBF8F2]" id="p" type="tel" placeholder="+971"></div>
      <div class="flex flex-col gap-[8px]"><label class="text-[14px] font-semibold" for="e">Email</label><input class="h-[52px] [border:1.5px_solid_#E6DCC8] rounded-[14px] p-[0_14px] font-inherit bg-[#FBF8F2]" id="e" type="email"></div>
      <div class="flex flex-col gap-[8px]"><label class="text-[14px] font-semibold" for="br">Branch</label>
        <select class="h-[52px] [border:1.5px_solid_#E6DCC8] rounded-[14px] p-[0_12px] font-inherit bg-[#FBF8F2]" id="br"><option>Baniyas Branch, Abu Dhabi</option><option>Al Ain Branch</option><option>Downtown Dubai Branch</option><option>Not branch-specific</option></select></div>
    </div>
    <template data-if="isComplaint">
      <div class="flex flex-col gap-[8px]"><label class="text-[14px] font-semibold" for="ref">Transaction reference (optional)</label><input class="h-[52px] [border:1.5px_solid_#E6DCC8] rounded-[14px] p-[0_14px] font-inherit bg-[#FBF8F2]" id="ref" placeholder="As shown on your receipt"></div>
    </template>
    <div class="flex flex-col gap-[8px]"><label class="text-[14px] font-semibold" for="m">Message</label><textarea class="[border:1.5px_solid_#E6DCC8] rounded-[14px] p-[12px_14px] font-inherit [resize:vertical] bg-[#FBF8F2]" id="m" rows="5"></textarea></div>
    <label class="flex gap-[10px] items-start text-[14px] leading-[1.5] text-muted"><input class="w-[20px] h-[20px] m-0 flex-none" type="checkbox"> I agree to Oasis Exchange processing my data as described in the <a href="legal.html">Privacy Policy</a>.</label>
    <button class="[align-self:flex-start] min-h-[56px] p-[0_32px] rounded-[16px] border-0 bg-brand text-white font-inherit font-bold text-[16px] cursor-pointer" type="button">Send message</button>
  </form>

  <aside class="flex-[1_1_320px] min-w-0 bg-deep text-white rounded-[30px] p-[34px] flex flex-col gap-[22px]">
    <h2 class="m-0 text-[22px] font-extrabold">How to make a complaint</h2>
    <ol class="m-0 p-0 list-none flex flex-col gap-[16px]">
      <template data-each="steps" data-as="s">
        <li class="flex gap-[14px] items-start">
          <span class="flex-none w-[32px] h-[32px] rounded-[50%] bg-brand text-white grid place-items-center font-extrabold text-[14px]">{{s.n}}</span>
          <span class="text-[15px] leading-[1.55] text-[#E3EBE0] pt-[5px]">{{s.t}}</span>
        </li>
      </template>
    </ol>
    <div class="grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[12px]">
      <div class="[background:rgba(255,255,255,0.07)] rounded-[16px] p-[16px] flex flex-col gap-[4px]"><strong class="text-[24px]">2 days</strong><span class="text-[13px] text-on-deep-muted">To acknowledge</span></div>
      <div class="[background:rgba(255,255,255,0.07)] rounded-[16px] p-[16px] flex flex-col gap-[4px]"><strong class="text-[24px]">~6 days</strong><span class="text-[13px] text-on-deep-muted">Average response</span></div>
    </div>
    <span class="text-[12px] text-on-deep-muted">Business days.</span>
  </aside>
</section>

<template data-part="Footer"></template>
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
        { city: 'Abu Dhabi', img: '../assets/img/store-green.jpg', name: 'Baniyas Branch', address: '[Building, street], Baniyas, Abu Dhabi, UAE', phone1: '+971 2 585 8778', tel1: 'tel:+97125858778', phone2: '+971 2 585 8444', tel2: 'tel:+97125858444', week: '8:30 AM – 10:30 PM', fri: '9:00 AM – 12:00 PM\n4:30 PM – 10:00 PM' },
        { city: 'Al Ain', img: '../assets/img/reception.jpg', name: 'Al Ain Branch', address: '[Building, street], Al Ain, UAE', phone1: '+971 3 781 7773', tel1: 'tel:+97137817773', phone2: '+971 3 781 7751', tel2: 'tel:+97137817751', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 8:30 PM' },
        { city: 'Dubai', img: '../assets/img/floor.jpg', name: 'Downtown Dubai Branch', address: '[Building, street], Downtown Dubai, Dubai, UAE', phone1: '+971 50 413 1858', tel1: 'tel:+971504131858', phone2: 'Call or WhatsApp', tel2: 'tel:+971504131858', week: '9:00 AM – 10:30 PM', fri: '4:30 PM – 10:00 PM' }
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
