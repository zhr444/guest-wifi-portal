const LANGUAGES = [
      { code: 'RU', flag: '🇷🇺', name: 'Русский', locale: 'ru-RU' },
      { code: 'EN', flag: '🇬🇧', name: 'English', locale: 'en-US' },
      { code: 'ES', flag: '🇪🇸', name: 'Español', locale: 'es-ES' },
      { code: 'FR', flag: '🇫🇷', name: 'Français', locale: 'fr-FR' },
      { code: 'ZH-CN', flag: '🇨🇳', name: '简体中文', locale: 'zh-CN' },
      { code: 'ZH-TW', flag: '🇹🇼', name: '繁體中文', locale: 'zh-TW' },
      { code: 'KK', flag: '🇰🇿', name: 'Қазақша', locale: 'kk-KZ' },
      { code: 'BY', flag: '🇧🇾', name: 'Беларуская', locale: 'be-BY' },
      { code: 'UZ', flag: '🇺🇿', name: "O'zbekcha", locale: 'uz-UZ' }
    ];

    const TARIFFS = [
      // 4 Wi-Fi tariffs
      {
        id: 'snail',
        category: 'wifi',
        emoji: '🐌',
        price: 100,
        badgeType: 'slow',
        ru: {
          name: 'Улиточка',
          spec: '500 МБ • 128 Кбит/с (очень медленно)',
          badge: 'Эконом',
          upsell: 'Ещё +50 ₽ — и картинки наконец начнут грузиться!'
        },
        en: {
          name: 'Little Snail',
          spec: '500 MB • 128 Kbps (painfully slow)',
          badge: 'Budget',
          upsell: 'Add just +50 ₽ and images might actually load!'
        }
      },
      {
        id: 'kitty',
        category: 'wifi',
        emoji: '🐱',
        price: 150,
        badgeType: 'mid',
        ru: {
          name: 'Котик на модеме',
          spec: '2 ГБ • до 2 Мбит/с',
          badge: 'Базовый',
          upsell: 'Докинь ещё +99 ₽ — и хватит на голосовые и мемы!'
        },
        en: {
          name: 'Modem Kitty',
          spec: '2 GB • up to 2 Mbps',
          badge: 'Basic',
          upsell: 'Add +99 ₽ more — enough for voice notes and memes!'
        }
      },
      {
        id: 'hamster',
        category: 'wifi',
        emoji: '🐹',
        price: 249,
        badgeType: 'mid',
        ru: {
          name: 'Шустрый хомячок',
          spec: '10 ГБ • до 15 Мбит/с',
          badge: 'Норм',
          upsell: 'Ещё +250 ₽ — и вообще полный безлимит без тормозов!'
        },
        en: {
          name: 'Speedy Hamster',
          spec: '10 GB • up to 15 Mbps',
          badge: 'Decent',
          upsell: 'Add +250 ₽ more — go full unlimited with zero limits!'
        }
      },
      {
        id: 'royal',
        category: 'wifi',
        emoji: '👑',
        price: 499,
        badgeType: 'max',
        ru: {
          name: 'Царский безлимит',
          spec: 'Полный безлимит • 5 ГГц • Макс. скорость',
          badge: 'Самый жирный',
          upsell: 'Максимум скорости, ноль ограничений — живи на полную!'
        },
        en: {
          name: 'Royal Unlimited',
          spec: 'True Unlimited • 5 GHz • Max Speed',
          badge: 'Top Tier',
          upsell: 'Full speed, zero limits — live like royalty!'
        }
      },
      // 4 Cartoons tariffs (+50 RUB more than Wi-Fi tiers, NO Wi-Fi included)
      {
        id: 'toon_chick',
        category: 'cartoons',
        emoji: '🐣',
        price: 150,
        badgeType: 'slow',
        ru: {
          name: 'Цыплёнок 144p',
          spec: 'Мультики в 144p • 1 серия/час • Без Wi-Fi',
          badge: 'Wi-Fi не входит',
          upsell: 'Ещё +50 ₽ — и герои перестанут быть пиксельными!'
        },
        en: {
          name: '144p Chick',
          spec: '144p cartoons • 1 ep/hour • No Wi-Fi',
          badge: 'No Wi-Fi',
          upsell: 'Just +50 ₽ more — characters stop looking like pixels!'
        }
      },
      {
        id: 'toon_fox',
        category: 'cartoons',
        emoji: '🦊',
        price: 200,
        badgeType: 'kids',
        ru: {
          name: 'Лисёнок с планшетом',
          spec: 'Мультики в 480p • до 3 часов • Без Wi-Fi',
          badge: 'Wi-Fi не входит',
          upsell: 'Докинь ещё +99 ₽ — и откроется чёткий Full HD!'
        },
        en: {
          name: 'Tablet Fox',
          spec: '480p cartoons • up to 3 hrs • No Wi-Fi',
          badge: 'No Wi-Fi',
          upsell: 'Add +99 ₽ more — unlocks crisp Full HD!'
        }
      },
      {
        id: 'toon_bear',
        category: 'cartoons',
        emoji: '🐻',
        price: 299,
        badgeType: 'kids',
        ru: {
          name: 'Мишка Full HD',
          spec: 'Мультики в 1080p • на все выходные • Без Wi-Fi',
          badge: 'Wi-Fi не входит',
          upsell: 'Ещё +250 ₽ — и мультики в 4K вообще без лимита!'
        },
        en: {
          name: 'Full HD Bear',
          spec: '1080p cartoons • all weekend • No Wi-Fi',
          badge: 'No Wi-Fi',
          upsell: 'Just +250 ₽ more — unlimited 4K cartoons!'
        }
      },
      {
        id: 'toon_unicorn',
        category: 'cartoons',
        emoji: '🦄',
        price: 549,
        badgeType: 'max',
        ru: {
          name: 'Единорог 4K Безлимит',
          spec: 'Мультики 4K HDR • Безлимит • Без Wi-Fi',
          badge: 'Wi-Fi не входит',
          upsell: 'Максимум мультиков для племянников, но Wi-Fi всё равно отдельно!'
        },
        en: {
          name: '4K Unlimited Unicorn',
          spec: '4K HDR cartoons • Unlimited • No Wi-Fi',
          badge: 'No Wi-Fi',
          upsell: 'Unlimited weekend cartoons, but Wi-Fi is still separate!'
        }
      }
    ];

    const I18N = {
      RU: {
        badgeGuestAccess: 'Гостевой доступ • Wi-Fi Pass',
        titleMain: 'Подключение к Wi-Fi',
        subtitleMain: 'Выберите тариф, сеть на устройстве и скопируйте пароль',
        labelSsid: 'Имя сети (SSID)',
        copy: 'Копировать',
        labelPassword: 'Пароль от сети',
        statusBadge: 'Подписка',
        labelChoosePlan: 'Выберите тариф',
        tabWifi: '📶 Wi-Fi',
        tabCartoons: '🧸 Мультики (+50 ₽)',
        cartoonsNoWifiText: 'Важно: в тариф «Мультики» НЕ входит Wi-Fi! Доступ к интернету оплачивается отдельно.',
        modalNoWifiNote: '⚠️ В тариф «Мультики» не входит Wi-Fi — интернет оплачивается отдельно.',
        copyPasswordBtnText: 'Скопировать пароль',
        finePrintPrefix: 'Нажимая кнопку выше, вы безоговорочно подтверждаете согласие на обработку радиоволн, оптимизацию локального маршрутизатора, приоритезацию домашнего трафика, соблюдение этикета гостя и полные условия документа',
        finePrintSuffix: ', в рамках которого доступ к беспроводной сети предоставляется строго на ограниченный расчётный период длительностью 14 календарных дней (2 недели) с момента зачисления средств.',
        termsLink: 'Пользовательское соглашение',
        footerTagline: 'Гостевой Wi-Fi • СБП',
        settingsBtnLabel: 'Настроить',
        themeGold: 'Золото',
        themeIndigo: 'Неон',
        modalExpiredTitle: 'Пробный период истёк',
        modalExpiredBody1: 'Ваш бесплатный лимит гостевого Wi-Fi закончился. Чтобы подключиться к сети',
        modalExpiredBody2: 'по выбранному тарифу, переведите оплату на номер:',
        modalPhoneLabel: 'Номер для перевода (СБП)',
        checkPaymentBtnText: 'Я уже перевёл деньги — дайте Wi-Fi!',
        modalPushyHint: 'Мобильный интернет тут всё равно плохо ловит — проще перевести 😉',
        checkingPayment: 'Проверяем поступление средств...',
        paymentNotFound: 'Перевод пока не найден. Подойдите к хозяину с телефоном или пиццей 🍕',
        jokeRevealTitle: 'Ладно, это была шутка! 😄',
        jokeRevealSub: 'Вот настоящий пароль от Wi-Fi:',
        termsModalTitle: 'Пользовательское соглашение',
        termsAccept: 'Понятно, закрыть',
        termsClauses: [
          '1. Общие положения. Настоящий документ регулирует порядок предоставления высокотехнологичного беспроводного доступа в сеть Интернет в пределах жилого помещения Владельца роутера на условиях добровольной гостевой оферты и взаимного уважения к пропускной способности канала.',
          '2. Качество соединения и тарификация. На тарифе «Улиточка» (100 ₽) применяется бережный энергосберегающий режим со скоростью до 128 Кбит/с и лимитом 500 МБ без предоставления безлимитного трафика. Стабильная загрузка тяжёлых видеороликов и стикерпаков на данном уровне обслуживания не регламентируется.',
          '3. Особый режим выходного дня. Линейка тарифов «Мультики» («Цыплёнок 144p», «Лисёнок с планшетом», «Мишка Full HD», «Единорог 4K Безлимит») стоит на 50 ₽ дороже базовой линейки из-за повышенного расхода трафика, при этом доступ к домашнему Wi-Fi в тарифы «Мультики» категорически не входит и приобретается отдельно.',
          '4. Порядок расчётов. Все переводы по указанным реквизитам направляются на поддержание морального духа администратора сети и закупку чая с печеньками. Возврат переведённых средств осуществляется исключительно в форме дружеских объятий.',
          '5. Заключительные положения и срок действия. С учётом всех вышеуказанных технических регламентов, политики справедливого использования канала и календарного планирования обслуживания сети, фактический период действия любой активированной подписки составляет строго 14 календарных дней (две недели) с момента подтверждения оплаты, после чего доступ прекращается автоматически.'
        ],
        toastSsid: 'Имя сети скопировано',
        toastPhone: 'Номер телефона скопирован',
        toastPass: 'Настоящий пароль скопирован!',
        toastSaved: 'Настройки сохранены',
        toastLink: 'Ссылка с настройками скопирована'
      },
      EN: {
        badgeGuestAccess: 'Guest Access • Wi-Fi Pass',
        titleMain: 'Connect to Wi-Fi',
        subtitleMain: 'Pick a plan, select the network, and copy the password',
        labelSsid: 'Network Name (SSID)',
        copy: 'Copy',
        labelPassword: 'Wi-Fi Password',
        statusBadge: 'Subscription',
        labelChoosePlan: 'Choose Your Plan',
        tabWifi: '📶 Wi-Fi',
        tabCartoons: '🧸 Cartoons (+50 ₽)',
        cartoonsNoWifiText: 'Important: Wi-Fi is NOT included in any Cartoons plan! Internet access is paid separately.',
        modalNoWifiNote: '⚠️ Wi-Fi is NOT included in Cartoons plans — internet must be paid separately.',
        copyPasswordBtnText: 'Copy Password',
        finePrintPrefix: 'By clicking the button above, you unconditionally acknowledge wireless wave processing, local router optimization, household traffic prioritization, guest etiquette compliance, and the complete provisions of our',
        finePrintSuffix: ', pursuant to which wireless network access remains active strictly for a limited billing cycle of 14 calendar days (2 weeks) from payment confirmation.',
        termsLink: 'Terms of Service',
        footerTagline: 'Guest Wi-Fi • Instant Pay',
        settingsBtnLabel: 'Settings',
        themeGold: 'Gold',
        themeIndigo: 'Neon',
        modalExpiredTitle: 'Trial Period Expired',
        modalExpiredBody1: 'Your free guest Wi-Fi trial has ended. To connect to',
        modalExpiredBody2: 'under your selected plan, please transfer payment to:',
        modalPhoneLabel: 'Phone Number for Transfer',
        checkPaymentBtnText: 'I already sent the money — give me Wi-Fi!',
        modalPushyHint: 'Cell reception is terrible here anyway — easier to just pay 😉',
        checkingPayment: 'Verifying incoming transfer...',
        paymentNotFound: 'Transfer not found yet. Approach the host with your phone or pizza 🍕',
        jokeRevealTitle: 'Okay, it was a prank! 😄',
        jokeRevealSub: 'Here is the real Wi-Fi password:',
        termsModalTitle: 'Terms of Service',
        termsAccept: 'Got it, close',
        termsClauses: [
          '1. General Provisions. This agreement governs the provision of residential wireless internet access within the Host’s premises under a voluntary guest service framework designed to preserve local bandwidth harmony.',
          '2. Service Tiers & Bandwidth Management. On the 100 ₽ Little Snail plan, an eco-friendly speed cap of 128 Kbps and a strict 500 MB allowance apply, with no unlimited data included.',
          '3. Weekend Animation Policy. All 4 Cartoons plans are priced 50 ₽ higher due to heavy video traffic, and strictly DO NOT include Wi-Fi access (Wi-Fi must be purchased separately).',
          '4. Settlement & Refunds. All transfers contribute directly to the Host’s snack and router-maintenance fund and are strictly non-refundable.',
          '5. Final Clauses & Validity Period. Subject to all operational guidelines, fair-usage provisions, and scheduled maintenance windows stated above, the active validity period of any paid subscription is strictly limited to 14 calendar days (two weeks) from payment confirmation, after which access expires automatically.'
        ],
        toastSsid: 'Network name copied',
        toastPhone: 'Phone number copied',
        toastPass: 'Real password copied!',
        toastSaved: 'Settings saved',
        toastLink: 'Shareable link copied'
      }
    };

    const DEFAULT_CONFIG = {
      ssid: 'Guest_WiFi_5G',
      phone: '+7 (999) 123-45-67',
      currency: '₽',
      bank: 'Т-Банк / Сбер • с пометкой «За Wi-Fi»',
      realPass: '',
      lang: 'RU',
      activeCategory: 'wifi',
      selectedPlanId: 'snail',
      theme: 'gold'
    };

    const STORAGE_KEY = 'wifi_prank_config_v2';
    let config = { ...DEFAULT_CONFIG };
    let toastTimer = null;

    function getDict() {
      return I18N[config.lang] || (config.lang === 'RU' ? I18N.RU : I18N.EN);
    }

    function getTariffText(tariff) {
      return config.lang === 'RU' ? tariff.ru : tariff.en;
    }

    function loadConfig() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          config = { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
        }
      } catch (e) {}

      const params = new URLSearchParams(window.location.search);
      if (params.get('ssid')) config.ssid = params.get('ssid');
      if (params.get('phone')) config.phone = params.get('phone');
      if (params.get('price')) config.currency = params.get('price');
      if (params.get('bank')) config.bank = params.get('bank');
      if (params.get('pass')) config.realPass = params.get('pass');
      if (params.get('theme') === 'gold' || params.get('theme') === 'indigo') config.theme = params.get('theme');
      if (params.get('lang') && LANGUAGES.some(l => l.code === params.get('lang'))) {
        config.lang = params.get('lang');
      }
      if (!LANGUAGES.some(l => l.code === config.lang)) {
        config.lang = 'RU';
      }
    }

    function saveConfigToStorage() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      } catch (e) {}
    }

    function updateClock() {
      const langObj = LANGUAGES.find(l => l.code === config.lang) || LANGUAGES[0];
      const now = new Date();
      try {
        const formatted = now.toLocaleString(langObj.locale, {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        });
        document.getElementById('liveDateTime').textContent = formatted;
      } catch (e) {
        document.getElementById('liveDateTime').textContent = now.toLocaleString();
      }
    }

    function renderLanguageMenu() {
      const current = LANGUAGES.find(l => l.code === config.lang) || LANGUAGES[0];
      document.getElementById('currentLangFlag').textContent = current.flag;
      document.getElementById('currentLangCode').textContent = current.code;

      const list = document.getElementById('langOptionsList');
      list.innerHTML = '';
      LANGUAGES.forEach(lang => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isActive = lang.code === config.lang;
        btn.className = `flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition ${
          isActive
            ? 'bg-white/20 text-white shadow-inner'
            : 'text-slate-200 hover:bg-white/10'
        }`;
        btn.innerHTML = `
          <span class="flex items-center gap-2.5">
            <span class="text-base leading-none">${lang.flag}</span>
            <span>${lang.name}</span>
          </span>
          <span class="text-[10px] font-semibold tracking-wider text-slate-400">${lang.code}</span>
        `;
        btn.addEventListener('click', () => {
          config.lang = lang.code;
          saveConfigToStorage();
          renderUI();
          closeLangDropdown();
        });
        list.appendChild(btn);
      });
    }

    function renderTariffs() {
      const container = document.getElementById('tariffsContainer');
      container.innerHTML = '';
      const curr = config.currency || '₽';
      const tabWifiBtn = document.getElementById('tabWifiBtn');
      const tabCartoonsBtn = document.getElementById('tabCartoonsBtn');
      const banner = document.getElementById('cartoonsNoWifiBanner');

      if (config.activeCategory === 'cartoons') {
        tabCartoonsBtn.className = 'tab-active-cartoons rounded-xl px-3 py-2 text-xs font-bold transition bg-amber-500 text-slate-950 shadow';
        tabWifiBtn.className = 'rounded-xl px-3 py-2 text-xs font-bold transition text-slate-300 hover:text-white';
        banner.classList.remove('hidden');
      } else {
        tabWifiBtn.className = 'tab-active-wifi rounded-xl px-3 py-2 text-xs font-bold transition bg-indigo-500 text-white shadow';
        tabCartoonsBtn.className = 'rounded-xl px-3 py-2 text-xs font-bold transition text-slate-300 hover:text-white';
        banner.classList.add('hidden');
      }

      TARIFFS.filter(t => t.category === config.activeCategory).forEach(t => {
        const txt = getTariffText(t);
        const isSelected = t.id === config.selectedPlanId;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `w-full text-left rounded-2xl border p-3 transition-all ${
          isSelected
            ? 'tariff-selected border-indigo-400/70 bg-indigo-500/15 shadow-lg shadow-indigo-500/10'
            : 'border-white/10 bg-slate-950/45 hover:bg-white/[0.06]'
        }`;

        let badgeColor = 'bg-slate-800 text-slate-300 border-white/10';
        if (t.badgeType === 'slow') badgeColor = 'bg-rose-500/15 text-rose-300 border-rose-400/20';
        if (t.badgeType === 'kids') badgeColor = 'bg-amber-500/15 text-amber-300 border-amber-400/25';
        if (t.badgeType === 'max') badgeColor = 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25';

        card.innerHTML = `
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-base leading-none">${t.emoji}</span>
                <span class="tariff-name text-base font-bold text-white">${txt.name}</span>
                <span class="rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${badgeColor}">${txt.badge}</span>
              </div>
              <p class="mt-1 text-xs text-slate-300">${txt.spec}</p>
              <p class="tariff-upsell mt-1 text-[11px] font-medium text-cyan-300/90">${txt.upsell}</p>
            </div>
            <div class="shrink-0 text-right">
              <span class="tariff-price inline-block rounded-xl px-2.5 py-1 text-sm font-extrabold ${
                isSelected ? 'tariff-price-selected bg-indigo-500 text-white' : 'bg-white/10 text-white'
              }">${t.price} ${curr}</span>
            </div>
          </div>
        `;

        card.addEventListener('click', () => {
          config.selectedPlanId = t.id;
          saveConfigToStorage();
          renderUI();
        });

        container.appendChild(card);
      });
    }

    function renderUI() {
      const d = getDict();
      const isGold = config.theme === 'gold';
      document.body.classList.toggle('theme-gold', isGold);
      document.getElementById('themeToggleIcon').textContent = isGold ? '✨' : '🌌';
      document.getElementById('themeToggleLabel').textContent = isGold ? d.themeGold : d.themeIndigo;
      const selected = TARIFFS.find(t => t.id === config.selectedPlanId) || TARIFFS[0];
      const selectedTxt = getTariffText(selected);
      const curr = config.currency || '₽';

      document.getElementById('badgeGuestAccess').textContent = d.badgeGuestAccess;
      document.getElementById('titleMain').textContent = d.titleMain;
      document.getElementById('subtitleMain').textContent = d.subtitleMain;
      document.getElementById('labelSsid').textContent = d.labelSsid;
      document.getElementById('copySsidBtn').textContent = d.copy;
      document.getElementById('labelPassword').textContent = d.labelPassword;
      document.getElementById('statusBadge').textContent = d.statusBadge;
      document.getElementById('labelChoosePlan').textContent = d.labelChoosePlan;
      document.getElementById('tabWifiBtn').textContent = d.tabWifi;
      document.getElementById('tabCartoonsBtn').textContent = d.tabCartoons;
      document.getElementById('cartoonsNoWifiText').textContent = d.cartoonsNoWifiText;
      const modalNoWifiNote = document.getElementById('modalNoWifiNote');
      modalNoWifiNote.textContent = d.modalNoWifiNote;
      if (selected.category === 'cartoons') {
        modalNoWifiNote.classList.remove('hidden');
      } else {
        modalNoWifiNote.classList.add('hidden');
      }
      document.getElementById('copyPasswordBtnText').textContent = `${d.copyPasswordBtnText} (${selected.price} ${curr})`;
      document.getElementById('selectedPlanSummary').textContent = `${selected.emoji} ${selectedTxt.name} • ${selected.price} ${curr}`;
      document.getElementById('finePrintPrefix').textContent = d.finePrintPrefix;
      document.getElementById('finePrintSuffix').textContent = d.finePrintSuffix;
      document.getElementById('openTermsBtn').textContent = d.termsLink;
      document.getElementById('footerTagline').textContent = d.footerTagline;
      document.getElementById('settingsBtnLabel').textContent = d.settingsBtnLabel;

      document.getElementById('displaySsid').textContent = config.ssid;
      document.getElementById('modalSsid').textContent = config.ssid;
      document.getElementById('displayPhone').textContent = config.phone;
      document.getElementById('copyPhoneBtn').textContent = d.copy;
      document.getElementById('displayBankNote').textContent = config.bank || 'СБП';
      document.getElementById('displayPriceModal').textContent = `${selected.price} ${curr}`;

      document.getElementById('modalExpiredTitle').textContent = d.modalExpiredTitle;
      document.getElementById('modalExpiredBody1').textContent = d.modalExpiredBody1;
      document.getElementById('modalExpiredBody2').textContent = d.modalExpiredBody2;
      document.getElementById('modalPhoneLabel').textContent = d.modalPhoneLabel;
      document.getElementById('modalPlanName').textContent = `${selected.emoji} ${selectedTxt.name}`;
      document.getElementById('modalPlanSpec').textContent = selectedTxt.spec;
      document.getElementById('checkPaymentBtnText').textContent = d.checkPaymentBtnText;
      document.getElementById('modalPushyHint').textContent = d.modalPushyHint;

      document.getElementById('termsModalTitle').textContent = d.termsModalTitle;
      document.getElementById('acceptTermsBtn').textContent = d.termsAccept;
      const termsBody = document.getElementById('termsModalBody');
      termsBody.innerHTML = d.termsClauses.map((c, idx) => `<p class="${idx === d.termsClauses.length - 1 ? 'text-[9px] leading-snug text-slate-400/80 pt-1' : ''}">${c}</p>`).join('');

      document.getElementById('inputSsid').value = config.ssid;
      document.getElementById('inputPhone').value = config.phone;
      document.getElementById('inputPrice').value = config.currency;
      document.getElementById('inputBank').value = config.bank;
      document.getElementById('inputRealPass').value = config.realPass;

      renderLanguageMenu();
      renderTariffs();
      updateClock();
    }

    function showToast(message) {
      const toast = document.getElementById('toast');
      document.getElementById('toastText').textContent = message;
      toast.classList.remove('hidden');
      toast.classList.add('flex');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
      }, 2400);
    }

    function copyText(text, successMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
      } else {
        fallbackCopy(text, successMsg);
      }
    }

    function fallbackCopy(text, successMsg) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(successMsg);
      } catch (e) {
        showToast('Error');
      }
      document.body.removeChild(ta);
    }

    function toggleLangDropdown() {
      const dd = document.getElementById('langDropdown');
      const chev = document.getElementById('langChevron');
      const isHidden = dd.classList.contains('hidden');
      if (isHidden) {
        dd.classList.remove('hidden');
        chev.classList.add('rotate-180');
      } else {
        closeLangDropdown();
      }
    }

    function closeLangDropdown() {
      document.getElementById('langDropdown').classList.add('hidden');
      document.getElementById('langChevron').classList.remove('rotate-180');
    }

    function openPaywall() {
      const statusBox = document.getElementById('paymentStatusBox');
      statusBox.classList.add('hidden');
      statusBox.innerHTML = '';
      const modal = document.getElementById('paywallModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closePaywall() {
      const modal = document.getElementById('paywallModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function openTerms() {
      const modal = document.getElementById('termsModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeTerms() {
      const modal = document.getElementById('termsModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function openSettings() {
      const modal = document.getElementById('settingsModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeSettings() {
      const modal = document.getElementById('settingsModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    // Event listeners
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      config.theme = config.theme === 'gold' ? 'indigo' : 'gold';
      saveConfigToStorage();
      renderUI();
    });

    document.getElementById('langToggleBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLangDropdown();
    });

    document.addEventListener('click', (e) => {
      const dd = document.getElementById('langDropdown');
      const btn = document.getElementById('langToggleBtn');
      if (!dd.contains(e.target) && !btn.contains(e.target)) {
        closeLangDropdown();
      }
    });

    document.getElementById('tabWifiBtn').addEventListener('click', () => {
      config.activeCategory = 'wifi';
      if (!TARIFFS.some(t => t.id === config.selectedPlanId && t.category === 'wifi')) {
        config.selectedPlanId = 'snail';
      }
      saveConfigToStorage();
      renderUI();
    });

    document.getElementById('tabCartoonsBtn').addEventListener('click', () => {
      config.activeCategory = 'cartoons';
      if (!TARIFFS.some(t => t.id === config.selectedPlanId && t.category === 'cartoons')) {
        config.selectedPlanId = 'toon_chick';
      }
      saveConfigToStorage();
      renderUI();
    });

    document.getElementById('copySsidBtn').addEventListener('click', () => {
      copyText(config.ssid, getDict().toastSsid);
    });

    document.getElementById('copyPasswordBtn').addEventListener('click', openPaywall);

    document.getElementById('copyPhoneBtn').addEventListener('click', () => {
      copyText(config.phone, getDict().toastPhone);
    });

    document.getElementById('closePaywallBtn').addEventListener('click', closePaywall);

    document.getElementById('openTermsBtn').addEventListener('click', openTerms);
    document.getElementById('closeTermsBtn').addEventListener('click', closeTerms);
    document.getElementById('acceptTermsBtn').addEventListener('click', closeTerms);

    document.getElementById('checkPaymentBtn').addEventListener('click', () => {
      const d = getDict();
      const statusBox = document.getElementById('paymentStatusBox');
      statusBox.classList.remove('hidden');
      statusBox.className = 'mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-center text-sm text-slate-300';
      statusBox.textContent = d.checkingPayment;

      setTimeout(() => {
        if (config.realPass && config.realPass.trim() !== '') {
          statusBox.className = 'mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-center text-sm text-emerald-200 space-y-2';
          statusBox.innerHTML = `
            <p class="font-semibold text-emerald-300">${d.jokeRevealTitle}</p>
            <p class="text-xs text-slate-300">${d.jokeRevealSub}</p>
            <div class="flex items-center justify-center gap-2">
              <code class="rounded-lg bg-slate-950 px-3 py-1.5 font-mono text-sm font-bold text-white">${config.realPass.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>
              <button id="copyRealPassBtn" type="button" class="rounded-lg bg-emerald-500 px-2.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400">${d.copy}</button>
            </div>
          `;
          document.getElementById('copyRealPassBtn').addEventListener('click', () => {
            copyText(config.realPass, d.toastPass);
          });
        } else {
          statusBox.className = 'mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-center text-sm text-amber-200';
          statusBox.textContent = d.paymentNotFound;
        }
      }, 1100);
    });

    document.getElementById('openSettingsBtn').addEventListener('click', openSettings);
    document.getElementById('closeSettingsBtn').addEventListener('click', closeSettings);

    document.getElementById('settingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      config.ssid = document.getElementById('inputSsid').value.trim() || DEFAULT_CONFIG.ssid;
      config.phone = document.getElementById('inputPhone').value.trim() || DEFAULT_CONFIG.phone;
      config.currency = document.getElementById('inputPrice').value.trim() || DEFAULT_CONFIG.currency;
      config.bank = document.getElementById('inputBank').value.trim();
      config.realPass = document.getElementById('inputRealPass').value.trim();

      saveConfigToStorage();
      renderUI();
      closeSettings();
      showToast(getDict().toastSaved);
    });

    document.getElementById('copyShareLinkBtn').addEventListener('click', () => {
      const ssid = document.getElementById('inputSsid').value.trim() || DEFAULT_CONFIG.ssid;
      const phone = document.getElementById('inputPhone').value.trim() || DEFAULT_CONFIG.phone;
      const currency = document.getElementById('inputPrice').value.trim() || DEFAULT_CONFIG.currency;
      const bank = document.getElementById('inputBank').value.trim();
      const realPass = document.getElementById('inputRealPass').value.trim();

      const url = new URL(window.location.href.split('?')[0]);
      url.searchParams.set('ssid', ssid);
      url.searchParams.set('phone', phone);
      url.searchParams.set('price', currency);
      url.searchParams.set('lang', config.lang);
      url.searchParams.set('theme', config.theme);
      if (bank) url.searchParams.set('bank', bank);
      if (realPass) url.searchParams.set('pass', realPass);

      copyText(url.toString(), getDict().toastLink);
    });

    // Close modals on backdrop click
    document.getElementById('paywallModal').addEventListener('click', (e) => {
      if (e.target.id === 'paywallModal') closePaywall();
    });
    document.getElementById('termsModal').addEventListener('click', (e) => {
      if (e.target.id === 'termsModal') closeTerms();
    });
    document.getElementById('settingsModal').addEventListener('click', (e) => {
      if (e.target.id === 'settingsModal') closeSettings();
    });

    loadConfig();
    renderUI();
    setInterval(updateClock, 1000);
