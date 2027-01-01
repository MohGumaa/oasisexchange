/* Announcement pop-up, shared by all eight designs. Edit the list here once.
   The first announcement whose dates include today is shown, once per visit,
   so keep messages with an end date above ones without.
     from, to  first and last day it shows (UAE time). Leave one out for no limit.
     art       large text for the picture area, or use img for a photo from assets/img (* becomes the colour)
     ar        Arabic text for the Arabic home page
     kind      'notice' (dates and a list of hours) or 'official' (Central Bank update).
               Each has its own layout in every design. Leave it out for the standard pop-up.
     draft     true = never shown to visitors, only through its ?notice= link. Delete it once the text is confirmed.
   To see one at any time, add ?notice=its-slug to a home page address. */
(function () {
  'use strict';
  const ANNOUNCEMENTS = [
    { slug: 'holiday-hours', kind: 'notice', draft: true, from: '2027-11-25', to: '2027-12-03',
      days: [['2', 'December'], ['3', 'December']],
      tag: 'Notice', title: 'Our hours change for National Day',
      text: 'All branches open for shorter hours on 2 and 3 December. Normal hours return on 4 December.',
      rows: [['Baniyas', '10:00 AM to 8:00 PM'], ['Al Ain', '10:00 AM to 8:00 PM'], ['Downtown Dubai', '12:00 PM to 9:00 PM']],
      cta: 'Find a branch', href: 'branches.html',
      ar: { days: [['2', 'ديسمبر'], ['3', 'ديسمبر']], tag: 'تنويه', title: 'تغيير ساعات العمل في عيد الاتحاد', text: 'تعمل جميع الفروع لساعات أقصر يومي 2 و3 ديسمبر، وتعود الساعات المعتادة يوم 4 ديسمبر.', rows: [['بني ياس', 'من 10:00 صباحاً إلى 8:00 مساءً'], ['العين', 'من 10:00 صباحاً إلى 8:00 مساءً'], ['وسط مدينة دبي', 'من 12:00 ظهراً إلى 9:00 مساءً']], cta: 'ابحث عن فرع' } },
    { slug: 'central-bank', kind: 'official', draft: true,
      tag: 'Central Bank of the UAE update', title: 'Keep your transfers and ID off WhatsApp',
      text: 'Under a Central Bank notice, exchange houses and banks can no longer handle these on WhatsApp or other chat apps:',
      points: [['ID and documents', 'Photos or copies of your papers.'], ['Transfers', 'Starting or confirming a payment.'], ['Passwords and codes', 'Including one-time codes.']],
      note: 'Visit a branch or call us instead.',
      facts: [['Issued by', 'Central Bank of the UAE'], ['Notice date', '17 April 2026'], ['Reference', 'CBUAE/MCS/2026/2058']],
      cta: 'Find a branch', href: 'branches.html',
      ar: { tag: 'تحديث من مصرف الإمارات المركزي', title: 'لا ترسل هويتك أو طلبات التحويل عبر واتساب', text: 'بموجب إشعار من المصرف المركزي، لم يعد بإمكان شركات الصرافة والبنوك التعامل مع ما يلي عبر واتساب أو تطبيقات المحادثة الأخرى:', points: [['الهوية والمستندات', 'صور أو نسخ من أوراقك.'], ['التحويلات', 'طلب عملية دفع أو تأكيدها.'], ['كلمات المرور والرموز', 'ومنها رموز التحقق لمرة واحدة.']], note: 'تفضل بزيارة أحد فروعنا أو اتصل بنا.', facts: [['الجهة', 'مصرف الإمارات المركزي'], ['تاريخ الإشعار', '17 أبريل 2026'], ['المرجع', '<bdi>CBUAE/MCS/2026/2058</bdi>']], cta: 'ابحث عن فرع' } },
    { slug: 'new-year', from: '2026-12-31', to: '2027-01-07', art: '2027',
      tag: 'Season’s greetings', title: 'Happy New Year from Oasis Exchange',
      text: 'Thank you for trusting us with your money in 2026. We wish you and your family health, happiness and success in 2027.',
      cta: 'See today’s rates', href: 'rates.html',
      ar: { tag: 'تهنئة', title: 'كل عام وأنتم بخير من الواحة للصرافة', text: 'شكراً لثقتكم بنا خلال عام 2026. نتمنى لكم ولعائلاتكم الصحة والسعادة والنجاح في عام 2027.', cta: 'أسعار اليوم' } },
    { slug: 'downtown-dubai', from: '2027-02-01', to: '2027-02-28', img: 'store-*',
      tag: 'Branch news', title: 'Visit us in Downtown Dubai',
      text: 'Send money abroad or exchange currency at our Downtown Dubai branch. Message us first if you need a large amount.',
      cta: 'Find the branch', href: 'branches.html',
      ar: { tag: 'أخبار الفروع', title: 'زورونا في وسط مدينة دبي', text: 'حوّل الأموال أو استبدل العملات في فرعنا بوسط مدينة دبي. راسلنا أولاً إذا كنت تحتاج إلى مبلغ كبير.', cta: 'موقع الفرع' } },
    { slug: 'id-rules', from: '2027-01-01', img: 'reception',
      tag: 'Rule update', title: 'Bring your original ID for every transfer',
      text: 'From [date], please have these three things ready at the counter.',
      points: [['Your original ID', 'Emirates ID or passport. We cannot accept a photo or a copy.'], ['An ID that is still valid', 'Check the expiry date before you visit.'], ['Their full details', 'Name as shown on their ID, phone number, and IBAN for a bank transfer.']],
      cta: 'Read the checklist', href: 'article.html?post=branch-checklist',
      ar: { tag: 'تحديث القواعد', title: 'أحضر هويتك الأصلية عند كل تحويل', text: 'ابتداءً من [التاريخ]، يرجى تجهيز ما يلي قبل زيارة الفرع.', points: [['هويتك الأصلية', 'الهوية الإماراتية أو جواز السفر. لا نقبل الصور أو النسخ.'], ['هوية سارية المفعول', 'تحقق من تاريخ الانتهاء قبل زيارتك.'], ['بيانات المستلم كاملة', 'الاسم كما في الهوية ورقم الهاتف، ورقم الآيبان للتحويل البنكي.']], cta: 'اقرأ القائمة' } }
  ];

  const { design, colour } = document.currentScript.dataset;
  const assets = new URL('../', document.currentScript.src).href;
  const asked = new URLSearchParams(location.search).get('notice');
  const today = new Date(Date.now() + 4 * 36e5).toISOString().slice(0, 10); // UAE is UTC+4 all year
  const preview = ANNOUNCEMENTS.find((a) => a.slug === asked);
  const found = preview || ANNOUNCEMENTS.find((a) => !a.draft && (!a.from || a.from <= today) && (!a.to || today <= a.to));
  if (!found) return;

  const key = 'oasis-notice-' + design + '-' + colour + '-' + found.slug;
  const seen = () => { try { return sessionStorage.getItem(key); } catch (_) { return null; } };
  const remember = () => { try { sessionStorage.setItem(key, '1'); } catch (_) {} };
  if (!preview && seen()) return;

  const arabic = document.documentElement.lang === 'ar';
  const a = arabic ? { ...found, ...found.ar } : found;
  // The version 2 phone design has only some of the pages. The rest are one folder up.
  const phone = /\/mobile\//.test(location.pathname) && !/^(index|rates|branches|contact)\.html/.test(a.href);

  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = assets + 'css/announce.css';

  const box = document.createElement('dialog');
  box.className = 'ann ann-' + design + (a.kind ? ' ann-' + a.kind : '');
  box.setAttribute('aria-labelledby', 'ann-title');
  box.tabIndex = -1;
  box.innerHTML =
    '<button type="button" class="ann-x" data-close aria-label="' + (arabic ? 'إغلاق' : 'Close') + '"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg></button>' +
    '<div class="ann-in">' +
      picture() +
      '<div class="ann-body"><p class="ann-tag">' + a.tag + '</p><h2 id="ann-title">' + a.title + '</h2><p class="ann-text">' + a.text + '</p>' +
      (a.points ? '<ol>' + a.points.map((p) => '<li><strong>' + p[0] + '</strong>' + p[1] + '</li>').join('') + '</ol>' : '') +
      (a.rows ? pairs('ann-rows', a.rows) : '') +
      (a.note ? '<p class="ann-note">' + a.note + '</p>' : '') +
      '<div class="ann-go"><a href="' + (phone ? '../' : '') + a.href + '">' + a.cta + '</a><button type="button" data-close>' + (arabic ? 'إغلاق' : 'Close') + '</button></div></div>' +
    '</div>';

  function pairs(name, list) {
    return '<dl class="' + name + '">' + list.map((p) => '<div><dt>' + p[0] + '</dt><dd>' + p[1] + '</dd></div>').join('') + '</dl>';
  }

  function picture() {
    if (a.kind === 'notice') return '<div class="ann-art ann-days" aria-hidden="true">' + a.days.map((d) => '<span><b>' + d[0] + '</b>' + d[1] + '</span>').join('') + '</div>';
    // A plain bank building, not the Central Bank's own logo
    if (a.kind === 'official') return '<div class="ann-art ann-source"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M4.500 18h15M4 10h16M12 3l9 5v2H3V8zM6 10v8M10 10v8M14 10v8M18 10v8"/></svg>' + pairs('ann-facts', a.facts) + '</div>';
    if (a.art) return '<div class="ann-art" aria-hidden="true"><svg viewBox="0 8 400 176" preserveAspectRatio="xMidYMid meet" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round">' + burst(44, 62, 34) + burst(316, 32, 18) + burst(354, 142, 36) + burst(84, 160, 20) + '<text x="200" y="97" text-anchor="middle" dominant-baseline="central">' + a.art + '</text></svg></div>';
    return '<div class="ann-art"><img alt="" src="' + assets + 'img/' + a.img.replace('*', colour) + '.jpg"></div>';
  }

  function burst(x, y, r) {
    let d = '';
    for (let i = 0; i < 12; i++) {
      const t = i * Math.PI / 6, c = Math.cos(t), s = Math.sin(t), far = i % 2 ? r * 0.72 : r;
      d += 'M' + (x + c * r * 0.36).toFixed(1) + ' ' + (y + s * r * 0.36).toFixed(1) + 'L' + (x + c * far).toFixed(1) + ' ' + (y + s * far).toFixed(1);
    }
    return '<path d="' + d + '"/>';
  }

  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('[data-close]')) box.close(); });
  box.addEventListener('close', () => box.remove());
  css.onload = () => setTimeout(() => { document.body.appendChild(box); box.showModal(); box.focus(); remember(); }, 500);
  document.head.appendChild(css);
})();
