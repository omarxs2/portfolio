// One template, two languages. t(english, hebrew) picks the text for the page being built.
export const SITE = 'https://omar.itekx.co';

export function page(lang) {
  const he = lang === 'he';
  const t = (en, hb) => (he ? hb : en);
  const root = he ? '../' : '';
  const ltr = (s) => `<bdi dir="ltr">${s}</bdi>`;
  const out = '<svg class="out" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
  const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}${out}</a>`;
  const img = (name, w, h, alt, lazy = true) =>
    `<img src="${root}img/${name}" width="${w}" height="${h}" alt="${alt}"${lazy ? ' loading="lazy"' : ''}>`;
  const phone = (name, alt, cls = '', lazy = true) => `<div class="phone ${cls}">${img(name, 640, 1422, alt, lazy)}</div>`;
  const stat = (n, label) => `<li><b>${ltr(n)}</b><span>${label}</span></li>`;

  const part = (icon, h, p, tech) => `<li><svg viewBox="0 0 48 48" aria-hidden="true">${icon}</svg><b>${h}</b><span>${p}</span><small>${ltr(tech)}</small></li>`;

  const name = t('Omar Suleiman', 'עומר סלימאן');
  const role = t('Full-stack and AI product engineer', 'מפתח Full-Stack ומוצרי AI');
  const desc = t(
    'Four products and six years of work, shown in pictures: a delivery marketplace, AI in production, a safety inspection app and a QR attendance system.',
    'ארבעה מוצרים ושש שנות עבודה, בתמונות: אפליקציית משלוחים, AI בסביבת ייצור, אפליקציה לממוני בטיחות ומערכת נוכחות בסריקת QR.'
  );

  // ---------- 20-second tour ----------
  const tour = [
    { id: 'saree3', tab: 'Saree3', html: `
      <div class="say"><h2>${t('One delivery app for a whole town’s shops', 'אפליקציית משלוחים אחת לעסקים של יישוב שלם')}</h2>
      <p class="big">${ltr('60+')}<small>${t('local stores live', 'עסקים מקומיים פעילים')}</small></p></div>
      <div class="pair">${phone('saree3-tracking.webp', '', 'back', false)}${phone('saree3-home.webp', t('Saree3 home screen', 'מסך הבית של Saree3'), '', false)}</div>` },
    { id: 'ai', tab: 'AI', html: `
      <div class="say"><h2>${t('A messy message becomes a clean menu', 'הודעה מבולגנת הופכת לתפריט מסודר')}</h2>
      <p class="big">2<small>${t('business systems run AI I built', 'מערכות עסקיות עובדות עם AI שפיתחתי')}</small></p></div>
      <div class="chat">${bubble(t)}${draft(t)}</div>` },
    { id: 'safety', tab: t('Safety Officer', 'ממונה בטיחות'), html: `
      <div class="say"><h2>${t('The report is ready before you leave the site', 'הדו״ח מוכן עוד לפני שיוצאים מהאתר')}</h2>
      <p class="big">${ltr(t('1–2 h', '1–2'))}<small>${t('of desk writing saved per workplace', 'שעות כתיבה במשרד נחסכות בכל אתר')}</small></p></div>
      <div class="pair">${img('safety-report.webp', 794, 1123, t('Inspection report', 'דו״ח ביקורת'), false).replace('<img', '<img class="paper"')}<div class="phone">${img('safety-markup.webp', 390, 844, t('Marking a hazard on a photo', 'סימון ליקוי על תמונה'), false)}</div></div>` },
    { id: 'fajr', tab: t('Rijal al-Fajr', 'ריג׳אל אל-פג׳ר'), html: `
      <div class="say"><h2>${t('From first commit to opening day in four days', 'מהקומיט הראשון ליום הפתיחה בארבעה ימים')}</h2>
      <p class="big">21<small>${t('days of attendance by QR card', 'ימי נוכחות בסריקת כרטיס QR')}</small></p></div>` },
    { id: 'career', tab: t('Career', 'קריירה'), html: `
      <div class="say"><h2>${t('Three companies and an honours degree', 'שלוש חברות ותואר בהצטיינות')}</h2>
      <p class="big">6<small>${t('years of building for the web and mobile', 'שנות פיתוח לווב ולמובייל')}</small></p></div>
      <ol class="mini">${[
        [t('Istanbul Bilgi University', 'אוניברסיטת בילגי'), 0, 37, '#141d42'],
        ['Tektik', 37, 24, '#2b59e8'],
        ['MedexSepeti', 61, 23, '#c43a00'],
        ['Koh Global', 84, 16, '#16181d'],
      ].map(([n, s, w, c]) => `<li style="--s:${s}%;--w:${w}%;--c:${c}"><span>${n}</span><i></i></li>`).join('')}</ol>` },
  ];

  // ---------- one order, four screens ----------
  const steps = [
    { h: t('The customer orders', 'הלקוח מזמין'), arrow: t('order', 'הזמנה'), d: `
      <div class="dev">
        <b class="bar">${t('Your cart', 'הסל שלך')}</b>
        <p>${t('Falafel wrap ×2', 'פלאפל בלאפה ×2')}<b>${ltr('₪24')}</b></p><p>${t('Cola', 'קולה')}<b>${ltr('₪6')}</b></p><p>${t('Delivery', 'משלוח')}<b>${ltr('₪10')}</b></p>
        <em>${t('Place order', 'לביצוע הזמנה')} · ${ltr('₪40')}</em></div>` },
    { h: t('The shop’s till rings and prints', 'הקופה בחנות מצלצלת ומדפיסה'), arrow: t('ready', 'מוכן'), d: `
      <div class="till"><div class="dev wide"><b class="bar">${t('New order', 'הזמנה חדשה')} ${ltr('#1042')}</b><p>${t('Accepted, preparing', 'התקבלה, בהכנה')}<b class="ok">✓</b></p></div>
        <div class="slip"><b>Saree3</b><span>${ltr('#1042')}</span><i></i><i></i><i></i><b>${ltr('₪40')}</b></div></div>` },
    { h: t('A driver picks it up', 'שליח אוסף'), arrow: t('GPS', 'מיקום חי'), d: `
      <div class="dev">
        <b class="bar">${t('New delivery', 'משלוח חדש')}</b>
        <p class="stop">${t('Pick up: the shop', 'איסוף: החנות')}</p><p class="stop b">${t('Drop off: customer', 'מסירה: הלקוח')}</p>
        <em>${t('Picked up', 'נאסף')}</em></div>` },
    { h: t('The customer follows the map', 'הלקוח עוקב על המפה'), d: `
      <div class="dev map"><svg viewBox="0 0 200 130" aria-hidden="true"><path d="M0 34h200M0 92h200M52 0v130M128 0v130" stroke="#fff" stroke-width="9"/><path class="route" d="M20 92h108V34h44" fill="none" stroke="#ff5c00" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/><circle cx="172" cy="34" r="10" fill="#12161c"/><circle cx="172" cy="34" r="4" fill="#fff"/><g class="rider"><circle r="11" fill="#ff5c00" stroke="#fff" stroke-width="3"/></g></svg>
        <p>${t('On the way', 'בדרך אליך')}<b>${t('5 min', '5 דק׳')}</b></p></div>` },
  ];

  // ---------- AI pipelines ----------
  const flow = (nodes) => `<ol class="pipe">${nodes.map(([cls, h, p]) => `<li class="${cls}"><b>${h}</b><span>${p}</span></li>`).join('')}</ol>`;

  // ---------- career ----------
  const now = 2026.95, from = 2016, span = 11;
  const pos = (a, b) => `--s:${((a - from) / span * 100).toFixed(2)}%;--w:${((b - a) / span * 100).toFixed(2)}%`;
  const rows = [
    [t('Studies', 'לימודים'), [[t('B.Sc. Computer Engineering', `${ltr('B.Sc.')} הנדסת מחשבים`), t('Istanbul Bilgi University', 'אוניברסיטת בילגי, איסטנבול'), 2016.7, 2020.5, '#141d42', '2016–2020']]],
    [t('Companies', 'חברות'), [
      ['Tektik', t('Full-stack developer', 'מפתח Full-Stack'), 2020.5, 2022.98, '#2b59e8', '2020–2022'],
      ['MedexSepeti', t('Frontend developer, remote', 'מפתח Frontend, מרחוק'), 2023, 2025.4, '#2b59e8', '2023–2025'],
      ['Koh Global', t('Frontend developer, leads the frontend', 'מפתח Frontend, מוביל את ה-Frontend'), 2025.4, now, '#2b59e8', t('2025–now', '2025–היום')]]],
    [t('My products', 'המוצרים שלי'), [
      [t('Safety Officer', 'ממונה בטיחות'), t('Owner', 'בעלים'), 2022.76, now, '#ffc400', t('2022–now', '2022–היום')],
      ['Saree3', t('Product owner, lead engineer', 'מנהל מוצר ומפתח ראשי'), 2026.67, now, '#ff5c00', '2026'],
      [t('Rijal al-Fajr', 'ריג׳אל אל-פג׳ר'), t('Volunteer', 'בהתנדבות'), 2026.9, now, '#5b6fc4', '2026']]],
  ];
  const S = ['Saree3', 'o'], O = [t('Safety Officer', 'ממונה בטיחות'), 'y'], R = [t('Rijal al-Fajr', 'ריג׳אל אל-פג׳ר'), 'n'],
    K = ['Koh Global', 'b'], M = ['MedexSepeti', 'b'], T = ['Tektik', 'b'];
  const skills = [
    ['React', [S, O, R, K, M, T]],
    ['TypeScript', [S, O, R, K, M]],
    ['React Native + Expo', [S, O]],
    ['Next.js', [M]],
    ['Node.js (NestJS, Express)', [S, O, R, K, T]],
    ['PostgreSQL, MySQL', [S, O, R, K, T]],
    [t('AI: Claude and OpenAI APIs', 'AI: Claude ו-OpenAI API'), [S, K]],
    [t('Real time (Socket.IO)', 'זמן אמת (Socket.IO)'), [S]],
    [t('Cloud, Docker, CI', 'ענן, Docker, CI'), [S, O, R, T]],
    [t('Right-to-left, multilingual', 'ממשקי RTL ורב-לשוניים'), [S, O, R]],
  ];
  const more = (items) => `<details><summary><span>${t('Read the full story', 'לסיפור המלא')}</span></summary><ul>${items.map(([b, p]) => `<li><b>${b}</b> ${p}</li>`).join('')}</ul></details>`;
  const url = SITE + (he ? '/he/' : '/');

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${he ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<title>${name} | ${role}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}/">
<link rel="alternate" hreflang="he" href="${SITE}/he/">
<link rel="alternate" hreflang="x-default" href="${SITE}/">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${he ? 'he_IL' : 'en_US'}">
<meta property="og:title" content="${name} | ${role}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${SITE}/img/share${he ? '-he' : ''}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#141416" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${he ? 'Rubik:wght@400;500;700;800' : 'Alexandria:wght@400;500;700;800'}&display=swap">
<link rel="stylesheet" href="${root}assets/style.css">
</head>
<body>
<a class="skip" href="#main">${t('Skip to content', 'דילוג לתוכן')}</a>
<header class="nav"><b>${name}</b>
  <nav aria-label="${t('Main', 'ראשי')}"><a href="#saree3">${t('Projects', 'פרויקטים')}</a><a href="#ai">AI</a><a href="#career">${t('Career', 'קריירה')}</a><a href="#skills">${t('Skills', 'כישורים')}</a><a href="#contact">${t('Contact', 'יצירת קשר')}</a></nav>
  <a class="lang" href="${he ? '../' : 'he/'}" lang="${he ? 'en' : 'he'}" hreflang="${he ? 'en' : 'he'}">${he ? 'English' : 'עברית'}</a>
</header>

<main id="main">
<section class="hero">
  <div class="who">
    <h1>${t('I build products people use every day.', 'אני בונה מוצרים שאנשים משתמשים בהם כל יום.')}</h1>
    <p>${t('Full-stack and AI product engineer in the Galilee, Israel.', 'מפתח Full-Stack ומוצרי AI מהגליל.')}</p>
    <ul class="facts">
      ${stat('6', t('years of experience', 'שנות ניסיון'))}
      ${stat('3', t('products in daily use', 'מוצרים בשימוש יומיומי'))}
      ${stat('2', t('systems with AI I built', 'מערכות עם AI שפיתחתי'))}
      ${stat('4', t('languages', 'שפות'))}
    </ul>
    <p class="go"><a href="mailto:omar.soliman306@gmail.com">${t('Write to me', 'כתבו לי')}</a>${link('https://www.linkedin.com/in/omarxs', 'LinkedIn')}${link('https://github.com/omarxs2', 'GitHub')}</p>
  </div>
  <div class="tour" aria-label="${t('My work in 20 seconds', 'העבודה שלי ב-20 שניות')}" role="region">
    <div class="tabs">${tour.map((s, i) => `<button type="button" data-i="${i}"${i ? '' : ' aria-current="true"'}><i></i>${s.tab}</button>`).join('')}</div>
    ${tour.map((s, i) => `<article class="slide ${s.id}${i ? '' : ' on'}">${s.html}</article>`).join('\n    ')}
    <p class="ctl"><button type="button" class="play" data-pause="${t('Pause', 'השהיה')}" data-play="${t('Play the tour', 'הפעלת הסיור')}">${t('Pause', 'השהיה')}</button><a class="see" href="#saree3">${t('See this project', 'לפרויקט הזה')}</a></p>
  </div>
</section>

<section class="band sa" id="saree3">
  <div class="in split">
    <div>
      <img class="logo" src="${root}img/saree3-logo.svg" alt="Saree3" width="523" height="108">
      <h2>${t('Every order in town, from the cart to the door', 'כל הזמנה ביישוב, מהסל ועד הדלת')}</h2>
      <p class="lead">${t('Food and market delivery in Bu’eine-Nujeidat. I own the product and lead the engineering.', 'משלוחי אוכל וקניות בבועיינה-נוג׳ידאת. אני מנהל את המוצר ומוביל את הפיתוח.')}</p>
      <ul class="stats">
        ${stat('60+', t('stores', 'עסקים'))}
        ${stat('~5,000', t('products', 'מוצרים'))}
        ${stat('~2,000', t('customer accounts', 'חשבונות לקוחות'))}
        ${stat('3', t('languages: Arabic, Hebrew, English', 'שפות: ערבית, עברית, אנגלית'))}
      </ul>
      <p class="go">${link('https://saree3app.net', t('Landing page', 'לאתר'))}${link('https://apps.apple.com/app/id6780177033', 'App Store')}${link('https://play.google.com/store/apps/details?id=net.iblox.fast', 'Google Play')}</p>
    </div>
    <div class="fan">${phone('saree3-store.webp', t('A store’s menu', 'תפריט של עסק'))}${phone('saree3-home.webp', t('Home screen', 'מסך הבית'))}${phone('saree3-tracking.webp', t('Live order tracking', 'מעקב הזמנה חי'))}</div>
  </div>
  <div class="in">
    <div class="journey">
      <h3>${t('One order, four screens', 'הזמנה אחת, ארבעה מסכים')}</h3>
      <ol>${steps.map((s, i) => `<li${i ? '' : ' class="on"'}><div class="art">${s.d}</div><h4><span>${i + 1}</span>${s.h}</h4>${s.arrow ? `<em class="arr">${s.arrow}</em>` : ''}</li>`).join('')}</ol>
      <p class="api"><b>${t('One NestJS API + PostgreSQL', 'API אחד ב-NestJS + PostgreSQL')}</b><span>${t('Socket.IO keeps all four screens in sync', 'Socket.IO מסנכרן את ארבעת המסכים בזמן אמת')}</span></p>
    </div>
    <div class="parts">
      <h3>${t('Four parts, built from scratch', 'ארבעה חלקים, נבנו מאפס')}</h3>
      <ul>
        ${part('<rect x="15" y="4" width="18" height="40" rx="4"/><path d="M21 38h6"/>', t('Mobile app', 'אפליקציה'), t('One app for customers, stores and drivers', 'אחת ללקוחות, לעסקים ולשליחים'), 'React Native, Expo')}
        ${part('<rect x="4" y="8" width="40" height="32" rx="4"/><path d="M4 17h40M16 17v23M23 33v-5M30 33V24M37 33v-8"/>', t('Admin panel', 'פאנל ניהול'), t('Orders, menus and drivers, in three languages', 'הזמנות, תפריטים ושליחים, בשלוש שפות'), 'React, MUI')}
        ${part('<path d="M13 18V5h22v13M13 34H6V18h36v16h-7"/><path d="M13 28h22v16H13zM19 34h10M19 39h6"/>', t('Till page', 'מסך קופה'), t('Rings and prints every order in the shop', 'מצלצל ומדפיס כל הזמנה בחנות'), 'React')}
        ${part('<ellipse cx="24" cy="10" rx="17" ry="6"/><path d="M7 10v28c0 3.3 7.6 6 17 6s17-2.7 17-6V10M7 24c0 3.3 7.6 6 17 6s17-2.7 17-6"/>', t('API and database', 'API ומסד נתונים'), t('One source of truth for every screen', 'מקור אחד לכל המסכים'), 'NestJS, PostgreSQL')}
      </ul>
    </div>
    ${more([
      [t('The goal.', 'המטרה.'), t('Let a whole town order food and groceries from its own shops, in one app.', 'לאפשר ליישוב שלם להזמין אוכל וקניות מהעסקים שלו, באפליקציה אחת.')],
      [t('The hard part.', 'החלק הקשה.'), t('Customer, shop and driver watch the same order, so each change has to reach every screen right away.', 'הלקוח, העסק והשליח עוקבים אחרי אותה הזמנה, ולכן כל שינוי חייב להגיע מיד לכל המסכים.')],
      [t('In the shop.', 'בחנות.'), t('Busy stores missed orders on a phone, so I built a till page that rings and prints each one.', 'עסקים עמוסים פספסו הזמנות בטלפון, ולכן בניתי מסך קופה שמצלצל ומדפיס כל הזמנה.')],
      [t('Built with.', 'נבנה עם.'), 'NestJS, Fastify, Prisma, PostgreSQL, Socket.IO, React, MUI, React Native, Expo, Claude API, DigitalOcean.'],
    ])}
  </div>
</section>

<section class="band ai" id="ai">
  <div class="in">
    <h2>${t('AI does the reading. A person decides.', 'ה-AI קורא. אדם מחליט.')}</h2>
    <p class="lead">${t('Two systems I built AI into, both used in real businesses.', 'שתי מערכות ששילבתי בהן AI, שתיהן בשימוש בעסקים אמיתיים.')}</p>
    <div class="case2">
      <h3>Saree3<span>${t('A shop’s messages become a menu', 'הודעות של עסק הופכות לתפריט')}</span></h3>
      ${flow([
        ['', t('Anything the shop sends', 'כל מה שהעסק שולח'), t('text, photo, PDF, link', 'טקסט, תמונה, PDF, קישור')],
        ['m', 'Claude', t('reads and structures it', 'קורא ומסדר')],
        ['', t('Draft menu', 'טיוטת תפריט'), t('missing prices are marked', 'מחירים חסרים מסומנים')],
        ['h', t('A person checks', 'אדם בודק'), t('fixes, then saves', 'מתקן ושומר')],
        ['d', t('Live menu', 'תפריט פעיל'), t('in three languages', 'בשלוש שפות')],
      ])}
      <div class="ex">${bubble(t)}<svg class="to" viewBox="0 0 40 24" aria-hidden="true"><path d="M0 12h34M25 3l10 9-10 9" fill="none" stroke="currentColor" stroke-width="3"/></svg>${draft(t)}</div>
      <p class="note">${t('Invented example.', 'דוגמה מומצאת.')}</p>
    </div>
    <div class="case2">
      <h3>Koh Global<span>${t('Hotel emails become booking updates', 'מיילים ממלונות הופכים לעדכוני הזמנה')}</span></h3>
      ${flow([
        ['', t('Hotel reply', 'תשובה ממלון'), t('email, PDF, image', 'מייל, PDF, תמונה')],
        ['m', 'OpenAI', t('reads the answer', 'קורא את התשובה')],
        ['', t('Sorted', 'סיווג'), t('accepted, partly, declined', 'אושר, אושר חלקית, נדחה')],
        ['h', t('Not sure?', 'לא בטוח?'), t('it goes to a person', 'עובר לאדם')],
        ['d', t('Booking updated', 'ההזמנה מתעדכנת'), t('with a monthly cost limit', 'עם תקרת עלות חודשית')],
      ])}
    </div>
    <p class="daily">${t('I also work with AI every day: Claude Code writes much of the code from my specs, and I review every change.', 'גם בפיתוח אני עובד עם AI כל יום: Claude Code כותב חלק גדול מהקוד לפי האפיון שלי, ואני בודק כל שינוי.')}</p>
  </div>
</section>

<section class="band so" id="safety">
  <div class="in split">
    <div>
      <p class="brand"><img src="${root}img/safety-logo.svg" alt="" width="56" height="56">${t('Safety Officer', 'ממונה בטיחות')}</p>
      <h2>${t('From the site to the report, in one visit', 'מהאתר לדו״ח, באותו ביקור')}</h2>
      <p class="lead">${t('My own product. One safety officer has used it every day for about four years.', 'מוצר שלי. ממונה בטיחות משתמש בו כל יום כבר כארבע שנים.')}</p>
      <div class="ba" role="img" aria-label="${t('Before: inspection, then one to two hours of writing. Now: inspection, and the report is ready.', 'לפני: ביקורת ואז שעה עד שעתיים של כתיבה. היום: ביקורת, והדו״ח מוכן.')}">
        <p><b>${t('Before', 'לפני')}</b><i class="a">${t('Inspection', 'ביקורת')}</i><i class="w">${t('1–2 h of writing at a desk', `<span>${ltr('1–2')} שעות כתיבה במשרד</span>`)}</i></p>
        <p><b>${t('Now', 'היום')}</b><i class="a">${t('Inspection', 'ביקורת')}</i><i class="k">${t('Report ready', 'הדו״ח מוכן')} ✓</i></p>
      </div>
      <ul class="stats three">
        ${stat('346', t('checklist items', 'סעיפי בדיקה'))}
        ${stat('3', t('site types: construction, roads, traffic', 'סוגי אתרים: בנייה, כבישים, תנועה'))}
        ${stat(t('Offline', 'אופליין'), t('works with no signal, uploads later', 'עובד בלי קליטה ומעלה אחר כך'))}
      </ul>
      <p class="go">${link('https://safety-officer.itekx.co', t('Open the platform', 'לפלטפורמה'))}</p>
    </div>
    <ol class="shots">
      <li><div class="phone">${img('safety-home.webp', 390, 844, t('Home screen with the running inspection', 'מסך הבית עם הביקורת הפעילה'))}</div><b>${t('Walk the checklist', 'עוברים על הרשימה')}</b></li>
      <li><div class="phone">${img('safety-markup.webp', 390, 844, t('Hazards circled on a site photo', 'ליקויים מסומנים על תמונה מהאתר'))}</div><b>${t('Mark the photo', 'מסמנים על התמונה')}</b></li>
      <li>${img('safety-report.webp', 794, 1123, t('Finished PDF report', 'דו״ח PDF מוכן')).replace('<img', '<img class="paper"')}<b>${t('Send the report', 'שולחים את הדו״ח')}</b></li>
    </ol>
  </div>
  <div class="in">
    <p class="note">${t('Design of the new platform, Arabic version, demo data. The new platform is in testing; the first version is the one in daily use.', 'עיצוב הפלטפורמה החדשה, בגרסה הערבית, עם נתוני הדגמה. הפלטפורמה החדשה בבדיקות; הגרסה הראשונה היא זו שבשימוש יומיומי.')}</p>
    ${more([
      [t('The problem.', 'הבעיה.'), t('The officer photographed sites all day, then wrote one report after another at a desk.', 'הממונה צילם אתרים כל היום, ואז כתב דו״ח אחרי דו״ח במשרד.')],
      [t('The rebuild.', 'הבנייה מחדש.'), t('In November 2026 I turned it into a platform for many organisations, with editable checklists, branded reports and an admin panel.', 'בנובמבר 2026 הפכתי אותה לפלטפורמה לארגונים רבים, עם רשימות שניתן לערוך, דו״חות ממותגים ופאנל ניהול.')],
      [t('The hard part.', 'החלק הקשה.'), t('Sites have no reliable signal. Answers and photos stay on the device and upload on their own later.', 'באתרים אין קליטה יציבה. התשובות והתמונות נשמרות במכשיר ועולות לבד אחר כך.')],
      [t('Built with.', 'נבנה עם.'), 'React Native, Expo, NestJS, PostgreSQL, React.'],
    ])}
  </div>
</section>

<section class="band fa" id="fajr">
  <div class="in split">
    <div>
      <p class="brand">${t('Rijal al-Fajr', 'ריג׳אל אל-פג׳ר')}</p>
      <h2>${t('Scan a card, keep the streak', 'סורקים כרטיס, שומרים על הרצף')}</h2>
      <p class="lead">${t('Attendance for a 21-day community programme in three mosques. I built it as a volunteer.', 'מערכת נוכחות לתוכנית קהילתית של 21 יום בשלושה מסגדים. בניתי אותה בהתנדבות.')}</p>
      <ol class="four">
        <li><b>${t('1 Dec', '1.12')}</b>${t('First commit', 'קומיט ראשון')}</li><li></li><li></li><li></li><li><b>${t('5 Dec', '5.12')}</b>${t('Doors open', 'פתיחה')}</li>
      </ol>
      <p class="go">${link('https://fajr.itekx.co', t('Visit the site', 'לאתר'))}${link('https://fajr-sakhnin.itekx.co', t('Second town: Sakhnin', 'יישוב שני: סח׳נין'))}</p>
    </div>
    <ol class="scan">
      <li><div class="card"><b>0027</b><svg viewBox="0 0 9 9" aria-hidden="true"><path d="M0 0h3v3H0zM6 0h3v3H6zM0 6h3v3H0zM4 0h1v2H4zM4 3h2v1H4zM3 4h1v2H3zM5 5h1v1H5zM7 4h2v1H7zM6 6h1v1H6zM8 6h1v2H8zM4 7h2v2H4zM7 8h1v1H7zM0 4h2v1H0z" fill="#12201a"/></svg></div><b>${t('Everyone gets a QR card', 'כל משתתף מקבל כרטיס QR')}</b></li>
      <li><div class="scanr"><span>✓</span></div><b>${t('A volunteer scans it at the door', 'מתנדב סורק בכניסה')}</b></li>
      <li><div class="days">${Array.from({ length: 21 }, (_, i) => `<i style="--d:${i}"${i === 8 ? ' class="miss"' : ''}></i>`).join('')}</div><b>${t('They see their 21 days', 'ורואים את 21 הימים')}</b></li>
    </ol>
  </div>
  <div class="in">${more([
    [t('What came next.', 'מה קרה אחר כך.'), t('A group in Sakhnin asked for it too, so the same code now runs a second site with its own name and dates.', 'קבוצה מסח׳נין ביקשה גם, ולכן אותו קוד מריץ היום אתר שני עם שם ותאריכים משלו.')],
    [t('Built with.', 'נבנה עם.'), 'NestJS, PostgreSQL, React, Docker, GitHub Actions.'],
  ])}</div>
</section>

<section class="plain" id="career"><div class="in">
  <h2>${t('Where I studied and worked', 'איפה למדתי ועבדתי')}</h2>
  <div class="cos">
    <article><h3>Koh Global</h3><p>${t('CRM and ERP for a travel company', 'CRM ו-ERP לחברת תיירות')}</p><b class="n">${ltr('+400%')}</b><p>${t('capacity, with about 50% fewer errors, according to management', 'בקיבולת התפעולית, וכ-50% פחות טעויות, לפי הנהלת החברה')}</p><small>${t('I lead the frontend · React, Node.js, OpenAI', `מוביל את ה-Frontend · ${ltr('React, Node.js, OpenAI')}`)}</small></article>
    <article><h3>${link('https://medexsepeti.com', 'MedexSepeti')}</h3><p>${t('Medical marketplace', 'מרקטפלייס לציוד רפואי')}</p><b class="n">${ltr('15,000+')}</b><p>${t('customers on the site I helped redesign', 'לקוחות באתר שהשתתפתי בעיצובו מחדש')}</p><small>${t('Frontend · React, Next.js, TypeScript', 'Frontend · React, Next.js, TypeScript')}</small></article>
    <article><h3>Tektik</h3><p>${t('Business software', 'תוכנה לעסקים')}</p><b class="n">${ltr('2.5')}</b><p>${t('years on ERP modules and a chatbot dashboard', 'שנים על מודולי ERP ודשבורד לצ׳אטבוט')}</p><small>${t('Full-stack · React, Node.js, GCP', 'Full-Stack · React, Node.js, GCP')}</small></article>
    <article><h3>${t('Istanbul Bilgi University', 'אוניברסיטת בילגי, איסטנבול')}</h3><p>${t('B.Sc. Computer Engineering, in English', `${ltr('B.Sc.')} הנדסת מחשבים, באנגלית`)}</p><b class="n">${ltr('3.31')}</b><p>${t('of 4.00, graduated with honours', 'מתוך 4.00, בהצטיינות')}</p><small>${t('Later: DevOps bootcamp, Analiza College', 'בהמשך: קורס DevOps במכללת אנליזה')}</small></article>
  </div>
  <div class="gantt">
    <div class="yrs" aria-hidden="true">${[2016, 2018, 2020, 2022, 2024, 2026].map((y) => `<span style="--s:${((y - from) / span * 100).toFixed(2)}%">${y}</span>`).join('')}</div>
    ${rows.map(([g, list]) => `<h3>${g}</h3>${list.map(([n, r, a, b, c, when]) => `<p><span><b>${n}</b> ${r}</span><i style="${pos(a, b)};--c:${c}"></i><em>${/^[\d–]+$/.test(when) || !he ? ltr(when) : when}</em></p>`).join('')}`).join('')}
  </div>
</div></section>

<section class="plain" id="skills"><div class="in">
  <h2>${t('What I use, and where I used it', 'במה אני עובד, ואיפה')}</h2>
  <dl class="sk">${skills.map(([n, w]) => `<div><dt>${n}</dt><dd>${w.map(([x, c]) => `<span class="${c}">${x}</span>`).join('')}</dd></div>`).join('')}</dl>
  <p class="langs"><b>${t('I speak', 'שפות')}</b> ${t('Arabic (native), English (professional), Turkish (intermediate), Hebrew (improving)', 'ערבית (שפת אם), אנגלית (ברמה מקצועית), טורקית (בינונית), עברית (בשיפור)')}</p>
</div></section>
</main>

<footer id="contact"><div class="in"><h2>${t('Have something people should use every day? Write to me.', 'יש לכם משהו שאנשים צריכים להשתמש בו כל יום? כתבו לי.')}</h2>
<ul><li><a href="mailto:omar.soliman306@gmail.com">omar.soliman306@gmail.com</a></li><li><a href="https://www.linkedin.com/in/omarxs">linkedin.com/in/omarxs</a></li><li><a href="https://github.com/omarxs2">github.com/omarxs2</a></li></ul></div></footer>
<script src="${root}assets/app.js"></script>
</body>
</html>
`;
}

function bubble(t) {
  return `<p class="msg">${t(
    'hi this is our menu, chicken shawarma pita 25 plate 40, also a meat plate. no onion is free and extra hummus 5',
    'היי זה התפריט, שווארמה עוף בפיתה 25 בצלחת 40, ויש גם צלחת בשר. בלי בצל חינם ותוספת חומוס 5'
  )}</p>`;
}
function draft(t) {
  const row = (a, b, c = '') => `<p>${a}<b${c}>${b}</b></p>`;
  const p = (n) => `<bdi dir="ltr">₪${n}</bdi>`;
  return `<div class="draft"><h4>${t('Draft menu', 'טיוטת תפריט')}</h4>${row(t('Chicken shawarma, pita', 'שווארמה עוף, פיתה'), p(25))}${row(t('Chicken shawarma, plate', 'שווארמה עוף, צלחת'), p(40))}${row(t('Meat plate', 'צלחת בשר'), t('price missing', 'חסר מחיר'), ' class="q"')}${row(t('Extra hummus', 'תוספת חומוס'), p(5))}${row(t('No onion', 'בלי בצל'), t('free', 'חינם'))}</div>`;
}
