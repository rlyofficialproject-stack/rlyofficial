const SUPABASE_URL = 'https://' + 'mikqaarjhtdtvmrvntau' + '.supabase.co';
const SUPABASE_KEY = 'sb_publishable_fc9vD9qiZyJ_AQhEUZpo-g_oNbhaOLE';
const RLY_CASHFREE_URL = 'https://payments.' + 'cashfree.com' + '/forms?code=lyomnimart';
const rlyDB = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const RLY_DEPARTMENTS = [
  { id: 1, icon: '🌅', name: 'सुबह की शुरुआत व डेयरी', sub: 'दूध, दही, मक्खन, चाय, ब्रेड', kw: /दूध|दही|मक्खन|पनीर|ब्रेड|चाय|कॉफ़ी|शहद|ओट्स|डेयरी|milk|tea|amul/i },
  { id: 2, icon: '🪥', name: 'बाथरूम व ओरल केयर', sub: 'साबुन, टूथपेस्ट, शैम्पू, रेज़र', kw: /साबुन|टूथपेस्ट|ब्रश|शैम्पू|फेस|शेविंग|तौलिया|soap|lux|dove|colgate/i },
  { id: 3, icon: '🌾', name: 'राशन, आटा व चावल', sub: 'बासमती चावल, आटा, दाल, चीनी, मेवे', kw: /चावल|बासमती|आटा|दाल|चीनी|नमक|गेहूं|मेवे|राशन|rice|atta|dal/i },
  { id: 4, icon: '🛢️', name: 'खाद्य तेल व शुद्ध घी', sub: 'सरसों तेल, रिफ़ाइंड, देसी घी', kw: /तेल|सरसों|घी|रिफ़ाइंड|oil|ghee|fortune/i },
  { id: 5, icon: '🌶️', name: 'मसाले, अचार व सॉस', sub: 'हल्दी, मिर्च, गरम मसाला, मैगी, सॉस', kw: /मसाला|हल्दी|मिर्च|धनिया|अचार|सॉस|मैगी|पापड़|spice|masala/i },
  { id: 6, icon: '🍪', name: 'बिस्किट, नमकीन व मिठाई', sub: 'बिस्किट, चिप्स, चॉकलेट, मिठाई', kw: /बिस्किट|नमकीन|चिप्स|चॉकलेट|मिठाई|नाश्ता|biscuit|parle|haldiram/i },
  { id: 7, icon: '🥤', name: 'कोल्ड ड्रिंक्स व जूस', sub: 'जूस, एनर्जी ड्रिंक, शरबत, पानी', kw: /जूस|कोल्ड|ड्रिंक|शरबत|पानी|juice|drink|pepsi|real/i },
  { id: 8, icon: '🧼', name: 'घर की सफ़ाई व डिटर्जेंट', sub: 'सर्फ़, बर्तन लिक्विड, फ़िनाइल, झाड़ू', kw: /सर्फ़|डिटर्जेंट|फ़िनाइल|क्लीनर|झाड़ू|vim|surf|harpic/i },
  { id: 9, icon: '🍳', name: 'बर्तन व रसोई उपकरण', sub: 'स्टील-तांबा बर्तन, कुकर, चूल्हा, थर्मस', kw: /बर्तन|कुकर|चूल्हा|थर्मस|तवा|डिनर|जार|जग|steel|cooker|prestige/i },
  { id: 10, icon: '👔', name: 'पुरुषों के वस्त्र (Men)', sub: 'शर्ट, टी-शर्ट, जींस, पैंट, कुर्ता', kw: /शर्ट|टी-शर्ट|जींस|पैंट|कुर्ता|लोअर|सूट|shirt|pant|men|raymond/i },
  { id: 11, icon: '👗', name: 'महिलाओं के वस्त्र (Women)', sub: 'साड़ी, सलवार सूट, कुर्ती, लहंगा', kw: /साड़ी|कुर्ती|लहंगा|दुपट्टा|सलवार|saree|kurti|women/i },
  { id: 12, icon: '🧸', name: 'बच्चों के कपड़े व खिलौने', sub: 'बच्चों के कपड़े, डायपर, खिलौने', kw: /बच्चों|डायपर|खिलौने|बेबी|kids|baby|toy|diaper/i },
  { id: 13, icon: '👟', name: 'जूते, चप्पल व बैग्स', sub: 'स्पोर्ट्स शूज़, सैंडल, बैग, बेल्ट-पर्स', kw: /जूते|चप्पल|सैंडल|बैग|बेल्ट|पर्स|वॉलेट|shoe|sandal|bata|campus/i },
  { id: 14, icon: '💄', name: 'सौंदर्य व कॉस्मेटिक्स', sub: 'क्रीम, लोशन, परफ़्यूम, हेयर ऑयल', kw: /क्रीम|लोशन|परफ़्यूम|हेयर|लिपस्टिक|cream|beauty|lakme|nivea/i },
  { id: 15, icon: '🩺', name: 'स्वास्थ्य व आयुर्वेद', sub: 'च्यवनप्राश, प्रोटीन, विटामिन, मशीन', kw: /च्यवनप्राश|प्रोटीन|आयुर्वेद|दवा|बीपी|शुगर|health|dabur|patanjali/i },
  { id: 16, icon: '🪔', name: 'पूजा सामग्री व आध्यात्मिक', sub: 'अगरबत्ती, धूप, कपूर, पीतल मूर्ति, थाली', kw: /पूजा|अगरबत्ती|धूप|कपूर|मूर्ति|हवन|दीया|puja|agarbatti/i },
  { id: 17, icon: '📱', name: 'मोबाइल, लैपटॉप व गैजेट्स', sub: 'स्मार्टफोन, लैपटॉप, घड़ी, चार्जर', kw: /मोबाइल|स्मार्टफोन|लैपटॉप|घड़ी|चार्जर|ईयरफ़ोन|mobile|phone|samsung|vivo|oppo|oneplus/i },
  { id: 18, icon: '⚡', name: 'इलेक्ट्रॉनिक्स व बिजली सामान', sub: 'टीवी, फ्रिज, पंखे, मिक्सर, LED लाइट', kw: /टीवी|फ्रिज|पंखा|मिक्सर|आयरन|बल्ब|led|स्विच|tv|fan|havells|bajaj/i },
  { id: 19, icon: '🔋', name: 'इनवर्टर, बैटरी व सोलर', sub: 'स्मार्ट इनवर्टर, बैटरी, सोलर पैनल', kw: /इनवर्टर|बैटरी|सोलर|स्टेबलाइज़र|inverter|battery|solar|luminous/i },
  { id: 20, icon: '🛋️', name: 'घर सजावट, फर्नीचर व तिजोरी', sub: 'बेडशीट, पर्दे, कुर्सी-मेज़, तिजोरी', kw: /तिजोरी|लॉकर|बेडशीट|पर्दे|सोफ़ा|कुर्सी|झूमर|सजावट|safe|godrej|decor/i },
  { id: 21, icon: '🚗', name: 'वाहन, बाइक व ऑटो पार्ट्स', sub: 'कार, बाइक, टायर, इंजन ऑयल, हेलमेट', kw: /कार|बाइक|स्कूटर|टायर|हेलमेट|वैक्स|कोटिंग|ऑटो|scorpio|fortuner|car|bike/i },
  { id: 22, icon: '🚜', name: 'कृषि, सिंचाई व किसान यंत्र', sub: 'स्प्रे पंप, पाइप, मोटर पंप, खाद-बीज', kw: /कृषि|किसान|स्प्रे|पंप|पाइप|सिंचाई|खाद|बीज|ट्रैक्टर|agri|pump|pipe/i },
  { id: 23, icon: '🛠️', name: 'हार्डवेयर, पेंट व औज़ार', sub: 'ड्रिल, कटर मशीन, पेंट, ताले, फिटिंग', kw: /कटर|ड्रिल|मशीन|पेंट|ताले|हार्डवेयर|औज़ार|bosch|tool|paint/i },
  { id: 24, icon: '🌙', name: 'रात का आराम व मच्छर सुरक्षा', sub: 'मच्छर कॉइल/लिक्विड, मच्छरदानी, गद्दे', kw: /मच्छर|कॉइल|मच्छरदानी|गद्दे|नाइट|रूम|night|mosquito|mattress/i }
];

let allProducts = [];
let activeDept = null;
let rlyCart = [];
let currentAiContext = 'मुख्य स्टोर';

function rlyAlert(msg) {
  const m = document.getElementById('rlyAlertMsg');
  const w = document.getElementById('rlyAlertModal');
  if (m && w) { m.innerHTML = msg; w.style.display = 'flex'; }
}
function rlyOpenModal(id) { const el = document.getElementById(id); if (el) el.style.display = 'flex'; }
function rlyCloseModal(id) { const el = document.getElementById(id); if (el) el.style.display = 'none'; }

function assignDeptId(item) {
  if (item.dept_id && Number(item.dept_id) >= 1 && Number(item.dept_id) <= 24) return Number(item.dept_id);
  const text = `${item.category || ''} ${item.name || ''} ${item.company_name || ''}`;
  for (const d of RLY_DEPARTMENTS) {
    if (d.kw.test(text)) return d.id;
  }
  return 3;
}

function getProductImage(item) {
  if (item.image_url && item.image_url.startsWith('http')) return item.image_url;
  return '';
}

function renderDepartments() {
  const grid = document.getElementById('rlyDeptGrid');
  const sel = document.getElementById('admDeptSelect');
  if (grid) {
    grid.innerHTML = RLY_DEPARTMENTS.map(d => {
      const count = allProducts.filter(p => p._deptId === d.id).length;
      return `<div class="rly-dept-card" onclick="rlyEnterDept(${d.id})"><span class="rly-dept-icon">${d.icon}</span><div class="rly-dept-name">${d.id}. ${d.name}</div><div class="rly-dept-sub">${d.sub}</div><div style="margin-top:6px;font-size:11px;color:#22c55e;font-weight:bold;">${count} उत्पाद →</div></div>`;
    }).join('');
  }
  if (sel) {
    sel.innerHTML = RLY_DEPARTMENTS.map(d => `<option value="${d.id}">${d.id}. ${d.name}</option>`).join('');
  }
}

function buildProductCards(list) {
  if (!list || list.length === 0) {
    return '<div style="grid-column:1/-1;text-align:center;padding:24px;color:#a1a1aa;background:#11131a;border-radius:12px;border:1px dashed #d4af37;">इस खांचे में अभी उत्पाद लोड हो रहे हैं। ऊपर स्वामी कक्ष से नए उत्पाद तुरंत जोड़ें।</div>';
  }
  return list.slice(0, 120).map(item => {
    const img = getProductImage(item);
    const d = RLY_DEPARTMENTS.find(x => x.id === item._deptId) || RLY_DEPARTMENTS[0];
    const fallbackBox = `<div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,#181c28,#090a0f);"><span style="font-size:48px;">${d.icon}</span><span style="font-size:10px;color:#ffd700;margin-top:4px;font-weight:bold;">RLY VERIFIED HD</span></div>`;
    const mediaHtml = img
      ? `<img src="${img}" alt="${item.name}" class="rly-prod-img" loading="lazy" onerror="this.parentElement.innerHTML='${fallbackBox.replace(/"/g, '&quot;')}'">`
      : fallbackBox;
    const comp = item.company_name || 'RLY Verified';
    const mrpHtml = item.mrp ? `<span class="rly-prod-mrp">₹${item.mrp}</span>` : '';
    const badge = item.offer_tag || 'मिल रेट';
    const safeName = String(item.name || '').replace(/'/g, "\\'");
    return `<div class="rly-prod-card"><div class="rly-prod-img-wrap">${mediaHtml}<span class="rly-prod-badge">🔥 ${badge}</span></div><div class="rly-prod-body"><div><div class="rly-prod-comp">${comp}</div><div class="rly-prod-title">${item.name}</div></div><div><div class="rly-prod-price-row"><span class="rly-prod-price">₹${item.price}</span>${mrpHtml}</div><button type="button" class="rly-add-cart-btn" onclick="rlyAddToCart('${safeName}', ${Number(item.price) || 0})">+ टोकरी में जोड़ें</button></div></div></div>`;
  }).join('');
  }
function rlyEnterDept(deptId) {
  activeDept = RLY_DEPARTMENTS.find(d => d.id === deptId);
  if (!activeDept) return;
  document.getElementById('rlyHomeLobby').style.display = 'none';
  document.getElementById('rlyDeptStoreView').style.display = 'block';
  document.getElementById('rlyActiveDeptIcon').innerText = activeDept.icon;
  document.getElementById('rlyActiveDeptTitle').innerText = `${activeDept.id}. ${activeDept.name}`;
  document.getElementById('rlyActiveDeptSub').innerText = `${activeDept.sub} — सभी कंपनियों के उत्पाद`;
  document.getElementById('rlyDeptSearchInput').value = '';
  document.getElementById('rlyDeptAiTrigger').onclick = () => rlyOpenAI(activeDept.name);
  document.getElementById('rlyDeptProductGrid').innerHTML = buildProductCards(allProducts.filter(p => p._deptId === activeDept.id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function rlyGoHome() {
  activeDept = null;
  document.getElementById('rlyDeptStoreView').style.display = 'none';
  document.getElementById('rlyHomeLobby').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function rlyGlobalFilter(q) {
  const query = q.toLowerCase().trim();
  const filtered = !query ? allProducts : allProducts.filter(p => `${p.name} ${p.company_name} ${p.category}`.toLowerCase().includes(query));
  document.getElementById('rlyHomeProductGrid').innerHTML = buildProductCards(filtered);
}

function rlyDeptFilter(q) {
  if (!activeDept) return;
  const query = q.toLowerCase().trim();
  const deptItems = allProducts.filter(p => p._deptId === activeDept.id);
  document.getElementById('rlyDeptProductGrid').innerHTML = buildProductCards(!query ? deptItems : deptItems.filter(p => `${p.name} ${p.company_name}`.toLowerCase().includes(query)));
}

function rlyStartVoice(mode) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return rlyAlert('🎤 कृपया सर्च बॉक्स में लिखकर खोजें।');
  const rec = new SR();
  rec.lang = 'hi-IN';
  rlyAlert('🎤 <b>सुन रहा हूँ...</b> उत्पाद का नाम बोलें...');
  rec.onresult = (e) => {
    const text = e.results?.[0]?.[0]?.transcript || '';
    rlyCloseModal('rlyAlertModal');
    if (mode === 'dept' && activeDept) { document.getElementById('rlyDeptSearchInput').value = text; rlyDeptFilter(text); }
    else if (mode === 'ai') { document.getElementById('rlyAiUserInput').value = text; rlySendAiQuery(); }
    else { document.getElementById('rlyGlobalSearch').value = text; rlyGlobalFilter(text); }
  };
  rec.onerror = () => rlyAlert('⚠️ आवाज़ साफ़ नहीं मिली, पुनः प्रयास करें।');
  rec.start();
}


  function rlyOpenAI(contextName) {
  currentAiContext = contextName;
  document.getElementById('rlyAiModalTitle').innerText = `🤖 RLY AI — ${contextName}`;
  document.getElementById('rlyAiChatBox').innerHTML = `<div style="color:#ffd700;margin-bottom:6px;"><b>RLY AI:</b> नमस्ते! आप अभी <b>${contextName}</b> में हैं। हमारे पास 24 विभागों में ${allProducts.length}+ उत्पाद मिल रेट पर उपलब्ध हैं। किसी भी सामान का नाम बोलें या लिखें!</div>`;
  rlyOpenModal('rlyAiModal');
}

function rlySendAiQuery() {
  const inp = document.getElementById('rlyAiUserInput');
  const box = document.getElementById('rlyAiChatBox');
  const q = inp.value.trim();
  if (!q) return;
  box.innerHTML += `<div style="color:#fff;margin:4px 0;"><b>आप:</b> ${q}</div>`;
  inp.value = '';

  const stopWords = /क्या|है|हैं|का|की|के|को|में|से|पर|और|या|बताओ|बताइए|दिखाओ|चाहिए|मिलेगा|मिल|जाएगा|कब|तक|कितने|प्रोडक्ट|कंपनी|आपकी|माइक|इस्तेमाल|कर|रहा|हूँ|ही|तो|कुछ|नहीं/gi;
  const keywords = q.toLowerCase().replace(stopWords, ' ').split(/\s+/).filter(w => w.length >= 2);

  let matches = [];
  if (keywords.length > 0) {
    matches = allProducts.filter(p => {
      const hay = `${p.name} ${p.company_name} ${p.category}`.toLowerCase();
      return keywords.some(k => hay.includes(k));
    }).slice(0, 5);
  }

  let reply = '';
  if (matches.length > 0) {
    reply = `आपके लिए ये मिल-रेट उत्पाद उपलब्ध हैं:<br>` + matches.map(m => `• <b>${m.name}</b> (${m.company_name || 'RLY'}) — <b style="color:#22c55e;">₹${m.price}</b>`).join('<br>');
  } else {
    const sample = allProducts.slice(0, 4);
    reply = `हमारे स्टोर में 24 विभागों के <b>${allProducts.length}+ उत्पाद</b> उपलब्ध हैं (जैसे: ${sample.map(s => s.name).join(', ')})। कृपया सामान का नाम (जैसे <i>चावल, तेल, शर्ट, साड़ी, इनवर्टर, कुकर</i>) लिखें या माइक से बोलें।`;
  }
  box.innerHTML += `<div style="color:#ffd700;margin:4px 0 8px 0;"><b>RLY AI:</b> ${reply}</div>`;
  box.scrollTop = box.scrollHeight;
}

function rlyAddToCart(name, price) {
  rlyCart.push({ name, price: Number(price) || 0 });
  document.getElementById('rlyCartBadge').innerText = rlyCart.length;
  rlyAlert(`✅ <b>${name}</b> टोकरी में जोड़ दिया गया है!`);
}

function rlyOpenCart() {
  const list = document.getElementById('rlyCartItemsList');
  const totalEl = document.getElementById('rlyCartTotalText');
  if (rlyCart.length === 0) { list.innerHTML = 'टोकरी खाली है।'; totalEl.innerText = 'कुल: ₹0'; }
  else {
    let sum = 0;
    list.innerHTML = rlyCart.map((it, i) => { sum += it.price; return `<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #222;"><span>${i + 1}. ${it.name}</span><b style="color:#ffd700;">₹${it.price}</b></div>`; }).join('');
    totalEl.innerText = `कुल देय राशि: ₹${sum}`;
  }
  rlyOpenModal('rlyCartModal');
}
    

async function rlySubmitOrder() {
  const name = document.getElementById('rlyCustName').value.trim();
  const phone = document.getElementById('rlyCustPhone').value.trim();
  const addr = document.getElementById('rlyCustAddress').value.trim();
  if (!rlyCart.length || !name || !phone || !addr) return rlyAlert('⚠️ टोकरी, नाम, फ़ोन और पता भरें।');
  const total = rlyCart.reduce((s, it) => s + it.price, 0);
  const { data: inserted, error } = await rlyDB.from('orders').insert([{ customer_name: name, phone, address: addr, items: JSON.stringify(rlyCart), total_amount: total }]).select().single();
  if (error) return rlyAlert('⚠️ ऑर्डर सेव करने में त्रुटि हुई, पुनः प्रयास करें।');
  rlyCart = [];
  document.getElementById('rlyCartBadge').innerText = '0';
  rlyCloseModal('rlyCartModal');
  rlyAlert(`⏳ <b>₹${total}</b> का सुरक्षित फिक्स्ड पेमेंट गेटवे खुल रहा है...`);
  try {
    const { data: cfData } = await rlyDB.functions.invoke('create-cashfree-order', { body: { amount: total, customer_name: name, phone, order_id: inserted?.id || Date.now() } });
    if (cfData?.link_url) { window.location.href = cfData.link_url; }
    else { window.location.href = RLY_CASHFREE_URL; }
  } catch (e) {
    window.location.href = RLY_CASHFREE_URL;
  }
}

async function rlyTrackMyOrders() {
  const phone = document.getElementById('rlyTrackPhoneInput').value.trim();
  const box = document.getElementById('rlyTrackResults');
  if (phone.length < 10) return rlyAlert('⚠️ 10 अंकों का मोबाइल नंबर डालें।');
  box.innerHTML = '⏳ जाँच हो रही है...';
  const { data } = await rlyDB.from('orders').select('*').eq('phone', phone).order('created_at', { ascending: false }).limit(5);
  box.innerHTML = (!data || !data.length) ? 'कोई ऑर्डर नहीं मिला।' : data.map((o, i) => `<div style="padding:6px;border-bottom:1px solid #2b2e3d;"><b>#${i + 1} ${o.customer_name}</b> — ₹${o.total_amount || 0}<br>${o.address}</div>`).join('');
}

async function rlyOpenAdminGate() {
  rlyOpenModal('rlyAdminModal');
  const { data: { session } } = await rlyDB.auth.getSession();
  if (session) { document.getElementById('rlyAdminAuthBox').style.display = 'none'; document.getElementById('rlyAdminDashboard').style.display = 'block'; }
}

async function rlyLoginAdmin() {
  const email = document.getElementById('rlyAdminEmail').value.trim();
  const password = document.getElementById('rlyAdminPass').value.trim();
  const { error } = await rlyDB.auth.signInWithPassword({ email, password });
  if (error) return rlyAlert('❌ सही एडमिन ईमेल व पासवर्ड डालें।');
  document.getElementById('rlyAdminAuthBox').style.display = 'none';
  document.getElementById('rlyAdminDashboard').style.display = 'block';
}

async function rlyUploadSingleProduct() {
  const dept_id = Number(document.getElementById('admDeptSelect').value);
  const company_name = document.getElementById('admComp').value.trim() || 'RLY Partner';
  const name = document.getElementById('admName').value.trim();
  const image_url = document.getElementById('admImgUrl').value.trim();
  const price = Number(document.getElementById('admPrice').value) || 0;
  const mrp = Number(document.getElementById('admMrp').value) || null;
  const offer_tag = document.getElementById('admOfferTag').value.trim() || 'मिल रेट';
  if (!name || price <= 0) return rlyAlert('⚠️ उत्पाद का नाम और रेट भरें।');
  const { error } = await rlyDB.from('products').insert([{ company_name, name, category: RLY_DEPARTMENTS[dept_id - 1].name, price, mrp, description: offer_tag, image_url, dept_id, offer_tag }]);
  if (error) return rlyAlert('⚠️ अपलोड विफल: Supabase कॉलम व लॉगिन जाँचें।');
  rlyAlert(`✅ <b>${name}</b> लाइव हो गया!`);
  loadAllCatalog();
}

async function rlyUploadBulkProducts() {
  const raw = document.getElementById('admBulkText').value.trim();
  if (!raw) return rlyAlert('⚠️ बल्क उत्पाद लिस्ट पेस्ट करें।');
  const rows = raw.split('\n').map(l => l.split('|').map(x => x.trim())).filter(p => p.length >= 4);
  if (!rows.length) return rlyAlert('⚠️ सही फ़ॉर्मेट लिखें: विभाग_नंबर | कंपनी | उत्पाद नाम | थोक रेट | MRP | फ़ोटो_लिंक');
  const records = rows.map(p => {
    const dId = Number(p[0]) || 3;
    const deptObj = RLY_DEPARTMENTS[dId - 1] || RLY_DEPARTMENTS[2];
    return {
      dept_id: dId,
      company_name: p[1] || 'RLY',
      name: p[2],
      category: deptObj.name,
      price: Number(p[3]) || 0,
      mrp: p[4] ? Number(p[4]) : null,
      image_url: p[5] || '',
      offer_tag: 'मिल रेट'
    };
  });
  const { error } = await rlyDB.from('products').insert(records);
  if (error) return rlyAlert('⚠️ बल्क अपलोड विफल: एडमिन लॉगिन व कॉलम जाँचें।');
  document.getElementById('admBulkText').value = '';
  rlyAlert(`🚀 ${records.length} उत्पाद लाइव हो गए!`);
  loadAllCatalog();
}
async function rlyViewAdminOrders() {
  const box = document.getElementById('admOrdersList');
  const { data } = await rlyDB.from('orders').select('*').order('id', { ascending: false }).limit(20);
  box.innerHTML = (!data || !data.length) ? 'कोई ऑर्डर नहीं।' : data.map((o, i) => {
    let list = '';
    try { list = JSON.parse(o.items || '[]').map(x => `${x.name} (₹${x.price})`).join(', '); } catch (e) { list = o.items || ''; }
    const dt = o.created_at ? new Date(o.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }) : 'समय उपलब्ध नहीं';
    return `<div style="padding:8px 5px;border-bottom:1px solid #2b2e3d;line-height:1.5;"><b style="color:#ffd700;">${i + 1}. ${o.customer_name}</b> (${o.phone}) — <b style="color:#22c55e;">₹${o.total_amount || 0}</b><br><span style="color:#38bdf8;font-size:12px;">🕒 तारीख व समय: ${dt}</span><br><span style="color:#e4e4e7;">📍 पता: ${o.address || 'उपलब्ध नहीं'}</span><br><span style="color:#a1a1aa;font-size:12px;">🛒 सामान: ${list}</span></div>`;
  }).join('');
}

let currentRlyLang = 'hi';

const RLY_LANGUAGES = [
  { code: 'hi', label: '🇮🇳 हिंदी (Hindi)', locale: 'hi-IN', head: '🏛️ सुबह से रात तक — २४ स्टोर खांचे', offer: 'महा-त्योहार व शादी सीज़न ऑफ़र: २,०००+ अंतर्राष्ट्रीय व भारतीय कंपनियों के सामान पर सीधा मिल रेट | 0% विज्ञापन | सुरक्षित होम डिलीवरी' },
  { code: 'en', label: '🌐 English (Global)', locale: 'en-IN', head: '🏛️ Morning to Night — 24 Store Departments', offer: 'Grand Festival & Wedding Season Offer: Direct Mill Rate on 2,000+ International & Indian Brands | 0% Ads | Safe Home Delivery' },
  { code: 'bho', label: '🇮🇳 भोजपुरी (Bhojpuri)', locale: 'hi-IN', head: '🏛️ बिहान से रात ले — २४ गो खांचा', offer: 'महा-तिहार आ शादी सीज़न ऑफ़र: २,०००+ देसी आ विदेशी कंपनी के सामान पर सीधा मिल रेट | 0% प्रचार | सुरक्षित होम डिलीवरी' },
  { code: 'mr', label: '🇮🇳 मराठी (Marathi)', locale: 'mr-IN', head: '🏛️ सकाळपासून रात्रीपर्यंत — २४ विभाग', offer: 'महा-सण आणि लग्नसराई ऑफर: २,०००+ आंतरराष्ट्रीय व भारतीय कंपन्यांच्या मालावर थेट मिल रेट | 0% जाहिरात | सुरक्षित होम डिलिव्हरी' },
  { code: 'gu', label: '🇮🇳 ગુજરાતી (Gujarati)', locale: 'gu-IN', head: '🏛️ સવારથી રાત સુધી — ૨૪ વિભાગો', offer: 'મહા-તહેવાર અને લગ્ન સીઝન ઑફર: ૨,००૦+ આંતરરાષ્ટ્રીય અને ભારતીય કંપનીઓના સામાન પર સીધો મિલ રેટ | 0% જાહેરાત | સુરક્ષિત હોમ ડિલિવરી' },
  { code: 'pa', label: '🇮🇳 ਪੰਜਾਬੀ (Punjabi)', locale: 'pa-IN', head: '🏛️ ਸਵੇਰ ਤੋਂ ਰਾਤ ਤੱਕ — 24 ਸਟੋਰ ਵਿਭਾਗ', offer: 'ਮਹਾਂ-ਤਿਉਹਾਰ ਅਤੇ ਵਿਆਹ ਸੀਜ਼ਨ ਆਫ਼ਰ: 2,000+ ਅੰਤਰਰਾਸ਼ਟਰੀ ਅਤੇ ਭਾਰਤੀ ਕੰਪਨੀਆਂ ਦੇ ਸਮਾਨ \'ਤੇ ਸਿੱਧਾ ਮਿੱਲ ਰੇਟ | 0% ਇਸ਼ਤਿਹਾਰ | ਸੁਰੱਖਿਅਤ ਹੋਮ ਡਿਲੀਵਰੀ' },
  { code: 'bn', label: '🇮🇳 বাংলা (Bengali)', locale: 'bn-IN', head: '🏛️ সকাল থেকে রাত — ২৪টি স্টোর বিভাগ', offer: 'মহা-উৎসব ও বিয়ের মরসুম অফার: ২,০০০+ আন্তর্জাতিক ও ভারতীয় কোম্পানির পণ্যে সরাসরি মিল রেট | ০% বিজ্ঞাপন | নিরাপদ হোম ডেলিভারি' },
  { code: 'ta', label: '🇮🇳 தமிழ் (Tamil)', locale: 'ta-IN', head: '🏛️ காலை முதல் இரவு வரை — 24 கடை பிரிவுகள்', offer: 'மாபெரும் திருவிழா & திருமண சீசன் சலுகை: 2,000+ சர்வதேச & இந்திய நிறுவன பொருட்களுக்கு நேரடி மில் விலை | 0% விளம்பரம் | பாதுகாப்பான ஹோம் டெலிவரி' },
  { code: 'te', label: '🇮🇳 తెలుగు (Telugu)', locale: 'te-IN', head: '🏛️ ఉదయం నుండి రాత్రి వరకు — 24 స్టోర్ విభాగాలు', offer: 'మహా పండుగ & పెళ్లిళ్ల సీజన్ ఆఫర్: 2,000+ అంతర్జాతీయ & భారతీయ కంపెనీల వస్తువులపై నేరుగా మిల్లు ధర | 0% ప్రకటనలు | సురక్షిత హోమ్ డెలివరీ' },
  { code: 'kn', label: '🇮🇳 ಕನ್ನಡ (Kannada)', locale: 'kn-IN', head: '🏛️ ಬೆಳಿಗ್ಗೆಯಿಂದ ರಾತ್ರಿಯವರೆಗೆ — 24 ವಿಭಾಗಗಳು', offer: 'ಮಹಾ ಹಬ್ಬ ಮತ್ತು ಮದುವೆ ಸೀಸನ್ ಆಫರ್: 2,000+ ಅಂತರರಾಷ್ಟ್ರೀಯ ಮತ್ತು ಭಾರತೀಯ ಕಂಪನಿಗಳ ವಸ್ತುಗಳ ಮೇಲೆ ನೇರ ಮಿಲ್ ದರ | 0% ಜಾಹೀರಾತು | ಸುರಕ್ಷಿತ ಹೋಮ್ ಡೆಲಿವರಿ' },
  { code: 'ml', label: '🇮🇳 മലയാളം (Malayalam)', locale: 'ml-IN', head: '🏛️ രാവിലെ മുതൽ രാത്രി വരെ — 24 വിഭാഗങ്ങൾ', offer: 'മഹാ ഉത്സവ & വിവാഹ സീസൺ ഓഫർ: 2,000+ അന്താരാഷ്ട്ര & ഇന്ത്യൻ കമ്പനികളുടെ ഉൽപ്പന്നങ്ങൾക്ക് നേരിട്ട് മിൽ നിരക്ക് | 0% പരസ്യം | സുരക്ഷിത ഹோம் ഡെലിവറി' },
  { code: 'or', label: '🇮🇳 ଓଡ଼ିଆ (Odia)', locale: 'or-IN', head: '🏛️ ସକାଳୁ ରାତି ପର୍ଯ୍ୟନ୍ତ — ୨୪ଟି ବିଭାଗ', offer: 'ମହା-ପର୍ବ ଓ ବିବାହ ସିଜନ୍ ଅଫର୍: ୨,୦୦୦+ ଆନ୍ତର୍ଜାତୀୟ ଓ ଭାରତୀୟ କମ୍ପାନୀ ସାମଗ୍ରୀ ଉପରେ ସିଧା ମିଲ୍ ଦର | 0% ବିଜ୍ଞାପନ | ସୁରକ୍ଷିତ ହୋମ୍ ଡେଲିଭରି' },
  { code: 'as', label: '🇮🇳 অসমীয়া (Assamese)', locale: 'as-IN', head: '🏛️ ৰাতিপুৱাৰ পৰা ৰাতিলৈ — ২৪টা বিভাগ', offer: 'মহা-উৎসৱ আৰু বিবাহৰ বতৰৰ অফাৰ: ২,০০০+ আন্তঃৰাষ্ট্ৰীয় আৰু ভাৰতীয় কোম্পানীৰ সামগ্ৰীত পোনপটীয়া মিলৰ দাম | ০% বিজ্ঞাপন | সুৰক্ষিত হোম ডেলিভাৰী' },
  { code: 'ur', label: '🇮🇳 اردو (Urdu)', locale: 'ur-IN', head: '🏛️ صبح سے رات تک — 24 اسٹور شعبہ جات', offer: 'عظیم تہوار اور شادی سیزن آفر: 2,000+ بین الاقوامی اور ہندوستانی کمپنیوں کے سامان پر براہ راست مل ریٹ | 0% اشتہارات | محفوظ ہوم ڈیلیوری' },
  { code: 'ne', label: '🇳🇵 नेपाली (Nepali)', locale: 'ne-NP', head: '🏛️ बिहानदेखि रातिसम्म — २४ स्टोर विभागहरू', offer: 'महा-चाडपर्व र विवाह सिजन अफर: २,०००+ अन्तर्राष्ट्रिय र भारतीय कम्पनीका सामानमा सिधा मिल रेट | ०% विज्ञापन | सुरक्षित होम डेलिभरी' },
  { code: 'ar', label: '🇦🇪 العربية (Arabic)', locale: 'ar-SA', head: '🏛️ من الصباح إلى الليل — 24 قسم متجر', offer: 'عرض المهرجانات وموسم الزفاف: أسعار المصنع مباشرة على أكثر من 2,000 علامة تجارية عالمية وهندية | 0% إعلانات | توصيل منزلي آمن' },
  { code: 'es', label: '🇪🇸 Español (Spanish)', locale: 'es-ES', head: '🏛️ De la mañana a la noche — 24 Departamentos', offer: 'Gran Oferta de Festivales y Bodas: Precio directo de fábrica en más de 2,000 marcas internacionales e indias | 0% Anuncios | Entrega segura' },
  { code: 'fr', label: '🇫🇷 Français (French)', locale: 'fr-FR', head: '🏛️ Du matin au soir — 24 Départements', offer: 'Grande Offre Festivals & Mariages : Prix direct usine sur plus de 2 000 marques internationales et indiennes | 0% Publicité | Livraison à domicile sûre' },
  { code: 'de', label: '🇩🇪 Deutsch (German)', locale: 'de-DE', head: '🏛️ Von morgens bis abends — 24 Abteilungen', offer: 'Großes Festival- & Hochzeitsangebot: Direkter Fabrikpreis auf über 2.000 internationale & indische Marken | 0% Werbung | Sichere Lieferung' },
  { code: 'ru', label: '🇷🇺 Русский (Russian)', locale: 'ru-RU', head: '🏛️ С утра до ночи — 24 отдела магазина', offer: 'Большая праздничная и свадебная акция: прямые цены фабрик на 2 000+ мировых и индийских брендов | 0% рекламы | Безопасная доставка' },
  { code: 'zh', label: '🇨🇳 中文 (Chinese)', locale: 'zh-CN', head: '🏛️ 从早到晚 — 24个商店部门', offer: '盛大节日与婚庆季特惠：2,000+国际及印度品牌工厂直供价 | 0%广告 | 安全送货上门' },
  { code: 'ja', label: '🇯🇵 日本語 (Japanese)', locale: 'ja-JP', head: '🏛️ 朝から夜まで — 24のストア部門', offer: 'グランドフェスティバル＆ウェディングセール：2,000以上の国際・インドブランドが工場直送価格 | 広告0% | 安全な宅配便' },
  { code: 'ko', label: '🇰🇷 한국어 (Korean)', locale: 'ko-KR', head: '🏛️ 아침부터 밤까지 — 24개 매장 부서', offer: '대축제 및 웨딩 시즌 특가: 2,000개 이상의 글로벌 및 인도 브랜드 공장 직거래가 | 광고 0% | 안전한 홈 딜리버리' },
  { code: 'pt', label: '🇧🇷 Português (Portuguese)', locale: 'pt-BR', head: '🏛️ De manhã à noite — 24 Departamentos', offer: 'Grande Oferta de Festivais e Casamentos: Preço direto de fábrica em mais de 2.000 marcas internacionais e indias | 0% Anúncios' },
  { code: 'it', label: '🇮🇹 Italiano (Italian)', locale: 'it-IT', head: '🏛️ Dalla mattina alla sera — 24 Reparti', offer: 'Grande Offerta Festival e Matrimoni: Prezzo diretto di fabbrica su oltre 2.000 marchi internazionali e indiani | 0% Pubblicità' },
  { code: 'tr', label: '🇹🇷 Türkçe (Turkish)', locale: 'tr-TR', head: '🏛️ Sabahtan Geceye — 24 Mağaza Bölümü', offer: 'Büyük Festival ve Düğün Sezonu Fırsatı: 2.000+ Uluslararası ve Hint Markasında Doğrudan Fabrika Fiyatı | %0 Reklam | Güvenli Teslimat' },
  { code: 'fa', label: '🇮🇷 فارسی (Persian)', locale: 'fa-IR', head: '🏛️ از صبح تا شب — ۲۴ بخش فروشگاه', offer: 'پیشنهاد ویژه جشنواره‌ها و فصل عروسی: قیمت مستقیم کارخانه برای بیش از ۲۰۰۰ برند بین‌المللی و هندی | ۰٪ تبلیغات | تحویل ایمن درب منزل' },
  { code: 'id', label: '🇮🇩 Bahasa Indonesia', locale: 'id-ID', head: '🏛️ Pagi hingga Malam — 24 Departemen Toko', offer: 'Promo Besar Festival & Musim Pernikahan: Harga Langsung Pabrik untuk 2.000+ Merek Internasional & India | 0% Iklan | Pengiriman Aman' },
  { code: 'th', label: '🇹🇭 ไทย (Thai)', locale: 'th-TH', head: '🏛️ เช้าจรดค่ำ — 24 แผนกร้านค้า', offer: 'ข้อเสนอพิเศษเทศกาลและฤดูแต่งงาน: ราคาตรงจากโรงงานกว่า 2,000 แบรนด์ชั้นนำ | โฆษณา 0% | จัดส่งถึงบ้านอย่างปลอดภัย' },
  { code: 'vi', label: '🇻🇳 Tiếng Việt (Vietnamese)', locale: 'vi-VN', head: '🏛️ Từ sáng đến đêm — 24 Gian hàng', offer: 'Ưu đãi Lớn Mùa Lễ hội & Cưới hỏi: Giá gốc trực tiếp từ nhà máy cho hơn 2.000 thương hiệu quốc tế & Ấn Độ | 0% Quảng cáo' },
  { code: 'sw', label: '🇰🇪 Kiswahili (Swahili)', locale: 'sw-KE', head: '🏛️ Asubuhi hadi Usiku — Idara 24 za Duka', offer: 'Ofa Kuu ya Sikukuu na Harusi: Bei ya Moja kwa Moja ya Kiwandani kwa Chapa 2,000+ za Kimataifa na India | 0% Matangazo' }
];

function renderRlyLangMenu() {
  const box = document.getElementById('rlyLangDropdown');
  if (!box) return;
  box.innerHTML = RLY_LANGUAGES.map(l =>
    `<div onclick="rlyChangeLang('${l.code}')" style="padding:7px 10px; color:${l.code === currentRlyLang ? '#000' : '#ffd700'}; background:${l.code === currentRlyLang ? '#ffd700' : 'transparent'}; font-weight:bold; font-size:12.5px; border-radius:6px; cursor:pointer; border-bottom:1px solid #1e2230;">${l.label}</div>`
  ).join('');
}

function rlyToggleLangList() {
  const box = document.getElementById('rlyLangDropdown');
  if (!box) return;
  renderRlyLangMenu();
  box.style.display = (box.style.display === 'none' || !box.style.display) ? 'block' : 'none';
}

function updateRlyHeadlineAndClock() {
  const now = new Date();
  const langObj = RLY_LANGUAGES.find(x => x.code === currentRlyLang) || RLY_LANGUAGES[0];
  const timeStr = now.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
  const engDateStr = now.toLocaleDateString(langObj.locale, { timeZone: 'Asia/Kolkata', weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
  let panchangStr = '';
  try {
    panchangStr = new Intl.DateTimeFormat(langObj.locale + '-u-ca-indian', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric' }).format(now);
  } catch (e) { panchangStr = 'भारतीय पंचांग'; }
  const cEl = document.getElementById('rlyLiveClock');
  const dEl = document.getElementById('rlyEngDate');
  const pEl = document.getElementById('rlyIndianPanchang');
  if (cEl) cEl.innerText = `🕒 ${timeStr} IST`;
  if (dEl) dEl.innerText = `📅 ${engDateStr}`;
  if (pEl) pEl.innerText = `🪔 ${panchangStr}`;
  const banner = document.getElementById('rlyFestivalBanner');
  if (banner) banner.innerText = `🎉 ${langObj.offer}`;
}

function rlyChangeLang(lang) {
  currentRlyLang = lang;
  const langObj = RLY_LANGUAGES.find(x => x.code === lang) || RLY_LANGUAGES[0];
  const parts = langObj.label.split(' ');
  const btn = document.getElementById('rlyLangBtn');
  if (btn) btn.innerText = `${parts[0]} ${parts[1]} ▾`;
  const box = document.getElementById('rlyLangDropdown');
  if (box) box.style.display = 'none';
  const hEl = document.getElementById('rlyDeptHeading');
  if (hEl) hEl.innerText = langObj.head;
  updateRlyHeadlineAndClock();
}

async function loadAllCatalog() {
  renderDepartments();
  try {
    const { count } = await rlyDB.from('products').select('*', { count: 'exact', head: true });
    const { data } = await rlyDB.from('products').select('*').order('id', { ascending: false }).range(0, 2499);
    if (data) {
      allProducts = data.map(item => ({ ...item, _deptId: assignDeptId(item) }));
      const total = (typeof count === 'number' && count > allProducts.length) ? count : allProducts.length;
      document.getElementById('rlyLiveCounter').innerText = `🟢 2,000+ ब्रांड्स | ${total.toLocaleString('en-IN')}+ लाइव उत्पाद`;
      renderDepartments();
      document.getElementById('rlyHomeProductGrid').innerHTML = buildProductCards(allProducts);
    }
  } catch (e) {}
}

window.addEventListener('DOMContentLoaded', () => {
  renderRlyLangMenu();
  updateRlyHeadlineAndClock();
  setInterval(updateRlyHeadlineAndClock, 1000);
  loadAllCatalog();
});

let ownerPendingMediaBase64 = null;
let ownerPendingMediaMime = 'image/jpeg';
let ownerChatHistory = [];

function rlyClearOwnerAi() {
  ownerChatHistory = [];
  const box = document.getElementById('rlyOwnerAiBox');
  if (box) box.innerHTML = '<div style="color:#ffd700;"><b>RLY Master AI:</b> चैट साफ़ हो गई है। अनलिमिटेड नया संवाद शुरू करें!</div>';
}

function rlyHandleOwnerMedia(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  if (file.size > 18 * 1024 * 1024) return rlyAlert('⚠️ फ़ाइल 18MB से छोटी चुनें ताकि तुरंत रिसर्च हो सके।');
  ownerPendingMediaMime = file.type || 'image/jpeg';
  const prev = document.getElementById('rlyOwnerMediaPreview');
  if (prev) { prev.style.display = 'block'; prev.innerText = `⏳ फ़ाइल लोड हो रही है: ${file.name}...`; }
  const reader = new FileReader();
  reader.onload = (e) => {
    const res = String(e.target.result || '');
    ownerPendingMediaBase64 = res.split(',')[1] || null;
    const tag = ownerPendingMediaMime.startsWith('video/') ? '🎥 वीडियो' : '📷 फ़ोटो';
    if (prev) prev.innerText = `${tag} रिसर्च के लिए तैयार: ${file.name}`;
  };
  reader.readAsDataURL(file);
}

function rlyCopyAiReply(btn) {
  const raw = btn.getAttribute('data-copy') || '';
  navigator.clipboard.writeText(decodeURIComponent(raw));
  btn.innerText = '✅ कॉपी हो गया';
  setTimeout(() => { btn.innerText = '📋 उत्तर कॉपी करें'; }, 2000);
}

const RLY_GEMINI_KEY = localStorage.getItem('rly_gemini_key') || '';
let ownerVoiceRec = null;
let isOwnerRecording = false;
let ownerConfirmedText = '';

function rlyStartOwnerVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return rlyAlert('🎤 कृपया कीबोर्ड माइक का उपयोग करें।');
  const inp = document.getElementById('rlyOwnerAiInput');

  if (isOwnerRecording) {
    isOwnerRecording = false;
    if (ownerVoiceRec) { try { ownerVoiceRec.stop(); } catch (e) {} }
    if (inp) inp.placeholder = 'यहाँ 1,000+ लाइनों का कोड पेस्ट करें या अपना सवाल लिखें...';
    return;
  }

  isOwnerRecording = true;
  ownerConfirmedText = inp && inp.value ? inp.value.trim() : '';
  if (inp) inp.placeholder = '🔴 सुन रहा हूँ (अनलिमिटेड बोलें)... रोकने के लिए फिर 🎤 दबाएं';

  function startSegment() {
    if (!isOwnerRecording) return;
    ownerVoiceRec = new SR();
    ownerVoiceRec.lang = 'hi-IN';
    ownerVoiceRec.continuous = false;
    ownerVoiceRec.interimResults = false;

    ownerVoiceRec.onresult = (e) => {
      const piece = (e.results?.[0]?.[0]?.transcript || '').trim();
      if (piece) {
        ownerConfirmedText = (ownerConfirmedText ? ownerConfirmedText + ' ' : '') + piece;
        if (inp) inp.value = ownerConfirmedText;
      }
    };

    ownerVoiceRec.onend = () => {
      if (isOwnerRecording) {
        setTimeout(startSegment, 150);
      } else if (inp) {
        inp.placeholder = 'यहाँ 1,000+ लाइनों का कोड पेस्ट करें या अपना सवाल लिखें...';
      }
    };

    ownerVoiceRec.onerror = (err) => {
      if (err.error === 'not-allowed') {
        isOwnerRecording = false;
        rlyAlert('⚠️ कृपया ब्राउज़र में माइक (Microphone) की अनुमति दें।');
      }
    };

    try { ownerVoiceRec.start(); } catch (e) {}
  }

  startSegment();
}  
  
async function rlyAskOwnerAi() {
  if (isOwnerRecording) {
    isOwnerRecording = false;
    if (ownerVoiceRec) { try { ownerVoiceRec.stop(); } catch (e) {} }
  }
  const inp = document.getElementById('rlyOwnerAiInput');
  const box = document.getElementById('rlyOwnerAiBox');
  if (!inp || !box) return;
  const q = inp.value.trim();
  if (!q && !ownerPendingMediaBase64) return;

  if (q.startsWith('AQ.') || q.startsWith('AIza')) {
    localStorage.setItem('rly_gemini_key', q);
    inp.value = '';
    box.innerHTML += `<div style="color:#4ade80;margin:6px 0;">✅ <b>Google API Key सुरक्षित रूप से सेव हो गई है!</b> अब आप अनलिमिटेड सवाल पूछ सकते हैं।</div>`;
    return;
  }

  const lineCount = q ? q.split('\n').length : 0;
  const displayQ = lineCount > 15 ? `📄 [कोड पेस्ट किया गया: ${lineCount} लाइनें]\n${q.slice(0, 180)}...` : (q || '📷🎥 [फ़ोटो/वीडियो रिसर्च]');
  const userDiv = document.createElement('div');
  userDiv.style.cssText = 'color:#fff;margin:6px 0;white-space:pre-wrap;background:#11141f;padding:6px 8px;border-radius:6px;';
  userDiv.innerHTML = `<b>आप:</b> ${displayQ.replace(/</g, '&lt;')}`;
  box.appendChild(userDiv);
  inp.value = '';
  ownerConfirmedText = '';

  const loadEl = document.createElement('div');
  loadEl.style.cssText = 'color:#38bdf8;margin:4px 0;';
  loadEl.innerText = '⚡ RLY Master AI लाइव Google व डेटाबेस से रिसर्च कर रहा है...';
  box.appendChild(loadEl);
  box.scrollTop = box.scrollHeight;

  const mediaToSend = ownerPendingMediaBase64;
  const mimeToSend = ownerPendingMediaMime;
  ownerPendingMediaBase64 = null;
  const prev = document.getElementById('rlyOwnerMediaPreview');
  if (prev) prev.style.display = 'none';

  let reply = '';
    // लेयर 1: आपका सुरक्षित Supabase सर्वर (जहाँ GEMINI_API_KEY पहले से सेव है)
  try {
    const { data, error } = await rlyDB.functions.invoke('bright-processor', {
      body: {
        prompt: q,
        mediaBase64: mediaToSend,
        mimeType: mimeToSend,
        history: ownerChatHistory.slice(-8),
        stats: `कुल लाइव उत्पाद: ${allProducts.length}, कुल विभाग: 24`
      }
    });
    if (!error && data && data.reply) {
      reply = data.reply;
    } else if (error) {
      reply = `⚠️ सर्वर संदेश: ${error.message || 'Edge Function जाँचें'}`;
    }
  } catch (e) {}

  // लेयर 2: यदि ब्राउज़र में AIza चाबी सेव हो तो सीधा बैकअप
   if (!reply && RLY_GEMINI_KEY && RLY_GEMINI_KEY.startsWith('AIza')) {
    try {
      const currentParts = [{ text: `तुम RLY OmniMart के मालिक रमेश लालमान यादव के निजी Master AI हो। हिंदी में सटीक उत्तर दो।\n\nसवाल: ${q || 'इस फ़ोटो/वीडियो का विश्लेषण करें।'}` }];
      if (mediaToSend) currentParts.push({ inline_data: { mime_type: mimeToSend, data: mediaToSend } });
      const res = await fetch(`https://googleapis.com{RLY_GEMINI_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ role: 'user', parts: currentParts }] })
      });
      
      const gData = await res.json();
      if (gData.candidates?.[0]?.content?.parts?.[0]?.text) {
        reply = gData.candidates[0].content.parts[0].text;
      }
    } catch (e) {}
  }

  if (!reply) {
    reply = `⚠️ कृपया Supabase Edge Function (bright-processor) की स्थिति जाँचें।`;
  }

  

  if (q) ownerChatHistory.push({ role: 'user', text: q });
  ownerChatHistory.push({ role: 'model', text: reply });

  const safeHtml = reply.replace(/</g, '&lt;');
  const encodedCopy = encodeURIComponent(reply);
  loadEl.outerHTML = `<div style="color:#ffd700;margin:6px 0 10px 0;white-space:pre-wrap;background:#0d1017;border-left:3px solid #ffd700;padding:6px 8px;border-radius:6px;"><b>RLY Master AI:</b> ${safeHtml}<div style="margin-top:6px;"><button type="button" data-copy="${encodedCopy}" onclick="rlyCopyAiReply(this)" style="background:#1c1f2b;color:#4ade80;border:1px solid #4ade80;border-radius:5px;padding:2px 8px;font-size:11px;cursor:pointer;">📋 उत्तर कॉपी करें</button></div></div>`;
  box.scrollTop = box.scrollHeight;
}
// ================= RLY GLOBAL MULTI-CURRENCY, SECURITY & SELLER ENGINE =================
let rlyCurrentCurrency = 'INR';
const RLY_FX_RATES = {
  INR: { symbol: '₹', rate: 1 },
  USD: { symbol: '$', rate: 0.012 },
  AED: { symbol: 'AED ', rate: 0.044 },
  EUR: { symbol: '€', rate: 0.011 },
  GBP: { symbol: '£', rate: 0.0095 }
};

function rlySafeText(str) {
  return String(str || '').replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' }[c]));
}

function rlyFormatMoney(inrAmount) {
  const fx = RLY_FX_RATES[rlyCurrentCurrency] || RLY_FX_RATES.INR;
  const val = (Number(inrAmount) || 0) * fx.rate;
  return rlyCurrentCurrency === 'INR' ? `₹${Math.round(val)}` : `${fx.symbol}${val.toFixed(2)}`;
}

function rlyChangeCurrency(curr) {
  rlyCurrentCurrency = curr;
  const homeGrid = document.getElementById('rlyHomeProductGrid');
  if (homeGrid) homeGrid.innerHTML = buildProductCards(allProducts);
  if (activeDept) {
    const deptGrid = document.getElementById('rlyDeptProductGrid');
    if (deptGrid) deptGrid.innerHTML = buildProductCards(allProducts.filter(p => p._deptId === activeDept.id));
  }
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
  if (mode === 'UPLOAD') {
    regBox.style.display = 'none';
    upBox.style.display = 'grid';
    return;
  }
  upBox.style.display = 'none';
  regBox.style.display = 'grid';
  document.getElementById('selModeVal').value = mode;
  info.innerHTML = mode === 'WHOLESALE'
    ? '🏭 <b>थोक व्यापारी व मिल खांचा:</b> पूरे विश्व के दुकानदारों और ग्राहकों को सीधा मिल रेट पर पेटी/बोरी सप्लाई करें।'
    : '🏪 <b>लोकल किराना व रिटेल खांचा:</b> अपने पिनकोड के ग्राहकों को 30–60 मिनट में तेज़ होम डिलीवरी दें।';
}

async function rlyRegisterGlobalSeller(e) {
  e.preventDefault();
  const payload = {
    seller_type: document.getElementById('selModeVal').value,
    country: document.getElementById('selCountryCode').value,
    business_name: document.getElementById('selFirmName').value.trim(),
    owner_name: document.getElementById('selOwnerFull').value.trim(),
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
  rlyAlert(`🎉 <b>${rlySafeText(payload.business_name)}</b> (${payload.country}) का पंजीकरण सफल! KYC जाँच के बाद आपका <b>RLY Verified</b> खाता चालू हो जाएगा।`);
}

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
  const { data: seller } = await rlyDB.from('sellers').select('*').eq('mobile', mobile).single();
  if (!seller) return rlyAlert('❌ यह मोबाइल नंबर पंजीकृत नहीं है। पहले व्यापारी पंजीकरण करें।');
  if (!seller.is_verified) return rlyAlert('⏳ आपका KYC अभी स्वामी कक्ष में जाँच के अधीन है। अप्रूवल मिलते ही आप सामान अपलोड कर सकेंगे।');

  const tag = seller.seller_type === 'WHOLESALE' ? `थोक रेट (MOQ: ${wholesale_moq})` : 'लोकल किराना';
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
    image_url,
    offer_tag: tag
  }]);
  if (error) return rlyAlert('⚠️ उत्पाद अपलोड विफल, कृपया जाँचें कि Verified Seller Policy SQL Run हो चुका है।');
  rlyAlert(`🚀 बधाई हो! आपका उत्पाद <b>${rlySafeText(name)}</b> पूरे मॉल में लाइव हो गया है!`);
  loadAllCatalog();
}

async function rlyLoadPendingSellers() {
  const box = document.getElementById('admSellersList');
  if (!box) return;
  box.innerHTML = '⏳ व्यापारियों का डेटा लोड हो रहा है...';
  const { data } = await rlyDB.from('sellers').select('*').order('created_at', { ascending: false }).limit(30);
  if (!data || !data.length) { box.innerHTML = 'अभी कोई व्यापारी पंजीकृत नहीं है।'; return; }
  box.innerHTML = data.map(s => `
    <div style="padding:8px; border-bottom:1px solid #334155; background:#0d1017; margin-bottom:6px; border-radius:8px;">
      <b style="color:#ffd700;">${s.seller_type === 'WHOLESALE' ? '🏭 [थोक]' : '🏪 [किराना]'} ${rlySafeText(s.business_name)}</b> (${rlySafeText(s.country)})<br>
      मालिक: ${rlySafeText(s.owner_name)} | 📞 ${rlySafeText(s.mobile)} | 📍 ${rlySafeText(s.city)} (${rlySafeText(s.pincode)})<br>
      KYC 1: <b>${rlySafeText(s.doc_type_1)}: ${rlySafeText(s.doc_number_1)}</b> | KYC 2: <b>${rlySafeText(s.doc_type_2)}: ${rlySafeText(s.doc_number_2)}</b><br>
      स्थिति: <b style="color:${s.is_verified ? '#22c55e' : '#eab308'};">${s.is_verified ? '✅ RLY Verified' : '⏳ Pending'}</b>
      ${!s.is_verified ? `<button type="button" onclick="rlyApproveSeller('${s.id}')" style="margin-left:8px; background:#22c55e; color:#000; border:none; padding:3px 8px; border-radius:4px; font-weight:bold; cursor:pointer;">✔ अप्रूव करें</button>` : ''}
    </div>
  `).join('');
}

async function rlyApproveSeller(sellerId) {
  const { error } = await rlyDB.from('sellers').update({ is_verified: true, status: 'VERIFIED' }).eq('id', sellerId);
  if (error) return rlyAlert('⚠️ कृपया पहले स्वामी कक्ष में लॉगिन करें।');
  rlyAlert('✅ व्यापारी को <b>RLY Verified</b> बैज दे दिया गया है!');
  rlyLoadPendingSellers();
}

window.addEventListener('DOMContentLoaded', () => {
  rlyUpdateGlobalKycFields();
  const deptOpts = RLY_DEPARTMENTS.map(d => `<option value="${d.id}">${d.id}. ${d.name}</option>`).join('');
  if (document.getElementById('selMainDept')) document.getElementById('selMainDept').innerHTML = deptOpts;
  if (document.getElementById('upProdDept')) document.getElementById('upProdDept').innerHTML = deptOpts;
});
// ================= RLY MASTER UI SHIELD: FIXED HEADER, KB LOCK & GOLD-GREEN DROPDOWNS =================
(function () {
  function hideNavOnKb() { document.body.classList.add('rly-kb-active'); }
  function showNavOnKb() {
    setTimeout(() => {
      const el = document.activeElement;
      if (!el || (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA')) {
        document.body.classList.remove('rly-kb-active');
      }
    }, 100);
  }

  document.addEventListener('touchstart', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) hideNavOnKb();
  }, { passive: true });
  document.addEventListener('focusin', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) hideNavOnKb();
  });
  document.addEventListener('focusout', showNavOnKb);

  function buildRoyalDropdown(sel) {
    if (!sel || sel.dataset.rlyRoyal === '1') return;
    sel.dataset.rlyRoyal = '1';
    sel.style.display = 'none';

    const isCurrency = sel.id === 'rlyCurrencySel';
    const wrap = document.createElement('div');
    wrap.className = 'rly-custom-dd-wrap';
    wrap.style.width = isCurrency ? 'auto' : '100%';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.style.cssText = isCurrency
      ? 'background:#141722; color:#4ade80; border:1px solid #22c55e; padding:6px 12px; border-radius:8px; font-weight:800; font-size:12.5px; cursor:pointer; display:inline-flex; align-items:center; gap:6px;'
      : 'width:100%; background:#0d1017; color:#ffd700; border:1px solid #d4af37; padding:10px; border-radius:8px; font-weight:700; font-size:13px; cursor:pointer; display:flex; justify-content:space-between; align-items:center; text-align:left;';

    const menu = document.createElement('div');
    menu.className = 'rly-custom-dd-menu';
    if (!isCurrency) menu.style.width = '100%';

    function refresh() {
      const opts = Array.from(sel.options);
      const cur = opts[sel.selectedIndex] || opts;
      btn.innerHTML = `<span>${cur ? cur.text : 'चुनें'}</span><span style="color:#4ade80;">▾</span>`;
      menu.innerHTML = opts.map((o, i) => `<div class="rly-custom-dd-item" data-i="${i}">${o.text}</div>`).join('');
      menu.querySelectorAll('.rly-custom-dd-item').forEach(el => {
        el.onclick = (ev) => {
          ev.stopPropagation();
          sel.selectedIndex = Number(el.dataset.i);
          sel.dispatchEvent(new Event('change', { bubbles: true }));
          refresh();
          menu.style.display = 'none';
        };
      });
    }

    btn.onclick = (ev) => {
      ev.stopPropagation();
      const wasOpen = menu.style.display === 'block';
      document.querySelectorAll('.rly-custom-dd-menu').forEach(m => m.style.display = 'none');
      if (!wasOpen) { refresh(); menu.style.display = 'block'; }
    };

    new MutationObserver(refresh).observe(sel, { childList: true });
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(btn);
    wrap.appendChild(menu);
    refresh();
  }

  document.addEventListener('click', () => {
    document.querySelectorAll('.rly-custom-dd-menu').forEach(m => m.style.display = 'none');
  });

  function initAll() { document.querySelectorAll('select').forEach(buildRoyalDropdown); }
  window.addEventListener('DOMContentLoaded', () => { initAll(); setTimeout(initAll, 600); });
})();
// ================= RLY FIXED TOP CONTROL DECK, WORLD CLOCK, CURRENCY & FULL TRANSLATOR =================
window.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('main.rly-container');
  const clockRow = document.getElementById('rlyLiveClock')?.parentElement;
  const festBanner = document.getElementById('rlyFestivalBanner');
  const searchBox = document.querySelector('#rlyHomeLobby .rly-search-bar-box');
  const deptHead = document.getElementById('rlyDeptHeading')?.parentElement;

  if (container && clockRow && festBanner && searchBox && deptHead) {
    const panel = document.createElement('div');
    panel.id = 'rlyFixedSubPanel';
    panel.style.cssText = 'position:fixed;left:0;right:0;z-index:998;background:#0a0a0a;padding:6px 12px 8px;border-bottom:1px solid #d4af37;box-sizing:border-box;';
    
    clockRow.style.cssText = 'display:flex !important;justify-content:space-between;align-items:center;font-size:12px;color:#ffd700;margin-bottom:5px;visibility:visible !important;opacity:1 !important;';
    festBanner.style.cssText = 'display:block !important;font-size:12px;color:#fff3cd;background:rgba(212,175,55,0.18);border:1px solid #d4af37;border-radius:8px;padding:5px 8px;margin-bottom:6px;text-align:center;visibility:visible !important;opacity:1 !important;';
    
    panel.appendChild(clockRow);
    panel.appendChild(festBanner);
    panel.appendChild(searchBox);
    panel.appendChild(deptHead);
    document.body.insertBefore(panel, container);

     const adjustTopOffset = () => {
      const hdr = document.querySelector('header, .header, .top-header, #rlyHeader') || document.body.firstElementChild;
      const hHeight = (hdr && hdr.id !== 'rlyFixedSubPanel') ? hdr.offsetHeight : 165;
      panel.style.top = hHeight + 'px';
      const totalTop = hHeight + panel.offsetHeight + 18;
      container.style.marginTop = '0px';
      container.style.paddingTop = totalTop + 'px';
    };
    adjustTopOffset();
    setTimeout(adjustTopOffset, 300);
    setTimeout(adjustTopOffset, 900);
    setTimeout(adjustTopOffset, 1800);
    window.addEventListener('resize', adjustTopOffset);
  }
});

// देश/करेंसी चुनते ही समय और तारीख भी उस देश के अनुसार बदलें
const RLY_WORLD_ZONES = {
  INR: { tz: 'Asia/Kolkata', tag: 'IST (India)' },
  USD: { tz: 'America/New_York', tag: 'EST (USA)' },
  AED: { tz: 'Asia/Dubai', tag: 'GST (UAE)' },
  EUR: { tz: 'Europe/Berlin', tag: 'CET (Europe)' },
  GBP: { tz: 'Europe/London', tag: 'GMT (UK)' }
};

if (typeof updateRlyHeadlineAndClock === 'function') {
  const _origClock = updateRlyHeadlineAndClock;
  updateRlyHeadlineAndClock = function () {
    _origClock();
    const z = RLY_WORLD_ZONES[rlyCurrentCurrency] || RLY_WORLD_ZONES.INR;
    const now = new Date();
    const cEl = document.getElementById('rlyLiveClock');
    const dEl = document.getElementById('rlyLiveDate');
    if (cEl) cEl.innerText = `🕒 ${now.toLocaleTimeString('en-US', { timeZone: z.tz })} (${z.tag})`;
    if (dEl) dEl.innerText = `📅 ${now.toLocaleDateString('en-IN', { timeZone: z.tz, day: '2-digit', month: 'short', year: 'numeric' })}`;
  };
}

// करेंसी बदलने पर सभी उत्पादों के दाम तुरंत बदलें
const _origBuildCards = typeof buildProductCards === 'function' ? buildProductCards : null;
if (_origBuildCards) {
  buildProductCards = function (list) {
    let html = _origBuildCards(list);
    if (typeof rlyCurrentCurrency !== 'undefined' && rlyCurrentCurrency !== 'INR' && typeof formatRlyPrice === 'function') {
      html = html.replace(/₹(\d+(\.\d+)?)/g, (_, amt) => formatRlyPrice(parseFloat(amt)));
    }
    return html;
  };
}

// भाषा चुनते ही पूरे सिस्टम और फॉर्म को उस भाषा में बदलना
const _origChangeLang = typeof rlyChangeLang === 'function' ? rlyChangeLang : null;
if (_origChangeLang) {
  rlyChangeLang = function (lang) {
    _origChangeLang(lang);
    const mapLang = { bho: 'hi', global: 'en' };
    const target = mapLang[lang] || lang;
    document.cookie = `googtrans=/hi/${target};path=/`;
    const gtCombo = document.querySelector('.goog-te-combo');
    if (gtCombo) {
      gtCombo.value = target;
      gtCombo.dispatchEvent(new Event('change'));
    }
    setTimeout(() => {
      const hdr = document.querySelector('header, .header, .top-header, #rlyHeader') || document.body.firstElementChild;
      const panel = document.getElementById('rlyFixedSubPanel');
      const container = document.querySelector('.container');
      if (panel && container) {
        const hH = (hdr && hdr.id !== 'rlyFixedSubPanel') ? hdr.offsetHeight : 165;
        panel.style.top = hH + 'px';
        container.style.paddingTop = (hH + panel.offsetHeight + 18) + 'px';
      }
    }, 400);
  };
}

(function loadRlyAutoTranslator() {
  const div = document.createElement('div');
  div.id = 'google_translate_element';
  div.style.display = 'none';
  document.body.appendChild(div);
  window.googleTranslateElementInit = function () {
    if (window.google && google.translate) {
      new google.translate.TranslateElement({ pageLanguage: 'hi', autoDisplay: false }, 'google_translate_element');
    }
  };
const gtPart1 = 'https://translate.google.com/';
  
  const gtPart2 = 'translate_a/element.js?cb=googleTranslateElementInit';
  const s = document.createElement('script');
  s.src = gtPart1 + gtPart2;
  document.body.appendChild(s);
})();
// असली HD उत्पाद फ़ोटो व वीडियो-स्टाइल विज्ञापन शोकेस (100% स्थिर, 1 मिनट प्रति विज्ञापन)
(function initRlyRealProductShowcase() {
   const uBase = 'https://images.' + 'unsplash.' + 'com/';
  
  
  
  const rlyRealAds = [
    {
      img: uBase + 'photo-1586201375761-83865001e31c?w=240&q=80',
      badge: '🎥 LIVE थोक शोकेस',
      title: 'शाही बासमती चावल, दालें व शुद्ध राशन पैक',
      sub: 'सीधा मिल रेट (25% तक बचत) • 100% असली ब्रांड्स — अभी खरीदें →',
      dept: 3
    },
    {
      img: uBase + 'photo-1550583724-b2692b85b150?w=240&q=80',
      badge: '⚡ सुबह ताज़ा डील',
      title: 'शुद्ध डेयरी दूध, मक्खन, पनीर व चाय कॉम्बो',
      sub: 'सुबह 30-60 मिनट में होम डिलीवरी • सीधा कंपनी दाम →',
      dept: 1
    },
    {
      img: uBase + 'photo-1600857544200-b2f666a9a2ec?w=240&q=80',
      badge: '💎 पर्सनल केयर सेल',
      title: 'ब्रांडेड बाथ सोप, शैम्पू व ओरल केयर थोक रेंज',
      sub: '0% विज्ञापन सीधा फैक्ट्री रेट • अभी ऑर्डर बुक करें →',
      dept: 2
    },
    {
      img: uBase + 'photo-1474979266404-7eaacbcd87c5?w=240&q=80',
      badge: '👑 शुद्धता की गारंटी',
      title: 'कच्ची घानी सरसों तेल, रिफ़ाइंड व देसी घी',
      sub: 'लैब-प्रमाणित 100% शुद्ध उत्पाद • यहाँ क्लिक करें →',
      dept: 4
    }
  ];

  // सभी 24 खांचों के कार्टून इमोजी को असली HD उत्पाद तस्वीरों में बदलना
  const deptRealPhotos = [
    uBase + 'photo-1550583724-b2692b85b150?w=200&q=80',
    uBase + 'photo-1600857544200-b2f666a9a2ec?w=200&q=80',
    uBase + 'photo-1586201375761-83865001e31c?w=200&q=80',
    uBase + 'photo-1474979266404-7eaacbcd87c5?w=200&q=80',
    uBase + 'photo-1596040033229-a9821ebd058d?w=200&q=80',
    uBase + 'photo-1542838132-92c53300491e?w=200&q=80',
    uBase + 'photo-1599490659213-e2b9527bd087?w=200&q=80',
    uBase + 'photo-1544145945-f90425340c7e?w=200&q=80'
  ];
    function upgradeDeptIcons() {
    const cards = document.querySelectorAll('#rlyDeptGrid > div');
    cards.forEach((card, i) => {
      const photo = deptRealPhotos[i % deptRealPhotos.length];
      const firstEl = card.firstElementChild;
      if (firstEl && !firstEl.querySelector('img')) {
        firstEl.innerHTML = `<img src="${photo}" alt="Product" style="width:52px;height:52px;object-fit:cover;border-radius:10px;border:1.5px solid #ffd700;display:block;margin:0 auto 4px;">`;
      }
    });

    // नीचे के उत्पादों में बिना असली फ़ोटो वाले बॉक्स में असली HD उत्पाद फ़ोटो लगाना
    document.querySelectorAll('#rlyHomeProductGrid > div, #rlyDeptProductGrid > div').forEach((pCard, idx) => {
      const existingImg = pCard.querySelector('img');
      if (!existingImg || !existingImg.src || existingImg.src.includes('data:image') || existingImg.naturalWidth === 0) {
        const box = pCard.querySelector('div');
        if (box && !box.querySelector('img.rly-real-prod')) {
          const pImg = deptRealPhotos[idx % deptRealPhotos.length];
          box.innerHTML = `<img src="${pImg}" class="rly-real-prod" alt="Product" style="width:100%;height:115px;object-fit:cover;border-radius:8px;border:1px solid #d4af37;">`;
        }
      }
    });
  }

  // वास्तविक तारीख के अनुसार 7 से 15 दिन पहले लाइव त्यौहार व सनातन पर्व ऑफर बनाना
  function getLiveCalendarOfferText() {
    const now = new Date();
    const y = now.getFullYear();
    const festivals = [
      { name: 'मकर संक्रांति व लोहड़ी महापर्व', date: new Date(y, 0, 14), daysBefore: 10 },
      { name: 'महाशिवरात्रि व फाल्गुन पर्व', date: new Date(y, 1, 15), daysBefore: 7 },
      { name: 'होली रंगोत्सव महा-सेल', date: new Date(y, 2, 4), daysBefore: 15 },
      { name: 'चैत्र नवरात्रि व गुड़ी पड़वा', date: new Date(y, 2, 19), daysBefore: 10 },
      { name: 'रक्षाबंधन व श्रावण पर्व', date: new Date(y, 7, 28), daysBefore: 10 },
      { name: 'शारदीय नवरात्रि व दशहरा महा-सेल', date: new Date(y, 9, 11), daysBefore: 15 },
      { name: 'दीपावली व धनतेरस महा-त्योहार', date: new Date(y, 10, 8), daysBefore: 15 },
      { name: 'छठ महापर्व व देव दीपावली', date: new Date(y, 10, 15), daysBefore: 10 },
      { name: 'क्रिसमस व नववर्ष शीतकालीन सेल', date: new Date(y, 11, 25), daysBefore: 12 }
    ];
    for (const f of festivals) {
      const diffDays = Math.ceil((f.date - now) / (1000 * 60 * 60 * 24));
      if (diffDays >= 0 && diffDays <= f.daysBefore) {
        return `🪔 आगामी ${f.name} विशेष ऑफ़र (${diffDays === 0 ? 'आज महापर्व' : diffDays + ' दिन शेष'}): सभी ब्रांड्स पर सीधा मिल रेट | 0% विज्ञापन | सुरक्षित होम डिलीवरी`;
      }
    }
    const dayNames = ['रविवार सुपर बचत', 'सोमवार ताज़ा बाज़ार', 'मंगलवार शुभ बचत', 'बुधवार थोक बाज़ार', 'गुरुवार विशेष ऑफ़र', 'शुक्रवार फैमिली पैक', 'शनिवार वीकेंड महा-सेल'];
    return `✨ आज का लाइव ${dayNames[now.getDay()]} ऑफ़र: २,०००+ कंपनियों के असली उत्पादों पर सीधा मिल रेट | 0% विज्ञापन | तेज़ होम डिलीवरी`;
  }

  let idx = 0;
  function showNextRealAd() {
    const oldBanner = document.getElementById('rlyFestivalBanner');
    if (!oldBanner || !oldBanner.parentNode) return;

    let adBox = document.getElementById('rlyMegaAdBox');
    if (!adBox) {
      adBox = document.createElement('div');
      adBox.id = 'rlyMegaAdBox';
      adBox.className = 'notranslate';
      oldBanner.parentNode.insertBefore(adBox, oldBanner);
    }

    const ad = rlyRealAds[idx % rlyRealAds.length];
    adBox.innerHTML = `
      <img src="${ad.img}" class="rly-ad-live-img" alt="Offer">
      <div style="flex:1; min-width:0;">
        <div style="display:flex; align-items:center; gap:5px; margin-bottom:3px;">
          <span style="background:#ffd700; color:#07080c; font-size:9.5px; font-weight:900; padding:1.5px 6px; border-radius:4px; flex-shrink:0;">${ad.badge}</span>
          <span style="color:#ffd700; font-size:12.5px; font-weight:900; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${ad.title}</span>
        </div>
        <div style="color:#f4f4f5; font-size:11px; line-height:1.3; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${ad.sub}</div>
      </div>
    `;
    adBox.onclick = () => {
      const cards = document.querySelectorAll('#rlyDeptGrid > div');
      if (cards[ad.dept - 1]) cards[ad.dept - 1].click();
    };
    idx++;
  }

  // घड़ी व लाइव कैलेंडर बैनर पर notranslate लगाकर भाषा बदलने पर होने वाला लप-लिप पूरी तरह बंद करना
  function stabilizeClockAndBanner() {
    const clockBox = document.querySelector('#rlyFixedSubPanel > div:first-child');
    if (clockBox && !clockBox.classList.contains('notranslate')) {
      clockBox.classList.add('notranslate');
    }
    let liveCalBar = document.getElementById('rlyLiveCalendarTicker');
    const adBox = document.getElementById('rlyMegaAdBox');
    if (!liveCalBar && adBox && adBox.parentNode) {
      liveCalBar = document.createElement('div');
      liveCalBar.id = 'rlyLiveCalendarTicker';
      liveCalBar.className = 'notranslate';
      liveCalBar.style.cssText = 'background:#0d1017;border:1.5px solid #ffd700;border-radius:8px;padding:6px 10px;margin-bottom:8px;color:#ffd700;font-size:11.5px;font-weight:800;text-align:center;line-height:1.35;';
      adBox.parentNode.insertBefore(liveCalBar, adBox.nextSibling);
    }
    if (liveCalBar) {
      const txt = getLiveCalendarOfferText();
      if (liveCalBar.innerText !== txt) liveCalBar.innerText = txt;
    }
  }

  setInterval(() => {
    upgradeDeptIcons();
    stabilizeClockAndBanner();
    document.body.style.top = '0px';
    document.querySelectorAll('.goog-te-banner-frame, iframe.skiptranslate').forEach(el => {
      el.style.display = 'none';
    });
  }, 600);

  setTimeout(() => { showNextRealAd(); stabilizeClockAndBanner(); }, 300);
  setInterval(showNextRealAd, 60000);
})();

  setInterval(showNextRealAd, 60000);
})();
