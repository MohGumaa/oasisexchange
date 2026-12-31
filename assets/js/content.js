/* Sample content for the Services, News, Article and Careers pages.
   All eight designs read this file, so edit the text here once.
   Anything in [brackets] is waiting for details from Oasis. */
(function () {
  'use strict';
  const IMG = '../assets/img/';

  /* ---------- Services ---------- */
  const SERVICES = [
    { n: '01', roman: 'I', t: 'Cash pick-up transfers', d: 'The person you send to collects cash from an agent outlet near them. They do not need a bank account.', points: ['No bank account needed', 'Collected at agent outlets', 'Bring their full name and phone number'], cta: 'See transfer rates', href: 'rates.html', img: 'counter-*', icon: 'M3 7h18v10H3zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM6 12h.01M18 12h.01' },
    { n: '02', roman: 'II', t: 'Bank transfers', d: 'Send money straight to a bank account abroad, through our network of correspondent exchange houses.', points: ['Paid into their account', 'Suits regular or larger amounts', 'Bring the account number or IBAN'], cta: 'See transfer rates', href: 'rates.html', img: 'consult-*', icon: 'M3 21h18M4 10h16M12 3l9 5H3zM6 10v8M10 10v8M14 10v8M18 10v8' },
    { n: '03', roman: 'III', t: 'Currency exchange', d: 'Buy and sell most major currencies at any branch. We tell you the rate before you hand over any cash.', points: ['Cash buy and sell rates', 'Available at all three branches', 'Message us first for large amounts'], cta: 'See cash rates', href: 'rates.html', img: 'reception', icon: 'M4 8h15l-4-4M20 16H5l4 4' }
  ];
  /* Not on the current Oasis website. Keep only the ones Oasis is licensed to offer. */
  const MORE = [
    { t: 'Bill payments', d: 'Pay utility and phone bills in cash at the counter.', icon: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6' },
    { t: 'International mobile top-up', d: 'Add credit to a phone back home.', icon: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2' },
    { t: 'Salary payments', d: 'Pay staff wages through a branch.', icon: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M18 14.500a6 6 0 0 1 3 5.500' },
    { t: 'Business transfers', d: 'Pay suppliers and partners abroad.', icon: 'M4 8h16v12H4zM9 8V5h6v3M4 13h16' },
    { t: 'Prepaid travel card', d: 'Load a card before you travel.', icon: 'M3 6h18v12H3zM3 10h18M7 15h4' }
  ];
  const PLACES = [['in', 'India'], ['pk', 'Pakistan'], ['eg', 'Egypt'], ['lk', 'Sri Lanka'], ['ye', 'Yemen'], ['sa', 'Saudi Arabia'], ['om', 'Oman'], ['qa', 'Qatar'], ['kw', 'Kuwait'], ['bh', 'Bahrain'], ['ma', 'Morocco'], ['th', 'Thailand']]
    .map(([cc, name]) => ({ name, flag: '../assets/flags/' + cc + '.svg' }));
  const STEPS = [
    { n: '1', t: 'Check the rate', d: 'Look at today’s rates here, or ask a branch on WhatsApp.' },
    { n: '2', t: 'Bring your ID', d: 'A valid Emirates ID or passport, and the details of the person receiving the money.' },
    { n: '3', t: 'Keep your receipt', d: 'It has the reference number you need to follow or collect the transfer.' }
  ];

  /* ---------- News. date is UAE time ---------- */
  const POSTS = [
    { slug: 'best-rate-india', cat: 'Guides', date: '2026-12-28T10:00', read: 5, img: 'counter-*', title: 'How to get the best rate when sending money to India', ex: 'Timing, transfer method and what to compare before your next transfer.',
      intro: 'Many people in the UAE send money home every month. A small difference in the rate adds up over a year, so it helps to know what to look for before you hand over your cash.',
      quote: 'The best rate is the one that puts the most money in your family’s hands.',
      body: [
        { h: 'Compare the full cost', p: 'The rate is only half the story. Ask how much the other person will receive in rupees after all fees. That one figure is the fairest way to compare.' },
        { h: 'Pick the right method', p: 'Both methods get the money there. Choose the one that suits the person receiving it.', list: ['Bank transfer: paid into their account, good for regular or larger amounts.', 'Cash pick-up: collected at an agent outlet, good when they have no bank account.'] },
        { h: 'Watch the timing', p: 'Rates move during the day. If your transfer is not urgent, check the rate for a few days before you choose.' },
        { h: 'Have your documents ready', p: 'Bring a valid Emirates ID or passport, and the other person’s full name, phone number and bank details.' }] },
    { slug: 'branch-checklist', cat: 'Tips', date: '2026-12-21T09:30', read: 3, img: 'reception', title: 'What to bring to the branch', ex: 'Your ID, their details and the questions to ask at the counter.',
      intro: 'A transfer is quick when you have everything with you. Use this short list before you leave home.',
      quote: 'Five minutes of preparation can save a second trip.',
      body: [
        { h: 'Your ID', p: 'Bring the original, not a photo. It must be valid on the day you visit.', list: ['Emirates ID', 'Passport, if you do not have an Emirates ID'] },
        { h: 'Their details', p: 'Write these down exactly as they appear on their ID. A spelling mistake can delay the payment.', list: ['Full name', 'Phone number', 'Account number or IBAN for a bank transfer'] },
        { h: 'Questions to ask', p: 'Ask for the rate, the fee, and the amount they will receive. Then check all three on your receipt.' }] },
    { slug: 'cash-or-bank', cat: 'Guides', date: '2026-12-14T11:15', read: 4, img: 'consult-*', title: 'Cash pick-up or bank transfer?', ex: 'How the two compare, and which one suits your family.',
      intro: 'Both send money abroad safely. The right one depends on who is receiving it and what they need.',
      quote: 'Ask the person receiving the money which one is easier for them.',
      body: [
        { h: 'When cash pick-up works best', p: 'Choose it when the person has no bank account, or lives closer to an agent outlet than to a bank. They need their ID and the reference number from your receipt.' },
        { h: 'When a bank transfer works best', p: 'Choose it for rent, school fees and other regular payments. Nobody has to travel or carry cash.' },
        { h: 'Check before you pay', p: 'Fees and timing differ by country and by bank. Ask at the counter for both before you decide.' }] },
    { slug: 'avoid-scams', cat: 'Safety', date: '2026-12-07T14:00', read: 6, img: 'kiosks', title: 'Five scams to watch for when sending money', ex: 'How to spot fraud and protect yourself and your family.',
      intro: 'Fraudsters rely on hurry and fear. If a request feels rushed, stop and check it first.',
      quote: 'If someone tells you to keep a transfer secret, do not send it.',
      body: [
        { h: 'Five common scams', p: 'These are the ones to know:', list: ['A caller says they are from your bank or the police and need money now.', 'You win a prize you never entered, and must pay a fee to claim it.', 'A job offer asks you to pay before you start.', 'A relative writes from a new number and needs urgent help.', 'Someone asks you to send money for them, in your name.'] },
        { h: 'What to do', p: 'Call the person back on a number you already have. Never share a one-time code, PIN or card number.' },
        { h: 'If you have already paid', p: 'Tell the branch at once and bring your receipt. Report it to the police as well.' }] },
    { slug: 'buy-and-sell-rates', cat: 'Guides', date: '2026-11-30T10:45', read: 4, img: 'atrium', title: 'Buy and sell rates explained', ex: 'Why there are two rates, and how to read our rates table.',
      intro: 'Every exchange house shows two cash rates. Once you know which is yours, the table is easy to read.',
      quote: 'Read the rates from the exchange house’s side, not yours.',
      body: [
        { h: 'Buy', p: 'This is the rate we use when we buy foreign cash from you. Look here if you are back from a trip with notes to change.' },
        { h: 'Sell', p: 'This is the rate we use when we sell foreign cash to you. Look here if you are about to travel.' },
        { h: 'Transfer', p: 'This is the rate for sending money abroad. It is usually different from the cash rates.' }] },
    { slug: 'travel-money', cat: 'Tips', date: '2026-11-23T12:00', read: 5, img: 'floor', title: 'Travelling soon? How to buy your currency', ex: 'When to exchange and how much cash to carry.',
      intro: 'A little planning means you land with the right money in your pocket.',
      quote: 'Carry enough cash for the first day, and keep it in two places.',
      body: [
        { h: 'Do not leave it to the airport', p: 'Compare rates in the days before you fly, and call the branch if you need a large amount or a less common currency.' },
        { h: 'Ask for small notes', p: 'Taxis and small shops often cannot change large notes.' },
        { h: 'Know the limits', p: 'Many countries ask you to declare cash above a set amount. Check the rules for the UAE and for the country you are visiting.' }] },
    { slug: 'downtown-dubai', cat: 'News', date: '2026-11-16T09:00', read: 2, img: 'store-*', title: 'Visit us in Downtown Dubai', ex: 'Transfers and currency exchange at our Downtown Dubai branch.',
      intro: 'Our Downtown Dubai branch offers money transfers and currency exchange, like our branches in Baniyas and Al Ain.',
      quote: '[Quote from the branch manager]',
      body: [
        { h: 'Where to find us', p: '[Building, street], Downtown Dubai. See the branches page for directions and opening hours.' },
        { h: 'Before you visit', p: 'Message us on WhatsApp for today’s rate, and bring your Emirates ID or passport.' }] }
  ];

  /* ---------- Careers. Sample vacancies ---------- */
  const JOBS = [
    { t: 'Teller', team: 'Branch', place: 'Baniyas, Abu Dhabi', city: 'Abu Dhabi', type: 'Full time', posted: '2026-12-20', closes: '2027-01-31', d: 'Serve customers at the counter, handle cash and record every transaction correctly.', need: ['Experience handling cash', 'Good English; Arabic, Hindi or Urdu is a plus', 'Careful with numbers'] },
    { t: 'Remittance officer', team: 'Branch', place: 'Al Ain', city: 'Al Ain', type: 'Full time', posted: '2026-12-18', closes: '2027-01-31', d: 'Help customers send money abroad, check their documents and follow up on transfers.', need: ['Experience in an exchange house or bank', 'Knows ID and customer checks', 'Clear and patient with customers'] },
    { t: 'Customer service officer', team: 'Branch', place: 'Downtown Dubai', city: 'Dubai', type: 'Full time', posted: '2026-12-15', closes: '2027-01-24', d: 'Welcome customers, answer questions by phone and WhatsApp, and look after complaints.', need: ['Customer service experience', 'Good spoken and written English', 'Happy to work shifts and weekends'] },
    { t: 'Compliance officer', team: 'Head office', place: 'Abu Dhabi', city: 'Abu Dhabi', type: 'Full time', posted: '2026-12-10', closes: '2027-01-17', d: 'Review transactions, keep our records in order and train branch staff on the rules.', need: ['Experience in anti-money-laundering work', 'Knows the UAE rules for exchange houses', 'A relevant certificate is a plus'] }
  ];
  const WHY = [
    { n: '01', t: 'Learn on the job', d: 'New staff work beside experienced colleagues until they are ready to serve on their own.' },
    { n: '02', t: 'Work that helps', d: 'You help people support their families. Many of them you will see every month.' },
    { n: '03', t: 'Room to grow', d: 'Start at the counter and move towards treasury, compliance or running a branch.' }
  ];

  /* ---------- Helpers ---------- */
  const day = (iso) => new Date(iso.slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' });
  const clock = (iso) => { const h = +iso.slice(11, 13); return ((h + 11) % 12 + 1) + ':' + iso.slice(14, 16) + (h < 12 ? ' AM' : ' PM'); };
  const pic = (name, colour) => IMG + name.replace('*', colour) + '.jpg';
  const post = (p, colour) => ({ ...p, img: pic(p.img, colour), date: day(p.date), time: clock(p.date), read: p.read + ' min read', href: 'article.html?post=' + p.slug });
  const chips = (all, now, set) => all.map((label) => ({ label, on: label === now, off: label !== now, pick: () => set(label) }));

  /* ---------- Page logic, shared by every design ---------- */
  const C = Oasis.Component;
  Oasis.pages = {
    Services: (colour) => class extends C {
      renderVals() { return { services: SERVICES.map((s) => ({ ...s, img: pic(s.img, colour) })), more: MORE, places: PLACES, steps: STEPS }; }
    },
    News: (colour) => class extends C {
      constructor(p) { super(p); this.state = { cat: 'All' }; }
      renderVals() {
        const cat = this.state.cat, all = POSTS.map((p) => post(p, colour)).filter((p) => cat === 'All' || p.cat === cat);
        return { cats: chips(['All', 'News', 'Guides', 'Tips', 'Safety'], cat, (c) => this.setState({ cat: c })), lead: all[0], posts: all.slice(1), hasMore: all.length > 1 };
      }
    },
    Article: (colour) => class extends C {
      renderVals() {
        const slug = new URLSearchParams(location.search).get('post');
        const now = POSTS.find((p) => p.slug === slug) || POSTS[0];
        const body = now.body.map((s, i) => ({ ...s, id: 's' + (i + 1), link: '#s' + (i + 1) }));
        return { post: post(now, colour), body, related: POSTS.filter((p) => p !== now).slice(0, 3).map((p) => post(p, colour)), share: 'https://wa.me/?text=' + encodeURIComponent(now.title) };
      }
      componentDidMount() { document.title = 'Oasis Exchange | ' + this.renderVals().post.title; }
    },
    Careers: () => class extends C {
      constructor(p) { super(p); this.state = { city: 'All', sent: false }; }
      apply(title) {
        this.setState({ sent: false });
        const role = document.getElementById('job-role');
        role.value = title;
        document.getElementById('apply').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        document.getElementById('job-name').focus({ preventScroll: true });
      }
      renderVals() {
        const s = this.state, jobs = JOBS.filter((j) => s.city === 'All' || j.city === s.city);
        return {
          why: WHY, roles: JOBS.map((j) => j.t), total: JOBS.length,
          cities: chips(['All', 'Abu Dhabi', 'Al Ain', 'Dubai'], s.city, (c) => this.setState({ city: c })),
          jobs: jobs.map((j) => ({ ...j, posted: day(j.posted), closes: day(j.closes), apply: () => this.apply(j.t) })),
          sent: s.sent, form: !s.sent,
          submit: (e) => { e.preventDefault(); this.setState({ sent: true }); },
          again: () => this.setState({ sent: false })
        };
      }
    }
  };
})();
