Oasis.define('V2Careers', `
<div class="font-manrope text-ink bg-page min-h-screen">
<template data-part="V2Header" data-active="careers"></template>

<section class="relative overflow-hidden bg-deep text-white min-h-[540px] flex items-end">
  <img class="absolute inset-0 w-full h-full object-cover" src="../assets/img/consult-green.jpg" alt="">
  <div class="absolute inset-0 [background:linear-gradient(0deg,_color-mix(in_srgb,_var(--color-deep)_96%,_transparent)_0%,_color-mix(in_srgb,_var(--color-deep)_60%,_transparent)_55%,_color-mix(in_srgb,_var(--color-deep)_30%,_transparent)_100%)]" aria-hidden="true"></div>
  <div class="relative w-full max-w-[1280px] mx-auto my-0 p-[120px_32px_72px] flex flex-wrap justify-between items-end gap-[32px]">
    <div class="flex flex-col gap-[22px] max-w-[760px]">
      <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> <span class="text-accent">/</span> <span class="text-white">Careers</span></nav>
      <h1 class="m-0 font-fraunces font-normal text-[76px] leading-[1] tracking-[-0.03em]">A career built <span class="italic text-accent-soft">on trust.</span></h1>
    </div>
    <p class="m-0 text-[17px] leading-[1.75] text-on-deep max-w-[400px]">Join the people our customers rely on to send money home, month after month.</p>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[112px_32px_0]">
  <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_300px),_1fr))] [border-top:1px_solid_var(--color-line)]">
    <template data-each="why" data-as="v"><div class="p-[36px_36px_0_0] flex flex-col gap-[14px]"><h2 class="m-0 font-fraunces font-normal text-[34px] leading-[1.15]">{{v.t}}</h2><p class="m-0 text-[16px] leading-[1.7] text-muted">{{v.d}}</p></div></template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[128px_32px_0]" id="jobs">
  <div class="flex flex-wrap justify-between items-end gap-[24px] mb-[32px]"><h2 class="m-0 font-fraunces font-normal text-[52px] leading-[1.08] tracking-[-0.025em] ">Open positions</h2>
    <div class="flex flex-wrap gap-[8px]" role="group" aria-label="Show jobs in"><template data-each="cities" data-as="c">
      <template data-if="c.on"><button class="min-h-[46px] p-[0_20px] rounded-[999px] [border:1px_solid_var(--color-deep)] bg-deep text-white font-inherit font-bold text-[14px] cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="true">{{c.label}}</button></template>
      <template data-if="c.off"><button class="min-h-[46px] p-[0_20px] rounded-[999px] [border:1px_solid_var(--color-line)] bg-transparent text-ink font-inherit font-semibold text-[14px] cursor-pointer" type="button" onClick="{{c.pick}}" aria-pressed="false">{{c.label}}</button></template>
    </template></div>
  </div>
  <div class="[border-top:1px_solid_var(--color-line)]">
    <template data-each="jobs" data-as="j">
      <details class="[border-bottom:1px_solid_var(--color-line)]">
        <summary class="p-[28px_0] flex flex-wrap items-center gap-[8px_32px]">
          <strong class="flex-[1.4_1_280px] font-fraunces font-normal text-[30px] leading-[1.15]">{{j.t}}</strong>
          <span class="flex-[1_1_190px] text-[16px]">{{j.place}}<br><span class="text-[14px] text-muted">{{j.type}}</span></span>
          <span class="flex-[1_1_190px] text-[16px]">Apply by {{j.closes}}<br><span class="text-[14px] text-muted">Posted {{j.posted}}</span></span>
          <span class="v2plus flex-none w-[46px] h-[46px] rounded-[50%] [border:1px_solid_var(--color-line)] grid place-items-center text-ink [transition:transform_.2s]"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"></path></svg></span>
        </summary>
        <div class="p-[4px_0_36px] flex flex-wrap gap-[24px_48px] items-start">
          <p class="m-0 flex-[1_1_320px] text-[17px] leading-[1.75] text-body">{{j.d}}</p>
          <ul class="m-0 pl-[20px] flex-[1_1_320px] flex flex-col gap-[10px] text-[16px]"><template data-each="j.need" data-as="x"><li>{{x}}</li></template></ul>
          <button class="min-h-[52px] p-[0_28px] rounded-[999px] border-0 bg-accent text-deep font-inherit font-extrabold cursor-pointer" type="button" onClick="{{j.apply}}">Apply for this job</button>
        </div>
      </details></template>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[128px_32px]" id="apply">
  <div class="bg-white rounded-[34px] p-[clamp(24px,_5vw,_64px)]">
    <template data-if="sent"><div class="flex flex-col gap-[14px]" role="status"><h2 class="m-0 font-fraunces font-normal text-[44px] leading-[1.1] tracking-[-0.02em]">Application form complete</h2><p class="m-0 text-[16px] leading-[1.7] text-muted">This is a design preview, so nothing was sent. On the live site this goes to the Oasis HR team.</p><button class="[align-self:flex-start] min-h-[52px] p-[0_26px] rounded-[999px] [border:1px_solid_var(--color-line)] bg-transparent text-ink font-inherit font-bold cursor-pointer" type="button" onClick="{{again}}">Fill in another</button></div></template>
    <template data-if="form"><form class="flex flex-col gap-[20px]" onSubmit="{{submit}}">
      <div class="flex flex-col gap-[6px]"><h2 class="m-0 font-fraunces font-normal text-[44px] leading-[1.1] tracking-[-0.02em]">Apply for a job</h2><p class="m-0 text-[16px] leading-[1.7] text-muted">Fill in the form and attach your CV. PDF or Word, up to 5 MB.</p></div>
      <div class="grid [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_220px),_1fr))] gap-[16px]">
        <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-bold text-muted" for="job-role">Job</label><select class="box-border w-full h-[50px] border-0 [border-bottom:1px_solid_var(--color-label)] p-[0_2px] font-inherit text-[17px] bg-transparent" id="job-role"><template data-each="roles" data-as="r"><option value="{{r}}">{{r}}</option></template><option value="Other">Any other role</option></select></div>
        <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-bold text-muted" for="job-name">Full name</label><input class="box-border w-full h-[50px] border-0 [border-bottom:1px_solid_var(--color-label)] p-[0_2px] font-inherit text-[17px] bg-transparent" id="job-name" type="text" autocomplete="name" required></div>
        <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-bold text-muted" for="job-phone">Mobile number</label><input class="box-border w-full h-[50px] border-0 [border-bottom:1px_solid_var(--color-label)] p-[0_2px] font-inherit text-[17px] bg-transparent" id="job-phone" type="tel" autocomplete="tel" placeholder="+971" required></div>
        <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-bold text-muted" for="job-email">Email</label><input class="box-border w-full h-[50px] border-0 [border-bottom:1px_solid_var(--color-label)] p-[0_2px] font-inherit text-[17px] bg-transparent" id="job-email" type="email" autocomplete="email" required></div>
        <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-bold text-muted" for="job-start">Earliest start date</label><input class="box-border w-full h-[50px] border-0 [border-bottom:1px_solid_var(--color-label)] p-[0_2px] font-inherit text-[17px] bg-transparent" id="job-start" type="date"></div>
        <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-bold text-muted" for="job-cv">CV</label><input class="box-border w-full h-[50px] border-0 [border-bottom:1px_solid_var(--color-label)] p-[11px_2px] font-inherit text-[15px] bg-transparent" id="job-cv" type="file" accept=".pdf,.doc,.docx" required></div>
      </div>
      <div class="flex flex-col gap-[6px]"><label class="text-[13px] font-bold text-muted" for="job-note">Anything else we should know? (optional)</label><textarea class="border-0 [border-bottom:1px_solid_var(--color-label)] p-[10px_2px] font-inherit text-[17px] [resize:vertical] bg-transparent" id="job-note" rows="4"></textarea></div>
      <label class="flex gap-[10px] items-start text-[14px] leading-[1.5] text-muted"><input class="w-[20px] h-[20px] m-0 flex-none [accent-color:var(--color-brand)]" type="checkbox" required><span>I agree to Oasis Exchange keeping my details for recruitment, as described in the <a href="legal.html">Privacy Policy</a>.</span></label>
      <button class="[align-self:flex-start] min-h-[58px] p-[0_34px] rounded-[999px] border-0 bg-accent text-deep font-inherit font-extrabold text-[16px] cursor-pointer" type="submit">Send application</button>
    </form></template>
  </div>
</section>

<template data-part="V2Footer"></template>
</div>
`, Oasis.pages.Careers('green'));
