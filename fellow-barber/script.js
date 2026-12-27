/* ============================================================
   معاينة تصميم تجريبية غير رسمية — بيانات مرجعية عامة أولية
   تمت إزالة التقييمات المنسوخة وأسماء المراجعين لحماية الخصوصية وحقوق النشر.
   لا يتضمن هذا الملف أي بريد إلكتروني خاص أو بيانات دفع.
   ============================================================ */
const CONFIG = {
  "businessName": "حلاق فيلو",
  "englishSub": "Fellow Barber",
  "cityBadge": "حي العارض — الرياض",
  "heroTitle": "قصّات عصرية وكلاسيكية بأدق التفاصيل",
  "heroSub": "نموذج معاينة تجريبي غير رسمي لحلاق في شارع الإمام الأوزاعي بحي العارض بالرياض. تتوفر صفحة حجز عامة على Rekaz؛ يُرجى التحقق من جميع البيانات مع المحل مباشرة.",
  "ratingBadge": "5.0 / 5 · 51 تقييم على ركاز",
  "whatsapp": "966500304031",
  "callNumber": "+966500304031",
  "secondaryBranch": "",
  "secondaryWa": "",
  "address": "شارع الإمام الأوزاعي، حي العارض، الرياض 13338",
  "hours": "يومياً: 9:00 صباحاً – 11:55 مساءً",
  "heroHours": "حي العارض · للحجز بالاتصال أو واتساب: 0500304031",
  "mapUrl": "https://maps.app.goo.gl/cycUgWWaFFYBzASEA?g_st=ic",
  "instagramUrl": "https://www.instagram.com/fellowbarber_sa/",
  "instagramHandle": "@fellowbarber_sa",
  "bookingRefUrl": "https://rekaz.io/fellow-barber",
  "bookingRefLabel": "صفحة النشاط العامة على Rekaz",
  "heroImage": "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=80",
  "pricesNote": "الأسعار والخدمات أدناه مرجع أولي من القائمة المنشورة على Rekaz (بالريال السعودي) وقد تتغير؛ يجب تأكيدها من صاحب النشاط قبل النشر الرسمي.",
  "reviewsSectionTitle": "مساحة آراء العملاء الموثّقة",
  "reviewsSectionSub": "متاح ربط مباشر بصفحة النشاط العامة على Rekaz دون نسخ نصوص التقييمات أو أسماء العملاء.",
  "demoMode": true
};

const SERVICES = [
  {
    "name": "قص شعر",
    "price": "40 ريال",
    "duration": "25 دقيقة",
    "desc": "قصّة عصرية أو كلاسيكية متقنة حسب اختيارك."
  },
  {
    "name": "تخفيف ذقن",
    "price": "30 ريال",
    "duration": "20 دقيقة",
    "desc": "تشذيب وتحديد مرتب للذقن واللحية."
  },
  {
    "name": "حلاقة شعر أطفال",
    "price": "40 ريال",
    "duration": "20 دقيقة",
    "desc": "قصّة لطيفة ومرتبة للأطفال بعناية خاصة."
  },
  {
    "name": "قص شعر بالمكينة",
    "price": "20 ريال",
    "duration": "15 دقيقة",
    "desc": "حلاقة سريعة ودقيقة بالمكينة."
  }
];

const GALLERY = [
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1000&q=80"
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
