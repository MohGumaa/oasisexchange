Oasis.define('Careers', `
<div class="font-body text-ink bg-page min-h-screen">
<template data-part="Header" data-active="careers"></template>

<section class="bg-deep text-white relative overflow-hidden">
  <svg class="absolute inset-0" aria-hidden="true" width="100%" height="100%"><defs><pattern id="oxdotsC" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="rgba(255,255,255,0.09)"></circle></pattern></defs><rect width="100%" height="100%" fill="url(#oxdotsC)"></rect></svg>
  <div class="max-w-[1240px] mx-auto my-0 p-[72px_24px_80px] flex flex-wrap gap-[56px] items-center relative">
    <div class="flex-[1_1_480px] flex flex-col gap-[20px]">
      <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> / <span class="text-white">Careers</span></nav>
      <h1 class="m-0 text-[60px] leading-[1.04] font-extrabold tracking-[-0.035em]">Build your career <span class="text-accent">with Oasis.</span></h1>
      <p class="m-0 text-[18px] leading-[1.7] text-on-deep max-w-[540px]">We are looking for careful, friendly people to serve customers at our branches and support them from head office.</p>
    </div>
    
    <div class="flex-[1_1_420px] relative">
      <img class="block w-full h-[360px] object-cover rounded-[26px] bg-surface" src="../assets/img/consult-green.jpg" alt="Oasis staff helping customers">
      <a class="absolute left-[16px] bottom-[16px] min-h-[52px] p-[0_20px] rounded-[16px] bg-white text-ink no-underline font-bold inline-flex items-center gap-[8px]" href="#jobs"><span class="text-brand-ink">{{total}}</span> open jobs <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"></path></svg></a>
    </div>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[88px_24px_0]">
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_260px),_1fr))] gap-[18px]">
    <template data-each="why" data-as="v"><div class="bg-white [border:1px_solid_var(--color-line)] rounded-[26px] p-[30px] flex flex-col gap-[12px]"><h2 class="m-0 text-[22px] leading-[1.2] font-extrabold">{{v.t}}</h2><p class="m-0 text-[16px] leading-[1.65] text-muted">{{v.d}}</p></div></template>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[104px_24px_0]" id="jobs">
  <div class="flex flex-wrap justify-between items-end gap-[20px] mb-[28px]"><h2 class="m-0 text-[44px] leading-[1.1] font-extrabold tracking-[-0.03em]">Open jobs</h2>
    <div class="flex flex-wrap gap-[8px]" role="group" aria-label="Show jobs in"><template data-each="cities" data-as="c">
      <template data-if="c.on"><button class="min-h-[44px] p-[0_18px] rounded-[999px] border-0 bg-deep text-white font-inherit font-bold text-[14px] cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="true">{{c.label}}</button></template>
      <template data-if="c.off"><button class="min-h-[44px] p-[0_18px] rounded-[999px] [border:1px_solid_var(--color-line)] bg-white text-ink font-inherit font-semibold text-[14px] cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="false">{{c.label}}</button></template>
    </template></div>
  </div>
  <div class="flex flex-col gap-[14px]">
    <template data-each="jobs" data-as="j">
      <article class="bg-white [border:1px_solid_var(--color-line)] rounded-[26px] p-[28px_32px] flex flex-wrap gap-[24px_40px] items-start">
        <div class="flex-[1_1_300px] flex flex-col gap-[10px]">
          <h3 class="m-0 text-[24px] font-extrabold tracking-[-0.02em]">{{j.t}}</h3>
          <p class="m-0 text-[15px] font-semibold text-brand-ink">{{j.place}} · {{j.type}}</p>
          <p class="m-0 text-[14px] text-muted">Posted {{j.posted}}<br>Apply by {{j.closes}}</p>
        </div>
        <div class="flex-[2_1_420px] flex flex-col gap-[12px]">
          <p class="m-0 text-[16px] leading-[1.65] text-body">{{j.d}}</p>
          <ul class="m-0 p-0 list-none flex flex-col gap-[8px] text-[15px]"><template data-each="j.need" data-as="x"><li class="flex gap-[10px] items-start"><span class="text-brand-ink flex-none pt-[2px]"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"></path></svg></span>{{x}}</li></template></ul>
        </div>
        <button class="min-h-[50px] p-[0_26px] rounded-[14px] border-0 bg-brand text-white font-inherit font-bold cursor-pointer" type="button" onClick="{{j.apply}}">Apply</button>
      </article></template>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[104px_24px_120px]" id="apply">
  <div class="bg-white [border:1px_solid_var(--color-line)] rounded-[30px] p-[clamp(24px,_4vw,_48px)]">
    <template data-if="sent"><div class="flex flex-col gap-[14px]" role="status"><h2 class="m-0 text-[32px] font-extrabold tracking-[-0.02em]">Application form complete</h2><p class="m-0 text-[16px] leading-[1.6] text-muted">This is a design preview, so nothing was sent. On the live site this goes to the Oasis HR team.</p><button class="[align-self:flex-start] min-h-[50px] p-[0_24px] rounded-[14px] [border:1.5px_solid_var(--color-line)] bg-white text-ink font-inherit font-bold cursor-pointer" type="button" onClick="{{again}}">Fill in another</button></div></template>
    <template data-if="form"><form class="flex flex-col gap-[20px]" onSubmit="{{submit}}">
      <div class="flex flex-col gap-[6px]"><h2 class="m-0 text-[32px] font-extrabold tracking-[-0.02em]">Apply for a job</h2><p class="m-0 text-[16px] leading-[1.6] text-muted">Fill in the form and attach your CV. PDF or Word, up to 5 MB.</p></div>
      <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_220px),_1fr))] gap-[16px]">
        <div class="flex flex-col gap-[8px]"><label class="text-[14px] font-semibold" for="job-role">Job</label><select class="h-[52px] box-border w-full [border:1.5px_solid_var(--color-line)] rounded-[14px] p-[0_12px] font-inherit bg-page" id="job-role"><template data-each="roles" data-as="r"><option value="{{r}}">{{r}}</option></template><option value="Other">Any other role</option></select></div>
        <div class="flex flex-col gap-[8px]"><label class="text-[14px] font-semibold" for="job-name">Full name</label><input class="h-[52px] box-border w-full [border:1.5px_solid_var(--color-line)] rounded-[14px] p-[0_14px] font-inherit bg-page" id="job-name" type="text" autocomplete="name" required></div>
        <div class="flex flex-col gap-[8px]"><label class="text-[14px] font-semibold" for="job-phone">Mobile number</label><input class="h-[52px] box-border w-full [border:1.5px_solid_var(--color-line)] rounded-[14px] p-[0_14px] font-inherit bg-page" id="job-phone" type="tel" autocomplete="tel" placeholder="+971" required></div>
        <div class="flex flex-col gap-[8px]"><label class="text-[14px] font-semibold" for="job-email">Email</label><input class="h-[52px] box-border w-full [border:1.5px_solid_var(--color-line)] rounded-[14px] p-[0_14px] font-inherit bg-page" id="job-email" type="email" autocomplete="email" required></div>
        <div class="flex flex-col gap-[8px]"><label class="text-[14px] font-semibold" for="job-start">Earliest start date</label><input class="h-[52px] box-border w-full [border:1.5px_solid_var(--color-line)] rounded-[14px] p-[0_14px] font-inherit bg-page" id="job-start" type="date"></div>
        <div class="flex flex-col gap-[8px]"><label class="text-[14px] font-semibold" for="job-cv">CV</label><input class="h-[52px] box-border w-full [border:1.5px_solid_var(--color-line)] rounded-[14px] p-[11px_14px] font-inherit text-[15px] bg-page" id="job-cv" type="file" accept=".pdf,.doc,.docx" required></div>
      </div>
      <div class="flex flex-col gap-[8px]"><label class="text-[14px] font-semibold" for="job-note">Anything else we should know? (optional)</label><textarea class="[border:1.5px_solid_var(--color-line)] rounded-[14px] p-[12px_14px] font-inherit [resize:vertical] bg-page" id="job-note" rows="4"></textarea></div>
      <label class="flex gap-[10px] items-start text-[14px] leading-[1.5] text-muted"><input class="w-[20px] h-[20px] m-0 flex-none [accent-color:var(--color-brand)]" type="checkbox" required><span>I agree to Oasis Exchange keeping my details for recruitment, as described in the <a href="legal.html">Privacy Policy</a>.</span></label>
      <button class="[align-self:flex-start] min-h-[56px] p-[0_32px] rounded-[16px] border-0 bg-brand text-white font-inherit font-bold text-[16px] cursor-pointer" type="submit">Send application</button>
    </form></template>
  </div>
</section>

<template data-part="Footer"></template>
</div>
`, Oasis.pages.Careers('green'));
