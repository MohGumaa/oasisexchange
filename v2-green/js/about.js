Oasis.define('V2About', `
<div class="font-manrope text-ink bg-page min-h-screen">
<template data-part="V2Header" data-active="about"></template>

<section class="relative overflow-hidden bg-deep text-white min-h-[640px] flex items-end">
  <img class="absolute inset-0 w-full h-full object-cover" src="../assets/img/atrium.jpg" alt="">
  <div class="absolute inset-0 [background:linear-gradient(0deg,_rgba(18,38,27,0.96)_0%,_rgba(18,38,27,0.55)_55%,_rgba(18,38,27,0.25)_100%)]" aria-hidden="true"></div>
  <div class="relative w-full max-w-[1280px] mx-auto my-0 p-[0_32px_80px] flex flex-wrap justify-between items-end gap-[32px]">
    <div class="flex flex-col gap-[22px] max-w-[760px]">
      <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> <span class="text-accent">/</span> <span class="text-white">About us</span></nav>
      <h1 class="m-0 font-fraunces font-normal text-[84px] leading-[0.98] tracking-[-0.03em]">Life is better<br>with <span class="italic text-accent-soft">trusted money.</span></h1>
    </div>
    <p class="m-0 text-[17px] leading-[1.75] text-on-deep max-w-[400px]">One of the leading foreign exchange companies in the UAE, serving customers and trading partners with remittance and currency services.</p>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[128px_32px_0] flex flex-wrap gap-[64px] items-center">
  <div class="flex-[1_1_460px] relative">
    <img class="block w-full [aspect-ratio:4_/_5] object-cover rounded-[34px] bg-line-soft" src="../assets/img/store-green.jpg" alt="An Oasis Exchange branch">
    <div class="absolute right-[-24px] bottom-[40px] bg-deep text-white rounded-[24px] p-[24px_28px] flex flex-col gap-[4px] [box-shadow:0_30px_60px_-30px_rgba(18,38,27,0.6)]">
      <strong class="font-fraunces font-normal text-[48px] leading-[1] text-accent-soft">[YEAR]</strong>
      <span class="text-[14px] text-on-deep">Serving the UAE since</span>
    </div>
  </div>
  <div class="flex-[1_1_460px] flex flex-col gap-[24px]">
    <span class="inline-flex items-center gap-[14px] text-[12px] font-extrabold tracking-[0.24em] uppercase text-label"><span class="w-[40px] h-[1px] bg-label"></span>Our vision</span>
    <h2 class="m-0 font-fraunces font-normal text-[46px] leading-[1.12] tracking-[-0.02em]">The most outstanding brand in money transfer, foreign exchange and payments.</h2>
    <p class="m-0 text-[17px] leading-[1.8] text-body">Guided by our core values, we do business to the highest standards — working in an open, pioneering and cooperative way to advance the interests of our customers.</p>
    <p class="m-0 text-[17px] leading-[1.8] text-body">We keep innovating effective solutions designed to achieve customer satisfaction and meet growing demand.</p>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[128px_32px_0]">
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(300px,_1fr))] [border-top:1px_solid_#DCD3C1]">
    <template data-each="values" data-as="v">
      <div class="p-[36px_36px_0_0] flex flex-col gap-[14px]">
        <span class="font-fraunces text-[20px] text-label">{{v.n}}</span>
        <h3 class="m-0 font-fraunces font-normal text-[38px]">{{v.t}}</h3>
        <p class="m-0 text-[16px] leading-[1.7] text-muted">{{v.d}}</p>
      </div>
    </template>
  </div>
</section>

<section class="bg-deep text-white mt-[128px]">
  <div class="max-w-[1280px] mx-auto my-0 p-[112px_32px] flex flex-wrap gap-[64px] items-center">
    <div class="flex-[0_1_380px] relative">
      <img class="block w-full [aspect-ratio:4_/_5] object-cover [object-position:center_top] rounded-[30px] bg-[#1D3A2A]" src="../assets/img/team-1.jpg" alt="[Owner name], Founder and Chairman">
      <span class="absolute [inset:-14px_14px_14px_-14px] [border:1px_solid_rgba(200,168,102,0.5)] rounded-[34px] pointer-events-none" aria-hidden="true"></span>
    </div>
    <div class="flex-[1_1_480px] flex flex-col gap-[28px]">
      <span class="inline-flex items-center gap-[14px] text-[12px] font-extrabold tracking-[0.24em] uppercase text-accent"><span class="w-[40px] h-[1px] bg-accent"></span>A message from our owner</span>
      <blockquote class="m-0 font-fraunces font-normal italic text-[38px] leading-[1.35] tracking-[-0.01em]">“[Owner's message — two or three sentences on why Oasis was founded and the promise it makes to every customer.]”</blockquote>
      <div class="flex flex-col gap-[4px] pt-[20px] [border-top:1px_solid_rgba(200,168,102,0.3)]">
        <strong class="text-[18px]">[Owner name]</strong>
        <span class="text-[15px] text-on-deep-muted">Founder &amp; Chairman, Oasis Exchange</span>
      </div>
    </div>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[128px_32px_0]">
  <div class="flex flex-col gap-[16px] mb-[40px]">
    <span class="inline-flex items-center gap-[14px] text-[12px] font-extrabold tracking-[0.24em] uppercase text-label"><span class="w-[40px] h-[1px] bg-label"></span>Leadership</span>
    <h2 class="m-0 font-fraunces font-normal text-[52px] tracking-[-0.025em]">The people behind Oasis</h2>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fill,_minmax(270px,_1fr))] gap-[22px]">
    <template data-each="team" data-as="m">
      <div class="flex flex-col gap-[16px]">
        <img class="block w-full [aspect-ratio:4_/_5] object-cover [object-position:center_top] rounded-[26px] bg-[#EAE3D4]" src="{{m.img}}" alt="{{m.name}}">
        <div class="flex flex-col gap-[4px]">
          <strong class="font-fraunces font-medium text-[22px]">{{m.name}}</strong>
          <span class="text-[14px] text-muted">{{m.role}}</span>
        </div>
      </div>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[128px_32px_0]">
  <div class="flex flex-col gap-[16px] mb-[40px]">
    <span class="inline-flex items-center gap-[14px] text-[12px] font-extrabold tracking-[0.24em] uppercase text-label"><span class="w-[40px] h-[1px] bg-label"></span>Our branches</span>
    <h2 class="m-0 font-fraunces font-normal text-[52px] tracking-[-0.025em]">Three branches, one standard</h2>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(330px,_1fr))] gap-[22px]">
    <template data-each="branches" data-as="b">
      <article class="bg-white rounded-[28px] overflow-hidden flex flex-col">
        <img class="block w-full h-[260px] object-cover bg-line-soft" src="{{b.img}}" alt="{{b.name}}">
        <div class="p-[28px] flex flex-col gap-[14px] flex-[1]">
          <span class="text-[12px] font-extrabold tracking-[0.2em] uppercase text-label">{{b.city}}</span>
          <h3 class="m-0 font-fraunces font-medium text-[28px]">{{b.name}}</h3>
          <p class="m-0 text-[15px] leading-[1.65] text-muted">{{b.about}}</p>
          <dl class="m-0 grid [grid-template-columns:auto_1fr] gap-[8px_16px] text-[14px] pt-[16px] [border-top:1px_solid_#EEE9DF]">
            <dt class="text-muted">Manager</dt><dd class="m-0 font-bold">[Manager name]</dd>
            <dt class="text-muted">Languages</dt><dd class="m-0 font-bold">[Arabic, English, …]</dd>
            <dt class="text-muted">Phone</dt><dd class="m-0 font-bold">{{b.phone}}</dd>
          </dl>
        </div>
      </article>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[128px_32px]">
  <div class="flex flex-wrap justify-between items-center gap-[24px] pb-[28px] [border-bottom:1px_solid_#DCD3C1]">
    <h2 class="m-0 font-fraunces font-normal text-[34px]">Our trusted partners</h2>
    <span class="text-[13px] font-extrabold tracking-[0.18em] uppercase text-label">Licensed by the Central Bank of the UAE</span>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(200px,_1fr))] gap-[0]">
    <div class="h-[120px] grid place-items-center [border-right:1px_solid_#E7E1D5] text-muted text-[13px] font-bold tracking-[0.1em]">PARTNER 1</div>
    <div class="h-[120px] grid place-items-center [border-right:1px_solid_#E7E1D5] text-muted text-[13px] font-bold tracking-[0.1em]">PARTNER 2</div>
    <div class="h-[120px] grid place-items-center [border-right:1px_solid_#E7E1D5] text-muted text-[13px] font-bold tracking-[0.1em]">PARTNER 3</div>
    <div class="h-[120px] grid place-items-center text-muted text-[13px] font-bold tracking-[0.1em]">PARTNER 4</div>
  </div>
</section>

<template data-part="V2Footer"></template>
</div>
`, class Component extends Oasis.Component {
  renderVals() {
    return {
      values: [
        { n: 'I', t: 'Trust', d: 'Licensed, regulated and transparent — every transaction handled to the highest compliance standards.' },
        { n: 'II', t: 'Value', d: 'Competitive rates and no hidden fees, so more of your money reaches the people who matter.' },
        { n: 'III', t: 'Simplicity', d: 'Clear steps, friendly staff and fast service — sending money should never feel complicated.' }
      ],
      team: [
        { name: '[Owner name]', role: 'Founder & Chairman', img: '../assets/img/team-1.jpg' },
        { name: '[Name]', role: 'General Manager', img: '../assets/img/team-2.jpg' },
        { name: '[Name]', role: 'Head of Compliance (MLRO)', img: '../assets/img/team-3.jpg' },
        { name: '[Name]', role: 'Head of Operations & Treasury', img: '../assets/img/team-4.jpg' }
      ],
      branches: [
        { name: 'Baniyas Branch', city: 'Abu Dhabi', img: '../assets/img/store-green.jpg', phone: '+971 2 585 8444', about: '[Short description of the Baniyas branch — the community it serves and the services offered.]' },
        { name: 'Al Ain Branch', city: 'Al Ain', img: '../assets/img/reception.jpg', phone: '+971 3 781 7751', about: '[Short description of the Al Ain branch — the community it serves and the services offered.]' },
        { name: 'Downtown Dubai Branch', city: 'Dubai', img: '../assets/img/floor.jpg', phone: '+971 50 413 1858', about: '[Short description of the Downtown Dubai branch — the community it serves and the services offered.]' }
      ]
    };
  }
});
