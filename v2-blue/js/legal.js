Oasis.define('V2Legal', `
<div class="font-manrope text-ink bg-page min-h-screen">
<template data-part="V2Header" data-active="none"></template>

<section class="bg-deep text-white">
  <div class="max-w-[1280px] mx-auto my-0 p-[72px_32px_64px] flex flex-col gap-[20px]">
    <nav class="text-[14px] text-on-deep-muted" aria-label="Breadcrumb"><a class="text-on-deep-muted no-underline" href="index.html">Home</a> <span class="text-accent">/</span> Legal <span class="text-accent">/</span> <span class="text-white">{{doc.title}}</span></nav>
    <h1 class="m-0 font-fraunces font-normal text-[64px] tracking-[-0.03em]">{{doc.title}}</h1>
    <p class="m-0 text-[15px] text-on-deep-muted">Last updated: 31 Dec 2026 · Draft wording — to be reviewed by legal counsel before publishing.</p>
  </div>
</section>

<section class="max-w-[1280px] mx-auto my-0 p-[56px_32px_128px] flex flex-wrap gap-[56px] items-start">
  <nav class="flex-[1_1_260px] flex flex-col [border-top:1px_solid_#CED4DF]" aria-label="Legal documents">
    <template data-each="tabs" data-as="t">
      <template data-if="t.on">
        <button class="min-h-[60px] p-0 border-0 bg-transparent text-ink font-fraunces text-[22px] text-left cursor-pointer flex justify-between items-center" style="border-bottom: 1px solid #CED4DF" type="button" onClick="{{t.pick}}" aria-current="page">{{t.label}}<span class="w-[10px] h-[10px] rounded-[50%] bg-accent"></span></button>
      </template>
      <template data-if="t.off">
        <button class="min-h-[60px] p-0 border-0 bg-transparent text-muted font-fraunces text-[22px] text-left cursor-pointer" style="border-bottom: 1px solid #CED4DF" type="button" onClick="{{t.pick}}">{{t.label}}</button>
      </template>
    </template>
    <p class="m-[22px_0_0] text-[14px] leading-[1.6] text-muted">Questions? <a class="font-bold" href="mailto:info@oasisexchange.ae">info@oasisexchange.ae</a></p>
  </nav>
  <article class="flex-[999_1_620px] min-w-0 flex flex-col gap-[36px] max-w-[800px]">
    <p class="m-0 font-fraunces text-[26px] leading-[1.5] text-ink">{{doc.intro}}</p>
    <template data-each="doc.sections" data-as="s">
      <section class="flex flex-col gap-[10px] pt-[28px] [border-top:1px_solid_#CED4DF]">
        <span class="font-fraunces text-[16px] text-label">{{s.n}}</span>
        <h2 class="m-0 font-fraunces font-medium text-[28px]">{{s.h}}</h2>
        <p class="m-0 text-[17px] leading-[1.85] text-body">{{s.p}}</p>
      </section>
    </template>
    <template data-if="isCookies">
      <div class="bg-deep text-white rounded-[24px] p-[28px] flex flex-wrap gap-[16px] justify-between items-center">
        <span class="text-[15px] leading-[1.6] max-w-[440px]">Manage which optional cookies Oasis Exchange may use on this device.</span>
        <button class="min-h-[52px] p-[0_26px] rounded-[999px] border-0 bg-accent text-deep font-inherit font-extrabold cursor-pointer" type="button">Cookie preferences</button>
      </div>
    </template>
  </article>
</section>

<template data-part="V2Footer"></template>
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
        { h: 'Refusal and cancellation', p: 'We may refuse, delay or cancel a transaction where required by law, regulation or our internal compliance policies.' },
        { h: 'Complaints', p: 'Complaints can be raised at any branch, by phone, WhatsApp or email at complaints@oasisexchange.ae. We acknowledge within 2 business days and aim to respond within 6 business days on average.' },
        { h: 'Governing law', p: 'These terms are governed by the laws of the United Arab Emirates and the Emirate of Abu Dhabi.' }
      ] },
      privacy: { title: 'Privacy Policy', intro: 'This policy explains what personal data Oasis Exchange collects, why we collect it and how we keep it safe, in line with UAE data protection law.', sections: [
        { h: 'Data we collect', p: 'Identity details (name, ID or passport, nationality), contact details, transaction details, recipient details and, on this website, technical data such as device and browser information.' },
        { h: 'How we use it', p: 'To process your transactions, verify your identity, meet our legal and regulatory obligations, prevent fraud, respond to enquiries and improve our services.' },
        { h: 'Sharing', p: 'We share data only with correspondent partners needed to complete a transfer, regulators and authorities where legally required, and service providers bound by confidentiality.' },
        { h: 'Retention', p: 'We keep records for as long as required by UAE regulations and our compliance obligations, then delete or anonymise them securely.' },
        { h: 'Your rights', p: 'You may request access to, or correction of, your personal data. Contact info@oasisexchange.ae.' },
        { h: 'Security', p: 'We use technical and organisational safeguards — including encryption and access controls — to protect your data.' }
      ] },
      disclaimer: { title: 'Disclaimer', intro: 'The information on this website is provided for general guidance only. Please read this disclaimer before relying on any content.', sections: [
        { h: 'Indicative rates', p: 'Exchange rates on this website are indicative only and may change without notice. The final rate is confirmed at the branch at the time of the transaction.' },
        { h: 'No financial advice', p: 'Content on this website is for information only and does not constitute financial, legal or investment advice.' },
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
