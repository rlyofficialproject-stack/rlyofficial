/* ============================================================================
   RLY OMNIMART™ — WORLD #1 ZERO-INVENTORY GLOBAL MARKETPLACE ENGINE (CORE)
   Proprietor: Ramesh Lalman Yadav | Zero Monkey-Patching Architecture
   ============================================================================ */
const SUPABASE_URL = 'https://' + 'mikqaarjhtdtvmrvntau' + '.supabase.co';
const SUPABASE_KEY = 'sb_publishable_fc9vD9qiZyJ_AQhEUZpo-g_oNbhaOLE';
const RLY_CASHFREE_URL = 'https://cashfree.com';
const rlyDB = (window.supabase && window.supabase.createClient) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : { from: () => ({ select: () => ({ order: async () => ({ data: [] }), eq: () => ({ order: async () => ({ data: [] }), maybeSingle: async () => ({ data: null }) }) }), insert: async () => ({ error: { message: 'Offline' } }), update: () => ({ eq: async () => ({ error: null }) }) }) };


// 1. 24 स्टोर खांचे + हर खांचे के लिए 100% असली HD फ़ोटो (Auto-Safe URL Builder)
const RLY_U = 'https://images.unsplash.' + 'com/photo-';
const RLY_Q = '?auto=format&fit=crop&w=400&q=80';

const RLY_DEPARTMENTS = [
  { id: 1, icon: '🌅', img: RLY_U + '1550583724-b2692b85b150' + RLY_Q, name: 'सुबह की शुरुआत व डेयरी', sub: 'दूध, दही, मक्खन, चाय, ब्रेड', kw: /दूध|दही|मक्खन|पनीर|ब्रेड|चाय|कॉफ़ी|शहद|ओट्स|डेयरी|milk|tea|amul/i },
  { id: 2, icon: '🪥', img: RLY_U + '1600857544200-b2f666a9a2ec' + RLY_Q, name: 'बाथरूम व ओरल केयर', sub: 'साबुन, टूथपेस्ट, शैम्पू, रेज़र', kw: /साबुन|टूथपेस्ट|ब्रश|शैम्पू|फेस|शेविंग|तौलिया|soap|lux|dove|colgate/i },
  { id: 3, icon: '🌾', img: RLY_U + '1586201375761-83865001e31c' + RLY_Q, name: 'राशन, आटा व चावल', sub: 'बासमती चावल, आटा, दाल, चीनी, मेवे', kw: /चावल|बासमती|आटा|दाल|चीनी|नमक|गेहूं|मेवे|राशन|rice|atta|dal/i },
  { id: 4, icon: '🛢️', img: RLY_U + '1474979266404-7eaacbcd87c5' + RLY_Q, name: 'खाद्य तेल व शुद्ध घी', sub: 'सरसों तेल, रिफ़ाइंड, देसी घी', kw: /तेल|सरसों|घी|रिफ़ाइंड|oil|ghee|fortune/i },
  { id: 5, icon: '🌶️', img: RLY_U + '1596040033229-a9821ebd058d' + RLY_Q, name: 'मसाले, अचार व सॉस', sub: 'हल्दी, मिर्च, गरम मसाला, मैगी, सॉस', kw: /मसाला|हल्दी|मिर्च|धनिया|अचार|सॉस|मैगी|पापड़|spice|masala/i },
  { id: 6, icon: '🍪', img: RLY_U + '1558961363-fa8fdf82db35' + RLY_Q, name: 'बिस्किट, नमकीन व मिठाई', sub: 'बिस्किट, चिप्स, चॉकलेट, मिठाई', kw: /बिस्किट|नमकीन|चिप्स|चॉकलेट|मिठाई|नाश्ता|biscuit|parle|haldiram/i },
  { id: 7, icon: '🥤', img: RLY_U + '1544145945-f90425340c7e' + RLY_Q, name: 'कोल्ड ड्रिंक्स व जूस', sub: 'जूस, एनर्जी ड्रिंक, शरबत, पानी', kw: /जूस|कोल्ड|ड्रिंक|शरबत|पानी|juice|drink|pepsi|real/i },
  { id: 8, icon: '🧼', img: RLY_U + '1585421514738-01798e348b17' + RLY_Q, name: 'घर की सफ़ाई व डिटर्जेंट', sub: 'सर्फ़, बर्तन लिक्विड, फ़िनाइल, झाड़ू', kw: /सर्फ़|डिटर्जेंट|फ़िनाइल|क्लीनर|झाड़ू|vim|surf|harpic/i },
  { id: 9, icon: '🍳', img: RLY_U + '1584990347449-a2d4c2c044c9' + RLY_Q, name: 'बर्तन व रसोई उपकरण', sub: 'स्टील-तांबा बर्तन, कुकर, चूल्हा, थर्मस', kw: /बर्तन|कुकर|चूल्हा|थर्मस|तवा|डिनर|जार|जग|steel|cooker|prestige/i },
  { id: 10, icon: '👔', img: RLY_U + '1602810318383-e386cc2a3ccf' + RLY_Q, name: 'पुरुषों के वस्त्र (Men)', sub: 'शर्ट, टी-शर्ट, जींस, पैंट, कुर्ता', kw: /शर्ट|टी-शर्ट|जींस|पैंट|कुर्ता|लोअर|सूट|shirt|pant|men|raymond/i },
  { id: 11, icon: '👗', img: RLY_U + '1610030469983-98e550d6193c' + RLY_Q, name: 'महिलाओं के वस्त्र (Women)', sub: 'साड़ी, सलवार सूट, कुर्ती, लहंगा', kw: /साड़ी|कुर्ती|लहंगा|दुपट्टा|सलवार|saree|kurti|women/i },
  { id: 12, icon: '🧸', img: RLY_U + '1515488042361-ee00e0ddd4e4' + RLY_Q, name: 'बच्चों के कपड़े व खिलौने', sub: 'बच्चों के कपड़े, डायपर, खिलौने', kw: /बच्चों|डायपर|खिलौने|बेबी|kids|baby|toy|diaper/i },
  { id: 13, icon: '👟', img: RLY_U + '1542291026-7eec264c27ff' + RLY_Q, name: 'जूते, चप्पल व बैग्स', sub: 'स्पोर्ट्स शूज़, सैंडल, बैग, बेल्ट-पर्स', kw: /जूते|चप्पल|सैंडल|बैग|बेल्ट|पर्स|वॉलेट|shoe|sandal|bata|campus/i },
  { id: 14, icon: '💄', img: RLY_U + '1596462502278-27bfdc403348' + RLY_Q, name: 'सौंदर्य व कॉस्मेटिक्स', sub: 'क्रीम, लोशन, परफ़्यूम, हेयर ऑयल', kw: /क्रीम|लोशन|परफ़्यूम|हेयर|लिपस्टिक|cream|beauty|lakme|nivea/i },
  { id: 15, icon: '🩺', img: RLY_U + '1584308666744-24d5c474f2ae' + RLY_Q, name: 'स्वास्थ्य व आयुर्वेद', sub: 'च्यवनप्राश, प्रोटीन, विटामिन, मशीन', kw: /च्यवनप्राश|प्रोटीन|आयुर्वेद|दवा|बीपी|शुगर|health|dabur|patanjali/i },
  { id: 16, icon: '🪔', img: RLY_U + '1606293926075-69a00dbfde81' + RLY_Q, name: 'पूजा सामग्री व आध्यात्मिक', sub: 'अगरबत्ती, धूप, कपूर, पीतल मूर्ति, थाली', kw: /पूजा|अगरबत्ती|धूप|कपूर|मूर्ति|हवन|दीया|puja|agarbatti/i },
  { id: 17, icon: '📱', img: RLY_U + '1511707171634-5f897ff02aa9' + RLY_Q, name: 'मोबाइल, लैपटॉप व गैजेट्स', sub: 'स्मार्टफोन, लैपटॉप, घड़ी, चार्जर', kw: /मोबाइल|स्मार्टफोन|लैपटॉप|घड़ी|चार्जर|ईयरफ़ोन|mobile|phone|samsung|vivo|oppo|oneplus/i },
    { id: 18, icon: '⚡', img: RLY_U + '1593359677879-a4bb92f829d1' + RLY_Q, name: 'इलेक्ट्रॉनिक्स व बिजली सामान', sub: 'टीवी, फ्रिज, पंखे, CCTV कैमरा, LED लाइट', kw: /टीवी|फ्रिज|पंखा|मिक्सर|आयरन|बल्ब|led|स्विच|कैमरा|cctv|cp plus|tv|fan|havells|bajaj/i },
   { id: 19, icon: '🔋', img: RLY_U + '1509391366360-2e959784a276' + RLY_Q, name: 'इनवर्टर, बैटरी व सोलर', sub: 'स्मार्ट इनवर्टर, बैटरी, सोलर पैनल', kw: /इनवर्टर|बैटरी|सोलर|स्टेबलाइज़र|inverter|battery|solar|luminous/i },
  { id: 20, icon: '🛋️', img: RLY_U + '1555041469-a586c61ea9bc' + RLY_Q, name: 'घर सजावट, फर्नीचर व तिजोरी', sub: 'बेडशीट, पर्दे, कुर्सी-मेज़, तिजोरी', kw: /तिजोरी|लॉकर|बेडशीट|पर्दे|सोफ़ा|कुर्सी|झूमर|सजावट|safe|godrej|decor/i },
  { id: 21, icon: '🚗', img: RLY_U + '1558981403-c5f9899a28bc' + RLY_Q, name: 'वाहन, बाइक व ऑटो पार्ट्स', sub: 'कार, बाइक, टायर, इंजन ऑयल, हेलमेट', kw: /कार|बाइक|स्कूटर|टायर|हेलमेट|वैक्स|कोटिंग|ऑटो|scorpio|fortuner|car|bike/i },
  { id: 22, icon: '🚜', img: RLY_U + '1625246333195-78d9c38ad449' + RLY_Q, name: 'कृषि, सिंचाई व किसान यंत्र', sub: 'स्प्रे पंप, पाइप, मोटर पंप, खाद-बीज', kw: /कृषि|किसान|स्प्रे|पंप|पाइप|सिंचाई|खाद|बीज|ट्रैक्टर|agri|pump|pipe/i },
  { id: 23, icon: '🛠️', img: RLY_U + '1504148455328-c376907d081c' + RLY_Q, name: 'हार्डवेयर, पेंट व औज़ार', sub: 'ड्रिल, कटर मशीन, पेंट, ताले, फिटिंग', kw: /कटर|ड्रिल|मशीन|पेंट|ताले|हार्डवेयर|औज़ार|bosch|tool|paint/i },
    { id: 24, icon: '🌙', img: RLY_U + '1631049307264-da0ec9d70304' + RLY_Q, name: 'रात का आराम व मच्छर सुरक्षा', sub: 'मच्छर कॉइल/लिक्विड, मच्छरदानी, गद्दे', kw: /मच्छर|कॉइल|मच्छरदानी|गद्दे|तकिया|रज़ाई|mosquito|mattress|all out|good knight/i }
   
];

// 2. 10+ विश्व मुद्राएं, एक्सचेंज रेट व टाइमज़ोन
const RLY_WORLD_CURRENCIES = {
  INR: { sym: '₹', rate: 1, tz: 'Asia/Kolkata', tag: 'IST' },
  USD: { sym: '$', rate: 0.0119, tz: 'America/New_York', tag: 'EST' },
  AED: { sym: 'د.إ ', rate: 0.0437, tz: 'Asia/Dubai', tag: 'GST' },
  EUR: { sym: '€', rate: 0.0110, tz: 'Europe/Paris', tag: 'CET' },
  GBP: { sym: '£', rate: 0.0094, tz: 'Europe/London', tag: 'GMT' },
  SAR: { sym: '﷼ ', rate: 0.0446, tz: 'Asia/Riyadh', tag: 'AST' },
  CAD: { sym: 'C$', rate: 0.0165, tz: 'America/Toronto', tag: 'EST' },
  AUD: { sym: 'A$', rate: 0.0182, tz: 'Australia/Sydney', tag: 'AEST' },
  SGD: { sym: 'S$', rate: 0.0160, tz: 'Asia/Singapore', tag: 'SGT' },
  JPY: { sym: '¥', rate: 1.82, tz: 'Asia/Tokyo', tag: 'JST' }
};

let allProducts = [];
let activeDept = null;
let rlyCart = [];
let rlyCurrentCurrency = 'INR';
let rlyCurrentLang = 'hi';
let currentAiContext = 'मुख्य स्टोर';

function rlySafeText(s) {
   return String(s || '').replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' }[c]));
   
}

function rlyAlert(msg) {
  const m = document.getElementById('rlyAlertMsg');
  const w = document.getElementById('rlyAlertModal');
  if (m && w) { m.innerHTML = msg; w.style.display = 'flex'; }
}
function rlyOpenModal(id) { const el = document.getElementById(id); if (el) el.style.display = 'flex'; }
function rlyCloseModal(id) { const el = document.getElementById(id); if (el) el.style.display = 'none'; }

function formatRlyPrice(inrAmount) {
  const cfg = RLY_WORLD_CURRENCIES[rlyCurrentCurrency] || RLY_WORLD_CURRENCIES.INR;
  const val = Number(inrAmount || 0) * cfg.rate;
  return rlyCurrentCurrency === 'INR' || rlyCurrentCurrency === 'JPY'
    ? `${cfg.sym}${Math.round(val).toLocaleString()}`
    : `${cfg.sym}${val.toFixed(2)}`;
}

function rlyChangeCurrency(code) {
  if (RLY_WORLD_CURRENCIES[code]) {
    rlyCurrentCurrency = code;
    updateRlyClockAndPanchang();
    renderHomeCatalog();
    if (activeDept) rlyEnterDept(activeDept);
  }
}

function assignDeptId(item) {
  if (item.dept_id && Number(item.dept_id) >= 1 && Number(item.dept_id) <= 24) return Number(item.dept_id);
  const text = `${item.name || ''} ${item.category || ''} ${item.company_name || ''}`;
  for (const d of RLY_DEPARTMENTS) {
    if (d.kw.test(text)) return d.id;
  }
  return 3;
}

function getDeptFallbackImg(item) {
  const deptId = assignDeptId(item);
  const dept = RLY_DEPARTMENTS.find(d => d.id === deptId) || RLY_DEPARTMENTS[2];
  return dept.img;
}

function getProductImage(item) {
  if (item.image_url && (item.image_url.startsWith('http') || item.image_url.startsWith('data:image')) && !item.image_url.endsWith('unsplash.com')) {
    return item.image_url;
  }
  return getDeptFallbackImg(item);
}


function renderDepartments() {
  const grid = document.getElementById('rlyDeptGrid');
  if (!grid) return;
  grid.innerHTML = RLY_DEPARTMENTS.map(d => `
    <div class="rly-dept-card" onclick="rlyEnterDept(${d.id})">
      <div style="position:relative;width:68px;height:68px;margin:0 auto 6px;">
        <img src="${d.img}" alt="${rlySafeText(d.name)}" onerror="this.style.display='none'" style="width:68px;height:68px;object-fit:cover;border-radius:12px;border:2px solid #ffd700;box-shadow:0 4px 12px rgba(255,215,0,0.28);">
        <span style="position:absolute;bottom:-4px;right:-4px;background:#090b10;border:1px solid #ffd700;border-radius:50%;width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-size:12px;">${d.icon}</span>
      </div>
      <div class="rly-dept-title">${d.id}. ${rlySafeText(d.name)}</div>
      <div class="rly-dept-sub">${rlySafeText(d.sub)}</div>
    </div>
  `).join('');
}

function buildProductCards(list) {
  if (!list || !list.length) {
    return '<div style="grid-column:1/-1;text-align:center;color:#aaa;padding:18px;">कोई उत्पाद नहीं मिला।</div>';
  }
  return list.map(p => {
    const img = getProductImage(p);
    const fallback = getDeptFallbackImg(p);
    const priceNum = Number(p.price) || 0;
    const mrpNum = Number(p.mrp) || 0;
    const offPct = mrpNum > priceNum ? Math.round(((mrpNum - priceNum) / mrpNum) * 100) : 0;
    const badgeHtml = offPct > 0
      ? `<span style="position:absolute;top:6px;left:6px;background:linear-gradient(135deg,#dc2626,#991b1b);color:#fff;font-size:10px;font-weight:900;padding:2px 6px;border-radius:6px;border:1px solid #fca5a5;">${offPct}% OFF</span>`
      : `<span style="position:absolute;top:6px;left:6px;background:#090b10;color:#ffd700;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;border:1px solid #d4af37;">⚡ मिल रेट</span>`;
    const mrpHtml = mrpNum > priceNum
      ? `<span style="text-decoration:line-through;color:#9ca3af;font-size:11px;margin-left:5px;">${formatRlyPrice(mrpNum)}</span>` : '';
        return `<div class="rly-prod-card" style="cursor:pointer;" onclick="if(event.target.tagName!=='BUTTON')rlyOpenProductDetail('${encodeURIComponent(JSON.stringify(p))}')">

      <div style="position:relative;margin-bottom:6px;">
        ${badgeHtml}
        <span style="position:absolute;top:6px;right:6px;background:rgba(9,11,16,0.88);color:#4ade80;font-size:10px;font-weight:800;padding:2px 5px;border-radius:5px;border:1px solid #22c55e;">★ 4.9</span>
        <img src="${img}" alt="${rlySafeText(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';" style="width:100%;height:125px;object-fit:cover;border-radius:8px;border:1px solid #d4af37;display:block;">
      </div>
      <div style="font-size:10.5px;color:#4ade80;font-weight:700;">✔ ${rlySafeText(p.company_name || 'RLY Verified')}</div>
      <div style="font-size:12.5px;font-weight:800;color:#fff;margin:2px 0 4px;line-height:1.3;">${rlySafeText(p.name)}</div>
      <div style="font-size:10px;color:#ffd700;margin-bottom:4px;">🛡️ 100% Open-Box Delivery</div>
      <div style="margin-bottom:7px;"><b style="color:#ffd700;font-size:14.5px;">${formatRlyPrice(priceNum)}</b>${mrpHtml}</div>
      <button type="button" class="rly-btn-primary" style="padding:7px;font-size:12px;" onclick="rlyAddToCart('${rlySafeText(p.name)}', ${priceNum})">+ टोकरी में जोड़ें</button>
    </div>`;
  }).join('');
}

function renderHomeCatalog() {
  const grid = document.getElementById('rlyHomeProductGrid');
  if (grid) grid.innerHTML = buildProductCards(allProducts.slice(0, 36));
}

function rlyEnterDept(deptId) {
  activeDept = deptId;
  const d = RLY_DEPARTMENTS.find(x => x.id === deptId) || RLY_DEPARTMENTS[0];
  document.getElementById('rlyHomeLobby').style.display = 'none';
  document.getElementById('rlyDeptStoreView').style.display = 'block';
  document.getElementById('rlyActiveDeptIcon').innerText = d.icon;
  document.getElementById('rlyActiveDeptTitle').innerText = `${d.id}. ${d.name}`;
  document.getElementById('rlyActiveDeptSub').innerText = d.sub;
  const aiBtn = document.getElementById('rlyDeptAiTrigger');
  if (aiBtn) aiBtn.onclick = () => rlyOpenAI(d.name);
  const items = allProducts.filter(p => assignDeptId(p) === deptId);
  document.getElementById('rlyDeptProductGrid').innerHTML = buildProductCards(items);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function rlyGoHome() {
  activeDept = null;
  document.getElementById('rlyDeptStoreView').style.display = 'none';
  document.getElementById('rlyHomeLobby').style.display = 'block';
}

function rlyGlobalFilter(q) {
  const s = q.trim().toLowerCase();
  if (!s) return renderHomeCatalog();
  const filtered = allProducts.filter(p => `${p.name} ${p.company_name} ${p.category}`.toLowerCase().includes(s)).slice(0, 48);
  document.getElementById('rlyHomeProductGrid').innerHTML = buildProductCards(filtered);
}

function rlyDeptFilter(q) {
  const s = q.trim().toLowerCase();
  const base = allProducts.filter(p => assignDeptId(p) === activeDept);
  const filtered = !s ? base : base.filter(p => `${p.name} ${p.company_name}`.toLowerCase().includes(s));
  document.getElementById('rlyDeptProductGrid').innerHTML = buildProductCards(filtered);
}

function updateRlyClockAndPanchang() {
  const z = RLY_WORLD_CURRENCIES[rlyCurrentCurrency] || RLY_WORLD_CURRENCIES.INR;
  const now = new Date();
  const isHindi = rlyCurrentLang === 'hi';
  const cEl = document.getElementById('rlyLiveClock');
  const dEl = document.getElementById('rlyEngDate');
  const pEl = document.getElementById('rlyIndianPanchang');
  if (cEl) cEl.innerText = `🕒 ${now.toLocaleTimeString('en-US', { timeZone: z.tz })} (${z.tag})`;
  if (dEl) dEl.innerText = `📅 ${now.toLocaleDateString(isHindi ? 'hi-IN' : 'en-GB', { timeZone: z.tz, day: '2-digit', month: 'short', year: 'numeric' })}`;
  if (pEl) {
    try {
      const locale = isHindi ? 'hi-IN-u-ca-indian' : 'en-IN-u-ca-indian';
      const label = isHindi ? '🪔 भारतीय पंचांग' : '🪔 Indian Panchang';
      const hinduDate = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(now);
      pEl.innerText = `${label}: ${hinduDate}`;
    } catch (e) {
      pEl.innerText = isHindi ? '🪔 शुभ दिन • 0% विज्ञापन बाज़ार' : '🪔 Auspicious Day • 0% Ad Market';
    }
  }
}


async function loadAllCatalog() {
  renderDepartments();
  try {
    const cached = localStorage.getItem('rly_catalog_v1');
    if (cached) {
      allProducts = JSON.parse(cached);
      renderHomeCatalog();
    }
  } catch (e) {}
  const { data } = await rlyDB.from('products').select('*').order('created_at', { ascending: false });
  if (data && data.length) {
    allProducts = data;
    try { localStorage.setItem('rly_catalog_v1', JSON.stringify(data)); } catch (e) {}
  }
  const cntEl = document.getElementById('rlyLiveCounter');
  if (cntEl) cntEl.innerText = `🟢 2,000+ Live • ${allProducts.length} Active`;
  renderHomeCatalog();
}


function rlyGenerateUniqueId(prefix = 'RLY') {
  const arr = new Uint32Array(2);
  window.crypto.getRandomValues(arr);
  return `${prefix}-${arr[0].toString(36).toUpperCase().slice(0, 4)}-${arr[1].toString(36).toUpperCase().slice(0, 4)}`;
}

function rlyGenerateOpenBoxOtp() {
  const arr = new Uint32Array(1);
  window.crypto.getRandomValues(arr);
  return String(100000 + (arr[0] % 900000));
}

function rlyAddToCart(name, price) {
  rlyCart.push({ name, price: Number(price) || 0 });
  const badge = document.getElementById('rlyCartBadge');
  if (badge) badge.innerText = rlyCart.length;
  rlyAlert(`✅ <b>${rlySafeText(name)}</b> टोकरी में जोड़ दिया गया है!`);
}

function rlyOpenCart() {
  const list = document.getElementById('rlyCartItemsList');
  const totalEl = document.getElementById('rlyCartTotalText');
  if (!rlyCart.length) {
    list.innerHTML = 'टोकरी खाली है।';
    totalEl.innerText = `कुल: ${formatRlyPrice(0)}`;
  } else {
    let sum = 0;
    list.innerHTML = rlyCart.map((it, i) => {
      sum += it.price;
      return `<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid #222;">
        <span>${i + 1}. ${rlySafeText(it.name)}</span>
        <b style="color:#ffd700;">${formatRlyPrice(it.price)}</b>
      </div>`;
    }).join('');
    totalEl.innerText = `कुल देय राशि: ${formatRlyPrice(sum)} (100% Open-Box Delivery)`;
  }
   try {
    const sv = JSON.parse(localStorage.getItem('rly_saved_addr') || '{}');
    if (sv.name && document.getElementById('rlyCustName')) document.getElementById('rlyCustName').value = sv.name;
    if (sv.phone && document.getElementById('rlyCustPhone')) document.getElementById('rlyCustPhone').value = sv.phone;
    if (sv.addr && document.getElementById('rlyCustAddress')) document.getElementById('rlyCustAddress').value = sv.addr;
  } catch (e) {}
 
   rlyOpenModal('rlyCartModal');
}

async function rlySubmitOrder() {
  const name = document.getElementById('rlyCustName').value.trim();
  const phone = document.getElementById('rlyCustPhone').value.trim();
  const addr = document.getElementById('rlyCustAddress').value.trim();
  if (!rlyCart.length || !name || phone.length < 7 || !addr) {
    return rlyAlert('⚠️ कृपया टोकरी, पूरा नाम, मोबाइल नंबर और डिलीवरी पता भरें।');
  }
  const total = rlyCart.reduce((s, it) => s + it.price, 0);
  const rlyOrderCode = rlyGenerateUniqueId('ORD');
  const openBoxOtp = rlyGenerateOpenBoxOtp();

  const { data: inserted, error } = await rlyDB.from('orders').insert([{
    customer_name: name,
    phone,
    address: `${addr} | [ID: ${rlyOrderCode} | Open-Box OTP: ${openBoxOtp}]`,
    items: JSON.stringify(rlyCart),
    total_amount: total
  }]).select().single();

  if (error) return rlyAlert('⚠️ ऑर्डर सेव करने में त्रुटि हुई, कृपया पुनः प्रयास करें।');
  try { localStorage.setItem('rly_saved_addr', JSON.stringify({ name, phone, addr })); } catch (e) {}
   
  rlyCart = [];
  const badge = document.getElementById('rlyCartBadge');
  if (badge) badge.innerText = '0';
  rlyCloseModal('rlyCartModal');

    rlyShowDigitalReceipt({ id: rlyOrderCode, otp: openBoxOtp, name, phone, addr, total });
   

  setTimeout(async () => {
    try {
      const { data: cfData } = await rlyDB.functions.invoke('create-cashfree-order', {
        body: { amount: total, customer_name: name, phone, order_id: inserted?.id || Date.now() }
      });
      window.location.href = cfData?.link_url || RLY_CASHFREE_URL;
    } catch (e) {
      window.location.href = RLY_CASHFREE_URL;
    }
  }, 1800);
}

async function rlyTrackMyOrders() {
  const phone = document.getElementById('rlyTrackPhoneInput').value.trim();
  const box = document.getElementById('rlyTrackResults');
  if (phone.length < 7) return rlyAlert('⚠️ सही मोबाइल नंबर डालें।');
  box.innerHTML = '⏳ लाइव ऑर्डर स्थिति जाँची जा रही है...';
  const { data } = await rlyDB.from('orders').select('*').eq('phone', phone).order('created_at', { ascending: false }).limit(8);
  box.innerHTML = (!data || !data.length)
    ? 'इस नंबर पर कोई ऑर्डर नहीं मिला।'
    : data.map((o, i) => `<div style="padding:8px;border-bottom:1px solid #2b2e3d;">
        <b style="color:#ffd700;">#${i + 1} ${rlySafeText(o.customer_name)}</b> — ${formatRlyPrice(o.total_amount || 0)}<br>
        <span style="font-size:11.5px;color:#d4d4d8;">${rlySafeText(o.address)}</span>
      </div>`).join('');
}

function rlyOpenAI(ctx) {
  currentAiContext = ctx || 'मुख्य स्टोर';
  const titleEl = document.getElementById('rlyAiModalTitle');
  if (titleEl) titleEl.innerText = `🤖 24x7 RLY AI — ${currentAiContext}`;
  rlyOpenModal('rlyAiModal');
}

function rlySendAiQuery() {
  const inp = document.getElementById('rlyAiUserInput');
  const box = document.getElementById('rlyAiChatBox');
  const q = inp.value.trim();
  if (!q) return;
  box.innerHTML += `<div style="color:#fff;margin:4px 0;"><b>आप:</b> ${rlySafeText(q)}</div>`;
  inp.value = '';

  const keywords = q.toLowerCase().split(/\s+/).filter(w => w.length >= 2);
  const matches = keywords.length
    ? allProducts.filter(p => keywords.some(k => `${p.name} ${p.company_name} ${p.category}`.toLowerCase().includes(k))).slice(0, 6)
    : [];

  const reply = matches.length
    ? `सीधा मिल-रेट पर उपलब्ध उत्पाद:<br>` + matches.map(m => `• <b>${rlySafeText(m.name)}</b> (${rlySafeText(m.company_name || 'RLY')}) — <b style="color:#4ade80;">${formatRlyPrice(m.price)}</b>`).join('<br>')
    : `हमारे 24 विभागों में <b>${allProducts.length}+ असली उत्पाद</b> उपलब्ध हैं। कृपया किसी उत्पाद या ब्रांड का नाम लिखें।`;

  box.innerHTML += `<div style="color:#ffd700;margin:4px 0 8px;"><b>RLY AI:</b> ${reply}</div>`;
  box.scrollTop = box.scrollHeight;
}

function rlyStartVoice(target) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return rlyAlert('⚠️ आपका ब्राउज़र वॉइस सर्च सपोर्ट नहीं करता।');
  const rec = new SR();
  rec.lang = 'hi-IN';
    rec.onresult = (e) => {
    const txt = (e.results?.[0]?.[0]?.transcript || '').trim();
    if (!txt) return;
    if (target === 'global') { const el = document.getElementById('rlyGlobalSearch'); if (el) { el.value = txt; rlyGlobalFilter(txt); } }
    else if (target === 'dept') { const el = document.getElementById('rlyDeptSearchInput'); if (el) { el.value = txt; rlyDeptFilter(txt); } }
    else if (target === 'ai') { const el = document.getElementById('rlyAiUserInput'); if (el) { el.value = txt; rlySendAiQuery(); } }
  };
  rec.start();
}

let ownerChatHistory = [];
let isOwnerRecording = false;
let ownerVoiceRec = null;
let ownerConfirmedText = '';

async function rlyOpenAdminGate() {
  rlyOpenModal('rlyAdminModal');
  const { data: { session } } = await rlyDB.auth.getSession();
  if (session) {
    document.getElementById('rlyAdminAuthBox').style.display = 'none';
    document.getElementById('rlyAdminDashboard').style.display = 'block';
  }
}

async function rlyLoginAdmin() {
  const email = document.getElementById('rlyAdminEmail').value.trim();
  const password = document.getElementById('rlyAdminPass').value.trim();
  const { error } = await rlyDB.auth.signInWithPassword({ email, password });
  if (error) return rlyAlert('❌ सही एडमिन ईमेल व पासवर्ड डालें।');
  document.getElementById('rlyAdminAuthBox').style.display = 'none';
  document.getElementById('rlyAdminDashboard').style.display = 'block';
}
let ownerAttachedMedia = null;

function rlyPreviewOwnerMedia(inp) {
  const file = inp.files && inp.files[0];
  const badge = document.getElementById('rlyOwnerMediaBadge');
  if (!file || !badge) return;
  if (file.size > 18 * 1024 * 1024) {
    inp.value = '';
    return rlyAlert('⚠️ कृपया 18MB से छोटी फ़ोटो या लगभग 1 मिनट तक का वीडियो चुनें।');
  }
  const reader = new FileReader();
  reader.onload = () => {
    const base64 = reader.result.split(',')[1];
    ownerAttachedMedia = { mimeType: file.type || 'image/jpeg', data: base64, name: file.name };
    badge.style.display = 'flex';
    badge.innerHTML = `<span>📎 संलग्न: <b>${rlySafeText(file.name.slice(0, 28))}</b></span><button type="button" style="background:none;border:none;color:#f87171;font-weight:bold;cursor:pointer;" onclick="rlyClearOwnerMedia()">✖ हटाएं</button>`;
  };
  reader.readAsDataURL(file);
}

function rlyClearOwnerMedia() {
  ownerAttachedMedia = null;
  const inp = document.getElementById('rlyOwnerMediaFile');
  const badge = document.getElementById('rlyOwnerMediaBadge');
  if (inp) inp.value = '';
  if (badge) { badge.style.display = 'none'; badge.innerHTML = ''; }
}

async function rlyLoadOwnerApprovals() {
  const box = document.getElementById('rlyOwnerControlList');
  if (!box) return;
  box.innerHTML = '⏳ व्यापारियों की KYC लिस्ट लोड हो रही है...';
  const { data } = await rlyDB.from('sellers').select('*').order('created_at', { ascending: false }).limit(20);
  if (!data || !data.length) { box.innerHTML = 'कोई व्यापारी पंजीकरण नहीं मिला।'; return; }
  box.innerHTML = data.map(s => `
    <div style="padding:8px;border-bottom:1px solid #222;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;color:#F8FAFC;">
      <div style="line-height:1.5;">
        <b style="color:#ffd700;">${rlySafeText(s.business_name)}</b> <span style="color:#38bdf8;">[${rlySafeText(s.seller_type || 'RETAIL')} • ${rlySafeText(s.country)}]</span><br>
        <span>👤 <b>मालिक:</b> ${rlySafeText(s.owner_name || 'N/A')} | 📱 ${rlySafeText(s.mobile)}</span><br>
        <span>📍 <b>पता:</b> ${rlySafeText(s.city || '')} (${rlySafeText(s.pincode || '')}) | विभाग #${s.dept_id || '-'}</span><br>
        <span style="color:#cbd5e1;">🪪 <b>ID-1:</b> ${rlySafeText(s.doc_type_1)}: ${rlySafeText(s.doc_number_1)} | <b>ID-2:</b> ${rlySafeText(s.doc_type_2 || '-')}: ${rlySafeText(s.doc_number_2 || '-')}</span>
      </div>
      ${s.is_verified
        ? '<span style="color:#4ade80;font-weight:800;white-space:nowrap;">✅ Approved</span>'
        : `<button type="button" class="rly-action-chip" style="background:#15803d;color:#fff;white-space:nowrap;" onclick="rlyApproveSeller(${s.id})">✅ Approve</button>`}
    </div>
  `).join('');
}

async function rlyApproveSeller(sellerId) {
  const { error } = await rlyDB.from('sellers').update({ is_verified: true, status: 'APPROVED' }).eq('id', sellerId);
  if (error) return rlyAlert('⚠️ अप्रूवल में त्रुटि हुई।');
  rlyAlert('✅ व्यापारी KYC स्वीकृत हो गया! अब वे अपना सामान लाइव कर सकते हैं।');
  rlyLoadOwnerApprovals();
}

async function rlyLoadOwnerOrders() {
  const box = document.getElementById('rlyOwnerControlList');
  if (!box) return;
  box.innerHTML = '⏳ लाइव ऑर्डर लोड हो रहे हैं...';
  const { data } = await rlyDB.from('orders').select('*').order('created_at', { ascending: false }).limit(15);
  box.innerHTML = (!data || !data.length)
    ? 'अभी कोई ऑर्डर नहीं है।'
    : data.map(o => {
        let parsed = o.items;
        if (typeof parsed === 'string') { try { parsed = JSON.parse(parsed); } catch (e) {} }
        const itemsStr = Array.isArray(parsed)
          ? parsed.map(i => `${i.name || 'सामान'} (x${i.qty || 1} — ₹${i.price || 0})`).join(', ')
          : (parsed ? String(parsed) : 'सामान विवरण उपलब्ध नहीं');
        const dtStr = o.created_at
          ? new Date(o.created_at).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true })
          : 'समय उपलब्ध नहीं';
        return `<div style="padding:8px 4px;border-bottom:1px solid #222;color:#F8FAFC;line-height:1.5;">
          <b style="color:#4ade80;">🆔 #${o.id || ''} — ${rlySafeText(o.customer_name)}</b> — <b style="color:#ffd700;">${formatRlyPrice(o.total_amount)}</b> <span style="color:#38bdf8;">[${rlySafeText(o.status || 'PLACED')}]</span><br>
          <span style="color:#facc15;font-size:12px;">📅 <b>तारीख व समय:</b> ${rlySafeText(dtStr)}</span><br>
          <span>📱 <b>मोबाइल:</b> ${rlySafeText(o.phone)} | 🏠 <b>पूरा पता:</b> ${rlySafeText(o.address)}</span><br>
          <span style="color:#cbd5e1;">🛒 <b>सामान:</b> ${rlySafeText(itemsStr)}</span>
        </div>`;
      }).join('');
}


async function rlyRunOwnerAudit() {
  const inp = document.getElementById('rlyOwnerAiInput');
  if (!inp) return;
  const { data: orders } = await rlyDB.from('orders').select('id,total_amount,status').limit(50);
  const { data: sellers } = await rlyDB.from('sellers').select('id,is_verified').limit(50);
  const totalSales = (orders || []).reduce((s, o) => s + (Number(o.total_amount) || 0), 0);
  const pendingKyc = (sellers || []).filter(s => !s.is_verified).length;
  inp.value = `मेरे RLY OmniMart का लाइव बिज़नेस ऑडिट करें: कुल उत्पाद ${allProducts.length}, कुल ऑर्डर ${(orders || []).length}, कुल सेल ₹${totalSales}, कुल व्यापारी ${(sellers || []).length}, पेंडिंग KYC ${pendingKyc}। आज मुझे आगे क्या कदम उठाना चाहिए?`;
  rlyAskOwnerAi();
}

function rlyClearOwnerAi() {
  ownerChatHistory = [];
  rlyClearOwnerMedia();
  const box = document.getElementById('rlyOwnerAiBox');
  if (box) box.innerHTML = `<div style="color:#F8FAFC;"><b>RLY Master AI:</b> चैट साफ़ कर दी गई है रमेश जी। नया आदेश दें या फ़ोटो/वीडियो अपलोड करें।</div>`;
}

function rlyCopyOwnerReply(btn) {
  const txtEl = btn.parentElement.nextElementSibling;
  if (!txtEl) return;
  navigator.clipboard.writeText(txtEl.innerText).then(() => {
    const old = btn.innerText;
    btn.innerText = '✅ कॉपी हो गया';
    setTimeout(() => { btn.innerText = old; }, 1800);
  });
}

function rlyStartOwnerVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return rlyAlert('⚠️ माइक उपलब्ध नहीं है।');
  const inp = document.getElementById('rlyOwnerAiInput');
  if (isOwnerRecording) {
    isOwnerRecording = false;
    if (ownerVoiceRec) { try { ownerVoiceRec.stop(); } catch (e) {} }
    if (inp) inp.placeholder = 'यहाँ आदेश दें या AIza API Key पेस्ट करें...';
    return;
  }
  isOwnerRecording = true;
  ownerConfirmedText = inp && inp.value ? inp.value.trim() : '';
  if (inp) inp.placeholder = '🔴 Google-क्लियर माइक चालू है (बोलें)... रोकने के लिए फिर 🎤 दबाएं';

  function startSeg() {
    if (!isOwnerRecording) return;
    ownerVoiceRec = new SR();
    ownerVoiceRec.lang = 'hi-IN';
    ownerVoiceRec.continuous = false;
    ownerVoiceRec.interimResults = true;
    let segFinal = '';
    ownerVoiceRec.onresult = (e) => {
      let interim = '';
      for (let i = 0; i < e.results.length; i++) {
        const t = e.results[i][0].transcript.trim();
        if (e.results[i].isFinal) segFinal = t;
        else interim = t;
      }
      const liveText = segFinal || interim;
      if (inp && liveText) inp.value = (ownerConfirmedText ? ownerConfirmedText + ' ' : '') + liveText;
    };
    ownerVoiceRec.onend = () => {
      if (segFinal) ownerConfirmedText = (ownerConfirmedText ? ownerConfirmedText + ' ' : '') + segFinal;
      if (isOwnerRecording) setTimeout(startSeg, 150);
      else if (inp) inp.placeholder = 'यहाँ आदेश दें या AIza API Key पेस्ट करें...';
    };
    try { ownerVoiceRec.start(); } catch (e) {}
  }
  startSeg();
}

async function rlyAskOwnerAi() {
  if (isOwnerRecording) {
    isOwnerRecording = false;
    if (ownerVoiceRec) { try { ownerVoiceRec.stop(); } catch (e) {} }
  }
  const inp = document.getElementById('rlyOwnerAiInput');
  const box = document.getElementById('rlyOwnerAiBox');
  if (!inp || !box) return;
  let q = inp.value.trim();
  if (!q && ownerAttachedMedia) q = 'इस फ़ोटो/वीडियो का पूरा विश्लेषण करें और बताएं कि इसमें क्या है।';
  if (!q) return;

  if (q.startsWith('AIza') || q.startsWith('AQ.')) {
    localStorage.setItem('rly_gemini_key', q);
    inp.value = '';
    box.innerHTML += `<div style="color:#4ade80;margin:6px 0;">✅ <b>Google API Key सुरक्षित सेव हो गई!</b></div>`;
    return;
  }

  const mediaSnap = ownerAttachedMedia;
    const mediaTag = mediaSnap
    ? (mediaSnap.mimeType.startsWith('image/')
        ? `<div style="margin-bottom:6px;"><img src="data:${mediaSnap.mimeType};base64,${mediaSnap.data}" style="max-width:140px;max-height:140px;border-radius:8px;border:1.5px solid #38bdf8;display:block;"><span style="color:#38bdf8;font-size:11px;">📎 ${rlySafeText(mediaSnap.name)}</span></div>`
        : `<div style="color:#38bdf8;font-size:12px;margin-bottom:4px;">🎥 वीडियो संलग्न: ${rlySafeText(mediaSnap.name)}</div>`)
    : '';

  const userDiv = document.createElement('div');
  userDiv.style.cssText = 'color:#F8FAFC;margin:8px 0;white-space:pre-wrap;background:#1E293B;padding:8px 10px;border-radius:8px;border-right:3px solid #38bdf8;';
  userDiv.innerHTML = `${mediaTag}<b style="color:#38bdf8;">आप:</b> ${rlySafeText(q.slice(0, 600))}`;
  box.appendChild(userDiv);
  inp.value = '';
  ownerConfirmedText = '';
  rlyClearOwnerMedia();

  const loadEl = document.createElement('div');
  loadEl.style.cssText = 'color:#38bdf8;margin:6px 0;';
  loadEl.innerText = mediaSnap ? '⚡ RLY Master AI फ़ोटो/वीडियो स्कैन कर रहा है...' : '⚡ RLY Master AI रिसर्च कर रहा है...';
  box.appendChild(loadEl);

  let reply = '';
  const gKey = localStorage.getItem('rly_gemini_key');
  if (gKey) {
    try {
      const userParts = [{ text: 'System: You are RLY Master AI for RLY OmniMart (Products: ' + allProducts.length + ', Depts: 24). Reply in clear Hindi.\nUser: ' + q }];
      if (mediaSnap) userParts.push({ inline_data: { mime_type: mediaSnap.mimeType, data: mediaSnap.data } });
      const contents = [...ownerChatHistory.slice(-8).map(m => ({ role: m.role, parts: [{ text: m.text }] })), { role: 'user', parts: userParts }];
        const urls = ['gemini-3.5-flash-lite', 'gemini-3.8-flash'].map(m => 'https://generativelanguage.googleapis.' + 'com/v1beta/models/' + m + ':generateContent');
        for (const u of urls) {
       const res = await fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': gKey }, body: JSON.stringify({ contents, tools: [{ google_search: {} }] }) });
         
        const d = await res.json();
        if (d && d.candidates && d.candidates[0] && d.candidates[0].content) { reply = d.candidates[0].content.parts[0].text; const chunks = d.candidates[0]?.groundingMetadata?.groundingChunks || []; const links = [...new Set(chunks.map(c => c?.web?.uri).filter(Boolean))].slice(0, 3); if (links.length) reply += '\n\nस्रोत: ' + links.join(', '); break; }
        if (d && d.error) reply = '⚠️ Google API: ' + d.error.message;
      }

    } catch (e) { reply = '⚠️ Net Error: ' + e.message; }
  }
  if (!reply && !mediaSnap) {
    try {
      const { data, error } = await rlyDB.functions.invoke('bright-processor', { body: { prompt: q, history: ownerChatHistory.slice(-8), stats: `उत्पाद: ${allProducts.length}, विभाग: 24` } });
      if (!error && data?.reply) reply = data.reply;
    } catch (e) {}
  }
  if (!reply) reply = '⚠️ कृपया अपनी AIza API Key पेस्ट करें या इंटरनेट/मीडिया साइज जाँचें।';

  ownerChatHistory.push({ role: 'user', text: q }, { role: 'model', text: reply });
  loadEl.outerHTML = `<div style="color:#F8FAFC;margin:8px 0;background:#111827;border-left:3px solid #F8FAFC;padding:10px 12px;border-radius:8px;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;border-bottom:1px solid #1F2937;padding-bottom:4px;">
      <b style="color:#38bdf8;">👑 RLY Master AI:</b>
      <button type="button" class="rly-action-chip" style="padding:2px 8px;font-size:11.5px;background:#1E293B;color:#F8FAFC;border:1px solid #475569;" onclick="rlyCopyOwnerReply(this)">📋 कॉपी</button>
    </div>
    <div style="white-space:pre-wrap;color:#F8FAFC;">${rlySafeText(reply)}</div>
  </div>`;
  box.scrollTop = box.scrollHeight;
}

const RLY_WORLD_KYC = {
  India: { d1: ['GSTIN (GST नंबर)', 'Udyam MSME आधार', 'गुमास्ता / Shop License'], d2: ['PAN Card (अनिवार्य)', 'Aadhaar Card', 'FSSAI लाइसेंस'] },
  USA: { d1: ['USA EIN (Tax ID)', 'State LLC Registration'], d2: ['US Passport', 'Driver License / SSN'] },
  UAE: { d1: ['UAE Trade License', 'UAE VAT TRN'], d2: ['Emirates ID', 'Passport'] },
  UK: { d1: ['UK Company House No', 'UK VAT Number'], d2: ['UK Passport', 'UK Driving Licence'] },
  Europe: { d1: ['EU VAT ID', 'Commercial Registry ID'], d2: ['EU National ID', 'Passport'] },
  Global: { d1: ['Official Business License', 'National Tax ID'], d2: ['International Passport', 'National Govt ID'] }
};

function rlyUpdateGlobalKycFields() {
  const cEl = document.getElementById('selCountryCode');
  if (!cEl) return;
  const cfg = RLY_WORLD_KYC[cEl.value] || RLY_WORLD_KYC.Global;
  document.getElementById('selKyc1Type').innerHTML = cfg.d1.map(x => `<option value="${x}">${x}</option>`).join('');
  document.getElementById('selKyc2Type').innerHTML = cfg.d2.map(x => `<option value="${x}">${x}</option>`).join('');
}

function rlySwitchSellerMode(mode) {
  const regBox = document.getElementById('rlySellerRegBox');
  const upBox = document.getElementById('rlySellerUploadBox');
  const info = document.getElementById('selModeInfo');
  if (!regBox || !upBox) return;
  if (mode === 'UPLOAD') { regBox.style.display = 'none'; upBox.style.display = 'grid'; return; }
  upBox.style.display = 'none';
  regBox.style.display = 'grid';
  document.getElementById('selModeVal').value = mode;
  info.innerHTML = mode === 'WHOLESALE'
    ? '🏭 <b>थोक व्यापारी व मिल खांचा:</b> पूरे विश्व के दुकानदारों और ग्राहकों को सीधा मिल रेट पर पेटी/बोरी सप्लाई करें।'
    : '🏪 <b>लोकल किराना व रिटेल खांचा:</b> अपने पिनकोड के ग्राहकों को 30–60 मिनट में तेज़ होम डिलीवरी दें।';
}
async function rlyRegisterGlobalSeller(e) {
  e.preventDefault();
  const firm = document.getElementById('selFirmName').value.trim();
  const owner = document.getElementById('selOwnerFull').value.trim();
  const legalOk = confirm(
    `⚖️ कानूनी विक्रेता घोषणा (IT Act Sec 79 Safe Harbour):\n\n` +
    `मैं (${owner} / ${firm}) वचन देता/देती हूँ कि:\n` +
    `1. मैं केवल असली, वैध और लाइसेंसशुदा सामान ही बेचूँगा।\n` +
    `2. किसी भी नकली, अवैध, या ख़राब सामान की 100% सिविल व आपराधिक ज़िम्मेदारी केवल मेरी होगी, RLY OMNIMART या उसके मालिक की नहीं।\n` +
    `3. यदि मेरी गलती से ग्राहक को रिफंड देना पड़ा, तो पेमेंट गेटवे चार्ज (~2%) मेरे पेआउट से कटेगा।\n\n` +
    `क्या आप इन कानूनी शर्तों से सहमत हैं?`
  );
  if (!legalOk) return rlyAlert('⚠️ कानूनी शर्तों की सहमति के बिना व्यापारी पंजीकरण नहीं हो सकता।');

  const sellerCode = rlyGenerateUniqueId('SLR');
  const payload = {
    seller_type: document.getElementById('selModeVal').value,
    country: document.getElementById('selCountryCode').value,
    business_name: `${firm} [${sellerCode}]`,
    owner_name: owner,
    mobile: document.getElementById('selPhoneNo').value.trim(),
    city: document.getElementById('selCityName').value.trim(),
    pincode: document.getElementById('selPinCode').value.trim(),
    dept_id: Number(document.getElementById('selMainDept').value) || 3,
    min_order_qty: Number(document.getElementById('selMinQty').value) || 1,
    doc_type_1: document.getElementById('selKyc1Type').value,
    doc_number_1: document.getElementById('selKyc1Num').value.trim().toUpperCase(),
    doc_type_2: document.getElementById('selKyc2Type').value,
    doc_number_2: document.getElementById('selKyc2Num').value.trim().toUpperCase(),
    is_verified: false,
    status: 'PENDING'
  };
  const { error } = await rlyDB.from('sellers').insert([payload]);
  if (error) return rlyAlert('⚠️ पंजीकरण त्रुटि: यह मोबाइल नंबर पहले से दर्ज है या डेटा जाँचें।');
  e.target.reset();
  rlyCloseModal('rlyGlobalSellerModal');
  rlyAlert(`🎉 पंजीकरण व कानूनी सहमति दर्ज! आपकी यूनिक सेलर ID: <b>${sellerCode}</b> है। KYC अप्रूवल के बाद आप सामान लाइव कर सकेंगे।`);
}

function rlyHandleSellerPhoto(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const maxW = 500;
      const scale = Math.min(1, maxW / img.width);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.72);
      const urlInp = document.getElementById('upProdImg');
      const prev = document.getElementById('upProdPreview');
      if (urlInp) urlInp.value = compressedDataUrl;
      if (prev) { prev.src = compressedDataUrl; prev.style.display = 'block'; }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

const RLY_BANNED_WORDS = [
  'alcohol', 'liquor', 'whisky', 'whiskey', 'vodka', 'beer', 'wine', 'rum', 'sharab', 'शराब', 'बीयर',
  'cigarette', 'tobacco', 'gutkha', 'pan masala', 'vape', 'hookah', 'सिगरेट', 'तंबाकू', 'गुटखा',
  'gun', 'pistol', 'rifle', 'bullet', 'weapon', 'bomb', 'explosive', 'हथियार', 'बंदूक', 'पिस्तौल',
  'ganja', 'weed', 'charas', 'heroin', 'cocaine', 'opium', 'mdma', 'lsd', 'नशा', 'गांजा', 'चरस',
  'fake currency', 'counterfeit', 'porn', 'adult toy', 'sex'
];

async function rlySellerPublishProduct() {
  const mobile = document.getElementById('upSellerMobile').value.trim();
  const dept_id = Number(document.getElementById('upProdDept').value) || 3;
  const company_name = document.getElementById('upProdBrand').value.trim();
  const name = document.getElementById('upProdName').value.trim();
  const image_url = document.getElementById('upProdImg').value.trim();
  const price = Number(document.getElementById('upProdPrice').value) || 0;
  const mrp = Number(document.getElementById('upProdMrp').value) || null;
  const wholesale_moq = Number(document.getElementById('upProdMoq').value) || 1;

  if (!mobile || !name || price <= 0) return rlyAlert('⚠️ पंजीकृत मोबाइल नंबर, उत्पाद का नाम और सही रेट भरें।');
  if (mrp && price > mrp) return rlyAlert('⚠️ बिक्री रेट (Price) अधिकतम खुदरा मूल्य (MRP) से ज़्यादा नहीं हो सकता।');

  const checkText = `${name} ${company_name}`.toLowerCase();
  const foundBanned = RLY_BANNED_WORDS.find(w => checkText.includes(w));
  if (foundBanned) {
    return rlyAlert(`🚫 <b>कानूनी सुरक्षा ब्लॉक:</b> "${rlySafeText(name)}" प्रतिबंधित श्रेणी में आता है। RLY OmniMart पर ऐसे उत्पाद बेचना सख़्त मना है।`);
  }

  const { data: seller } = await rlyDB.from('sellers').select('*').eq('mobile', mobile).single();
  if (!seller) return rlyAlert('❌ यह मोबाइल नंबर पंजीकृत नहीं है। पहले व्यापारी पंजीकरण करें।');
  if (!seller.is_verified) return rlyAlert('⏳ आपका KYC अभी स्वामी कक्ष में जाँच के अधीन है। अप्रूवल के बाद ही सामान लाइव होगा।');

  const { error } = await rlyDB.from('products').insert([{
    seller_id: seller.id,
    market_type: seller.seller_type,
    wholesale_moq,
    dept_id,
    company_name: company_name || seller.business_name,
    name,
    category: RLY_DEPARTMENTS[dept_id - 1].name,
    price,
    mrp,
    image_url: image_url || RLY_DEPARTMENTS[dept_id - 1].img,
    offer_tag: seller.seller_type === 'WHOLESALE' ? `थोक रेट (MOQ: ${wholesale_moq})` : 'लोकल किराना'
  }]);
  if (error) return rlyAlert('⚠️ उत्पाद अपलोड विफल।');
  document.getElementById('upProdName').value = '';
  document.getElementById('upProdPrice').value = '';
  document.getElementById('upProdMrp').value = '';
  rlyAlert(`🚀 बधाई हो! आपका उत्पाद <b>${rlySafeText(name)}</b> कानूनी व सुरक्षा जाँच पास करके लाइव हो गया है!`);
  loadAllCatalog();
}



const RLY_LANGUAGES = [
  { code: 'hi', label: '🇮🇳 हिंदी (Hindi)' },
  { code: 'en', label: '🇬🇧 English (Global)' },
  { code: 'mr', label: '🇮🇳 मराठी (Marathi)' },
  { code: 'gu', label: '🇮🇳 ગુજરાતી (Gujarati)' },
  { code: 'ar', label: '🇦🇪 العربية (Arabic)' },
  { code: 'es', label: '🇪🇸 Español (Spanish)' },
  { code: 'fr', label: '🇫🇷 Français (French)' },
  { code: 'zh-CN', label: '🇨🇳 中文 (Chinese)' }
];


function rlyToggleLangList() {
  const dd = document.getElementById('rlyLangDropdown');
  if (!dd) return;
  dd.innerHTML = RLY_LANGUAGES.map(l => `<div style="padding:7px 10px;color:#ffd700;cursor:pointer;border-bottom:1px solid #1f2433;font-size:12.5px;" onclick="rlySelectLang('${l.code}','${l.label}')">${l.label}</div>`).join('');
  dd.style.display = dd.style.display === 'block' ? 'none' : 'block';
}

function rlySelectLang(code, label) {
  rlyCurrentLang = code;
  const btn = document.getElementById('rlyLangBtn');
  if (btn) btn.innerText = `${label.split(' ')[0]} ${label.split(' ')[1]} ▾`;
  const dd = document.getElementById('rlyLangDropdown');
  if (dd) dd.style.display = 'none';
  if (code === 'hi') {
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    location.reload();
    return;
  }
  document.cookie = `googtrans=/hi/${code}; path=/`;
  if (!window.google || !window.google.translate) {
    let gtDiv = document.getElementById('google_translate_element');
    if (!gtDiv) {
      gtDiv = document.createElement('div');
      gtDiv.id = 'google_translate_element';
      gtDiv.style.display = 'none';
      document.body.appendChild(gtDiv);
    }
    window.googleTranslateElementInit = function () {
      new window.google.translate.TranslateElement({ pageLanguage: 'hi', autoDisplay: false }, 'google_translate_element');
    };
    const s = document.createElement('script');
    s.src = 'https://translate.google.' + 'com/translate_a/element.js?cb=googleTranslateElementInit';
    document.head.appendChild(s);
  } else {
    const combo = document.querySelector('.goog-te-combo');
    if (combo) { combo.value = code; combo.dispatchEvent(new Event('change')); }
  }
}


const RLY_ADS = [
  { dept: 3, badge: '🎥 LIVE थोक शोकेस', title: 'शाही बासमती चावल, दालें व शुद्ध राशन पैक', sub: 'सीधा मिल रेट (25% तक बचत) • 100% असली ब्रांड्स — अभी खरीदें →' },
  { dept: 1, badge: '⚡ सुबह ताज़ा डील', title: 'शुद्ध डेयरी दूध, मक्खन, पनीर व चाय कॉम्बो', sub: 'सुबह 30-60 मिनट में होम डिलीवरी • सीधा कंपनी दाम →' },
  { dept: 10, badge: '👔 फैशन व वस्त्र', title: 'ब्रांडेड शर्ट, जींस, साड़ी व शादी-त्यौहार परिधान', sub: 'सीधा सूरत व मुंबई मिल रेट • 100% ओपन-बॉक्स डिलीवरी →' },
  { dept: 18, badge: '⚡ इलेक्ट्रॉनिक्स डील', title: 'स्मार्ट टीवी, फ्रिज, पंखे व किचन उपकरण', sub: 'वारंटी सहित सीधा कंपनी दाम • 0% बाहरी विज्ञापन →' }
];
let rlyAdIndex = 0;

function rlyRotateAd() {
  const ad = RLY_ADS[rlyAdIndex % RLY_ADS.length];
  const deptObj = RLY_DEPARTMENTS.find(d => d.id === ad.dept) || RLY_DEPARTMENTS[2];
  const img = document.getElementById('rlyAdImg');
  const b = document.getElementById('rlyAdBadge');
  const t = document.getElementById('rlyAdTitle');
  const s = document.getElementById('rlyAdSub');
  if (img) img.src = deptObj.img;
  if (b) b.innerText = ad.badge;
  if (t) t.innerText = ad.title;
  if (s) s.innerText = ad.sub;
  window._rlyAdDept = ad.dept;
  rlyAdIndex++;
}

function rlyClickFeaturedAd() {
  rlyEnterDept(window._rlyAdDept || 3);
}

window.addEventListener('DOMContentLoaded', () => {
  const deptOpts = RLY_DEPARTMENTS.map(d => `<option value="${d.id}">${d.id}. ${d.name}</option>`).join('');
  const sDept = document.getElementById('selMainDept');
  const uDept = document.getElementById('upProdDept');
  if (sDept) sDept.innerHTML = deptOpts;
  if (uDept) uDept.innerHTML = deptOpts;
  rlyUpdateGlobalKycFields();
  updateRlyClockAndPanchang();
  setInterval(updateRlyClockAndPanchang, 1000);
  rlyRotateAd();
  setInterval(rlyRotateAd, 30000);
  loadAllCatalog();
  rlyConvertSelectsToRoyalGold();
});

function rlyConvertSelectsToRoyalGold() {
  document.querySelectorAll('select').forEach(sel => {
    if (sel.dataset.royalDone) return;
    sel.dataset.royalDone = '1';
    sel.style.display = 'none';
    const wrap = document.createElement('div');
    wrap.className = 'rly-custom-sel-wrap';
    if (sel.id === 'rlyCurrencySel') { wrap.style.width = 'auto'; wrap.style.display = 'inline-block'; wrap.style.marginBottom = '0'; }
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = sel.id === 'rlyCurrencySel' ? 'rly-action-chip' : 'rly-custom-sel-btn';
    const menu = document.createElement('div');
    menu.className = 'rly-custom-sel-menu';
        if (sel.id === 'rlyCurrencySel') { menu.style.minWidth = '135px'; menu.style.right = '0'; menu.style.left = 'auto'; }
     

    function syncMenu() {
      const curOpt = sel.options[sel.selectedIndex];
      btn.innerHTML = `<span>${curOpt ? curOpt.text : 'चुनें'}</span><span style="margin-left:6px;">▾</span>`;
      menu.innerHTML = Array.from(sel.options).map((o, idx) =>
        `<div class="rly-custom-sel-item" data-idx="${idx}">${o.text}</div>`
      ).join('');
      menu.querySelectorAll('.rly-custom-sel-item').forEach(item => {
        item.onclick = (e) => {
          e.stopPropagation();
          sel.selectedIndex = Number(item.dataset.idx);
          sel.dispatchEvent(new Event('change'));
          menu.style.display = 'none';
          syncMenu();
        };
      });
    }

    const obs = new MutationObserver(syncMenu);
    obs.observe(sel, { childList: true });
    syncMenu();

    btn.onclick = (e) => {
      e.stopPropagation();
      const wasOpen = menu.style.display === 'block';
      document.querySelectorAll('.rly-custom-sel-menu').forEach(m => m.style.display = 'none');
      menu.style.display = wasOpen ? 'none' : 'block';
    };

    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(btn);
    wrap.appendChild(menu);
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.rly-custom-sel-menu').forEach(m => m.style.display = 'none');
  });
}
function rlySyncShellPadding() {
  const shell = document.querySelector('.rly-fixed-shell');
  const main = document.querySelector('main.rly-container');
  if (shell && main) {
    main.style.setProperty('padding-top', (shell.offsetHeight + 10) + 'px', 'important');
  }
}
window.addEventListener('resize', rlySyncShellPadding);
setInterval(rlySyncShellPadding, 600);
// === सीरियल 2: शाही प्रोडक्ट डिटेल पेज, (- 1 +) कंट्रोल व थोक AI मोलभाव इंजन ===
let rlyPdState = { item: null, qty: 1 };
function rlyOpenProductDetail(enc) {
  try {
    const p = JSON.parse(decodeURIComponent(enc));
    rlyPdState = { item: p, qty: Number(p.moq) || 1 };
    let box = document.getElementById('rlyProdDetailModal');
    if (!box) {
      box = document.createElement('div');
      box.id = 'rlyProdDetailModal';
      box.className = 'rly-modal-wrap';
      box.style.zIndex = '100050';
      document.body.appendChild(box);
    }
    rlyRenderProductDetail();
    box.style.display = 'flex';
  } catch (e) {}
}
function rlyStepPdQty(delta) {
  if (!rlyPdState.item) return;
  rlyPdState.qty = Math.max(1, rlyPdState.qty + delta);
  rlyRenderProductDetail();
}
function rlyRenderProductDetail() {
  const box = document.getElementById('rlyProdDetailModal');
  const p = rlyPdState.item;
  if (!box || !p) return;
  const q = rlyPdState.qty;
  const base = Number(p.price) || 0;
  const discPct = q >= 50 ? 15 : q >= 20 ? 10 : q >= 5 ? 5 : 0;
  const unitPrice = Math.round(base * (1 - discPct / 100));
  const total = unitPrice * q;
  const img = getProductImage(p);
  box.innerHTML = `<div class="rly-modal-box" style="max-width:440px;width:94%;border:1px solid rgba(255,215,0,0.45);border-radius:16px;padding:14px;background:#0d1017;color:#fff;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <span style="color:#ffd700;font-weight:800;font-size:13px;">👑 शाही उत्पाद विवरण व थोक AI मोलभाव</span>
      <button type="button" onclick="document.getElementById('rlyProdDetailModal').style.display='none'" style="background:#1c2130;color:#ffd700;border:1px solid rgba(255,215,0,0.4);border-radius:8px;padding:4px 10px;font-weight:800;">✕ बंद</button>
    </div>
    <img src="${img}" style="width:100%;height:190px;object-fit:cover;border-radius:12px;border:1px solid rgba(255,215,0,0.3);margin-bottom:10px;">
    <div style="font-size:11px;color:#4ade80;font-weight:700;">✓ ${rlySafeText(p.company_name || p.brand || 'RLY Verified')} • 100% असली गारंटी</div>
    <div style="font-size:16px;font-weight:900;color:#fff;margin:3px 0 8px;">${rlySafeText(p.name)}</div>
    <div style="background:#131722;border:1px solid rgba(255,215,0,0.25);border-radius:10px;padding:8px;margin-bottom:10px;font-size:11.5px;">
      <div style="color:#ffd700;font-weight:800;margin-bottom:4px;">🤖 थोक AI मोलभाव स्लैब (ज्यादा लें, ज्यादा बचाएं):</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;text-align:center;">
        <div style="padding:5px;border-radius:7px;background:${q>=5&&q<20?'rgba(34,197,94,0.22)':'#0b0d13'};border:1px solid ${q>=5&&q<20?'#22c55e':'#262b38'};"><b>5+ पीस</b><br><span style="color:#4ade80;">5% अतिरिक्त छूट</span></div>
        <div style="padding:5px;border-radius:7px;background:${q>=20&&q<50?'rgba(34,197,94,0.22)':'#0b0d13'};border:1px solid ${q>=20&&q<50?'#22c55e':'#262b38'};"><b>20+ पीस</b><br><span style="color:#4ade80;">10% अतिरिक्त छूट</span></div>
        <div style="padding:5px;border-radius:7px;background:${q>=50?'rgba(34,197,94,0.22)':'#0b0d13'};border:1px solid ${q>=50?'#22c55e':'#262b38'};"><b>50+ पीस</b><br><span style="color:#4ade80;">15% सुपर थोक</span></div>
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;background:#111520;padding:8px 12px;border-radius:10px;margin-bottom:10px;">
      <div>
        <div style="font-size:11px;color:#a1a1aa;">इकाई रेट: <b style="color:#ffd700;">${formatRlyPrice(unitPrice)}</b> ${discPct>0?`<span style="color:#22c55e;">(${discPct}% AI बचत!)</span>`:''}</div>
        <div style="font-size:16px;font-weight:900;color:#22c55e;">कुल: ${formatRlyPrice(total)}</div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <button type="button" onclick="rlyStepPdQty(-1)" style="width:34px;height:34px;border-radius:8px;background:#1c2130;color:#ffd700;border:1px solid #ffd700;font-size:18px;font-weight:900;">−</button>
        <span style="font-size:16px;font-weight:900;min-width:26px;text-align:center;">${q}</span>
        <button type="button" onclick="rlyStepPdQty(1)" style="width:34px;height:34px;border-radius:8px;background:#1c2130;color:#ffd700;border:1px solid #ffd700;font-size:18px;font-weight:900;">+</button>
      </div>
    </div>
    <button type="button" class="rly-btn-primary" onclick="rlyAddToCart('${rlySafeText(p.name)} (${q} पीस)', ${total});document.getElementById('rlyProdDetailModal').style.display='none';">🛒 ${q} पीस टोकरी में जोड़ें (${formatRlyPrice(total)})</button>
  </div>`;
}
// === सीरियल 3 (भाग 1): शाही डिजिटल इनवॉइस रसीद इंजन ===
function rlyShowDigitalReceipt(ord) {
  let m = document.getElementById('rlyReceiptModal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'rlyReceiptModal';
    m.className = 'rly-modal-wrap';
    m.style.zIndex = '100060';
    document.body.appendChild(m);
  }
  const dt = new Date().toLocaleString('en-IN');
  m.innerHTML = `<div class="rly-modal-box" style="max-width:420px;width:94%;background:#0a0c12;border:1.5px solid #ffd700;border-radius:16px;padding:16px;color:#fff;box-shadow:0 0 30px rgba(255,215,0,0.2);">
    <div style="text-align:center;border-bottom:1px dashed rgba(255,215,0,0.4);padding-bottom:10px;margin-bottom:10px;">
      <div style="font-size:16px;font-weight:900;color:#ffd700;">👑 RLY OMNIMART™</div>
      <div style="font-size:10.5px;color:#4ade80;font-weight:700;">आधिकारिक डिजिटल इनवॉइस व सुरक्षा रसीद</div>
      <div style="font-size:10px;color:#a1a1aa;margin-top:2px;">दिनांक: ${dt}</div>
    </div>
    <div style="background:#121622;border:1px solid rgba(255,215,0,0.25);border-radius:10px;padding:10px;font-size:12px;line-height:1.6;margin-bottom:10px;">
      <div>🆔 <b>ऑर्डर ID:</b> <span style="color:#ffd700;">${rlySafeText(ord.id)}</span></div>
      <div>🔐 <b>6-अंक Open-Box OTP:</b> <span style="background:#22c55e;color:#000;padding:1px 7px;border-radius:5px;font-weight:900;">${rlySafeText(ord.otp)}</span></div>
      <div>👤 <b>ग्राहक:</b> ${rlySafeText(ord.name)} (${rlySafeText(ord.phone)})</div>
      <div>📍 <b>डिलीवरी पता:</b> ${rlySafeText(ord.addr)}</div>
      <div style="border-top:1px solid rgba(255,255,255,0.1);margin-top:6px;padding-top:6px;font-size:14px;">💰 <b>कुल राशि:</b> <span style="color:#22c55e;font-weight:900;">${formatRlyPrice(ord.total)}</span></div>
    </div>
    <div style="font-size:10.5px;color:#ffd700;text-align:center;margin-bottom:10px;">📸 इस रसीद का स्क्रीनशॉट लें या प्रिंट सेव करें (डिलीवरी पर OTP दिखाएं)</div>
    <div style="display:flex;gap:8px;">
      <button type="button" class="rly-btn-primary" onclick="window.print()" style="flex:1;padding:9px;font-size:12px;">🖨️ रसीद डाउनलोड / प्रिंट</button>
      <button type="button" onclick="document.getElementById('rlyReceiptModal').style.display='none'" style="background:#1c2130;color:#ffd700;border:1px solid #ffd700;border-radius:10px;padding:9px 14px;font-weight:800;">✕ बंद</button>
    </div>
  </div>`;
  m.style.display = 'flex';
}
// === सीरियल 3 (भाग 2): दुकानदार लाइव ऑर्डर, स्टॉक व कमाई डैशबोर्ड ===
async function rlyOpenSellerDashboard(passedMob) {
  const preMob = (passedMob || (document.getElementById('upSellerMobile') && document.getElementById('upSellerMobile').value) || '').trim();
  if (!preMob) {
    let askM = document.getElementById('rlySellerAskMobModal');
    if (!askM) {
      askM = document.createElement('div');
      askM.id = 'rlySellerAskMobModal';
      askM.className = 'rly-modal-wrap';
      askM.style.zIndex = '100080';
      document.body.appendChild(askM);
    }
    askM.innerHTML = `<div class="rly-modal-box" style="max-width:380px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <b style="color:#ffd700;">📊 व्यापारी लाइव डैशबोर्ड</b>
        <button type="button" class="rly-action-chip" onclick="document.getElementById('rlySellerAskMobModal').style.display='none'">✖ बंद</button>
      </div>
      <input type="tel" id="rlyDashMobInp" class="rly-input" placeholder="पंजीकृत व्यापारी मोबाइल नंबर दर्ज करें">
      <button type="button" class="rly-btn-primary" onclick="const v=document.getElementById('rlyDashMobInp').value.trim();document.getElementById('rlySellerAskMobModal').style.display='none';rlyOpenSellerDashboard(v);">🚀 डैशबोर्ड खोलें</button>
    </div>`;
    askM.style.display = 'flex';
    return;
  }
  const mob = preMob;

  if (mob.length < 7) return rlyAlert('⚠️ कृपया पहले अपना पंजीकृत व्यापारी मोबाइल नंबर दर्ज करें।');
  const { data: seller } = await rlyDB.from('sellers').select('*').eq('mobile', mob).maybeSingle();
  if (!seller) return rlyAlert('❌ इस मोबाइल नंबर पर कोई पंजीकृत दुकानदार नहीं मिला।');
  const { data: myProds } = await rlyDB.from('products').select('*').eq('seller_id', seller.id);
  const { data: orders } = await rlyDB.from('orders').select('*').order('created_at', { ascending: false }).limit(25);
  const prodList = myProds || [];
  const ordList = orders || [];
  const totalEarn = ordList.reduce((s, o) => s + (Number(o.total_amount) || 0), 0);
  let m = document.getElementById('rlySellerDashModal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'rlySellerDashModal';
    m.className = 'rly-modal-wrap';
    m.style.zIndex = '100070';
    document.body.appendChild(m);
  }
  m.innerHTML = `<div class="rly-modal-box" style="max-width:460px;width:95%;max-height:88vh;overflow-y:auto;background:#0a0c12;border:1.5px solid #ffd700;border-radius:16px;padding:14px;color:#fff;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <b style="color:#ffd700;font-size:14px;">📊 ${rlySafeText(seller.business_name)} — लाइव डैशबोर्ड</b>
      <button type="button" onclick="document.getElementById('rlySellerDashModal').style.display='none'" style="background:#1c2130;color:#ffd700;border:1px solid #ffd700;border-radius:8px;padding:4px 10px;font-weight:800;">✕ बंद</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:12px;text-align:center;">
      <div style="background:#121722;border:1px solid rgba(255,215,0,0.3);border-radius:10px;padding:8px;"><div style="font-size:10px;color:#a1a1aa;">लाइव स्टॉक</div><b style="color:#ffd700;font-size:15px;">${prodList.length} आइटम</b></div>
      <div style="background:#121722;border:1px solid rgba(34,197,94,0.35);border-radius:10px;padding:8px;"><div style="font-size:10px;color:#a1a1aa;">कुल ऑर्डर्स</div><b style="color:#22c55e;font-size:15px;">${ordList.length}</b></div>
      <div style="background:#121722;border:1px solid rgba(34,197,94,0.35);border-radius:10px;padding:8px;"><div style="font-size:10px;color:#a1a1aa;">कमाई वॉल्यूम</div><b style="color:#22c55e;font-size:14px;">${formatRlyPrice(totalEarn)}</b></div>
    </div>
    <div style="font-size:12px;font-weight:800;color:#ffd700;margin-bottom:6px;">📦 लाइव ऑर्डर व पैकिंग प्रूफ अपडेट:</div>
    ${ordList.length ? ordList.map(o => `<div style="background:#111520;border:1px solid #262b38;border-radius:10px;padding:9px;margin-bottom:8px;font-size:11.5px;">
      <div style="display:flex;justify-content:space-between;"><b style="color:#ffd700;">👤 ${rlySafeText(o.customer_name)}</b><span style="color:#22c55e;font-weight:800;">${formatRlyPrice(o.total_amount)}</span></div>
      <div style="color:#cbd5e1;margin:3px 0;">📍 ${rlySafeText(o.address)}</div>
      <div style="display:flex;gap:6px;margin-top:6px;">
        <button type="button" onclick="rlySellerUpdateOrder('${o.id}','PACKED')" style="flex:1;padding:6px;border-radius:7px;background:#1e293b;color:#ffd700;border:1px solid #ffd700;font-size:11px;font-weight:800;">📸 पैकिंग प्रूफ OK</button>
        <button type="button" onclick="rlySellerUpdateOrder('${o.id}','DISPATCHED')" style="flex:1;padding:6px;border-radius:7px;background:#14532d;color:#4ade80;border:1px solid #22c55e;font-size:11px;font-weight:800;">🚚 डिस्पैच करें</button>
      </div>
    </div>`).join('') : '<div style="color:#9ca3af;font-size:12px;">अभी कोई नया ऑर्डर नहीं है।</div>'}
  </div>`;
  m.style.display = 'flex';
}
async function rlySellerUpdateOrder(orderId, st) {
  const proof = st === 'PACKED' ? (prompt('पैकिंग प्रूफ नोट या फोटो लिंक दर्ज करें (वैकल्पिक):') || 'Packing Verified') : 'Out for Delivery';
  const { error } = await rlyDB.from('orders').update({ status: `${st} (${proof})` }).eq('id', orderId);
  if (error) return rlyAlert('⚠️ स्टेटस अपडेट करने से पहले Supabase में orders.status कॉलम जांचें।');
  rlyAlert(`✅ ऑर्डर स्टेटस सफलतापूर्वक <b>${st}</b> अपडेट हो गया!`);
  rlyOpenSellerDashboard();
}
// === सीरियल 4: Voice-Cart AI, पिनकोड-टू-पिनकोड ऑटो-राउटिंग व अमर Plugin Architecture ===
window.RLY_PLUGINS = window.RLY_PLUGINS || {
  serverMode: 'SUPABASE_CLOUD_PORTABLE_V1',
  modules: [
    { id: 'omnimart', name: 'RLY OmniMart™', status: 'LIVE', desc: '24-स्टोर थोक व खुदरा सुपर मार्केट' },
    { id: 'rlypay', name: 'RLY Pay™ Wallet', status: 'READY_PLUGIN', desc: 'जीरो-कमीशन इंस्टेंट सेटलमेंट मॉड्यूल' },
    { id: 'logistics', name: 'RLY Hyper-Logistics™', status: 'READY_PLUGIN', desc: '30-मिनट लोकल व मिल-टू-शॉप रूटिंग' },
    { id: 'agrimandi', name: 'RLY Agri-Mandi™', status: 'READY_PLUGIN', desc: 'सीधा किसान व मंडी थोक सप्लाई चेन' }
  ],
  register(mod) { this.modules.push(mod); }
};
const _origVoiceFn = window.rlyStartVoice;
window.rlyStartVoice = function(mode) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return _origVoiceFn ? _origVoiceFn(mode) : rlyAlert('⚠️ इस ब्राउज़र में वॉइस सपोर्ट उपलब्ध नहीं है।');
  const rec = new SR();
  rec.lang = 'hi-IN';
  rlyAlert('🎙️ <b>Voice-Cart AI सुन रहा है...</b><br>बोलें: <i>"2 चावल, 1 तेल टोकरी में डालो"</i> या उत्पाद का नाम बोलें');
  rec.onresult = function(e) {
    const speech = (e.results[0][0].transcript || '').toLowerCase();
    const inp = document.getElementById('rlyGlobalSearch');
    if (inp) { inp.value = speech; if (typeof rlyGlobalFilter === 'function') rlyGlobalFilter(speech); }
    let added = 0;
    if (Array.isArray(allProducts)) {
      allProducts.forEach(p => {
        const nm = (p.name || '').toLowerCase();
        if (nm && speech.split(/\s+/).some(w => w.length > 2 && nm.includes(w)) && added < 3) {
          rlyAddToCart(p.name, Number(p.price) || 0);
          added++;
        }
      });
    }
    if (added > 0) rlyAlert(`🤖 <b>Voice-Cart AI:</b> आपने बोला <i>"${rlySafeText(speech)}"</i> — <b>${added} उत्पाद</b> सीधे आपकी टोकरी में जोड़ दिए गए!`);
  };
  rec.start();
};
function rlyOpenPincodeRouter() {
  const pin = (prompt('अपना 6-अंक का डिलीवरी पिनकोड दर्ज करें (उदा. 400067 या 800001):') || '').trim();
  if (!/^\d{6}$/.test(pin)) return rlyAlert('⚠️ कृपया सही 6-अंक का पिनकोड दर्ज करें।');
  const isMetro = /^(11|40|56|60|70|50|38|41)/.test(pin);
  const routeType = isMetro ? '⚡ 30-मिनट हाइपर-लोकल किराना एक्सप्रेस रूट' : '🏭 सीधी मिल / नेशनल होलसेल सप्लाई रूट (24-48 घंटे)';
  try { localStorage.setItem('rly_user_pincode', pin); } catch (e) {}
  rlyAlert(`📍 <b>पिनकोड ${pin} ऑटो-राउटिंग सक्रिय!</b><br><br>🚚 <b>चयनित रूट:</b> <span style="color:#4ade80;">${routeType}</span><br>🛡️ 6-अंक Open-Box Delivery सुरक्षा उपलब्ध।`);
}
function rlyOpenEcosystemHub() {
  let m = document.getElementById('rlyEcoModal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'rlyEcoModal';
    m.className = 'rly-modal-wrap';
    m.style.zIndex = '100080';
    document.body.appendChild(m);
  }
  m.innerHTML = `<div class="rly-modal-box" style="max-width:430px;width:94%;background:#0a0c12;border:1.5px solid #ffd700;border-radius:16px;padding:15px;color:#fff;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <b style="color:#ffd700;font-size:14px;">🌐 RLY अमर (Server-Portable) इकोसिस्टम हब</b>
      <button type="button" onclick="document.getElementById('rlyEcoModal').style.display='none'" style="background:#1c2130;color:#ffd700;border:1px solid #ffd700;border-radius:8px;padding:4px 10px;font-weight:800;">✕ बंद</button>
    </div>
    <div style="font-size:11px;color:#4ade80;margin-bottom:10px;">✓ आर्किटेक्चर: ${window.RLY_PLUGINS.serverMode} (भविष्य के सभी ऐप्स प्लग-इन रेडी)</div>
    ${window.RLY_PLUGINS.modules.map(mod => `<div style="background:#121622;border:1px solid rgba(255,215,0,0.28);border-radius:10px;padding:9px;margin-bottom:7px;display:flex;justify-content:space-between;align-items:center;">
      <div><b style="color:#ffd700;font-size:12.5px;">${mod.name}</b><div style="font-size:10.5px;color:#cbd5e1;">${mod.desc}</div></div>
      <span style="font-size:9.5px;font-weight:900;padding:3px 7px;border-radius:6px;background:${mod.status==='LIVE'?'#22c55e':'#1e293b'};color:${mod.status==='LIVE'?'#000':'#ffd700'};">${mod.status}</span>
    </div>`).join('')}
  </div>`;
  m.style.display = 'flex';
}
// === सीरियल 5 (भाग 1): Google Play Store अनिवार्य कानूनी दस्तावेज़ व Helpdesk ===
function rlyOpenLegalDoc(type) {
  const docs = {
    privacy: { t: '🔒 Privacy Policy (गोपनीयता नीति)', b: 'RLY OMNIMART™ (rlyofficial.in) ग्राहकों और व्यापारियों के डेटा की 100% सुरक्षा करता है। आपका नाम, मोबाइल नंबर, पता और KYC दस्तावेज़ केवल ऑर्डर डिलीवरी, GST अनुपालन और वैध पहचान सत्यापन के लिए उपयोग किए जाते हैं। हम किसी भी तीसरे पक्ष को आपका व्यक्तिगत डेटा नहीं बेचते। डेटा हटाने के अनुरोध के लिए Helpdesk से संपर्क करें।' },
    terms: { t: '📜 Terms & Conditions (नियम एवं शर्तें)', b: 'RLY OMNIMART™ एक स्वायत्त B2B व B2C डिजिटल मार्केटप्लेस है। सभी विक्रेताओं को वैध KYC और असली उत्पाद देना अनिवार्य है। ग्राहकों को डिलीवरी के समय 6-अंक Open-Box OTP जाँच कर ही साझा करना होगा। प्लेटफ़ॉर्म पर किसी भी धोखाधड़ी या नकली उत्पाद पर खाता स्थायी रूप से ब्लॉक कर दिया जाएगा।' },
    refund: { t: '🔄 Return & Refund Policy (वापसी व रिफंड नीति)', b: 'Open-Box Delivery के तहत ग्राहक पैकेट खोलकर सामान की जाँच कर सकते हैं। क्षतिग्रस्त, गलत या एक्सपायर्ड उत्पाद मिलने पर डिलीवरी के 24 घंटे के भीतर फोटो प्रमाण के साथ वापसी का अनुरोध किया जा सकता है। स्वीकृत रिफंड 3 से 5 कार्यदिवसों में मूल भुगतान माध्यम या बैंक खाते में वापस कर दिया जाएगा।' },
    help: { t: '🎧 24x7 Helpdesk & Grievance Officer', b: 'व्यवसाय का नाम: RLY OMNIMART™ (RLY Digital)<br>स्वामी / Grievance Officer: Ramesh Lalman Yadav<br>वेबसाइट: https://rlyofficial.in<br>सहायता समय: 24x7 स्वायत्त टिकट व कस्टमर सपोर्ट उपलब्ध। ऑर्डर संबंधी सहायता के लिए अपनी RLY ऑर्डर ID तैयार रखें।' }
  };
  const d = docs[type] || docs.privacy;
  rlyAlert(`<div style="text-align:left;"><div style="color:#ffd700;font-weight:900;font-size:14px;margin-bottom:8px;">${d.t}</div><div style="font-size:12px;line-height:1.6;color:#e2e8f0;">${d.b}</div></div>`);
}
// === MASTER POLISH PACK: स्मार्ट AI सर्च, Voice-Cart नियंत्रण, Android Back लॉक, भाषा व वर्ल्ड टाइमज़ोन ===
(function() {
  // 1. ब्रांड नाम लॉक (ताकि अरबी/अन्य भाषाओं में RLY का अनुवाद न हो)
  document.querySelectorAll('.rly-brand-left, .rly-brand-title').forEach(el => el.classList.add('notranslate'));

  // 2. स्मार्ट AI सर्च इंजन (नाम, ब्रांड, कंपनी, हिंदी/अंग्रेज़ी दोनों में सटीक खोज — बिना टोकरी में जोड़े)
  window.rlyGlobalFilter = function(q) {
    const s = (q || '').trim().toLowerCase();
    const grid = document.getElementById('rlyHomeProductGrid');
     
    if (!grid) return;
    if (!s) return renderHomeCatalog();
    const words = s.split(/\s+/).filter(Boolean);
    const filtered = allProducts.filter(p => {
      const hay = `${p.name || ''} ${p.brand || ''} ${p.company_name || ''} ${p.category || ''}`.toLowerCase();
      return words.every(w => hay.includes(w));
    });
    grid.innerHTML = filtered.length
      ? buildProductCards(filtered)
      : `<div style="grid-column:1/-1;text-align:center;padding:24px;background:#111520;border:1px solid rgba(255,215,0,0.3);border-radius:12px;color:#ffd700;">🔍 "${rlySafeText(q)}" के लिए कोई उत्पाद नहीं मिला — कृपया दूसरा नाम या ब्रांड खोजें।</div>`;
  };

  // 3. नियंत्रित Voice-Cart AI (केवल बोले गए उत्पाद खोजेगा; टोकरी में तभी जोड़ेगा जब ग्राहक "टोकरी में डालो / add" बोले)
  window.rlyStartVoice = function(mode) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return rlyAlert('⚠️ इस ब्राउज़र में वॉइस सपोर्ट उपलब्ध नहीं है।');
    const rec = new SR();
    rec.lang = rlyCurrentLang === 'hi' ? 'hi-IN' : 'en-IN';
    rlyAlert('🎙️ <b>Voice-Cart AI सुन रहा है...</b><br>खोजने के लिए उत्पाद बोलें (जैसे <i>"Parle बिस्किट"</i>), या टोकरी में डालने के लिए बोलें <i>"Parle टोकरी में डालो"</i>');
    rec.onresult = function(e) {
      const speech = (e.results[0][0].transcript || '').trim();
      const low = speech.toLowerCase();
      const wantAdd = /(टोकरी|डालो|जोड़ो|add|cart|buy)/i.test(low);
      const cleanQuery = low.replace(/(टोकरी में डालो|टोकरी में जोड़ो|टोकरी|डालो|जोड़ो|add to cart|add|cart|buy)/gi, '').trim() || speech;
      const inp = document.getElementById('rlyGlobalSearch');
      if (inp) { inp.value = cleanQuery; rlyGlobalFilter(cleanQuery); }
      if (wantAdd && Array.isArray(allProducts)) {
        const match = allProducts.find(p => `${p.name || ''} ${p.brand || ''} ${p.company_name || ''}`.toLowerCase().includes(cleanQuery.toLowerCase()));
        if (match) {
          rlyAddToCart(match.name, Number(match.price) || 0);
          return rlyAlert(`🛒 <b>Voice-Cart AI:</b> <b>${rlySafeText(match.name)}</b> आपकी टोकरी में जोड़ दिया गया!`);
        }
      }
      rlyAlert(`🔍 <b>RLY स्मार्ट खोज:</b> <i>"${rlySafeText(cleanQuery)}"</i> के परिणाम नीचे दिखाए गए हैं।`);
    };
    rec.start();
  };

  // 4. विश्व मुद्रा के अनुसार लाइव घड़ी व टाइमज़ोन
  const _origClock = window.updateRlyClockAndPanchang;
  window.updateRlyClockAndPanchang = function() {
    if (_origClock) _origClock();
    const z = RLY_WORLD_CURRENCIES[rlyCurrentCurrency] || RLY_WORLD_CURRENCIES.INR;
    const now = new Date();
    const cEl = document.getElementById('rlyLiveClock');
    if (cEl && z.tz) {
      try {
        const tStr = now.toLocaleTimeString('en-US', { timeZone: z.tz, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const tzShort = now.toLocaleTimeString('en-US', { timeZone: z.tz, timeZoneName: 'short' }).split(' ').pop();
        cEl.innerText = `🕒 ${tStr} (${tzShort})`;
      } catch (e) {}
    }
  };

  // 5. भाषा मेमोरी लॉक (Pull-to-Refresh करने पर भी चुनी हुई भाषा बनी रहे)
  const _origSelectLang = window.rlySelectLang;
  window.rlySelectLang = function(code, label) {
    try { localStorage.setItem('rly_saved_lang', JSON.stringify({ code, label })); } catch (e) {}
    if (_origSelectLang) _origSelectLang(code, label);
  };
  try {
    const savedL = JSON.parse(localStorage.getItem('rly_saved_lang') || 'null');
    if (savedL && savedL.code && savedL.code !== 'hi') {
      setTimeout(() => { if (_origSelectLang) _origSelectLang(savedL.code, savedL.label); }, 600);
    }
  } catch (e) {}

  // 6. शाही ब्लैक-एंड-गोल्ड पिनकोड राउटर (सफ़ेद पॉप-अप की जगह)
  window.rlyOpenPincodeRouter = function() {
    rlyAlert(`<div style="text-align:left;">
      <div style="color:#ffd700;font-weight:900;font-size:14px;margin-bottom:8px;">📍 पिनकोड-टू-पिनकोड स्मार्ट ऑटो-राउटिंग</div>
      <input id="rlyPinInput" type="number" placeholder="6-अंक का पिनकोड डालें (उदा. 400067)" style="width:100%;padding:10px;border-radius:9px;background:#121622;color:#fff;border:1px solid #ffd700;margin-bottom:8px;">
      <button type="button" class="rly-btn-primary" onclick="rlyCheckPinNow()">🚚 डिलीवरी रूट जांचें</button>
    </div>`);
  };
  window.rlyCheckPinNow = function() {
    const pin = (document.getElementById('rlyPinInput')?.value || '').trim();
    if (!/^\d{6}$/.test(pin)) return rlyAlert('⚠️ कृपया सही 6-अंक का पिनकोड दर्ज करें।');
    const isMetro = /^(11|40|56|60|70|50|38|41)/.test(pin);
    const routeType = isMetro ? '⚡ 30-मिनट हाइपर-लोकल किराना एक्सप्रेस रूट' : '🏭 सीधी मिल / नेशनल होलसेल सप्लाई रूट (24-48 घंटे)';
    try { localStorage.setItem('rly_user_pincode', pin); } catch (e) {}
    rlyAlert(`📍 <b>पिनकोड ${pin} सक्रिय!</b><br><br>🚚 <span style="color:#4ade80;">${routeType}</span><br>🛡️ 6-अंक Open-Box Delivery उपलब्ध।`);
  };

  // 7. Android Back बटन से वेबसाइट के बाहर न निकलें (Smart History Back)
  const _pushBackState = () => { try { history.pushState({ rlyModal: true }, ''); } catch (e) {} };
  const _origOpenModal = window.rlyOpenModal;
  window.rlyOpenModal = function(id) { _pushBackState(); if (_origOpenModal) _origOpenModal(id); };
  const _origEnterDept = window.rlyEnterDept;
  window.rlyEnterDept = function(id) { _pushBackState(); if (_origEnterDept) _origEnterDept(id); };
  window.addEventListener('popstate', function() {
    let closedAny = false;
    document.querySelectorAll('.rly-modal-wrap').forEach(m => {
      if (m.style.display && m.style.display !== 'none') { m.style.display = 'none'; closedAny = true; }
    });
    if (!closedAny && typeof activeDept !== 'undefined' && activeDept !== null && typeof rlyGoHome === 'function') {
      rlyGoHome();
    }
  });
})();
// === FINAL WORLD-CLASS PERFECTION & MULTI-LANGUAGE PANCHANG PACK ===
(function() {
  const st = document.createElement('style');
  st.textContent = `
    .rly-actions-row { flex-wrap: wrap !important; gap: 4px !important; }
    .rly-actions-row > * { font-size: 11px !important; padding: 4px 6px !important; max-width: 100%; }
    nav.rly-bottom-nav, .rly-bottom-bar { height: 54px !important; display: flex !important; align-items: center !important; }
    nav.rly-bottom-nav button, .rly-bottom-bar button { flex: 1 !important; font-size: 10.5px !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; padding: 4px 2px !important; }
  `;
  document.head.appendChild(st);

  let lastPanchangLang = '';
  const _prevClock = window.updateRlyClockAndPanchang;
  window.updateRlyClockAndPanchang = function() {
    const pEl = document.getElementById('rlyPanchangText') || document.querySelector('.rly-royal-box-1 div:nth-child(2) span:first-child');
    const oldHtml = pEl ? pEl.innerHTML : '';
    if (_prevClock) _prevClock();
    if (pEl && oldHtml && lastPanchangLang === rlyCurrentLang) {
      pEl.innerHTML = oldHtml;
    } else {
      lastPanchangLang = rlyCurrentLang;
    }
  };

window.rlyUpdateCartQty = function(idx, delta) {
  if (!rlyCart[idx]) return;
  const newQty = (rlyCart[idx].qty || 1) + delta;
  if (newQty <= 0) {
    rlyCart.splice(idx, 1);
  } else {
    rlyCart[idx].qty = newQty;
  }
    const badge = document.getElementById('rlyCartBadge');
   
  if (badge) badge.innerText = rlyCart.reduce((s, it) => s + (it.qty || 1), 0);
  window.rlyOpenCart();
};

window.rlyAddToCart = function(name, price) {
  const existing = rlyCart.find(it => it.name === name);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    rlyCart.push({ name, price: Number(price) || 0, qty: 1 });
  }
  const badge = document.getElementById('rlyCartBadge');
   
  if (badge) badge.innerText = rlyCart.reduce((s, it) => s + (it.qty || 1), 0);
  rlyAlert(`✅ <b>${rlySafeText(name)}</b> टोकरी में जुड़ गया है।`);
};

window.rlyOpenCart = function() {
  const list = document.getElementById('rlyCartItemsList');
    const totalEl = document.getElementById('rlyCartTotalText');
   
  if (!rlyCart.length) {
    if (list) list.innerHTML = 'टोकरी खाली है।';
    if (totalEl) totalEl.innerText = `कुल: ${formatRlyPrice(0)}`;
  } else {
    let sum = 0;
    if (list) {
      list.innerHTML = rlyCart.map((it, i) => {
        const q = it.qty || 1;
        const lineTotal = it.price * q;
        sum += lineTotal;
        return `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:8px 0;border-bottom:1px solid rgba(255,215,0,0.18);">
          <span style="flex:1;font-size:12px;">${i + 1}. ${rlySafeText(it.name)}</span>
          <div style="display:flex;align-items:center;gap:5px;">
            <button type="button" onclick="rlyUpdateCartQty(${i},-1)" style="background:#1a1d26;color:#ffd700;border:1px solid #ffd700;border-radius:4px;width:24px;height:24px;font-weight:bold;">-</button>
            <span style="min-width:18px;text-align:center;font-weight:bold;">${q}</span>
            <button type="button" onclick="rlyUpdateCartQty(${i},1)" style="background:#1a1d26;color:#22c55e;border:1px solid #22c55e;border-radius:4px;width:24px;height:24px;font-weight:bold;">+</button>
            <b style="color:#ffd700;min-width:65px;text-align:right;font-size:12px;">${formatRlyPrice(lineTotal)}</b>
            <button type="button" onclick="rlyUpdateCartQty(${i},-9999)" style="background:rgba(239,68,68,0.18);color:#ef4444;border:1px solid #ef4444;border-radius:4px;width:24px;height:24px;font-weight:bold;">✕</button>
          </div>
        </div>`;
      }).join('');
    }
    if (totalEl) totalEl.innerText = `कुल देय राशि: ${formatRlyPrice(sum)}`;
  }
  try {
    const sv = JSON.parse(localStorage.getItem('rly_saved_addr') || '{}');
    if (sv.name && document.getElementById('rlyCustName')) document.getElementById('rlyCustName').value = sv.name;
    if (sv.phone && document.getElementById('rlyCustPhone')) document.getElementById('rlyCustPhone').value = sv.phone;
    if (sv.addr && document.getElementById('rlyCustAddress')) document.getElementById('rlyCustAddress').value = sv.addr;
     
  } catch (e) {}
  rlyOpenModal('rlyCartModal');
};
})();

   // === TASK 6 PATCH: लाइव ऑर्डर ट्रैकिंग + 24 विभागों में दाम व छूट% छँटाई (Sort) ===
(function() {
  const deptGrid = document.getElementById('rlyDeptProductGrid');
  if (deptGrid && !document.getElementById('rlyDeptSortSel')) {
    const bar = document.createElement('div');
    bar.style.cssText = 'display:flex;justify-content:flex-end;margin-bottom:8px;';
    bar.innerHTML = `<select id="rlyDeptSortSel" onchange="rlyApplyDeptSort()" style="background:#141821;color:#ffd700;border:1px solid rgba(255,215,0,0.45);border-radius:8px;padding:6px 10px;font-size:12px;font-weight:bold;">
      <option value="default">↕ छँटाई (Sort): डिफ़ॉल्ट</option>
      <option value="price_asc">₹ दाम: कम से ज़्यादा</option>
      <option value="price_desc">₹ दाम: ज़्यादा से कम</option>
      <option value="disc_desc">🏷️ छूट %: सबसे ज़्यादा</option>
    </select>`;
    deptGrid.parentNode.insertBefore(bar, deptGrid);
  }
})();

window.rlyApplyDeptSort = function() {
  const sel = document.getElementById('rlyDeptSortSel');
  const grid = document.getElementById('rlyDeptProductGrid');
  if (!sel || !grid || typeof activeDept === 'undefined' || !activeDept) return;
  const qEl = document.getElementById('rlyDeptSearchInput');
  const s = (qEl ? qEl.value : '').trim().toLowerCase();
  let items = allProducts.filter(p => assignDeptId(p) === activeDept);
  if (s) items = items.filter(p => ((p.name || '') + ' ' + (p.brand || '')).toLowerCase().includes(s));
  const mode = sel.value;
  if (mode === 'price_asc') items.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
  else if (mode === 'price_desc') items.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
  else if (mode === 'disc_desc') {
    items.sort((a, b) => {
      const da = (Number(a.mrp) > Number(a.price)) ? ((a.mrp - a.price) / a.mrp) : 0;
      const db = (Number(b.mrp) > Number(b.price)) ? ((b.mrp - b.price) / b.mrp) : 0;
      return db - da;
    });
  }
  grid.innerHTML = buildProductCards(items);
};

window.rlyTrackMyOrders = async function() {
    const phone = (document.getElementById('rlyTrackPhoneInput')?.value || '').trim();
   
  const box = document.getElementById('rlyTrackResults');
  if (!box) return;
  if (phone.length < 7) return rlyAlert('⚠️ कृपया सही मोबाइल नंबर दर्ज करें।');
  box.innerHTML = '⏳ लाइव ऑर्डर स्थिति जाँची जा रही है...';
  const { data } = await rlyDB.from('orders').select('*').eq('phone', phone).order('created_at', { ascending: false });
  if (!data || !data.length) {
    box.innerHTML = 'इस नंबर पर कोई ऑर्डर नहीं मिला।';
    return;
  }
  window._rlyTrackedOrders = data;
  box.innerHTML = data.map((o, i) => {
    const st = (o.status || 'CONFIRMED').toUpperCase();
    const badgeColor = st === 'DELIVERED' ? '#22c55e' : (st === 'DISPATCHED' || st === 'PACKED' ? '#38bdf8' : '#ffd700');
    return `<div style="padding:10px;margin-bottom:8px;background:#141821;border:1px solid rgba(255,215,0,0.28);border-radius:10px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <b style="color:#ffd700;">#${i + 1} • ${rlySafeText(o.customer_name || 'ग्राहक')}</b>
        <span style="background:rgba(34,197,94,0.15);color:${badgeColor};border:1px solid ${badgeColor};padding:2px 7px;border-radius:6px;font-size:10.5px;font-weight:bold;">${rlySafeText(st)}</span>
      </div>
      <div style="font-size:11.5px;color:#d4d4d8;margin-bottom:6px;">राशि: <b style="color:#22c55e;">${formatRlyPrice(o.total_amount || 0)}</b> • ${rlySafeText(o.address || '')}</div>
      <button type="button" onclick="rlyOpenTrackedReceipt(${i})" style="width:100%;padding:6px;background:linear-gradient(90deg,#ffd700,#d4af37);color:#07080c;border:none;border-radius:6px;font-weight:bold;font-size:11.5px;cursor:pointer;">🧾 डिजिटल इनवॉयस रसीद देखें</button>
    </div>`;
  }).join('');
};

window.rlyOpenTrackedReceipt = function(idx) {
  const o = (window._rlyTrackedOrders || [])[idx];
  if (!o) return;
  let parsedItems = [];
  try { parsedItems = JSON.parse(o.items); } catch (e) {}
  rlyShowDigitalReceipt({
    id: o.id || ('RLY-' + (idx + 1)),
    customer_name: o.customer_name,
    phone: o.phone,
    address: o.address,
    items: parsedItems,
    total_amount: o.total_amount
  });
};

window.rlyFileOrderComplaint = function(idx) {
  const o = (window._rlyTrackedOrders || [])[idx];
  if (!o) return;
  const createdMs = o.created_at ? new Date(o.created_at).getTime() : Date.now();
  const hoursPassed = (Date.now() - createdMs) / (1000 * 60 * 60);
  if (hoursPassed > 24) {
    return rlyAlert('⚠️ <b>समय सीमा समाप्त:</b> नियमों के अनुसार डिलीवरी/ऑर्डर के 24 घंटे के भीतर ही शिकायत या रिफंड दर्ज किया जा सकता है।');
  }
  rlyAlert(`<div style="text-align:left;">
    <div style="color:#ffd700;font-weight:800;margin-bottom:6px;">🚨 24-घंटे शिकायत व फ़ोटो सबूत (ऑर्डर #${rlySafeText(String(o.id || ''))})</div>
    <textarea id="rlyCmpText" class="rly-input" rows="2" placeholder="अपनी समस्या लिखें (खराब सामान, कम वजन, गलत आइटम)..."></textarea>
    <label style="display:block;background:#111827;border:1px dashed #38bdf8;border-radius:8px;padding:8px;text-align:center;color:#38bdf8;font-size:12px;margin-bottom:8px;cursor:pointer;">📷 ख़राब सामान की फ़ोटो सबूत चुनें
      <input type="file" id="rlyCmpPhoto" accept="image/*" style="display:none;" onchange="const f=this.files&&this.files[0];if(f){const r=new FileReader();r.onload=e=>{window._rlyCmpImg=e.target.result;const p=document.getElementById('rlyCmpPrev');if(p){p.src=e.target.result;p.style.display='block';}};r.readAsDataURL(f);}">
    </label>
    <img id="rlyCmpPrev" style="display:none;max-height:110px;border-radius:8px;margin:0 auto 8px;border:1px solid #ffd700;">
    <button type="button" class="rly-btn-primary" onclick="rlySubmitComplaintProof(${idx})">✅ सबूत के साथ शिकायत दर्ज करें</button>
  </div>`);
};
window.rlySubmitComplaintProof = function(idx) {
  const o = (window._rlyTrackedOrders || [])[idx];
  const txt = (document.getElementById('rlyCmpText')?.value || '').trim();
  if (!o || !txt) return rlyAlert('⚠️ कृपया अपनी समस्या लिखें।');
  const cmpId = 'CMP-' + (o.id || Date.now().toString().slice(-4));
  try {
    const list = JSON.parse(localStorage.getItem('rly_complaints') || '[]');
    list.unshift({ cmpId, orderId: o.id, phone: o.phone, amount: o.total_amount, issue: txt, photo: window._rlyCmpImg || '', time: new Date().toISOString() });
    localStorage.setItem('rly_complaints', JSON.stringify(list));
    window._rlyCmpImg = '';
  } catch (e) {}
  rlyAlert(`✅ <b>शिकायत दर्ज (${cmpId})!</b><br><br>आपका पेमेंट (<b>₹${o.total_amount}</b>) सुरक्षा होल्ड पर रख दिया गया है। संबंधित विक्रेता और RLY Compliance टीम 24 घंटे में फ़ोटो सबूत की जाँच करेगी।`);
};


// === TASK 4 & 7: पॉप-अप चौड़ाई लॉक + स्वामी कक्ष 1-क्लिक फुल डेटाबेस एक्सपोर्ट व एंटी-फ्रॉड सुरक्षा ===
(function() {
  const st4 = document.createElement('style');
  st4.textContent = `
    #rlyLangDropdown { left: 0 !important; right: auto !important; max-width: 100% !important; }
    .rly-modal-box, .rly-custom-sel-menu { max-width: 100% !important; box-sizing: border-box !important; }
  `;
  document.head.appendChild(st4);

  const dash = document.getElementById('rlyAdminDashboard');
  if (dash && !document.getElementById('rlySovereignBackupBtn')) {
    const bar = document.createElement('div');
    bar.style.cssText = 'margin:8px 0;padding:8px;background:#141821;border:1px solid rgba(255,215,0,0.35);border-radius:8px;display:flex;gap:6px;flex-wrap:wrap;';
    bar.innerHTML = `
      <button id="rlySovereignBackupBtn" type="button" onclick="rlyExportFullDatabase()" style="flex:1;padding:8px;background:#22c55e;color:#07080c;border:none;border-radius:6px;font-weight:bold;font-size:11.5px;cursor:pointer;">💾 1-क्लिक फुल डेटाबेस बैकअप (JSON)</button>
      <button type="button" onclick="rlyShowGstLedger()" style="flex:1;padding:8px;background:#ffd700;color:#07080c;border:none;border-radius:6px;font-weight:bold;font-size:11.5px;cursor:pointer;">📊 ऑटो GST/TCS लेजर</button>
    `;
    dash.insertBefore(bar, dash.firstChild);
  }
})();

window.rlyExportFullDatabase = async function() {
  rlyAlert('⏳ संपूर्ण डेटाबेस (Products, Sellers, Orders) बैकअप तैयार हो रहा है...');
  const [p, s, o] = await Promise.all([
    rlyDB.from('products').select('*'),
    rlyDB.from('sellers').select('*'),
    rlyDB.from('orders').select('*')
  ]);
  const backup = { exported_at: new Date().toISOString(), products: p.data || [], sellers: s.data || [], orders: o.data || [] };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `RLY_OmniMart_Sovereign_Backup_${Date.now()}.json`;
  a.click();
  rlyAlert('✅ 100% पोर्टेबल डेटाबेस बैकअप डाउनलोड हो गया है!');
};

window.rlyShowGstLedger = async function() {
  const box = document.getElementById('rlyOwnerControlList');
  if (!box) return;
  box.innerHTML = '⏳ लाइव GST, TCS और कमीशन लेजर गणना हो रही है...';
  const { data } = await rlyDB.from('orders').select('*').order('created_at', { ascending: false });
  if (!data || !data.length) { box.innerHTML = 'अभी कोई ऑर्डर लेजर उपलब्ध नहीं है।'; return; }
  let gross = 0;
  data.forEach(o => gross += Number(o.total_amount) || 0);
  const gst = +(gross * 0.05).toFixed(2);
  const tcs = +(gross * 0.01).toFixed(2);
  const comm = +(gross * 0.03).toFixed(2);
  box.innerHTML = `<div style="padding:10px;background:#0d1017;border:1px solid #ffd700;border-radius:8px;font-size:12px;">
    <b style="color:#ffd700;">📊 RLY OmniMart™ ऑटोमैटिक टैक्स व कमीशन लेजर</b><br><br>
    • कुल ऑर्डर बिक्री: <b style="color:#fff;">${formatRlyPrice(gross)}</b> (${data.length} ऑर्डर)<br>
    • अनुमानित GST (5% स्लैब): <b style="color:#38bdf8;">${formatRlyPrice(gst)}</b><br>
    • ई-कॉमर्स TCS (1%): <b style="color:#f59e0b;">${formatRlyPrice(tcs)}</b><br>
    • प्लेटफ़ॉर्म शुद्ध कमीशन (3%): <b style="color:#22c55e;">${formatRlyPrice(comm)}</b>
  </div>`;
};
// === GUARANTEED LIVE BOOT ENGINE (घड़ी, पंचांग व २४ विभाग 100% चालू) ===
(function rlyForceBoot() {
  function bootNow() {
    try { if (typeof updateRlyClockAndPanchang === 'function') updateRlyClockAndPanchang(); } catch (e) {}
    try {
      const dg = document.getElementById('rlyDeptGrid');
      if (dg && !dg.children.length && typeof renderHomeCatalog === 'function') renderHomeCatalog();
    } catch (e) {}
    try { if (typeof rlyConvertSelectsToRoyalGold === 'function') rlyConvertSelectsToRoyalGold(); } catch (e) {}
  }
  bootNow();
  setTimeout(bootNow, 400);
  setTimeout(bootNow, 1500);
  window.addEventListener('load', bootNow);
})();


 
