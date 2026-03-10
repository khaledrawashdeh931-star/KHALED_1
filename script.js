document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        themeToggle.textContent = '☀️ الوضع الفاتح';
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        let newTheme = theme === 'light' ? 'dark' : 'light';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeToggle.textContent = newTheme === 'dark' ? '☀️ الوضع الفاتح' : '🌙 الوضع الداكن';
    });

    // Font Scaling (Accessibility)
    let fontSize = parseInt(localStorage.getItem('fontSize')) || 16;
    document.documentElement.style.setProperty('--font-size-base', fontSize + 'px');

    document.getElementById('font-up').addEventListener('click', () => {
        if (fontSize < 24) {
            fontSize += 2;
            updateFontSize();
        }
    });

    document.getElementById('font-down').addEventListener('click', () => {
        if (fontSize > 12) {
            fontSize -= 2;
            updateFontSize();
        }
    });

    function updateFontSize() {
        document.documentElement.style.setProperty('--font-size-base', fontSize + 'px');
        localStorage.setItem('fontSize', fontSize);
    }

    // Shopping Cart Logic
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartUI();

    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', () => {
            const name = button.getAttribute('data-name');
            const price = button.getAttribute('data-price');

            cart.push({ name, price });
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();

            button.textContent = '🛒 تم الإضافة';
            button.style.background = '#27ae60';
            setTimeout(() => {
                button.textContent = 'إضافة للسلة';
                button.style.background = 'var(--btn-bg)';
            }, 1000);
        });
    });

    function updateCartUI() {
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            cartCount.textContent = cart.length;
        }
    }

    // Site search (redirects to search.html?q=...)
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');

    const TRANSLATIONS = {
        ar: {
            nav: {
                'index.html': 'الرئيسية',
                'about.html': 'عن الشركة',
                'facilities.html': 'المرافق',
                'services.html': 'الخدمات',
                'packages.html': 'الحزم',
                'shop.html': 'المتجر',
                'gallery.html': 'المعرض',
                'booking.html': 'الحجز',
                'contact.html': 'تواصل معنا',
                'reviews.html': 'آراء العملاء',
            },
            theme: {
                light: '🌙 الوضع الداكن',
                dark: '☀️ الوضع الفاتح',
            },
            fontUp: 'A+',
            fontDown: 'A-',
            searchPlaceholder: 'ابحث...',
            searchButton: '🔍',
            searchPrompt: 'ابحث عن منتجات أو خدمات أو معلومات داخل الموقع.',
            searchEmpty: 'اكتب عبارة للبحث في الموقع.',
            searchNoResults: query => `لا توجد نتائج لـ "${query}"`,
            searchResults: count => `عرض ${count} نتيجة لـ "${currentQuery}"`,
            langButton: 'EN',
        },
        en: {
            nav: {
                'index.html': 'Home',
                'about.html': 'About',
                'facilities.html': 'Facilities',
                'services.html': 'Services',
                'packages.html': 'Packages',
                'shop.html': 'Shop',
                'gallery.html': 'Gallery',
                'booking.html': 'Booking',
                'contact.html': 'Contact',
                'reviews.html': 'Reviews',
            },
            theme: {
                light: '🌙 Dark mode',
                dark: '☀️ Light mode',
            },
            fontUp: 'A+',
            fontDown: 'A-',
            searchPlaceholder: 'Search...',
            searchButton: '🔍',
            searchPrompt: 'Search for products, services or information across the site.',
            searchEmpty: 'Type a phrase to search the site.',
            searchNoResults: query => `No results for "${query}"`,
            searchResults: count => `Showing ${count} results for "${currentQuery}"`,
            langButton: 'AR',
        }
    };

    let currentQuery = '';
    const storedLang = localStorage.getItem('lang');
    let currentLang = storedLang === 'en' ? 'en' : 'ar';

    function setLangTexts(lang) {
        document.documentElement.lang = lang;

        // Update nav labels
        document.querySelectorAll('nav a').forEach(link => {
            const href = link.getAttribute('href');
            if (TRANSLATIONS[lang].nav[href]) {
                link.textContent = TRANSLATIONS[lang].nav[href];
            }
        });

        // Update header buttons
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            const curTheme = document.documentElement.getAttribute('data-theme');
            themeToggle.textContent = TRANSLATIONS[lang].theme[curTheme] || themeToggle.textContent;
        }

        const fontUp = document.getElementById('font-up');
        const fontDown = document.getElementById('font-down');
        if (fontUp) fontUp.textContent = TRANSLATIONS[lang].fontUp;
        if (fontDown) fontDown.textContent = TRANSLATIONS[lang].fontDown;

        if (searchInput) {
            searchInput.placeholder = TRANSLATIONS[lang].searchPlaceholder;
        }

        const langToggle = document.getElementById('lang-toggle');
        if (langToggle) {
            langToggle.textContent = TRANSLATIONS[lang].langButton;
        }

        // Update search page prompt
        const searchMsg = document.getElementById('search-message');
        if (searchMsg) {
            if (!currentQuery) {
                searchMsg.textContent = TRANSLATIONS[lang].searchPrompt;
            }
        }

        // Update page title for common pages
        const path = window.location.pathname.split('/').pop();
        const titleMap = {
            'index.html': { ar: 'فندق رعاية الكلاب الفاخر | الصفحة الرئيسية', en: 'Luxury Dog Care Hotel | Home' },
            'about.html': { ar: 'نبذة عن الشركة | فندق رعاية الكلاب', en: 'About | Dog Care Hotel' },
            'shop.html': { ar: 'متجر رعاية الكلاب | تسوق الآن', en: 'Dog Care Shop | Shop Now' },
            'packages.html': { ar: 'حزم الاشتراك | فندق رعاية الكلاب', en: 'Packages | Dog Care Hotel' },
            'booking.html': { ar: 'الحجز | فندق رعاية الكلاب', en: 'Booking | Dog Care Hotel' },
            'contact.html': { ar: 'تواصل معنا | فندق رعاية الكلاب', en: 'Contact | Dog Care Hotel' },
            'search.html': { ar: 'بحث في الموقع | فندق رعاية الكلاب', en: 'Search | Dog Care Hotel' },
        };
        if (titleMap[path]) {
            document.title = titleMap[path][lang];
        }
    }

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('lang', lang);
        setLangTexts(lang);
    }

    // Ensure lang toggle exists in header
    let langToggle = document.getElementById('lang-toggle');
    if (!langToggle) {
        const controls = document.querySelector('.controls');
        if (controls) {
            langToggle = document.createElement('button');
            langToggle.id = 'lang-toggle';
            langToggle.type = 'button';
            langToggle.className = 'lang-toggle';
            controls.insertBefore(langToggle, controls.firstChild);
        }
    }

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            setLanguage(currentLang === 'ar' ? 'en' : 'ar');
        });
    }

    setLangTexts(currentLang);

    if (searchForm && searchInput) {
        const params = new URLSearchParams(window.location.search);
        const query = params.get('q') || '';
        currentQuery = query;
        if (query) {
            searchInput.value = query;
        }

        searchForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const q = searchInput.value.trim();
            if (!q) return;
            window.location.href = `search.html?q=${encodeURIComponent(q)}`;
        });

        // Live search as you type (show results immediately for any word present in the site)
        let debounceTimer;
        const updateLiveSearch = () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                renderSearchResults(searchInput.value);
            }, 120);
        };

        searchInput.addEventListener('input', updateLiveSearch);
    }

    const SITE_SEARCH_INDEX = [
        {
            title: 'الرئيسية',
            url: 'index.html',
            content: 'أهلا بكم في فندق لوفينغ هومز، حيث نقدم خدمات رعاية الكلاب، التدريب، والمرافق الفاخرة.'
        },
        {
            title: 'عن الشركة',
            url: 'about.html',
            content: 'تعرف على مهمتنا ورؤيتنا في تقديم رعاية متميزة لكلابكم الأوفياء.'
        },
        {
            title: 'المرافق',
            url: 'facilities.html',
            content: 'استكشف مرافقنا الحديثة بما في ذلك الملاعب، غرف الراحة والمتاجر.'
        },
        {
            title: 'الخدمات',
            url: 'services.html',
            content: 'خدماتنا تشمل الإقامة، التدريب، الشحن والرعاية الصحية.'
        },
        {
            title: 'الحزم',
            url: 'packages.html',
            content: 'اختر من بين حزمنا المتنوعة التي تناسب احتياجات كلبك.'
        },
        {
            title: 'المتجر',
            url: 'shop.html',
            content: 'تسوق مستلزمات الكلاب من طعام، لعب، وأكسسوارات.'
        },
        {
            title: 'آراء العملاء',
            url: 'reviews.html',
            content: 'اقرأ تقييمات عملائنا والقصص الإيجابية عن تجربتهم معنا.'
        },
        {
            title: 'تواصل معنا',
            url: 'contact.html',
            content: 'اتصل بنا لحجز موعد أو للاستفسار عن خدماتنا.'
        },
        {
            title: 'الحجز',
            url: 'booking.html',
            content: 'احجز إقامة أو حزمة خدمات لكلبك في أسرع وقت.'
        },
        // Shop products
        {
            title: 'طقم فرشاة وأدوات تنظيف',
            url: 'shop.html',
            content: 'طقم كامل للعناية بنظافة فرو كلبك.'
        },
        {
            title: 'طعام كلاب جاف (10 كجم)',
            url: 'shop.html',
            content: 'طعام عالي الجودة لتغذية صحية ومتكاملة.'
        },
        {
            title: 'لعبة مضغ مرنة',
            url: 'shop.html',
            content: 'لعبة ممتعة تساعد على تنظيف الأسنان وتخفيف التوتر.'
        },
        {
            title: 'طوق جلدي فاخر',
            url: 'shop.html',
            content: 'طوق أنيق ومريح لكلابكم.'
        },
        {
            title: 'سرير وثير للكلاب',
            url: 'shop.html',
            content: 'سرير ناعم يوفر راحة تامة أثناء النوم.'
        },
        {
            title: 'مقود للكلاب قابل للتمتد',
            url: 'shop.html',
            content: 'مقود مرن يسمح بتحكم أفضل أثناء المشي.'
        }
    ];

    const pageFetchCache = {};

    async function fetchPageText(url) {
        if (pageFetchCache[url]) return pageFetchCache[url];
        try {
            const res = await fetch(url);
            if (!res.ok) return { title: '', text: '' };
            const html = await res.text();
            const doc = new DOMParser().parseFromString(html, 'text/html');
            const title = doc.querySelector('title')?.textContent || '';
            const text = doc.body?.innerText || '';
            pageFetchCache[url] = { title, text };
            return pageFetchCache[url];
        } catch {
            return { title: '', text: '' };
        }
    }

    async function renderSearchResults(query) {
        const resultsEl = document.getElementById('search-results');
        const messageEl = document.getElementById('search-message');
        if (!resultsEl || !messageEl) return;

        const q = (query || '').trim();
        if (!q) {
            messageEl.textContent = TRANSLATIONS[currentLang].searchEmpty;
            resultsEl.innerHTML = '';
            return;
        }

        const normalized = q.toLowerCase();
        let results = SITE_SEARCH_INDEX.filter(item =>
            item.title.toLowerCase().includes(normalized) ||
            item.content.toLowerCase().includes(normalized)
        );

        currentQuery = q;

        // If no quick hits, do a deeper scan of page text (helpful when query exists only in page body)
        if (results.length === 0) {
            messageEl.textContent = TRANSLATIONS[currentLang].searchNoResults(q);
            resultsEl.innerHTML = '';

            const urls = [...new Set(SITE_SEARCH_INDEX.map(i => i.url))];
            const deepResults = [];
            await Promise.all(urls.map(async (url) => {
                const page = await fetchPageText(url);
                if (page.text.toLowerCase().includes(normalized)) {
                    deepResults.push({
                        url,
                        title: page.title || url,
                        content: page.text.trim().slice(0, 200) + '...'
                    });
                }
            }));

            if (deepResults.length > 0) {
                results = deepResults;
            } else {
                return;
            }
        }

        messageEl.textContent = TRANSLATIONS[currentLang].searchResults(results.length);
        resultsEl.innerHTML = results.map(item => `
            <article class="search-result">
                <h3><a href="${item.url}">${item.title}</a></h3>
                <p>${item.content}</p>
            </article>
        `).join('');

        // Ensure navigation works reliably even if click events get intercepted
        resultsEl.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                window.location.href = link.href;
            });
        });
    }

    if (window.location.pathname.endsWith('search.html')) {
        const query = new URLSearchParams(window.location.search).get('q');
        renderSearchResults(query);
    }
});
