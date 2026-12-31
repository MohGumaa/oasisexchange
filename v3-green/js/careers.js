Oasis.define('V3Careers', `
<div class="font-inter text-deep bg-page min-h-screen">
<template data-part="V3Header" data-active="careers"></template>

<section class="max-w-[1280px] mx-auto my-0 p-[56px_32px_0] flex flex-col gap-[40px]">
  <div class="flex flex-wrap justify-between items-end gap-[24px]">
    <div class="flex flex-col gap-[12px] max-w-[780px]">
      <nav class="text-[14px] text-muted" aria-label="Breadcrumb"><a class="text-muted no-underline" href="index.html">Home</a> / <span class="text-deep">Careers</span></nav>
      <h1 class="m-0 font-cormorantgaramond font-semibold text-[80px] leading-[0.98] tracking-[-0.015em]">Work where people <span class="italic text-brand">come first.</span></h1>
    </div>
    <p class="m-0 text-[17px] leading-[1.65] text-muted max-w-[400px]">We hire careful, friendly people for our branches and our head office.</p>
  </div>
  <div class="flex flex-wrap gap-[16px]">
    <img class="flex-[1.7_1_520px] min-w-0 block h-[400px] object-cover rounded-[28px] bg-surface" src="../assets/img/consult-green.jpg" alt="Oasis staff helping customers">
    <a class="flex-[1_1_260px] box-border rounded-[28px] bg-brand text-white p-[28px] no-underline flex flex-col justify-between gap-[40px]" href="#jobs"><span class="[align-self:flex-end]"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"></path></svg></span><span class="flex flex-col gap-[4px]"><strong class="font-intertight text-[72px] leading-[1] tracking-[-0.04em]">{{total}}</strong><span class="text-[17px]">open jobs right now</span></span></a>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[72px_32px_0]">
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_280px),_1fr))] gap-[16px]">
    <template data-each="why" data-as="v"><div class="[border:1px_solid_var(--color-line)] rounded-[24px] p-[28px] flex flex-col gap-[10px]"><h2 class="m-0 font-intertight font-bold text-[23px] tracking-[-0.03em]">{{v.t}}</h2><p class="m-0 text-[15px] leading-[1.65] text-muted">{{v.d}}</p></div></template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px_0]" id="jobs">
  <div class="flex flex-wrap justify-between items-end gap-[20px] mb-[28px]"><h2 class="m-0 font-cormorantgaramond font-semibold text-[54px] leading-[1.02] tracking-[-0.01em]">Open jobs</h2>
    <div class="inline-flex flex-wrap gap-[4px] p-[4px] rounded-[14px] bg-surface" role="group" aria-label="Show jobs in"><template data-each="cities" data-as="c">
      <template data-if="c.on"><button class="min-h-[44px] p-[0_16px] rounded-[10px] border-0 bg-white text-deep font-inherit font-semibold text-[14px] cursor-pointer [box-shadow:0_1px_2px_rgba(10,15,28,0.12)]" type="button" onClick="{{c.pick}}" aria-pressed="true">{{c.label}}</button></template>
      <template data-if="c.off"><button class="min-h-[44px] p-[0_16px] rounded-[10px] border-0 bg-transparent text-muted font-inherit font-medium text-[14px] cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="false">{{c.label}}</button></template>
    </template></div>
  </div>
  <div class="grid [grid-template-columns:repeat(auto-fill,_minmax(min(100%,_480px),_1fr))] gap-[16px]">
    <template data-each="jobs" data-as="j">
      <article class="v3tile bg-white [border:1px_solid_var(--color-line)] rounded-[24px] p-[28px] flex flex-col gap-[16px]">
        <div class="flex flex-wrap justify-between gap-[8px_20px]"><h3 class="m-0 font-intertight font-bold text-[25px] tracking-[-0.03em]">{{j.t}}</h3><span class="text-[14px] text-muted">Posted {{j.posted}}</span></div>
        <p class="m-0 text-[15px] font-semibold text-label">{{j.place}} · {{j.type}}</p>
        <p class="m-0 text-[15px] leading-[1.65] text-body">{{j.d}}</p>
        <ul class="m-0 p-0 list-none flex flex-col gap-[8px] text-[15px]"><template data-each="j.need" data-as="x"><li class="flex gap-[10px] items-start"><span class="text-brand flex-none pt-[2px]"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"></path></svg></span>{{x}}</li></template></ul>
        <div class="mt-[auto] pt-[16px] [border-top:1px_solid_var(--color-line)] flex flex-wrap items-center justify-between gap-[12px]"><span class="text-[14px]">Apply by <strong>{{j.closes}}</strong></span><button class="min-h-[46px] p-[0_22px] rounded-[12px] border-0 bg-deep text-white font-inherit font-semibold cursor-pointer" type="button" onClick="{{j.apply}}">Apply</button></div>
      </article></template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[120px_32px]" id="apply">
  <div class="rounded-[32px] bg-surface p-[clamp(12px,_2vw,_20px)] flex flex-wrap gap-[20px]">
    <img class="flex-[1_1_300px] min-w-0 block w-full min-h-[240px] h-[auto] object-cover rounded-[22px]" src="../assets/img/reception.jpg" alt="">
    <div class="flex-[2_1_540px] min-w-0 box-border bg-white rounded-[22px] p-[clamp(20px,_3vw,_36px)]">
    <template data-if="sent"><div class="flex flex-col gap-[14px]" role="status"><h2 class="m-0 font-cormorantgaramond font-semibold text-[42px] leading-[1.05]">Application form complete</h2><p class="m-0 text-[15px] leading-[1.6] text-muted">This is a design preview, so nothing was sent. On the live site this goes to the Oasis HR team.</p><button class="[align-self:flex-start] min-h-[48px] p-[0_22px] rounded-[12px] [border:1px_solid_var(--color-line-strong)] bg-white text-deep font-inherit font-semibold cursor-pointer" type="button" onClick="{{again}}">Fill in another</button></div></template>
    <template data-if="form"><form class="flex flex-col gap-[20px]" onSubmit="{{submit}}">
      <div class="flex flex-col gap-[6px]"><h2 class="m-0 font-cormorantgaramond font-semibold text-[42px] leading-[1.05]">Apply for a job</h2><p class="m-0 text-[15px] leading-[1.6] text-muted">Fill in the form and attach your CV. PDF or Word, up to 5 MB.</p></div>
      <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_220px),_1fr))] gap-[16px]">
        <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-semibold text-body" for="job-role">Job</label><select class="h-[50px] box-border w-full [border:1px_solid_var(--color-line-strong)] rounded-[12px] p-[0_14px] font-inherit bg-white" id="job-role"><template data-each="roles" data-as="r"><option value="{{r}}">{{r}}</option></template><option value="Other">Any other role</option></select></div>
        <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-semibold text-body" for="job-name">Full name</label><input class="h-[50px] box-border w-full [border:1px_solid_var(--color-line-strong)] rounded-[12px] p-[0_14px] font-inherit bg-white" id="job-name" type="text" autocomplete="name" required></div>
        <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-semibold text-body" for="job-phone">Mobile number</label><input class="h-[50px] box-border w-full [border:1px_solid_var(--color-line-strong)] rounded-[12px] p-[0_14px] font-inherit bg-white" id="job-phone" type="tel" autocomplete="tel" placeholder="+971" required></div>
        <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-semibold text-body" for="job-email">Email</label><input class="h-[50px] box-border w-full [border:1px_solid_var(--color-line-strong)] rounded-[12px] p-[0_14px] font-inherit bg-white" id="job-email" type="email" autocomplete="email" required></div>
        <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-semibold text-body" for="job-start">Earliest start date</label><input class="h-[50px] box-border w-full [border:1px_solid_var(--color-line-strong)] rounded-[12px] p-[0_14px] font-inherit bg-white" id="job-start" type="date"></div>
        <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-semibold text-body" for="job-cv">CV</label><input class="h-[50px] box-border w-full [border:1px_solid_var(--color-line-strong)] rounded-[12px] p-[11px_14px] font-inherit text-[14px] bg-white" id="job-cv" type="file" accept=".pdf,.doc,.docx" required></div>
      </div>
      <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-semibold text-body" for="job-note">Anything else we should know? (optional)</label><textarea class="[border:1px_solid_var(--color-line-strong)] rounded-[12px] p-[12px_14px] font-inherit [resize:vertical]" id="job-note" rows="4"></textarea></div>
      <label class="flex gap-[10px] items-start text-[14px] leading-[1.5] text-muted"><input class="w-[20px] h-[20px] m-0 flex-none [accent-color:var(--color-brand)]" type="checkbox" required><span>I agree to Oasis Exchange keeping my details for recruitment, as described in the <a href="legal.html">Privacy Policy</a>.</span></label>
      <button class="min-h-[54px] rounded-[14px] border-0 bg-brand text-white font-inherit font-semibold text-[16px] cursor-pointer" type="submit">Send application</button>
    </form></template>
    </div>
  </div>
</section>

<template data-part="V3Footer"></template>
</div>
`, Oasis.pages.Careers('green'));
