(function () {
  const root = document.getElementById('evseren-nirvana-root');
  if (!root) return;

  const WA_PHONE = '905077567887';

  const DESTS = [
    { id: 'de-cgn', flag: '🇩🇪', country: 'Almanya', city: 'Köln / Düsseldorf', rate: 145, customs: 180, days: '10–14 Gün' },
    { id: 'de-ber', flag: '🇩🇪', country: 'Almanya', city: 'Berlin / Münih', rate: 155, customs: 180, days: '12–16 Gün' },
    { id: 'nl', flag: '🇳🇱', country: 'Hollanda', city: 'Amsterdam / Rotterdam', rate: 155, customs: 195, days: '12–16 Gün' },
    { id: 'be', flag: '🇧🇪', country: 'Belçika', city: 'Brüksel / Anvers', rate: 155, customs: 195, days: '12–16 Gün' },
    { id: 'fr', flag: '🇫🇷', country: 'Fransa', city: 'Paris / Lyon', rate: 165, customs: 210, days: '14–18 Gün' },
    { id: 'at', flag: '🇦🇹', country: 'Avusturya', city: 'Viyana / Graz', rate: 135, customs: 165, days: '9–13 Gün' },
    { id: 'ch', flag: '🇨🇭', country: 'İsviçre', city: 'Zürih / Basel', rate: 185, customs: 290, days: '14–19 Gün' },
    { id: 'uk', flag: '🇬🇧', country: 'İngiltere', city: 'Londra', rate: 210, customs: 340, days: '16–22 Gün' },
  ];

  const EXPORT_SETS = [
    { id: 'yatak', name: 'Yatak Odası Takımı', m3: 3.8, retail: 2050, wholesale: 1435 },
    { id: 'yemek', name: 'Yemek Odası Takımı', m3: 3.2, retail: 1850, wholesale: 1295 },
    { id: 'koltuk', name: 'Lüks Koltuk Takımı', m3: 4.4, retail: 1980, wholesale: 1385 },
    { id: 'dugun', name: 'Herşey Dahil Düğün Paketi', m3: 10.6, retail: 5250, wholesale: 3675 },
  ];

  const ROOM_SETS = [
    { id: 'yatak', name: 'Aynalı Yatak Odası Takımı', price: '75.600 ₺', img: 'images/yatak_odasi.png' },
    { id: 'yemek', name: 'Bohem Yemek Odası Takımı', price: '68.900 ₺', img: 'images/yemek_odasi.png' },
    { id: 'koltuk', name: 'İnegöl Lüks Koltuk Takımı', price: '64.500 ₺', img: 'images/koltuk_takimi.png' },
  ];

  const state = {
    tab: 'parametric', // parametric | airoom | export
    // Parametric
    piece: 'wardrobe',
    width: 210,
    depth: 60,
    height: 215,
    color: 'Doğal Meşe',
    // AI Room
    roomBg: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    customBg: null,
    selectedSetIdx: 0,
    posX: 50,
    posY: 64,
    scale: 52,
    bright: 100,
    split: 100,
    // Export
    destId: 'de-cgn',
    qty: { yatak: 1, yemek: 1, koltuk: 0, dugun: 0 },
    b2b: false,
    b2bInput: '',
  };

  function getParamPrice() {
    const base = state.piece === 'wardrobe' ? 75600 : state.piece === 'bed' ? 42900 : 68900;
    const refVol = state.piece === 'wardrobe' ? 210 * 60 * 215 : state.piece === 'bed' ? 165 * 205 * 125 : 200 * 100 * 78;
    const curVol = state.width * state.depth * state.height;
    const ratio = (curVol - refVol) / refVol;
    return Math.max(Math.round(base * 0.8), Math.round((base * (1 + ratio * 0.45)) / 100) * 100);
  }

  function render() {
    const liveTl = getParamPrice();
    const liveEur = Math.round(liveTl / 37);
    const doorBadge = state.piece === 'wardrobe' ? (state.width >= 225 ? '6 Kapaklı Özel Gövde' : '4 Kapaklı Gövde') : state.piece === 'bed' ? 'Amortisörlü Baza Dahil' : 'Açılır Mekanizmalı';

    const dest = DESTS.find(d => d.id === state.destId) || DESTS[0];
    let totalM3 = 0, totalProd = 0, totalRetail = 0, totalCount = 0;
    EXPORT_SETS.forEach(s => {
      const q = state.qty[s.id] || 0;
      totalCount += q;
      totalM3 += q * s.m3;
      totalRetail += q * s.retail;
      totalProd += q * (state.b2b ? s.wholesale : s.retail);
    });
    const shipEur = totalM3 > 0 ? Math.round(totalM3 * dest.rate + dest.customs) : 0;
    const grandEur = totalProd + shipEur;
    const fillPct = Math.min(100, Math.round((totalM3 / 68) * 100));

    const activeSet = ROOM_SETS[state.selectedSetIdx];

    root.innerHTML = `
      <style>
        .evn-wrap { max-width: 1220px; margin: 0 auto; padding: 56px 20px; font-family: 'Inter', sans-serif; }
        .evn-box { background: #121116; color: #f8f5ef; border: 1px solid rgba(212,175,55,0.35); border-radius: 28px; padding: 32px 26px; box-shadow: 0 24px 70px rgba(0,0,0,0.22); }
        .evn-badge { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px; background: rgba(212,175,55,0.14); border: 1px solid rgba(212,175,55,0.4); color: #e6c66a; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; }
        .evn-title { font-family: 'Playfair Display', serif; font-size: clamp(24px, 3.2vw, 38px); margin: 12px 0 8px; color: #fff; line-height: 1.15; }
        .evn-sub { font-size: 14px; color: #b5afa4; max-width: 720px; margin-bottom: 22px; }
        .evn-tabs { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 24px; }
        .evn-tab { padding: 11px 18px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.04); color: #e2ddd3; font-size: 12px; font-weight: 700; cursor: pointer; transition: all .2s; }
        .evn-tab.active { background: #d4af37; color: #121116; border-color: #d4af37; }
        .evn-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 22px; align-items: start; }
        .evn-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 20px; }
        .evn-slider-row { margin-bottom: 14px; }
        .evn-slider-row label { display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; margin-bottom: 6px; color: #e5dfd3; }
        .evn-slider-row input[type="range"] { width: 100%; accent-color: #d4af37; cursor: pointer; }
        .evn-pill-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
        .evn-pill { padding: 8px 13px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.15); background: rgba(0,0,0,0.35); color: #ddd; font-size: 12px; font-weight: 600; cursor: pointer; }
        .evn-pill.active { background: rgba(212,175,55,0.22); border-color: #d4af37; color: #f6d977; }
        .evn-cta { display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 14px 18px; border-radius: 14px; border: none; font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; cursor: pointer; text-decoration: none; }
        .evn-cta-wa { background: #16a34a; color: #fff; }
        .evn-cta-gold { background: #d4af37; color: #121116; }
        .evn-stage { position: relative; width: 100%; aspect-ratio: 16/10; border-radius: 18px; overflow: hidden; border: 1px solid rgba(255,255,255,0.16); background: #221d18; }
        .evn-bar { height: 11px; border-radius: 999px; background: rgba(0,0,0,0.45); overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 8px 0; }
        .evn-bar-fill { height: 100%; background: linear-gradient(90deg, #d4af37, #f4d36e); transition: width .35s; }
        .evn-qty-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; background: rgba(0,0,0,0.35); border: 1px solid rgba(255,255,255,0.08); margin-bottom: 8px; }
        .evn-qty-btn { width: 28px; height: 28px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.2); background: transparent; color: #fff; font-weight: 800; cursor: pointer; }
      </style>

      <div class="evn-wrap">
        <div class="evn-box">
          <span class="evn-badge"><i class="fas fa-cubes"></i> EVSEREN YENİ NESİL 3D, AI ODA & AVRUPA İHRACAT STÜDYOSU</span>
          <h2 class="evn-title">Özel Ölçü Hesapla, Odanın Fotoğrafında Gör veya Avrupa'ya Sipariş Ver</h2>
          <p class="evn-sub">İnegöl fabrikamızdan doğrudan evinize: santim santim özel ölçü fiyatı çıkarın, kendi odanızın fotoğrafına mobilyamızı yerleştirin ya da Almanya/Avrupa kapı teslim Euro kargo tutarını anında görün.</p>

          <div class="evn-tabs">
            <button class="evn-tab ${state.tab === 'parametric' ? 'active' : ''}" data-tab="parametric">📐 Santim Santim Özel Ölçü & 3D</button>
            <button class="evn-tab ${state.tab === 'airoom' ? 'active' : ''}" data-tab="airoom">📸 Odanın Fotoğrafında Gör (AI)</button>
            <button class="evn-tab ${state.tab === 'export' ? 'active' : ''}" data-tab="export">🇪🇺 Avrupa Kapı Teslim (€) & B2B Bayi</button>
          </div>

          ${state.tab === 'parametric' ? `
            <div class="evn-grid">
              <div class="evn-card">
                <div class="evn-pill-row">
                  <button class="evn-pill ${state.piece === 'wardrobe' ? 'active' : ''}" data-piece="wardrobe">🚪 Gardırop</button>
                  <button class="evn-pill ${state.piece === 'bed' ? 'active' : ''}" data-piece="bed">🛏️ Yatak & Baza</button>
                  <button class="evn-pill ${state.piece === 'table' ? 'active' : ''}" data-piece="table">🍽️ Yemek Masası</button>
                </div>

                <div class="evn-slider-row">
                  <label><span>GENİŞLİK</span><strong style="color:#e6c66a">${state.width} cm (${doorBadge})</strong></label>
                  <input id="evn-w" type="range" min="${state.piece === 'bed' ? 140 : 160}" max="${state.piece === 'bed' ? 210 : 300}" step="5" value="${state.width}" />
                </div>
                <div class="evn-slider-row">
                  <label><span>DERİNLİK</span><strong style="color:#e6c66a">${state.depth} cm</strong></label>
                  <input id="evn-d" type="range" min="${state.piece === 'bed' ? 190 : 50}" max="${state.piece === 'bed' ? 225 : 120}" step="5" value="${state.depth}" />
                </div>
                <div class="evn-slider-row">
                  <label><span>YÜKSEKLİK</span><strong style="color:#e6c66a">${state.height} cm</strong></label>
                  <input id="evn-h" type="range" min="${state.piece === 'table' ? 74 : 110}" max="${state.piece === 'wardrobe' ? 260 : 160}" step="5" value="${state.height}" />
                </div>

                <div style="font-size:11px;font-weight:700;color:#b5afa4;margin:10px 0 8px;">AHŞAP & KUMAŞ RENGİ:</div>
                <div class="evn-pill-row">
                  ${['Doğal Meşe', 'Ceviz', 'Krem Boucle', 'Antrasit', 'Zümrüt Yeşili'].map(c => `
                    <button class="evn-pill ${state.color === c ? 'active' : ''}" data-color="${c}">${c}</button>
                  `).join('')}
                </div>
              </div>

              <div class="evn-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:16px;">
                <div>
                  <div style="font-size:11px;font-weight:800;letter-spacing:.12em;color:#e6c66a;">CANLI ÖZEL ÜRETİM FİYATI</div>
                  <div style="font-family:'Playfair Display',serif;font-size:38px;font-weight:700;color:#fff;margin:6px 0;">
                    ${liveTl.toLocaleString('tr-TR')} ₺
                    <span style="font-size:16px;color:#b5afa4;font-family:'Inter',sans-serif;">(~€${liveEur.toLocaleString('de-DE')})</span>
                  </div>
                  <p style="font-size:13px;color:#c9c3b8;line-height:1.5;">
                    Seçilen Ölçü: <strong>${state.width} × ${state.depth} × ${state.height} cm</strong> • Renk: <strong>${state.color}</strong>.<br/>
                    Türkiye geneli ücretsiz nakliye & kurulum, 12 aya varan taksit ve 2 yıl Evseren fabrika garantisi dahildir.
                  </p>
                </div>
                <div style="display:grid;gap:10px;">
                  <button id="evn-param-wa" class="evn-cta evn-cta-wa"><i class="fab fa-whatsapp"></i> Bu Özel Ölçüyü WhatsApp'tan Sipariş Et</button>
                  <a href="https://qiens-home.vercel.app/demo/aura-luxe?firma=EVSEREN%20MOB%C4%B0LYA#showroom3d" target="_blank" class="evn-cta evn-cta-gold"><i class="fas fa-cube"></i> Gerçek 3D WebGL Showroom'da İncele (Kapak & Baza Açılır)</a>
                </div>
              </div>
            </div>
          ` : ''}

          ${state.tab === 'airoom' ? `
            <div class="evn-grid">
              <div>
                <div class="evn-stage">
                  <img src="${state.customBg || state.roomBg}" alt="Oda" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" />
                  <div style="position:absolute;inset:0;clip-path:inset(0 ${100 - state.split}% 0 0);">
                    <img src="${activeSet.img}" alt="${activeSet.name}" style="position:absolute;left:${state.posX}%;top:${state.posY}%;width:${state.scale}%;transform:translate(-50%,-50%);border-radius:14px;box-shadow:0 22px 50px rgba(0,0,0,0.65);filter:brightness(${state.bright}%);" />
                  </div>
                </div>
                <div style="margin-top:12px;" class="evn-slider-row">
                  <label><span>ÖNCESİ / SONRASI KARŞILAŞTIRMA</span><strong style="color:#e6c66a">%${state.split}</strong></label>
                  <input id="evn-split" type="range" min="0" max="100" value="${state.split}" />
                </div>
              </div>

              <div class="evn-card">
                <label class="evn-cta evn-cta-gold" style="margin-bottom:14px;cursor:pointer;">
                  <i class="fas fa-camera"></i> Kendi Odanın Fotoğrafını Yükle
                  <input id="evn-upload" type="file" accept="image/*" style="display:none;" />
                </label>

                <div style="font-size:11px;font-weight:700;color:#e6c66a;margin-bottom:8px;">TAKIM SEÇİN:</div>
                <div class="evn-pill-row">
                  ${ROOM_SETS.map((s, idx) => `
                    <button class="evn-pill ${state.selectedSetIdx === idx ? 'active' : ''}" data-set="${idx}">${s.name.split(' ')[0]} ${s.name.split(' ')[1]}</button>
                  `).join('')}
                </div>

                <div class="evn-slider-row"><label><span>YATAY KONUM</span><span>%${state.posX}</span></label><input id="evn-px" type="range" min="15" max="85" value="${state.posX}" /></div>
                <div class="evn-slider-row"><label><span>DİKEY KONUM</span><span>%${state.posY}</span></label><input id="evn-py" type="range" min="25" max="85" value="${state.posY}" /></div>
                <div class="evn-slider-row"><label><span>BOYUT</span><span>%${state.scale}</span></label><input id="evn-sc" type="range" min="28" max="80" value="${state.scale}" /></div>
                <div class="evn-slider-row"><label><span>IŞIK UYUMU</span><span>%${state.bright}</span></label><input id="evn-br" type="range" min="65" max="135" value="${state.bright}" /></div>

                <button id="evn-ai-wa" class="evn-cta evn-cta-wa"><i class="fab fa-whatsapp"></i> Bu Takımı Odam İçin Sor</button>
              </div>
            </div>
          ` : ''}

          ${state.tab === 'export' ? `
            <div class="evn-grid">
              <div class="evn-card">
                <div style="font-size:11px;font-weight:800;color:#e6c66a;margin-bottom:10px;">1. AVRUPA ŞEHRİ SEÇİN:</div>
                <div class="evn-pill-row">
                  ${DESTS.map(d => `
                    <button class="evn-pill ${state.destId === d.id ? 'active' : ''}" data-dest="${d.id}">${d.flag} ${d.country} (${d.city.split('/')[0].trim()})</button>
                  `).join('')}
                </div>

                <div style="font-size:11px;font-weight:800;color:#e6c66a;margin:14px 0 8px;">2. TAKIM ADEDİ (m³ OTOMATİK HESAPLANIR):</div>
                ${EXPORT_SETS.map(s => `
                  <div class="evn-qty-row">
                    <div>
                      <div style="font-size:12px;font-weight:700;">${s.name} <span style="color:#e6c66a">(${s.m3} m³)</span></div>
                      <div style="font-size:11px;color:#b5afa4;">€${(state.b2b ? s.wholesale : s.retail).toLocaleString('de-DE')} / takım ${state.b2b ? '<strong style="color:#4ade80">(-%30 B2B)</strong>' : ''}</div>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;">
                      <button class="evn-qty-btn" data-qminus="${s.id}">-</button>
                      <strong style="min-width:18px;text-align:center;">${state.qty[s.id] || 0}</strong>
                      <button class="evn-qty-btn" style="background:#d4af37;color:#121116;border-color:#d4af37;" data-qplus="${s.id}">+</button>
                    </div>
                  </div>
                `).join('')}
              </div>

              <div class="evn-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                    <span style="font-size:12px;font-weight:800;color:#e6c66a;">${dest.flag} ${dest.country} — ${dest.city}</span>
                    <span style="font-size:11px;padding:3px 9px;border-radius:999px;background:rgba(34,197,94,0.2);color:#4ade80;font-weight:700;">${dest.days}</span>
                  </div>
                  <div style="font-size:12px;display:flex;justify-content:space-between;"><span>40ft Konteyner (68 m³) Doluluk:</span><strong>${totalM3.toFixed(1)} m³ (%${fillPct})</strong></div>
                  <div class="evn-bar"><div class="evn-bar-fill" style="width:${Math.max(fillPct, totalM3 > 0 ? 4 : 0)}%"></div></div>

                  <div style="margin-top:14px;font-size:13px;display:grid;gap:6px;border-top:1px solid rgba(255,255,255,0.1);padding-top:12px;">
                    <div style="display:flex;justify-content:space-between;"><span>Ürünler (${totalCount} takım):</span><strong>€${totalProd.toLocaleString('de-DE')}</strong></div>
                    <div style="display:flex;justify-content:space-between;"><span>Sigortalı Nakliye + Gümrük:</span><strong>€${shipEur.toLocaleString('de-DE')}</strong></div>
                    ${state.b2b ? `<div style="display:flex;justify-content:space-between;color:#4ade80;"><span>B2B Bayi Kazancınız:</span><strong>-€${(totalRetail - totalProd).toLocaleString('de-DE')}</strong></div>` : ''}
                    <div style="display:flex;justify-content:space-between;font-size:20px;color:#e6c66a;padding-top:8px;border-top:1px solid rgba(255,255,255,0.12);"><span>Kapı Teslim Toplam:</span><strong>€${grandEur.toLocaleString('de-DE')}</strong></div>
                  </div>
                </div>

                <div style="padding:12px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);">
                  ${state.b2b ? `
                    <div style="font-size:12px;color:#4ade80;font-weight:700;display:flex;justify-content:space-between;align-items:center;">
                      <span>🔓 B2B Bayi Modu Aktif (-%30)</span>
                      <button id="evn-b2b-lock" style="background:none;border:none;color:#ccc;text-decoration:underline;cursor:pointer;font-size:11px;">Kapat</button>
                    </div>
                  ` : `
                    <div style="font-size:11px;font-weight:700;margin-bottom:6px;">🔐 B2B Bayi / Toptan Şifresi (Demo: BAYI2026):</div>
                    <div style="display:flex;gap:6px;">
                      <input id="evn-b2b-in" value="${state.b2bInput}" placeholder="BAYI2026" style="flex:1;padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.2);background:#0a0a0d;color:#fff;font-size:12px;" />
                      <button id="evn-b2b-btn" style="padding:8px 14px;border-radius:8px;border:none;background:#d4af37;color:#121116;font-weight:800;font-size:11px;cursor:pointer;">Aç</button>
                    </div>
                  `}
                </div>

                <button id="evn-exp-wa" class="evn-cta evn-cta-wa"><i class="fab fa-whatsapp"></i> Avrupa Kapı Teslim Teklifi İste</button>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    // Bind events
    root.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => { state.tab = btn.getAttribute('data-tab'); render(); });
    });
    root.querySelectorAll('[data-piece]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = btn.getAttribute('data-piece');
        state.piece = p;
        if (p === 'wardrobe') { state.width = 210; state.depth = 60; state.height = 215; }
        else if (p === 'bed') { state.width = 165; state.depth = 205; state.height = 125; }
        else { state.width = 200; state.depth = 100; state.height = 78; }
        render();
      });
    });
    root.querySelectorAll('[data-color]').forEach(btn => {
      btn.addEventListener('click', () => { state.color = btn.getAttribute('data-color'); render(); });
    });
    const wEl = document.getElementById('evn-w');
    if (wEl) wEl.addEventListener('input', e => { state.width = Number(e.target.value); render(); });
    const dEl = document.getElementById('evn-d');
    if (dEl) dEl.addEventListener('input', e => { state.depth = Number(e.target.value); render(); });
    const hEl = document.getElementById('evn-h');
    if (hEl) hEl.addEventListener('input', e => { state.height = Number(e.target.value); render(); });

    const paramWa = document.getElementById('evn-param-wa');
    if (paramWa) paramWa.addEventListener('click', () => {
      const pName = state.piece === 'wardrobe' ? 'Özel Ölçü Gardırop' : state.piece === 'bed' ? 'Özel Ölçü Yatak & Baza' : 'Özel Ölçü Yemek Masası';
      const msg = `Merhaba Evseren Mobilya,\nÖzel Ölçü Hesaplayıcı'dan talep gönderiyorum:\nÜrün: ${pName}\nÖlçü: ${state.width}×${state.depth}×${state.height} cm\nRenk: ${state.color}\nTahmini Fiyat: ${liveTl.toLocaleString('tr-TR')} ₺ (~€${liveEur})\nSipariş ve teslimat bilgisi alabilir miyim?`;
      window.open(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
    });

    // AI Room bindings
    root.querySelectorAll('[data-set]').forEach(btn => {
      btn.addEventListener('click', () => { state.selectedSetIdx = Number(btn.getAttribute('data-set')); render(); });
    });
    const up = document.getElementById('evn-upload');
    if (up) up.addEventListener('change', e => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => { state.customBg = r.result; state.split = 100; render(); };
      r.readAsDataURL(f);
    });
    [['evn-split', 'split'], ['evn-px', 'posX'], ['evn-py', 'posY'], ['evn-sc', 'scale'], ['evn-br', 'bright']].forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', e => { state[key] = Number(e.target.value); render(); });
    });
    const aiWa = document.getElementById('evn-ai-wa');
    if (aiWa) aiWa.addEventListener('click', () => {
      const msg = `Merhaba Evseren Mobilya, "Odanın Fotoğrafında Gör" stüdyosunda ${activeSet.name} (${activeSet.price}) takımını odamda denedim. Detaylı bilgi ve teslimat alabilir miyim?`;
      window.open(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
    });

    // Export bindings
    root.querySelectorAll('[data-dest]').forEach(btn => {
      btn.addEventListener('click', () => { state.destId = btn.getAttribute('data-dest'); render(); });
    });
    root.querySelectorAll('[data-qplus]').forEach(btn => {
      btn.addEventListener('click', () => { const k = btn.getAttribute('data-qplus'); state.qty[k] = Math.min(20, (state.qty[k] || 0) + 1); render(); });
    });
    root.querySelectorAll('[data-qminus]').forEach(btn => {
      btn.addEventListener('click', () => { const k = btn.getAttribute('data-qminus'); state.qty[k] = Math.max(0, (state.qty[k] || 0) - 1); render(); });
    });
    const b2bIn = document.getElementById('evn-b2b-in');
    if (b2bIn) b2bIn.addEventListener('input', e => { state.b2bInput = e.target.value; });
    const b2bBtn = document.getElementById('evn-b2b-btn');
    if (b2bBtn) b2bBtn.addEventListener('click', () => {
      if ((state.b2bInput || '').trim().toUpperCase() === 'BAYI2026') { state.b2b = true; render(); }
      else alert('Demo B2B şifresi: BAYI2026');
    });
    const b2bLock = document.getElementById('evn-b2b-lock');
    if (b2bLock) b2bLock.addEventListener('click', () => { state.b2b = false; render(); });
    const expWa = document.getElementById('evn-exp-wa');
    if (expWa) expWa.addEventListener('click', () => {
      const msg = `Merhaba Evseren Mobilya,\n${state.b2b ? 'B2B TOPTAN BAYİ (-%30) ' : ''}AVRUPA İHRACAT TEKLİFİ:\nHedef: ${dest.flag} ${dest.country} - ${dest.city}\nToplam Hacim: ${totalM3.toFixed(1)} m³ (40ft Konteyner %${fillPct})\nKapı Teslim Toplam: €${grandEur.toLocaleString('de-DE')}\nProforma fatura ve teslimat bilgisi rica ediyorum.`;
      window.open(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
    });
  }

  render();
})();
