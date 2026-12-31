Oasis.define('V3About', `
<div class="font-inter text-deep bg-page min-h-screen">
<template data-part="V3Header" data-active="about"></template>

<section class="max-w-[1280px] mx-auto my-0 p-[56px_32px_0] flex flex-col gap-[40px]">
  <div class="flex flex-wrap justify-between items-end gap-[24px]">
    <div class="flex flex-col gap-[12px] max-w-[760px]">
      <nav class="text-[14px] text-muted" aria-label="Breadcrumb"><a class="text-muted no-underline" href="index.html">Home</a> / <span class="text-deep">About</span></nav>
      <h1 class="m-0 font-cormorantgaramond font-semibold text-[80px] leading-[0.96] tracking-[-0.015em]">Life is better with <span class="italic text-brand">trusted money.</span></h1>
    </div>
    <p class="m-0 text-[17px] leading-[1.65] text-muted max-w-[400px]">One of the leading foreign exchange companies in the UAE, serving customers and trading partners with remittance and currency services.</p>
  </div>
  <div class="grid [grid-template-columns:2fr_1fr_1fr] gap-[16px]">
    <img class="[grid-row:span_2] w-full h-full min-h-[440px] object-cover rounded-[28px] bg-surface" src="../assets/img/store-green.jpg" alt="An Oasis Exchange branch">
    <div class="rounded-[28px] bg-brand text-white p-[26px] flex flex-col justify-end gap-[4px] min-h-[212px]"><strong class="font-intertight text-[48px] tracking-[-0.04em]">3</strong><span class="text-[15px] text-[#CFE7D6]">Branches across the UAE</span></div>
    <div class="rounded-[28px] bg-surface p-[26px] flex flex-col justify-end gap-[4px] min-h-[212px]"><strong class="font-intertight text-[48px] tracking-[-0.04em]">[YEAR]</strong><span class="text-[15px] text-muted">Serving customers since</span></div>
    <img class="[grid-column:span_2] w-full h-[212px] object-cover rounded-[28px] bg-surface" src="../assets/img/floor.jpg" alt="Customers inside an Oasis hall">
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px_0] flex flex-wrap gap-[56px]">
  <div class="flex-[1_1_360px] flex flex-col gap-[12px]">
    <span class="inline-flex items-center gap-[10px] text-[12px] font-bold tracking-[0.2em] uppercase text-label"><span class="w-[24px] h-[1px] bg-label"></span>Our vision</span>
    <h2 class="m-0 font-cormorantgaramond font-semibold text-[46px] leading-[1.05] tracking-[-0.01em]">The most outstanding brand in money transfer, foreign exchange and payments.</h2>
  </div>
  <div class="flex-[1_1_440px] flex flex-col gap-[18px] text-[17px] leading-[1.75] text-body">
    <p class="m-0">Guided by our core values, we do business to the highest standards — working in an open, pioneering and cooperative way to advance the interests of our customers.</p>
    <p class="m-0">We keep innovating effective solutions and services designed to achieve customer satisfaction and meet growing demand, so every customer enjoys an easier life.</p>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[72px_32px_0]">
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(280px,_1fr))] gap-[16px]">
    <template data-each="values" data-as="v">
      <div class="[border:1px_solid_#E6DCC8] rounded-[24px] p-[28px] flex flex-col gap-[12px]">
        <span class="font-intertight text-[14px] font-bold text-brand">{{v.n}}</span>
        <h3 class="m-0 font-intertight font-bold text-[26px] tracking-[-0.03em]">{{v.t}}</h3>
        <p class="m-0 text-[15px] leading-[1.65] text-muted">{{v.d}}</p>
      </div>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px_0]">
  <div class="rounded-[32px] bg-surface p-[20px] flex flex-wrap gap-[40px] items-center">
    <img class="flex-[0_1_340px] min-w-[240px] [aspect-ratio:1_/_1] object-cover rounded-[22px] bg-line" src="../assets/img/team-1.jpg" alt="[Owner name], Founder and Chairman">
    <div class="flex-[1_1_440px] p-[20px_28px_20px_0] flex flex-col gap-[22px]">
      <svg aria-hidden="true" width="40" height="32" viewBox="0 0 40 32" fill="#0B7A35"><path d="M0 32V18C0 8 6 1.5 16 0l2 4c-5 1.6-8 5-8.5 10H16v18H0zm22 0V18c0-10 6-16.5 16-18l2 4c-5 1.6-8 5-8.5 10H38v18H22z"></path></svg>
      <blockquote class="m-0 font-intertight font-semibold text-[28px] leading-[1.35] tracking-[-0.02em]">[Owner's message — two or three sentences on why Oasis was founded and the promise it makes to every customer.]</blockquote>
      <div class="flex flex-col gap-[2px]"><strong class="text-[17px]">[Owner name]</strong><span class="text-[14px] text-muted">Founder &amp; Chairman, Oasis Exchange</span></div>
    </div>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px_0]">
  <div class="flex flex-col gap-[10px] mb-[28px]">
    <span class="inline-flex items-center gap-[10px] text-[12px] font-bold tracking-[0.2em] uppercase text-label"><span class="w-[24px] h-[1px] bg-label"></span>Leadership</span>
    <h2 class="m-0 font-cormorantgaramond font-semibold text-[54px] leading-[1.02] tracking-[-0.01em]">The people behind Oasis</h2>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fill,_minmax(260px,_1fr))] gap-[16px]">
    <template data-each="team" data-as="m">
      <div class="[border:1px_solid_#E6DCC8] rounded-[24px] p-[10px] flex flex-col gap-[14px]">
        <img class="block w-full [aspect-ratio:1_/_1] object-cover rounded-[16px] bg-surface" src="{{m.img}}" alt="{{m.name}}">
        <div class="p-[0_8px_8px] flex flex-col gap-[2px]">
          <strong class="font-intertight text-[18px] tracking-[-0.02em]">{{m.name}}</strong>
          <span class="text-[14px] text-muted">{{m.role}}</span>
        </div>
      </div>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px_0]">
  <div class="flex flex-col gap-[10px] mb-[28px]">
    <span class="inline-flex items-center gap-[10px] text-[12px] font-bold tracking-[0.2em] uppercase text-label"><span class="w-[24px] h-[1px] bg-label"></span>Branches</span>
    <h2 class="m-0 font-cormorantgaramond font-semibold text-[54px] leading-[1.02] tracking-[-0.01em]">Our three branches</h2>
  </div>
  <div class="flex flex-col [border-top:1px_solid_#E6DCC8]">
    <template data-each="branches" data-as="b">
      <div class="flex flex-wrap items-center gap-[24px] p-[20px_0] [border-bottom:1px_solid_#E6DCC8]">
        <img class="flex-none w-[140px] h-[96px] object-cover rounded-[14px]" src="{{b.img}}" alt="" width="140" height="96">
        <div class="flex-[1_1_260px] flex flex-col gap-[4px]"><strong class="font-intertight text-[20px] tracking-[-0.02em]">{{b.name}}</strong><span class="text-[14px] text-muted">{{b.about}}</span></div>
        <dl class="flex-[1_1_280px] m-0 grid [grid-template-columns:auto_1fr] gap-[4px_14px] text-[14px]">
          <dt class="text-muted">Manager</dt><dd class="m-0 font-semibold">[Manager name]</dd>
          <dt class="text-muted">Phone</dt><dd class="m-0 font-semibold">{{b.phone}}</dd>
        </dl>
        <a class="w-[46px] h-[46px] rounded-[12px] [border:1px_solid_#D9CDB5] grid place-items-center text-deep" href="branches.html" aria-label="View {{b.name}}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"></path></svg></a>
      </div>
    </template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px]">
  <div class="flex flex-wrap justify-between items-center gap-[16px] mb-[20px]">
    <h2 class="m-0 font-intertight font-bold text-[24px] tracking-[-0.02em]">Trusted partners</h2>
    <span class="inline-flex items-center gap-[8px] text-[14px] font-semibold text-brand"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>Licensed by the Central Bank of the UAE</span>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(200px,_1fr))] gap-[12px]">
    <div class="h-[96px] rounded-[18px] [border:1px_solid_#E6DCC8] grid place-items-center text-[#8A8272] text-[13px] font-semibold">Partner 1</div>
    <div class="h-[96px] rounded-[18px] [border:1px_solid_#E6DCC8] grid place-items-center text-[#8A8272] text-[13px] font-semibold">Partner 2</div>
    <div class="h-[96px] rounded-[18px] [border:1px_solid_#E6DCC8] grid place-items-center text-[#8A8272] text-[13px] font-semibold">Partner 3</div>
    <div class="h-[96px] rounded-[18px] [border:1px_solid_#E6DCC8] grid place-items-center text-[#8A8272] text-[13px] font-semibold">Partner 4</div>
  </div>
</section>

<template data-part="V3Footer"></template>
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
        { name: '[Owner name]', role: 'Founder & Chairman', img: '../assets/img/team-1.jpg' },
        { name: '[Name]', role: 'General Manager', img: '../assets/img/team-2.jpg' },
        { name: '[Name]', role: 'Head of Compliance (MLRO)', img: '../assets/img/team-3.jpg' },
        { name: '[Name]', role: 'Head of Operations & Treasury', img: '../assets/img/team-4.jpg' }
      ],
      branches: [
        { name: 'Baniyas Branch', img: '../assets/img/store-green.jpg', phone: '+971 2 585 8444', about: 'Abu Dhabi · [Short description of the branch]' },
        { name: 'Al Ain Branch', img: '../assets/img/reception.jpg', phone: '+971 3 781 7751', about: 'Al Ain · [Short description of the branch]' },
        { name: 'Downtown Dubai Branch', img: '../assets/img/floor.jpg', phone: '+971 50 413 1858', about: 'Dubai · [Short description of the branch]' }
      ]
    };
  }
});
