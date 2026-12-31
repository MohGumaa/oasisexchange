Oasis.define('V4Legal', `
<div class="[container-type:inline-size] font-body text-ink bg-white text-[17px] leading-[1.55]">
<template data-part="V4Header"></template>
<section class="max-w-[1200px] mx-auto my-0 box-border pl-[24px] pr-[24px] pt-[64px] pb-[104px] flex flex-col gap-[32px]">
  <div class="[align-self:flex-start] max-w-[100%] box-border flex flex-wrap gap-[4px] p-[4px] rounded-[12px] bg-brand-soft" role="group" aria-label="Choose a document"><template data-if="d.terms"><button class="flex-[1_1_auto] min-h-[44px] p-[0_11px] border-0 rounded-[8px] font-inherit text-[15px] font-semibold cursor-pointer whitespace-nowrap bg-white text-deep [box-shadow:0_1px_3px_rgba(16,42,24,0.18)]" type="button" aria-pressed="true" onClick="{{d.pterms}}">Terms</button></template><template data-if="d.nterms"><button class="flex-[1_1_auto] min-h-[44px] p-[0_11px] border-0 rounded-[8px] font-inherit text-[15px] font-semibold cursor-pointer whitespace-nowrap bg-transparent text-body" type="button" aria-pressed="false" onClick="{{d.pterms}}">Terms</button></template><template data-if="d.privacy"><button class="flex-[1_1_auto] min-h-[44px] p-[0_11px] border-0 rounded-[8px] font-inherit text-[15px] font-semibold cursor-pointer whitespace-nowrap bg-white text-deep [box-shadow:0_1px_3px_rgba(16,42,24,0.18)]" type="button" aria-pressed="true" onClick="{{d.pprivacy}}">Privacy</button></template><template data-if="d.nprivacy"><button class="flex-[1_1_auto] min-h-[44px] p-[0_11px] border-0 rounded-[8px] font-inherit text-[15px] font-semibold cursor-pointer whitespace-nowrap bg-transparent text-body" type="button" aria-pressed="false" onClick="{{d.pprivacy}}">Privacy</button></template><template data-if="d.disclaimer"><button class="flex-[1_1_auto] min-h-[44px] p-[0_11px] border-0 rounded-[8px] font-inherit text-[15px] font-semibold cursor-pointer whitespace-nowrap bg-white text-deep [box-shadow:0_1px_3px_rgba(16,42,24,0.18)]" type="button" aria-pressed="true" onClick="{{d.pdisclaimer}}">Disclaimer</button></template><template data-if="d.ndisclaimer"><button class="flex-[1_1_auto] min-h-[44px] p-[0_11px] border-0 rounded-[8px] font-inherit text-[15px] font-semibold cursor-pointer whitespace-nowrap bg-transparent text-body" type="button" aria-pressed="false" onClick="{{d.pdisclaimer}}">Disclaimer</button></template><template data-if="d.cookies"><button class="flex-[1_1_auto] min-h-[44px] p-[0_11px] border-0 rounded-[8px] font-inherit text-[15px] font-semibold cursor-pointer whitespace-nowrap bg-white text-deep [box-shadow:0_1px_3px_rgba(16,42,24,0.18)]" type="button" aria-pressed="true" onClick="{{d.pcookies}}">Cookies</button></template><template data-if="d.ncookies"><button class="flex-[1_1_auto] min-h-[44px] p-[0_11px] border-0 rounded-[8px] font-inherit text-[15px] font-semibold cursor-pointer whitespace-nowrap bg-transparent text-body" type="button" aria-pressed="false" onClick="{{d.pcookies}}">Cookies</button></template></div>
  <h1 class="font-display m-0 font-semibold [font-size:clamp(38px,_5cqi,_60px)] leading-[1.06] tracking-[-0.03em] text-balance">{{doc.title}}</h1>
  <p class="m-0 p-[14px_18px] rounded-[12px] bg-[#FFF4D6] max-w-[720px] box-border">Draft wording. A lawyer needs to approve it before the site goes live. Last updated: 31 Dec 2026</p>
  <p class="m-0 text-[20px] max-w-[720px]">{{doc.intro}}</p>
  <div class="max-w-[720px] flex flex-col gap-[28px]"><template data-each="doc.sections" data-as="s"><section><h2 class="font-display m-[0_0_6px] font-semibold text-[23px]">{{s.h}}</h2><p class="m-0 text-body">{{s.p}}</p></section></template></div>
  <template data-if="d.cookies"><button class="min-h-[52px] box-border p-[0_20px] rounded-[14px] bg-brand text-white [border:1px_solid_#07773C] font-inherit font-semibold text-[16px] no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer [align-self:flex-start]" type="button">Cookie preferences</button></template>
</section>
<template data-part="V4Footer"></template>
</div>
`, class Component extends Oasis.Component {
  constructor(p) { super(p); this.state = { tab: 'terms' }; }
  renderVals() {
    const D = {
      terms: { title: 'Terms', intro: 'These terms govern your use of the Oasis Exchange website and the money transfer and foreign exchange services provided at our branches.', sections: [
        { h: 'About us', p: 'Oasis Exchange is an exchange house licensed and regulated by the Central Bank of the UAE (licence no. [LICENCE NO.]).' },
        { h: 'Eligibility and identification', p: 'You must present a valid Emirates ID or passport for every transaction. We may request additional information to meet regulatory and anti-money-laundering requirements.' },
        { h: 'Rates and fees', p: 'Rates displayed on this website are indicative. The applicable rate and any fees are confirmed on your receipt at the time of the transaction.' },
        { h: 'Transfers', p: 'You are responsible for providing accurate recipient details. Delivery times depend on the destination country, the payout partner and compliance checks.' },
        { h: 'Complaints', p: 'Complaints can be raised at any branch, by phone, WhatsApp or email at complaints@oasisexchange.ae. We acknowledge within 2 business days and aim to respond within 6 business days on average.' },
        { h: 'Governing law', p: 'These terms are governed by the laws of the United Arab Emirates.' }
      ] },
      privacy: { title: 'Privacy', intro: 'This policy explains what personal data Oasis Exchange collects, why we collect it and how we keep it safe, in line with UAE data protection law.', sections: [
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
      cookies: { title: 'Cookies', intro: 'How Oasis Exchange uses cookies on this website, and how you can control them.', sections: [
        { h: 'What are cookies?', p: 'Small text files stored on your device that help a website remember information about your visit.' },
        { h: 'Strictly necessary', p: 'Required for the website to work, such as remembering your language choice. These cannot be switched off.' },
        { h: 'Analytics', p: 'Help us understand how visitors use the website so we can improve it. Used only with your consent.' },
        { h: 'Managing cookies', p: 'Change your preferences at any time using the button below or your browser settings.' }
      ] }
    };
    const d = {};
    Object.keys(D).forEach((k) => { d[k] = this.state.tab === k; d['n' + k] = this.state.tab !== k; d['p' + k] = () => this.setState({ tab: k }); });
    return { doc: D[this.state.tab], d };
  }
});
