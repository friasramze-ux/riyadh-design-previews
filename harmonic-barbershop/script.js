/* ============================================================
   معاينة تصميم تجريبية غير رسمية — بيانات مرجعية عامة أولية
   تمت إزالة التقييمات المنسوخة وأسماء المراجعين لحماية الخصوصية وحقوق النشر.
   لا يتضمن هذا الملف أي بريد إلكتروني خاص أو بيانات دفع.
   ============================================================ */
const CONFIG = {
  "businessName": "هارمونيك باربر شوب",
  "englishSub": "Harmonic Barbershop",
  "cityBadge": "حي الملقا والقيروان — الرياض",
  "heroTitle": "إطلالة متقنة تجمع الكلاسيكي والعصري",
  "heroSub": "نموذج معاينة تجريبي غير رسمي لمركز عناية رجالية في شمال الرياض. تتوفر صفحة حجز عامة على Fresha؛ يُرجى التحقق من جميع البيانات مع النشاط مباشرة.",
  "ratingBadge": "5.0 / 5 · أكثر من 7,000 تقييم على Fresha",
  "whatsapp": "",
  "callNumber": "",
  "secondaryBranch": "",
  "secondaryWa": "",
  "address": "حي الملقا، شمال الرياض (ويتوفر فرع في حي القيروان)",
  "hours": "السبت – الخميس: 12:40 ظهراً – 12:00 منتصف الليل<br>الجمعة: 1:15 ظهراً – 12:00 منتصف الليل",
  "heroHours": "فرع الملقا · الحجز عبر صفحة Fresha",
  "mapUrl": "https://www.google.com/maps/search/?api=1&query=Harmonic+Barbershop+Al+Malqa+Riyadh",
  "instagramUrl": "https://www.instagram.com/harmonic.sa/",
  "instagramHandle": "@harmonic.sa",
  "bookingRefUrl": "https://www.fresha.com/a/harmonic-barbershop-al-malqa-riyadh-harmonic-barbershop-horj4t8u",
  "bookingRefLabel": "صفحة النشاط العامة على Fresha",
  "heroImage": "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1000&q=80",
  "pricesNote": "الأسعار والخدمات أدناه مرجع أولي من قائمة فرع الملقا المنشورة على Fresha (بالريال السعودي) وقد تتغير؛ يجب تأكيدها من صاحب النشاط قبل النشر الرسمي.",
  "reviewsSectionTitle": "مساحة آراء العملاء الموثّقة",
  "reviewsSectionSub": "متاح ربط مباشر بصفحة النشاط العامة على Fresha دون نسخ نصوص التقييمات أو أسماء العملاء.",
  "demoMode": true
};

const SERVICES = [
  {
    "name": "حلاقة شعر وذقن",
    "price": "98 ريال",
    "duration": "50 دقيقة",
    "desc": "حلاقة شعر متكاملة مع تحديد وتنسيق الذقن بعناية ودقة."
  },
  {
    "name": "حلاقة شعر الرأس",
    "price": "68 ريال",
    "duration": "35 دقيقة",
    "desc": "قصّة متناسقة تناسب أسلوبك على يد فريق محترف."
  },
  {
    "name": "حلاقة الذقن",
    "price": "53 ريال",
    "duration": "30 دقيقة",
    "desc": "تحديد وتشذيب دقيق للذقن مع لمسة نهائية مرتبة."
  },
  {
    "name": "صبغة ذقن",
    "price": "65 ريال",
    "duration": "25 دقيقة",
    "desc": "لون طبيعي ومتجانس يعزز مظهر الذقن."
  },
  {
    "name": "تنظيف بشرة",
    "price": "100 ريال",
    "duration": "20 دقيقة",
    "desc": "جلسة تنظيف سريعة ومنعشة للعناية بالبشرة."
  }
];

const GALLERY = [
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1000&q=80"
];

const REVIEWS = [];

/* ============================================================
   بناء الواجهة الآمن (معاينة تجريبية غير رسمية)
   ============================================================ */
const waLink = (num, msg) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
const safeText = (s) => String(s ?? '');

document.title = `${CONFIG.businessName} — معاينة تصميم غير رسمية`;
document.getElementById('pageTitle').textContent = document.title;
document.getElementById('pageDesc').setAttribute('content', `${CONFIG.businessName} (${CONFIG.cityBadge}) — معاينة تصميم تجريبية غير رسمية لموقع إلكتروني عربي متجاوب.`);
document.getElementById('logoName').textContent = CONFIG.businessName;
document.getElementById('footerName').textContent = CONFIG.businessName;
document.getElementById('modalBizName').textContent = CONFIG.businessName;
document.getElementById('heroBadge').textContent = CONFIG.cityBadge;
document.getElementById('ratingPill').textContent = CONFIG.ratingBadge;
document.getElementById('heroTitle').textContent = CONFIG.heroTitle;
document.getElementById('heroSub').textContent = CONFIG.heroSub;
document.getElementById('heroImg').src = CONFIG.heroImage;
document.getElementById('heroImg').alt = `صورة توضيحية عامة لصالون حلاقة (${CONFIG.businessName}) — تُستبدل بصور النشاط الحقيقية`;
document.getElementById('heroHours').textContent = CONFIG.heroHours;
document.getElementById('pricesNote').textContent = CONFIG.pricesNote;
document.getElementById('reviewsTitle').textContent = CONFIG.reviewsSectionTitle;
document.getElementById('reviewsSub').textContent = CONFIG.reviewsSectionSub;
document.getElementById('addressText').textContent = CONFIG.address;

// عرض ساعات العمل بأمان دون HTML خام
const hoursEl = document.getElementById('hoursText');
hoursEl.textContent = '';
safeText(CONFIG.hours).split(/<br\s*\/?>/i).forEach((line, i) => {
  if (i > 0) hoursEl.appendChild(document.createElement('br'));
  hoursEl.appendChild(document.createTextNode(line.trim()));
});

document.getElementById('year').textContent = new Date().getFullYear();

const bookMsg = `مرحباً ${CONFIG.businessName}، أود الاستفسار عن حجز موعد.`;
const contactHref = CONFIG.whatsapp ? waLink(CONFIG.whatsapp, bookMsg) : (CONFIG.callNumber ? `tel:${CONFIG.callNumber}` : CONFIG.bookingRefUrl);
const contactLabel = CONFIG.whatsapp ? 'تواصل عبر واتساب' : (CONFIG.callNumber ? 'الاتصال بالنشاط' : 'صفحة الحجز العامة');
['heroWa', 'visitWa', 'headerWa', 'floatWa'].forEach(id => {
  const el = document.getElementById(id);
  el.href = contactHref;
  el.setAttribute('aria-label', contactLabel);
  if (id !== 'floatWa') el.textContent = contactLabel;
  else if (!CONFIG.whatsapp) {
    el.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  }
  if (!CONFIG.whatsapp && CONFIG.callNumber) el.removeAttribute('target');
});
['heroCall', 'visitCall'].forEach(id => {
  const el = document.getElementById(id);
  if (CONFIG.callNumber) el.href = `tel:${CONFIG.callNumber}`;
  else el.style.display = 'none';
});
document.getElementById('visitMap').href = CONFIG.mapUrl;

const sourceWrap = document.getElementById('sourceLinks');
sourceWrap.textContent = '';
if (CONFIG.instagramUrl) {
  const a = document.createElement('a');
  a.className = 'source-chip';
  a.href = CONFIG.instagramUrl;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = `صفحة النشاط العامة: ${CONFIG.instagramHandle}`;
  sourceWrap.appendChild(a);
}
if (CONFIG.bookingRefUrl) {
  const a = document.createElement('a');
  a.className = 'source-chip';
  a.href = CONFIG.bookingRefUrl;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = CONFIG.bookingRefLabel;
  sourceWrap.appendChild(a);
}

// شريط المعاينة غير الرسمية ونافذة الباقات المقترحة
if (!CONFIG.demoMode) document.getElementById('demoBar').classList.add('hidden');
const modal = document.getElementById('claimModal');
const openModal = () => { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); };
const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); };
document.getElementById('makeMineBtn').addEventListener('click', openModal);
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('closeModalBtn').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

// الخدمات
const servicesGrid = document.getElementById('servicesGrid');
servicesGrid.textContent = '';
SERVICES.forEach(s => {
  const card = document.createElement('div');
  card.className = 'card';
  const h3 = document.createElement('h3'); h3.textContent = s.name;
  const dur = document.createElement('div'); dur.className = 'duration'; dur.textContent = s.duration;
  const price = document.createElement('div'); price.className = 'price'; price.textContent = s.price;
  const desc = document.createElement('p'); desc.textContent = s.desc;
  const btn = document.createElement('a');
  btn.className = 'btn btn-whatsapp small';
  btn.href = contactHref;
  if (CONFIG.whatsapp || !CONFIG.callNumber) { btn.target = '_blank'; btn.rel = 'noopener noreferrer'; }
  btn.textContent = contactLabel;
  card.append(h3, dur, price, desc, btn);
  servicesGrid.appendChild(card);
});

// المعرض (صور توضيحية مرخّصة من Unsplash)
const galleryGrid = document.getElementById('galleryGrid');
galleryGrid.textContent = '';
GALLERY.forEach(src => {
  const img = document.createElement('img');
  img.src = src;
  img.alt = 'صورة توضيحية عامة لصالون حلاقة من Unsplash — تُستبدل بصور النشاط الرسمية';
  img.loading = 'lazy';
  galleryGrid.appendChild(img);
});

// مساحة آراء العملاء (لا يتم نسخ تعليقات أو أسماء عملاء من منصات طرف ثالث)
const reviewsGrid = document.getElementById('reviewsGrid');
reviewsGrid.textContent = '';
const box = document.createElement('div');
box.className = 'review-placeholder';
const rp = document.createElement('p');
rp.textContent = 'حفاظاً على حقوق النشر وخصوصية العملاء، لا ينسخ هذا النموذج التجريبي تعليقات أو أسماء عملاء من منصات الحجز الخارجية. عند التفعيل الرسمي، يمكن إضافة آراء العملاء الموثّقة بموافقة النشاط أو ربط الزوار مباشرة بصفحة التقييمات العامة.';
box.appendChild(rp);
if (CONFIG.bookingRefUrl) {
  const link = document.createElement('a');
  link.className = 'btn btn-outline small';
  link.href = CONFIG.bookingRefUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = `الاطلاع على المصدر العام: ${CONFIG.bookingRefLabel}`;
  box.appendChild(link);
}
reviewsGrid.appendChild(box);
