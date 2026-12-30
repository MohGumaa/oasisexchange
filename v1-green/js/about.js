Oasis.define('About', `
<div class="font-body text-ink bg-page min-h-screen">
<template data-part="Header" data-active="about"></template>

<section class="bg-deep text-white relative overflow-hidden">
  <svg class="absolute inset-0" aria-hidden="true" width="100%" height="100%">
    <defs><pattern id="oxdots4" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="rgba(255,255,255,0.09)"></circle></pattern></defs>
    <rect width="100%" height="100%" fill="url(#oxdots4)"></rect>
  </svg>
  <div class="max-w-[1240px] mx-auto my-0 p-[72px_24px_80px] flex flex-wrap gap-[56px] items-center relative">
    <div class="flex-[1_1_480px] flex flex-col gap-[20px]">
      <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> / <span class="text-white">About us</span></nav>
      <h1 class="m-0 text-[60px] leading-[1.02] font-extrabold tracking-[-0.035em]">Life is better<br>with <span class="text-accent">trusted money.</span></h1>
      <p class="m-0 text-[18px] leading-[1.7] text-on-deep max-w-[560px]">Oasis Money Exchange is one of the leading foreign exchange companies in the UAE, meeting the needs of customers and trading partners for foreign exchange and remittances.</p>
    </div>
    <div class="flex-[1_1_420px] grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[14px]">
      <img class="[grid-row:span_2] block w-full h-full min-h-[340px] object-cover [object-position:40%_50%] rounded-[26px] bg-[#E7EFE2]" src="../assets/img/counter-green.jpg" alt="An Oasis Exchange branch">
      <div class="min-h-[160px] rounded-[26px] bg-brand p-[22px] flex flex-col justify-end">
        <strong class="text-[34px] font-extrabold">[YEAR]</strong><span class="text-[14px] text-[#E2EEDF]">Year established</span>
      </div>
      <div class="min-h-[160px] rounded-[26px] [background:rgba(255,255,255,0.08)] [border:1px_solid_rgba(255,255,255,0.14)] p-[22px] flex flex-col justify-end">
        <strong class="text-[34px] font-extrabold">3</strong><span class="text-[14px] text-on-deep">Branches in the UAE</span>
      </div>
    </div>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[104px_24px_0] flex flex-wrap gap-[56px] items-center">
  <img class="flex-[1_1_420px] min-w-0 block [aspect-ratio:4_/_3] object-cover rounded-[30px] bg-[#E7EFE2]" src="../assets/img/floor.jpg" alt="A bright customer hall with service kiosks">
  <div class="flex-[1.1_1_440px] flex flex-col gap-[18px]">
    <span class="text-[13px] font-extrabold text-brand-ink tracking-[0.14em] uppercase">Our vision</span>
    <h2 class="m-0 text-[40px] leading-[1.12] font-extrabold tracking-[-0.03em]">The most outstanding brand in money transfer, foreign exchange and payment solutions</h2>
    <p class="m-0 text-[17px] leading-[1.75] text-body">Guided by our core values, we do business to the highest standards — working in an open, pioneering and cooperative way to advance the interests of our customers.</p>
    <p class="m-0 text-[17px] leading-[1.75] text-body">We keep innovating effective solutions and services designed to achieve customer satisfaction and meet growing demand.</p>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[72px_24px_0]">
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(260px,_1fr))] gap-[18px]">
    <template data-each="values" data-as="v">
      <div class="bg-white [border:1px_solid_#E6DCC8] rounded-[26px] p-[30px] flex flex-col gap-[14px]">
        <span class="w-[52px] h-[52px] rounded-[16px] bg-brand-soft text-brand-ink grid place-items-center font-extrabold">{{v.n}}</span>
        <h3 class="m-0 text-[22px] font-extrabold">{{v.t}}</h3>
        <p class="m-0 text-[15px] leading-[1.65] text-muted">{{v.d}}</p>
      </div>
    </template>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[120px_24px_0]">
  <div class="bg-deep text-white rounded-[34px] overflow-hidden flex flex-wrap">
    <div class="flex-[1_1_360px] min-h-[440px] bg-[#E7EFE2] flex flex-col items-center justify-center gap-[8px] text-brand-ink text-[12px] font-bold tracking-[0.06em]">
      <svg aria-hidden="true" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>
      Owner portrait</div>
    <div class="flex-[1.4_1_460px] p-[52px] flex flex-col gap-[22px] justify-center">
      <span class="text-[13px] font-extrabold text-accent tracking-[0.14em] uppercase">A message from our owner</span>
      <blockquote class="m-0 text-[28px] leading-[1.45] font-semibold tracking-[-0.01em]">“[Owner's message — two or three sentences on why Oasis was founded and the promise it makes to every customer.]”</blockquote>
      <div class="flex flex-col gap-[2px]">
        <strong class="text-[18px]">[Owner name]</strong>
        <span class="text-[15px] text-on-deep-muted">Founder &amp; Chairman, Oasis Exchange</span>
      </div>
    </div>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[120px_24px_0]">
  <div class="flex flex-col gap-[12px] mb-[36px] max-w-[640px]">
    <span class="text-[13px] font-extrabold text-brand-ink tracking-[0.14em] uppercase">Our team</span>
    <h2 class="m-0 text-[44px] font-extrabold tracking-[-0.03em]">The people behind Oasis</h2>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fill,_minmax(260px,_1fr))] gap-[18px]">
    <template data-each="team" data-as="m">
      <div class="bg-white [border:1px_solid_#E6DCC8] rounded-[26px] p-[12px] flex flex-col gap-[14px]">
        <div class="[aspect-ratio:1_/_1] rounded-[18px] bg-[#E7EFE2] flex flex-col items-center justify-center gap-[6px] text-brand-ink">
          <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>
          <span class="text-[11px] font-bold tracking-[0.06em]">Photo</span>
        </div>
        <div class="p-[0_10px_10px] flex flex-col gap-[4px]">
          <strong class="text-[17px]">{{m.name}}</strong>
          <span class="text-[14px] text-muted">{{m.role}}</span>
        </div>
      </div>
    </template>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[120px_24px_0]">
  <div class="flex flex-col gap-[12px] mb-[36px]">
    <span class="text-[13px] font-extrabold text-brand-ink tracking-[0.14em] uppercase">Our branches</span>
    <h2 class="m-0 text-[44px] font-extrabold tracking-[-0.03em]">Three branches, one standard of service</h2>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(320px,_1fr))] gap-[20px]">
    <template data-each="branches" data-as="b">
      <article class="bg-white [border:1px_solid_#E6DCC8] rounded-[28px] overflow-hidden flex flex-col">
        <div class="[aspect-ratio:16_/_10] bg-[#E7EFE2] relative overflow-hidden">
          <img class="absolute inset-0 w-full h-full object-cover" src="{{b.img}}" alt="{{b.name}}">
          <span class="absolute left-[16px] top-[16px] text-[12px] font-bold text-white bg-deep p-[6px_12px] rounded-[999px]">{{b.city}}</span>
        </div>
        <div class="p-[26px] flex flex-col gap-[16px] flex-[1]">
          <h3 class="m-0 text-[24px] font-extrabold">{{b.name}}</h3>
          <p class="m-0 text-[15px] leading-[1.65] text-muted">{{b.about}}</p>
          <dl class="m-0 grid [grid-template-columns:auto_1fr] gap-[8px_16px] text-[14px] p-[16px] rounded-[16px] bg-page">
            <dt class="text-muted">Manager</dt><dd class="m-0 font-bold">[Manager name]</dd>
            <dt class="text-muted">Opened</dt><dd class="m-0 font-bold">[YEAR]</dd>
            <dt class="text-muted">Languages</dt><dd class="m-0 font-bold">[Arabic, English, …]</dd>
            <dt class="text-muted">Phone</dt><dd class="m-0 font-bold">{{b.phone}}</dd>
          </dl>
          <a class="mt-[auto] min-h-[48px] rounded-[14px] [border:1.5px_solid_#E6DCC8] text-ink font-bold no-underline flex items-center justify-center" href="branches.html">Branch details</a>
        </div>
      </article>
    </template>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[120px_24px]">
  <div class="bg-white [border:1px_solid_#E6DCC8] rounded-[30px] p-[40px] flex flex-col gap-[28px]">
    <div class="flex flex-wrap justify-between gap-[16px] items-center">
      <h2 class="m-0 text-[26px] font-extrabold">Our trusted partners</h2>
      <span class="inline-flex items-center gap-[8px] text-[14px] font-bold text-brand-ink bg-brand-soft p-[8px_14px] rounded-[999px]">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
        Licensed by the Central Bank of the UAE</span>
    </div>
    <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(180px,_1fr))] gap-[14px]">
      <div class="h-[100px] rounded-[18px] bg-page grid place-items-center text-muted text-[13px] font-bold">Partner logo 1</div>
      <div class="h-[100px] rounded-[18px] bg-page grid place-items-center text-muted text-[13px] font-bold">Partner logo 2</div>
      <div class="h-[100px] rounded-[18px] bg-page grid place-items-center text-muted text-[13px] font-bold">Partner logo 3</div>
      <div class="h-[100px] rounded-[18px] bg-page grid place-items-center text-muted text-[13px] font-bold">Partner logo 4</div>
    </div>
  </div>
</section>

<template data-part="Footer"></template>
</div>
`, class Component extends Oasis.Component {
  renderVals() {
    return {
      values: [
        { n: '01', t: 'Trust', d: 'Licensed, regulated and transparent — every transaction handled to the highest compliance standards.' },
        { n: '02', t: 'Value', d: 'Competitive rates and no hidden fees, so more of your money reaches the people who matter.' },
        { n: '03', t: 'Simplicity', d: 'Clear steps, friendly staff and fast service — sending money should never feel complicated.' }
      ],
      team: [
        { name: '[Owner name]', role: 'Founder & Chairman' },
        { name: '[Name]', role: 'General Manager' },
        { name: '[Name]', role: 'Head of Compliance (MLRO)' },
        { name: '[Name]', role: 'Head of Operations & Treasury' }
      ],
      branches: [
        { name: 'Baniyas Branch', city: 'Abu Dhabi', img: '../assets/img/store-green.jpg', phone: '+971 2 585 8444', about: '[Short description of the Baniyas branch — the community it serves and the services offered.]' },
        { name: 'Al Ain Branch', city: 'Al Ain', img: '../assets/img/reception.jpg', phone: '+971 3 781 7751', about: '[Short description of the Al Ain branch — the community it serves and the services offered.]' },
        { name: 'Downtown Dubai Branch', city: 'Dubai', img: '../assets/img/floor.jpg', phone: '+971 50 413 1858', about: '[Short description of the Downtown Dubai branch — the community it serves and the services offered.]' }
      ]
    };
  }
});
