Oasis.define('V4Branches', `
<div class="[container-type:inline-size] font-body text-ink bg-white text-[17px] leading-[1.55]">
<template data-part="V4Header"></template>
<section class="relative overflow-hidden bg-deep text-white"><img class="absolute inset-0 w-full h-full object-cover [object-position:50%_40%]" src="../assets/img/reception.jpg" alt=""><div class="absolute inset-0 [background:linear-gradient(90deg,_rgba(8,36,17,0.96)_0%,_rgba(8,36,17,0.88)_55%,_rgba(8,36,17,0.7)_100%)]" aria-hidden="true"></div><div class="max-w-[1200px] mx-auto my-0 box-border pl-[24px] pr-[24px] relative pt-[80px] pb-[80px] flex flex-wrap justify-between items-end gap-[16px_48px]"><h1 class="font-display m-0 font-semibold [font-size:clamp(38px,_5cqi,_60px)] leading-[1.06] tracking-[-0.03em]">Find a branch</h1><p class="m-0 max-w-[460px] text-[18px] text-white">You can send money and exchange cash at all three. Every branch is accessible for People of Determination.</p></div></section>
<section class="max-w-[1200px] mx-auto my-0 box-border pl-[24px] pr-[24px] pt-[56px] pb-[104px] flex flex-col gap-[28px]">
  <template data-each="branches" data-as="b">
    <article class="flex flex-wrap rounded-[24px] overflow-hidden bg-surface">
      <img class="flex-[1_1_400px] min-w-0 w-full min-h-[300px] object-cover" src="{{b.img}}" alt="">
      <div class="flex-[1.200_1_440px] min-w-0 box-border p-[clamp(24px,_3.500cqi,_40px)] flex flex-col gap-[20px]">
        <div class="flex flex-col gap-[6px]"><h2 class="font-display m-0 font-semibold text-[32px] leading-[1.15] tracking-[-0.02em]">{{b.name}}</h2><template data-if="b.open"><span class="inline-flex items-center gap-[8px] text-[15px] font-semibold text-[#0B6B30]"><span class="w-[9px] h-[9px] rounded-[50%] bg-[#15A34A]"></span>{{b.status}}</span></template><template data-if="b.closed"><span class="inline-flex items-center gap-[8px] text-[15px] font-semibold text-muted"><span class="w-[9px] h-[9px] box-border rounded-[50%] [border:2px_solid_#77977F]"></span>{{b.status}}</span></template><p class="m-0 text-body">{{b.address}}</p></div>
        <dl class="m-0 grid [grid-template-columns:90px_1fr] gap-[10px_16px]"><dt class="font-semibold">Sat to Thu</dt><dd class="m-0">{{b.week}}</dd><dt class="font-semibold">Friday</dt><dd class="m-0">{{b.fri}}</dd><dt class="font-semibold">Phone</dt><dd class="m-0 flex flex-wrap gap-[0_20px]"><span>{{b.phone}}</span><span>{{b.phone2}}</span></dd></dl>
        <div class="flex flex-wrap gap-[10px] max-w-[380px]"><template data-if="b.hasTel"><a class="min-h-[48px] box-border p-[0_20px] rounded-[14px] bg-brand text-white [border:1px_solid_#07773C] font-inherit font-semibold text-[16px] no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer flex-[1_1_120px]" href="{{b.tel}}"><svg class="flex-none" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"></path></svg>Call</a></template><a class="min-h-[48px] box-border p-[0_20px] rounded-[14px] bg-white text-brand [border:1px_solid_#BBD9C2] font-inherit font-semibold text-[16px] no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer flex-[1_1_120px]" href="{{b.map}}"><svg class="flex-none" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21z"></path><circle cx="12" cy="9.500" r="2.500"></circle></svg>Directions</a></div>
      </div>
    </article>
  </template>
</section>
<template data-part="V4Footer"></template>
</div>
`, class Component extends Oasis.Component {
  renderVals() {
    const BR = [
      { key: 'baniyas', name: 'Baniyas', city: 'Abu Dhabi', img: '../assets/img/store-green.jpg', tel: 'tel:+97125858444', phone: '+971 2 585 8444', phone2: '+971 2 585 8778', address: '[Shop, building, street], Baniyas, Abu Dhabi', week: '8:30 AM to 10:30 PM', fri: '9:00 AM to 12:00 PM, 4:30 PM to 10:00 PM', w: [[510, 1350]], f: [[540, 720], [990, 1320]], map: 'https://www.google.com/maps/search/?api=1&query=Oasis+Exchange+Baniyas+Abu+Dhabi' },
      { key: 'alain', name: 'Al Ain', city: 'Al Ain', img: '../assets/img/reception.jpg', tel: 'tel:+97137817751', phone: '+971 3 781 7751', phone2: '+971 3 781 7773', address: '[Shop, building, street], Al Ain', week: '9:00 AM to 10:30 PM', fri: '4:30 PM to 8:30 PM', w: [[540, 1350]], f: [[990, 1230]], map: 'https://www.google.com/maps/search/?api=1&query=Oasis+Exchange+Al+Ain' },
      { key: 'dubai', name: 'Downtown Dubai', city: 'Dubai', img: '../assets/img/floor.jpg', tel: '', phone: '[Phone number]', phone2: '', address: '[Shop, building, street], Downtown Dubai', week: '9:00 AM to 10:30 PM', fri: '4:30 PM to 10:00 PM', w: [[540, 1350]], f: [[990, 1320]], map: 'https://www.google.com/maps/search/?api=1&query=Oasis+Exchange+Downtown+Dubai' }
    ];
    const dxb = new Date(Date.now() + 4 * 3600000);
    const day = dxb.getUTCDay(), min = dxb.getUTCHours() * 60 + dxb.getUTCMinutes();
    const clock = (m) => ((Math.floor(m / 60) + 11) % 12 + 1) + ':' + String(m % 60).padStart(2, '0') + (m < 720 ? ' AM' : ' PM');
    const branches = BR.map((b) => {
      const base = { ...b, hasTel: !!b.tel, noTel: !b.tel };
      if (!b.w) return { ...base, open: false, closed: true, status: 'Hours to be confirmed' };
      const slots = (d) => (d === 5 ? b.f : b.w);
      const now = slots(day).find((s) => min >= s[0] && min < s[1]);
      if (now) return { ...base, open: true, closed: false, status: 'Open until ' + clock(now[1]) };
      const later = slots(day).find((s) => s[0] > min);
      return { ...base, open: false, closed: true, status: later ? 'Closed, opens ' + clock(later[0]) : 'Closed, opens tomorrow ' + clock(slots((day + 1) % 7)[0][0]) };
    });
    return { branches };
  }
});
