Oasis.define('Legal', `
<div class="font-body text-ink bg-page min-h-screen">
<template data-part="Header" data-active="none"></template>

<section class="bg-deep text-white relative overflow-hidden">
  <svg class="absolute inset-0" aria-hidden="true" width="100%" height="100%">
    <defs><pattern id="oxdots7" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="rgba(255,255,255,0.09)"></circle></pattern></defs>
    <rect width="100%" height="100%" fill="url(#oxdots7)"></rect>
  </svg>
  <div class="max-w-[1240px] mx-auto my-0 p-[52px_24px_56px] flex flex-col gap-[14px] relative">
    <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> / <span>Legal</span> / <span class="text-white">{{doc.title}}</span></nav>
    <h1 class="m-0 text-[52px] font-extrabold tracking-[-0.035em]">{{doc.title}}</h1>
    <p class="m-0 text-[15px] text-on-deep">Last updated: 31 Dec 2026 · Draft wording — to be reviewed by Oasis Exchange's legal counsel before publishing.</p>
  </div>
</section>

<section class="max-w-[1240px] mx-auto my-0 p-[40px_24px_120px] flex flex-wrap gap-[28px] items-start">
  <nav class="flex-[1_1_270px] bg-white [border:1px_solid_#E6DCC8] rounded-[24px] p-[12px] flex flex-col gap-[4px]" aria-label="Legal documents">
    <template data-each="tabs" data-as="t">
      <template data-if="t.on">
        <button class="min-h-[54px] p-[0_16px] rounded-[14px] border-0 bg-brand-soft text-brand-ink font-inherit font-bold text-[15px] text-left cursor-pointer flex justify-between items-center" type="button" onClick="{{t.pick}}" aria-current="page">{{t.label}}
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"></path></svg></button>
      </template>
      <template data-if="t.off">
        <button class="min-h-[54px] p-[0_16px] rounded-[14px] border-0 bg-transparent text-body font-inherit font-semibold text-[15px] text-left cursor-pointer" type="button" onClick="{{t.pick}}">{{t.label}}</button>
      </template>
    </template>
    <div class="mt-[8px] p-[16px] rounded-[16px] bg-deep text-white flex flex-col gap-[6px] text-[14px] leading-[1.5]">
      <strong>Questions about this policy?</strong>
      <a class="text-accent no-underline font-semibold" href="mailto:info@oasisexchange.ae">info@oasisexchange.ae</a>
    </div>
  </nav>

  <article class="flex-[999_1_600px] min-w-0 bg-white [border:1px_solid_#E6DCC8] rounded-[28px] p-[44px] flex flex-col gap-[28px]">
    <p class="m-0 text-[18px] leading-[1.75] text-[#2A3A55]">{{doc.intro}}</p>
    <template data-each="doc.sections" data-as="s">
      <section class="flex gap-[18px] pt-[24px] [border-top:1px_solid_#EFE7D8]">
        <span class="flex-none w-[40px] h-[40px] rounded-[12px] bg-brand-soft text-brand-ink grid place-items-center font-extrabold text-[14px]">{{s.n}}</span>
        <div class="flex flex-col gap-[8px] min-w-0">
          <h2 class="m-0 text-[21px] font-extrabold pt-[7px]">{{s.h}}</h2>
          <p class="m-0 text-[16px] leading-[1.8] text-body whitespace-pre-line">{{s.p}}</p>
        </div>
      </section>
    </template>
    <template data-if="isCookies">
      <div class="bg-brand-soft [border:1px_solid_#D3E3D3] rounded-[20px] p-[24px] flex flex-wrap gap-[16px] justify-between items-center">
        <span class="text-[15px] leading-[1.6] max-w-[460px]">Manage which optional cookies Oasis Exchange may use on this device.</span>
        <button class="min-h-[50px] p-[0_22px] rounded-[14px] border-0 bg-brand text-white font-inherit font-bold cursor-pointer" type="button">Cookie preferences</button>
      </div>
    </template>
  </article>
</section>

<template data-part="Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { tab: 'terms' }; }
  renderVals() {
    const D = {
      terms: { title: 'Terms & Conditions', intro: 'These terms govern your use of the Oasis Exchange website and the money transfer and foreign exchange services provided at our branches. By using our services you agree to these terms.', sections: [
        { h: 'About us', p: 'Oasis Exchange is an exchange house licensed and regulated by the Central Bank of the UAE (licence no. [LICENCE NO.]).' },
        { h: 'Eligibility and identification', p: 'You must present a valid Emirates ID or passport for every transaction. We may request additional information to meet regulatory and anti-money-laundering requirements.' },
        { h: 'Rates and fees', p: 'Rates displayed on this website are indicative. The applicable rate and any fees are confirmed on your receipt at the time of the transaction.' },
        { h: 'Transfers', p: 'You are responsible for providing accurate recipient details. Delivery times depend on the destination country, the payout partner and compliance checks.' },
        { h: 'Refusal and cancellation', p: 'We may refuse, delay or cancel a transaction where required by law, regulation or our internal compliance policies.' },
        { h: 'Complaints', p: 'Complaints can be raised at any branch, by phone, WhatsApp or email at complaints@oasisexchange.ae. We acknowledge within 2 business days and aim to respond within 6 business days on average.' },
        { h: 'Governing law', p: 'These terms are governed by the laws of the United Arab Emirates and the Emirate of Abu Dhabi.' }
      ] },
      privacy: { title: 'Privacy Policy', intro: 'Your privacy matters to us. This policy explains what personal data Oasis Exchange collects, why we collect it and how we keep it safe, in line with UAE data protection law.', sections: [
        { h: 'Data we collect', p: 'Identity details (name, ID or passport, nationality), contact details, transaction details, recipient details and, on this website, technical data such as device and browser information.' },
        { h: 'How we use it', p: 'To process your transactions, verify your identity, meet our legal and regulatory obligations, prevent fraud, respond to enquiries and improve our services.' },
        { h: 'Sharing', p: 'We share data only with correspondent partners needed to complete a transfer, regulators and authorities where legally required, and service providers bound by confidentiality.' },
        { h: 'Retention', p: 'We keep records for as long as required by UAE regulations and our compliance obligations, then delete or anonymise them securely.' },
        { h: 'Your rights', p: 'You may request access to, or correction of, your personal data. Contact info@oasisexchange.ae.' },
        { h: 'Security', p: 'We use technical and organisational safeguards — including encryption and access controls — to protect your data.' }
      ] },
      disclaimer: { title: 'Disclaimer', intro: 'The information on this website is provided for general guidance only. Please read this disclaimer before relying on any content.', sections: [
        { h: 'Indicative rates', p: 'Exchange rates on this website are indicative only and may change without notice. The final rate is confirmed at the branch at the time of the transaction.' },
        { h: 'No financial advice', p: 'Content on this website, including blog articles, is for information only and does not constitute financial, legal or investment advice.' },
        { h: 'Accuracy', p: 'We make reasonable efforts to keep information accurate and up to date, but we do not guarantee that it is complete or error-free.' },
        { h: 'External links', p: 'Links to third-party websites are provided for convenience. We are not responsible for their content or privacy practices.' },
        { h: 'Limitation of liability', p: 'To the extent permitted by law, Oasis Exchange is not liable for loss arising from use of, or reliance on, information on this website.' }
      ] },
      cookies: { title: 'Cookie Policy', intro: 'This policy explains how Oasis Exchange uses cookies and similar technologies on this website, and how you can control them.', sections: [
        { h: 'What are cookies?', p: 'Cookies are small text files stored on your device that help a website remember information about your visit.' },
        { h: 'Strictly necessary cookies', p: 'Required for the website to work, such as remembering your language choice (English or Arabic). These cannot be switched off.' },
        { h: 'Analytics cookies', p: 'Help us understand how visitors use the website so we can improve it. Used only with your consent.' },
        { h: 'Managing cookies', p: 'You can change your preferences at any time using the button below, or through your browser settings.' }
      ] }
    };
    const tab = this.state.tab;
    const raw = D[tab];
    const doc = { title: raw.title, intro: raw.intro, sections: raw.sections.map((s, i) => ({ ...s, n: String(i + 1).padStart(2, '0') })) };
    const tabs = [['terms', 'Terms & Conditions'], ['privacy', 'Privacy Policy'], ['disclaimer', 'Disclaimer'], ['cookies', 'Cookie Policy']]
      .map(([k, label]) => ({ label, on: k === tab, off: k !== tab, pick: () => this.setState({ tab: k }) }));
    return { doc, tabs, isCookies: tab === 'cookies' };
  }
});
