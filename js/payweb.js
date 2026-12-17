/* 한국전통운세 · Ask Dosa — 홈페이지(브라우저) 전용 결제 화면: KG이니시스 카드 · PayPal   (2026-12-17 pay.js 에서 떼어 냄)
   앱(아이폰 · 안드로이드) 안에서는 이 파일을 불러오지 않습니다. 앱 결제는 pay.js 의 스토어 결제만 씁니다. */
(function () {
  var C = window.KF_PAYCORE; if (!C) return;
  var WT = {
    "ko": {"card":"카드 결제 · KG이니시스 (원화)","paypal":"PayPal (달러)","or":"또는","email":"이메일 (영수증 · 다른 기기에서 복원할 때 필요)","emailErr":"이메일을 확인해 주세요.","forWho":"{name}님 사주","refund":"결제하면 바로 열립니다. 열어 보기 전이면 7일 안에 전액 환불되고, 열어 본 뒤에는 청약철회가 제한될 수 있습니다."},
    "en": {"card":"Card · KG Inicis (KRW)","paypal":"PayPal (USD)","or":"or","email":"Email (for your receipt and restoring on other devices)","emailErr":"Please check your email.","forWho":"Saju of {name}","refund":"It unlocks right after payment. Full refund within 7 days if not yet opened; once viewed, refunds may be limited."},
    "ja": {"card":"カード · KGイニシス（ウォン）","paypal":"PayPal（ドル）","or":"または","email":"メール（領収書・他の端末での復元用）","emailErr":"メールアドレスをご確認ください。","forWho":"{name}さんの四柱","refund":"お支払い後すぐに開きます。未閲覧なら7日以内に全額返金、閲覧後は返金が制限される場合があります。"},
    "zh-Hans": {"card":"银行卡 · KG Inicis（韩元）","paypal":"PayPal（美元）","or":"或","email":"电子邮箱（用于收据及在其他设备恢复）","emailErr":"请检查邮箱地址。","forWho":"{name}的八字","refund":"付款后立即解锁。未查看前7天内可全额退款，查看后退款可能受限。"},
    "zh-Hant": {"card":"信用卡 · KG Inicis（韓元）","paypal":"PayPal（美元）","or":"或","email":"電子郵件（用於收據及在其他裝置恢復）","emailErr":"請檢查電子郵件地址。","forWho":"{name}的八字","refund":"付款後立即解鎖。未查看前7天內可全額退款，查看後退款可能受限。"},
    "de": {"card":"Karte · KG Inicis (KRW)","paypal":"PayPal (USD)","or":"oder","email":"E-Mail (für Beleg und Wiederherstellung auf anderen Geräten)","emailErr":"Bitte prüfe deine E-Mail.","forWho":"Saju von {name}","refund":"Nach der Zahlung sofort freigeschaltet. Volle Erstattung innerhalb von 7 Tagen, solange noch nicht geöffnet; danach kann die Erstattung eingeschränkt sein."},
    "fr": {"card":"Carte · KG Inicis (KRW)","paypal":"PayPal (USD)","or":"ou","email":"E-mail (pour le reçu et la restauration sur d’autres appareils)","emailErr":"Vérifiez votre e-mail.","forWho":"Saju de {name}","refund":"Débloqué dès le paiement. Remboursement complet sous 7 jours si non ouvert ; une fois consulté, le remboursement peut être limité."},
    "id": {"card":"Kartu · KG Inicis (KRW)","paypal":"PayPal (USD)","or":"atau","email":"Email (untuk bukti bayar dan pemulihan di perangkat lain)","emailErr":"Tolong periksa email-mu.","forWho":"Saju {name}","refund":"Langsung terbuka setelah bayar. Uang kembali penuh dalam 7 hari bila belum dibuka; setelah dilihat, pengembalian bisa dibatasi."},
    "th": {"card":"บัตร · KG Inicis (วอน)","paypal":"PayPal (ดอลลาร์)","or":"หรือ","email":"อีเมล (สำหรับใบเสร็จและกู้คืนบนอุปกรณ์อื่น)","emailErr":"กรุณาตรวจสอบอีเมล","forWho":"ซาจูของ {name}","refund":"ปลดล็อกทันทีหลังชำระ คืนเงินเต็มจำนวนภายใน 7 วันหากยังไม่ได้เปิด หลังเปิดดูแล้วอาจคืนเงินได้จำกัด"},
    "vi": {"card":"Thẻ · KG Inicis (KRW)","paypal":"PayPal (USD)","or":"hoặc","email":"Email (để nhận hóa đơn và khôi phục trên thiết bị khác)","emailErr":"Vui lòng kiểm tra email.","forWho":"Saju của {name}","refund":"Mở ngay sau khi thanh toán. Hoàn tiền toàn bộ trong 7 ngày nếu chưa mở; sau khi đã xem, việc hoàn tiền có thể bị hạn chế."},
    "pt": {"card":"Cartão · KG Inicis (wons)","paypal":"PayPal (dólares)","or":"ou","email":"E-mail (para o recibo e para restaurar em outros aparelhos)","emailErr":"Confira o e-mail, por favor.","forWho":"Saju de {name}","refund":"Abre logo após o pagamento. Reembolso total em até 7 dias se ainda não tiver sido aberto; depois de visto, o reembolso pode ser limitado."},
    "it": {"card":"Carta · KG Inicis (won)","paypal":"PayPal (dollari)","or":"oppure","email":"Email (per la ricevuta e per ripristinare su altri dispositivi)","emailErr":"Controlla l’email, per favore.","forWho":"Saju di {name}","refund":"Si apre subito dopo il pagamento. Rimborso completo entro 7 giorni se non ancora aperto; dopo la visualizzazione il rimborso può essere limitato."},
    "hi": {"card":"कार्ड · KG Inicis (वॉन)","paypal":"PayPal (डॉलर)","or":"या","email":"ईमेल (रसीद और दूसरे डिवाइस पर बहाली के लिए)","emailErr":"कृपया ईमेल जाँचें।","forWho":"{name} का साजू","refund":"भुगतान के तुरंत बाद खुलता है। न खोला हो तो 7 दिनों में पूरा रिफ़ंड; देखने के बाद रिफ़ंड सीमित हो सकता है।"},
    "ru": {"card":"Карта · KG Inicis (воны)","paypal":"PayPal (доллары)","or":"или","email":"Email (для чека и восстановления на других устройствах)","emailErr":"Проверьте, пожалуйста, email.","forWho":"Саджу: {name}","refund":"Открывается сразу после оплаты. Полный возврат в течение 7 дней, если ещё не открыто; после просмотра возврат может быть ограничен."},
    "ar": {"card":"بطاقة · KG Inicis (وون)","paypal":"PayPal (دولار)","or":"أو","email":"البريد الإلكتروني (للإيصال والاستعادة على أجهزة أخرى)","emailErr":"يرجى التحقق من بريدك الإلكتروني.","forWho":"سا-جو {name}","refund":"يُفتح فور الدفع. استرداد كامل خلال 7 أيام إن لم تفتحه بعد؛ وبعد الاطلاع قد يكون الاسترداد محدودًا."},
    "es": {"card":"Tarjeta · KG Inicis (KRW)","paypal":"PayPal (USD)","or":"o","email":"Correo (para el recibo y restaurar en otros dispositivos)","emailErr":"Revisa tu correo, por favor.","forWho":"Saju de {name}","refund":"Se desbloquea al pagar. Reembolso total en 7 días si aún no lo has abierto; una vez visto, el reembolso puede limitarse."}
  };
  function t(k, v) { var L = WT[A.lang()] || WT.en; if (L[k] != null || WT.en[k] != null) { var s = L[k] != null ? L[k] : WT.en[k]; return v ? s.replace(/\{(\w+)\}/g, function (m, x) { return v[x] != null ? v[x] : m; }) : s; } return C.t(k, v); }
  var A = C.A, api = C.api, ls = C.ls, esc = C.esc, fmt = C.fmt, isCs = C.isCs, loadPrices = C.loadPrices, loadScript = C.loadScript;
  // 한국 밖(한국어가 아닌 화면): 달러로 PayPal 결제를 먼저 — 카드(이니시스)는 한국 카드용
  var PP_NOTE = {
    en: 'Outside Korea, please pay with PayPal (USD). You can use a PayPal account or most credit cards through PayPal. The KG Inicis option below is for Korean-issued cards.',
    ja: '韓国国外からは PayPal（米ドル）でお支払いください。PayPal アカウントのほか、PayPal 経由でクレジットカードも使えます。下の KG イニシスは韓国発行カード用です。',
    'zh-Hans': '在韩国以外，请使用 PayPal（美元）付款。可用 PayPal 账户，或通过 PayPal 使用大多数信用卡。下方 KG Inicis 仅适用于韩国发行的卡。',
    'zh-Hant': '在韓國以外，請使用 PayPal（美元）付款。可用 PayPal 帳戶，或透過 PayPal 使用大多數信用卡。下方 KG Inicis 僅適用於韓國發行的卡。',
    es: 'Fuera de Corea, paga con PayPal (USD). Puedes usar una cuenta PayPal o la mayoría de tarjetas a través de PayPal. La opción KG Inicis de abajo es para tarjetas emitidas en Corea.',
    de: 'Außerhalb Koreas bitte mit PayPal (USD) bezahlen – per PayPal-Konto oder mit den meisten Kreditkarten über PayPal. Die Option KG Inicis unten ist für in Korea ausgestellte Karten.',
    fr: 'Hors de Corée, payez avec PayPal (USD) — compte PayPal ou la plupart des cartes via PayPal. L’option KG Inicis ci-dessous est réservée aux cartes émises en Corée.',
    id: 'Di luar Korea, silakan bayar dengan PayPal (USD) — akun PayPal atau sebagian besar kartu kredit lewat PayPal. Opsi KG Inicis di bawah untuk kartu terbitan Korea.',
    th: 'นอกประเทศเกาหลี กรุณาชำระด้วย PayPal (ดอลลาร์สหรัฐ) ใช้บัญชี PayPal หรือบัตรเครดิตส่วนใหญ่ผ่าน PayPal ได้ ตัวเลือก KG Inicis ด้านล่างสำหรับบัตรที่ออกในเกาหลี',
    vi: 'Ngoài Hàn Quốc, vui lòng thanh toán bằng PayPal (USD) — tài khoản PayPal hoặc hầu hết thẻ tín dụng qua PayPal. Lựa chọn KG Inicis bên dưới dành cho thẻ phát hành tại Hàn Quốc.',
    ar: 'خارج كوريا يُرجى الدفع عبر PayPal (بالدولار) — بحساب PayPal أو بمعظم البطاقات عبر PayPal. خيار KG Inicis أدناه مخصص للبطاقات الصادرة في كوريا.',
    pt: 'Fora da Coreia, pague com PayPal (USD) — com uma conta PayPal ou com a maioria dos cartões pelo PayPal. A opção KG Inicis abaixo é para cartões emitidos na Coreia.',
    it: 'Fuori dalla Corea paga con PayPal (USD) — con un account PayPal o con la maggior parte delle carte tramite PayPal. L’opzione KG Inicis qui sotto è per le carte emesse in Corea.',
    hi: 'कोरिया के बाहर कृपया PayPal (USD) से भुगतान करें — PayPal खाते से या PayPal के ज़रिए ज़्यादातर कार्डों से। नीचे का KG Inicis विकल्प कोरिया में जारी कार्डों के लिए है।',
    ru: 'За пределами Кореи оплачивайте через PayPal (USD) — аккаунтом PayPal или большинством карт через PayPal. Вариант KG Inicis ниже — для карт, выпущенных в Корее.'
  };
  var sheet = null;
  function closeSheet() { if (sheet) { sheet.remove(); sheet = null; } }
  function buy(kind, p, year, game, topic) {
    var uid = C.uid(), PRICES = C.prices();
    closeSheet();
    var KR = A.lang() === 'ko';
    var U = A.U, label = kind === 'sub' ? U('payYear') : kind === 'saju' ? U('paySaju') : kind === 'move' ? U('payMove', { y: year }) : /^jdg/.test(kind) ? A.jgLabel(kind, year, topic) : isCs(kind) ? A.csLabel(kind, topic) : /^lot/.test(kind) ? U('payLot', { n: kind.slice(3), game: (window.KF_LOTTO && KF_LOTTO.name(game)) || '' }) : U('payToj', { y: year });
    var PK = PRICES && PRICES[kind]; if (!PK) loadPrices().then(function () { var P2 = C.prices(); if (sheet && P2 && P2[kind]) { closeSheet(); buy(kind, p, year, game, topic); } });
    var who = kind === 'sub' ? '' : '<div class="small">' + esc(t('forWho', { name: p.name })) + '</div>';
    sheet = document.createElement('div'); sheet.className = 'sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true');
    sheet.innerHTML = '<div style="display:flex;flex-direction:column;gap:12px">' +
      '<div class="row" style="justify-content:space-between"><b class="serif" style="font-size:18px">' + esc(label) + '</b><b class="serif" style="font-size:18px">' + esc(fmt(kind)) + '</b></div>' + who +
      '<label for="pe" style="font-size:13px;font-weight:700">' + esc(t('email')) + '</label><input class="in" id="pe" type="email" autocomplete="email" inputmode="email" value="' + esc(ls('kf_email') || '') + '">' +
      '<div class="small" id="pm" hidden style="color:var(--red)"></div>' +
      (KR ? '<button class="btn" id="pcard">' + esc(t('card')) + ' · ' + (PK ? '₩' + PK.krw.toLocaleString('ko-KR') : '') + '</button>' +
        '<div class="small" style="text-align:center">' + esc(t('or')) + ' · ' + esc(t('paypal')) + (PK ? ' $' + PK.usd : '') + '</div><div id="ppbox" style="min-height:48px"></div>'
      : '<div class="item" style="font-size:13px;line-height:1.6;border-color:var(--gold)">🌏 ' + esc(PP_NOTE[A.lang()] || PP_NOTE.en) + '</div>' +
        '<div class="small" style="text-align:center;font-weight:700">' + esc(t('paypal')) + (PK ? ' · $' + PK.usd : '') + '</div><div id="ppbox" style="min-height:48px"></div>' +
        '<div class="small" style="text-align:center">' + esc(t('or')) + '</div><button class="btn ghost" id="pcard">' + esc(t('card')) + ' · ' + (PK ? '₩' + PK.krw.toLocaleString('ko-KR') : '') + '</button>') +
      '<div class="small" style="line-height:1.6">' + esc(t('refund')) + ' <a href="terms.html" target="_blank" rel="noopener">' + esc(A.U('terms')) + '</a></div>' +
      '<button class="btn ghost" id="pclose">' + esc(t('close')) + '</button></div>';
    document.body.appendChild(sheet);
    sheet.addEventListener('click', function (e) { if (e.target === sheet) closeSheet(); });
    sheet.querySelector('#pclose').onclick = closeSheet;
    var order = function () {
      var em = sheet.querySelector('#pe').value.trim();
      if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(em)) { msg(t('emailErr')); sheet.querySelector('#pe').focus(); return null; }
      ls('kf_email', em);
      return { uid: uid, product: kind, bkey: p ? A.bkey(p) : null, year: kind === 'toj' || kind === 'move' || /^jdg/.test(kind) ? year : null, topic: /^jdg/.test(kind) || isCs(kind) ? topic : null, game: /^lot/.test(kind) ? game : null, email: em, name: p ? p.name : '', lang: A.lang() };
    };
    function msg(s) { var m = sheet && sheet.querySelector('#pm'); if (m) { m.textContent = s; m.hidden = !s; } }
    sheet.querySelector('#pcard').onclick = function () {
      var o = order(); if (!o) return; var btn = this; btn.disabled = true; msg(t('wait'));
      Promise.all([api('/inicis/prepare', o), loadScript('https://paypro.inicis.com/std/payment/js/INIPayPro_v2.js')]).then(function (r) {
        var d = r[0]; ls('kf_last', { kind: kind, oid: d.oid });
        window.INIPayPro.requestPayment({ P_MID: d.mid, P_OID: d.oid, P_PAY_TYPE: 'CARD', P_DEVICE_TYPE: /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ? 'MOBILE' : 'WEB',
          P_IDCCODE: 'Y', P_AMT: d.amt, P_GOODS: d.goodname, P_UNAME: d.buyername, P_MOBILE: '', P_EMAIL: d.buyeremail, P_NEXT_URL: d.nextUrl, P_NOTI_URL: d.notiUrl,
          P_CLOSE_URL: d.closeUrl, P_CHARSET: 'UTF-8', P_TIMESTAMP: d.timestamp, P_CHKFAKE: d.chkfake });
        msg(''); btn.disabled = false;
      }).catch(function (e) { msg(t('fail') + ' (' + (e && e.message ? e.message : 'script') + ')'); btn.disabled = false; });
    };
    paypalButtons(order, msg, kind);
  }
  function paypalButtons(order, msg, kind) {
    var loc = { ko: 'ko_KR', ja: 'ja_JP', 'zh-Hans': 'zh_CN', 'zh-Hant': 'zh_TW', es: 'es_ES' }[A.lang()] || 'en_US';
    api('/paypal/client-id').then(function (d) {
      return loadScript('https://www.paypal.com/sdk/js?client-id=' + encodeURIComponent(d.clientId) + '&currency=USD&intent=capture&locale=' + loc);
    }).then(function () {
      if (!sheet || !window.paypal) return;
      var cur = null;
      window.paypal.Buttons({
        style: { layout: 'horizontal', height: 48, tagline: false },
        onClick: function (data, actions) { cur = order(); return cur ? actions.resolve() : actions.reject(); },
        createOrder: function () { return api('/paypal/create', cur).then(function (r) { ls('kf_last', { kind: kind, oid: r.id }); return r.id; }); },
        onApprove: function (data) { return api('/paypal/capture', { orderID: data.orderID }).then(function () { closeSheet(); location.hash = '#paid?ok=1&oid=' + encodeURIComponent(data.orderID); }); },
        onError: function () { msg(t('fail')); }
      }).render(sheet.querySelector('#ppbox'));
    }).catch(function () { var b = sheet && sheet.querySelector('#ppbox'); if (b) b.innerHTML = ''; });
  }

  window.KF_PAYWEB = { buy: buy, close: closeSheet };
})();
