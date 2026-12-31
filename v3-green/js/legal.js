Oasis.define('V3Legal', `
<div class="font-inter text-deep bg-page min-h-screen">
<template data-part="V3Header" data-active="none"></template>

<section class="max-w-[1280px] mx-auto my-0 p-[56px_32px_40px] flex flex-col gap-[12px]">
  <nav class="text-[14px] text-muted" aria-label="Breadcrumb"><a class="text-muted no-underline" href="index.html">Home</a> / Legal / <span class="text-deep">{{doc.title}}</span></nav>
  <h1 class="m-0 font-cormorantgaramond font-semibold text-[64px] tracking-[-0.01em]">{{doc.title}}</h1>
  <p class="m-0 text-[14px] text-muted">Last updated 31 Dec 2026 · Draft wording, to be reviewed by legal counsel before publishing.</p>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[0_32px_120px] flex flex-wrap gap-[48px] items-start">
  <nav class="flex-[1_1_240px] flex flex-col gap-[4px]" aria-label="Legal documents">
    <template data-each="tabs" data-as="t">
      <template data-if="t.on">
        <button class="min-h-[48px] p-[0_16px] rounded-[12px] border-0 bg-brand-soft text-brand font-inherit font-semibold text-[15px] text-left cursor-pointer" type="button" onClick="{{t.pick}}" aria-current="page">{{t.label}}</button>
      </template>
      <template data-if="t.off">
        <button class="min-h-[48px] p-[0_16px] rounded-[12px] border-0 bg-transparent text-body font-inherit font-medium text-[15px] text-left cursor-pointer" type="button" onClick="{{t.pick}}">{{t.label}}</button>
      </template>
    </template>
    <p class="m-[16px_16px_0] text-[14px] leading-[1.6] text-muted">Questions? <a class="font-semibold" href="mailto:info@oasisexchange.ae">info@oasisexchange.ae</a></p>
  </nav>
  <article class="flex-[999_1_620px] min-w-0 max-w-[780px] flex flex-col gap-[32px]">
    <p class="m-0 text-[20px] leading-[1.6] text-deep">{{doc.intro}}</p>
    <template data-each="doc.sections" data-as="s">
      <section class="grid [grid-template-columns:48px_1fr] gap-[16px] pt-[28px] [border-top:1px_solid_#E6DCC8]">
        <span class="font-intertight font-bold text-brand">{{s.n}}</span>
        <div class="flex flex-col gap-[8px]"><h2 class="m-0 font-intertight font-bold text-[22px] tracking-[-0.02em]">{{s.h}}</h2><p class="m-0 text-[16px] leading-[1.75] text-body">{{s.p}}</p></div>
      </section>
    </template>
    <template data-if="isCookies">
      <div class="rounded-[20px] bg-surface p-[24px] flex flex-wrap gap-[16px] justify-between items-center">
        <span class="text-[15px] max-w-[440px]">Manage which optional cookies Oasis Exchange may use on this device.</span>
        <button class="min-h-[48px] p-[0_20px] rounded-[12px] border-0 bg-deep text-white font-inherit font-semibold cursor-pointer" type="button">Cookie preferences</button>
      </div>
    </template>
  </article>
</section>

<template data-part="V3Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { tab: 'terms' }; }
  renderVals() {
    const D = {
      terms: { title: 'Terms & Conditions', intro: 'These terms govern your use of the Oasis Exchange website and the money transfer and foreign exchange services provided at our branches.', sections: [
        { h: 'About us', p: 'Oasis Exchange is an exchange house licensed and regulated by the Central Bank of the UAE (licence no. [LICENCE NO.]).' },
        { h: 'Eligibility and identification', p: 'You must present a valid Emirates ID or passport for every transaction. We may request additional information to meet regulatory and anti-money-laundering requirements.' },
        { h: 'Rates and fees', p: 'Rates displayed on this website are indicative. The applicable rate and any fees are confirmed on your receipt at the time of the transaction.' },
        { h: 'Transfers', p: 'You are responsible for providing accurate recipient details. Delivery times depend on the destination country, the payout partner and compliance checks.' },
        { h: 'Complaints', p: 'Complaints can be raised at any branch, by phone, WhatsApp or email at complaints@oasisexchange.ae. We acknowledge within 2 business days and aim to respond within 6 business days on average.' },
        { h: 'Governing law', p: 'These terms are governed by the laws of the United Arab Emirates.' }
      ] },
      privacy: { title: 'Privacy Policy', intro: 'This policy explains what personal data Oasis Exchange collects, why we collect it and how we keep it safe, in line with UAE data protection law.', sections: [
        { h: 'Data we collect', p: 'Identity details, contact details, transaction and recipient details and, on this website, technical data such as device and browser information.' },
        { h: 'How we use it', p: 'To process transactions, verify identity, meet legal and regulatory obligations, prevent fraud, respond to enquiries and improve our services.' },
        { h: 'Sharing', p: 'Only with correspondent partners needed to complete a transfer, regulators and authorities where legally required, and service providers bound by confidentiality.' },
        { h: 'Retention', p: 'We keep records for as long as UAE regulations require, then delete or anonymise them securely.' },
        { h: 'Your rights', p: 'You may request access to, or correction of, your personal data by contacting info@oasisexchange.ae.' }
      ] },
      disclaimer: { title: 'Disclaimer', intro: 'The information on this website is provided for general guidance only.', sections: [
        { h: 'Indicative rates', p: 'Exchange rates shown are indicative and may change without notice. The final rate is confirmed at the branch at the time of the transaction.' },
        { h: 'No financial advice', p: 'Content on this website is for information only and does not constitute financial, legal or investment advice.' },
        { h: 'Accuracy', p: 'We make reasonable efforts to keep information accurate, but we do not guarantee that it is complete or error-free.' },
        { h: 'External links', p: 'Links to third-party websites are provided for convenience; we are not responsible for their content.' }
      ] },
      cookies: { title: 'Cookie Policy', intro: 'How Oasis Exchange uses cookies on this website, and how you can control them.', sections: [
        { h: 'What are cookies?', p: 'Small text files stored on your device that help a website remember information about your visit.' },
        { h: 'Strictly necessary', p: 'Required for the website to work, such as remembering your language choice. These cannot be switched off.' },
        { h: 'Analytics', p: 'Help us understand how visitors use the website so we can improve it. Used only with your consent.' },
        { h: 'Managing cookies', p: 'Change your preferences at any time using the button below or your browser settings.' }
      ] }
    };
    const tab = this.state.tab;
    const raw = D[tab];
    const doc = { title: raw.title, intro: raw.intro, sections: raw.sections.map((s, i) => ({ ...s, n: String(i + 1).padStart(2, '0') })) };
    const tabs = [['terms', 'Terms & Conditions'], ['privacy', 'Privacy Policy'], ['disclaimer', 'Disclaimer'], ['cookies', 'Cookie Policy']].map(([k, label]) => ({ label, on: k === tab, off: k !== tab, pick: () => this.setState({ tab: k }) }));
    return { doc, tabs, isCookies: tab === 'cookies' };
  }
});
