const eventsData = [
    {
        id: 1,
        title: "ماراثون دمشق الدولي",
        date: "2025-10-27",
        time: "07:00 صباحاً",
        location: "معرض دمشق القديم",
        category: "رياضة",
        image: "foto1.jpg",
        description: "حدث رياضي سنوي يقام في العاصمة دمشق و يضم سباقات مختلفة مثل الماراثون الكامل و نصف الماراثون و سباقات أخرى أقصر",
        featured: true,
        details: "ماراثون سنوي يجمع الرياضيين من جميع أنحاء العالم. يتم تنظيمه بدقة عالية ويشمل مسارات مختلفة تناسب جميع المستويات. يتضمن المرافق الطبية ونقاط تزويد بالماء والمرطبات."
    },
    {
        id: 2,
        title: "معرض دمشق الدولي للكتاب",
        date: "2025-10-24",
        time: "17:00 مساءً",
        location: "مدينة المعارض الدولية في دمشق",
        category: "ثقافة",
        image: "foto2.jpg",
        description: "جزء من معرض دمشق الدولي الأكبر و الذي يقام في العاصمة السورية منذ عام 1954",
        featured: true,
        details: "معرض يضم آلاف العناوين من دور النشر المحلية والعربية والدولية. فرصة ممتازة لعشاق القراءة والثقافة للتعرف على أحدث الإصدارات والتفاعل مع المؤلفين."
    },
    {
        id: 3,
        title: "زيارة الجامع الأموي",
        date: "2025-01-01",
        time: "من الصباح الباكر حتى أوقات متأخرة من الليل",
        location: "الجامع الأموي الكبير",
        category: "ترفيه",
        image: "foto3.jpg",
        description: "جامع بني أمية الكبير أشهر المساجد و أفخمها يتميز بجماله العمراني الفريد حيث يجمع بين الفن الاسلامي القديم و عناصر الحضارات السابقة",
        featured: true,
        details: "أحد أقدم وأكبر المساجد في العالم. يمثل تحفة معمارية تجذب السياح من جميع أنحاء العالم. يمكن للزوار الاستمتاع بالفسيفساء الرائعة والتاريخ العريق للمكان."
    },
    {
        id: 4,
        title: "أمسية موسيقية",
        date: "2025-10-16",
        time: "19:30 مساءً",
        location: "دار الأوبرا السورية",
        category: "موسيقى",
        image: "foto4.jpg",
        description: "أمسية موسيقية ستحييها الفرقة الوطنية السورية للموسيقا بقيادة عدنان فتح الله",
        featured: false,
        details: "أمسية تجمع بين الموسيقى الكلاسيكية والعربية. تأتي ضمن سلسلة حفلات تقيمها دار الأوبرا السورية بمشاركة عازفين ومطربين موهوبين."
    },
    {
        id: 5,
        title: "معرض اعمار الدولي لاعادة الاعمار",
        date: "2025-10-29",
        time: "09:00 صباحاً",
        location: "مدينة المعارض",
        category: "تعليم",
        image: "foto5.jpg",
        description: "يهدف المعرض الى عرض أحدث المشاريع و التقنيات في قطاعات الانشاءات و الطاقة و الصناعة",
        featured: false,
        details: "معرض متخصص في مجال إعادة الإعمار والبناء. يشارك فيه شركات محلية ودولية لعرض أحدث التقنيات والمواد المستخدمة في عمليات البناء والتطوير."
    },
    {
        id: 6,
        title: "رحلات ترفيهية",
        date: "2025-01-01",
        time: "09:00 - 14:00",
        location: "المتحف الوطني دمشق",
        category: "ترفيه",
        image: "foto6.jpg",
        description: "كافيتيريا تجمع بين العراقة و التقاليد - نزهات ترفيهية تجمع بين الثقافة و المتعة",
        featured: false,
        details: "رحلات ترفيهية وتعليمية تنظم بشكل دوري. تشمل زيارات للمواقع الأثرية والمتاحف مع مرشدين سياحيين يقدمون شروحات مفصلة عن المعالم التاريخية."
    }
];

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ تم تحميل الصفحة بنجاح');
    
    // تحديد الصفحة الحالية
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    console.log('📄 الصفحة الحالية:', currentPage);
    
    // تهيئة الوظائف الخاصة بكل صفحة
    switch(currentPage) {
        case 'index2.html':
        case 'index.html':
        case '':
            console.log('🏠 تهيئة الصفحة الرئيسية');
            initHomePage();
            break;
        case 'events.html':
            console.log('🎯 تهيئة صفحة الفعاليات');
            initEventsPage();
            break;
        case 'event.html': // تم التغيير من event-detail.html إلى event.html
            console.log('📖 تهيئة صفحة تفاصيل الفعالية');
            initEventDetailPage();
            break;
        case 'about.html':
            console.log('ℹ️ تهيئة صفحة عن الدليل');
            initAboutPage();
            break;
        case 'contact.html':
            console.log('📞 تهيئة صفحة اتصل بنا');
            initContactPage();
            break;
    }
});

// تهيئة الصفحة الرئيسية
function initHomePage() {
    console.log('🎪 عرض الفعاليات البارزة');
    displayFeaturedEvents();
    
    console.log('🆕 عرض أحدث الفعاليات');
    displayLatestEvents();
    
    // إضافة مستمعي الأحداث لأزرار التصنيفات
    const categoryButtons = document.querySelectorAll('.cat-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const category = this.getAttribute('data-category');
            filterEventsByCategory(category);
        });
    });
    
    // زر عرض المزيد
    const loadMoreBtn = document.getElementById('loadMore');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreEvents);
    }
}

// تهيئة صفحة الفعاليات
function initEventsPage() {
    console.log('📋 عرض جميع الفعاليات');
    displayAllEvents();
    
    // إضافة مستمعي الأحداث لعناصر التصفية
    const filterBtn = document.getElementById('filterBtn');
    if (filterBtn) {
        filterBtn.addEventListener('click', applyFilters);
    }
    
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }
    
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }
    
    const dateFilter = document.getElementById('dateFilter');
    if (dateFilter) {
        dateFilter.addEventListener('change', applyFilters);
    }
}

// تهيئة صفحة تفاصيل الفعالية
function initEventDetailPage() {
    console.log('🔍 البحث عن تفاصيل الفعالية');
    const eventId = getEventIdFromURL();
    console.log('🆔 معرف الفعالية:', eventId);
    
    if (eventId && !isNaN(eventId)) {
        displayEventDetails(parseInt(eventId));
    } else {
        showErrorMessage('لم يتم تحديد فعالية معينة');
    }
}

// تهيئة صفحة "عن الدليل"
function initAboutPage() {
    updateStatistics();
}

// تهيئة صفحة الاتصال
function initContactPage() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
}

// ========== وظائف العرض ==========

// عرض الفعاليات البارزة
function displayFeaturedEvents() {
    const container = document.getElementById('featuredEvents');
    if (!container) return;
    
    const featuredEvents = eventsData.filter(event => event.featured);
    let html = '';
    
    featuredEvents.forEach(event => {
        html += `
            <div class="col-md-4 mb-4">
                <div class="card h-100">
                    <img src="${event.image}" class="card-img-top" alt="${event.title}">
                    <div class="card-body">
                        <span class="badge bg-success mb-2">${event.category}</span>
                        <h5 class="card-title">${event.title}</h5>
                        <p class="card-text">${event.description}</p>
                        <div class="event-meta">
                            <p class="text-muted"><i class="fas fa-calendar-alt"></i> ${formatDate(event.date)}</p>
                            <p class="text-muted"><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                        </div>
                        <a href="event.html?id=${event.id}" class="btn btn-success mt-2">تفاصيل أكثر</a> <!-- تم التغيير هنا -->
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// عرض أحدث الفعاليات
function displayLatestEvents() {
    const container = document.getElementById('latestEvents');
    if (!container) return;
    
    const latestEvents = eventsData.slice(0, 3);
    let html = '';
    
    latestEvents.forEach(event => {
        html += `
            <div class="event-card" data-category="${event.category}">
                <div class="event-image">
                    <img src="${event.image}" alt="${event.title}">
                    <span class="event-category">${event.category}</span>
                </div>
                <div class="event-content">
                    <h3 class="event-title">${event.title}</h3>
                    <p class="event-description">${event.description}</p>
                    <div class="event-meta">
                        <span class="event-date"><i class="fas fa-calendar-alt"></i> ${formatDate(event.date)}</span>
                        <span class="event-location"><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
                    </div>
                    <a href="event.html?id=${event.id}" class="event-link">المزيد من التفاصيل</a> <!-- تم التغيير هنا -->
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// عرض جميع الفعاليات
function displayAllEvents() {
    const container = document.getElementById('allEvents');
    if (!container) return;
    
    let html = '';
    eventsData.forEach(event => {
        html += `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card h-100">
                    <img src="${event.image}" class="card-img-top" alt="${event.title}">
                    <div class="card-body">
                        <span class="badge bg-success mb-2">${event.category}</span>
                        <h5 class="card-title">${event.title}</h5>
                        <p class="card-text">${event.description}</p>
                        <div class="event-meta">
                            <p><i class="fas fa-calendar-alt"></i> ${formatDate(event.date)}</p>
                            <p><i class="fas fa-clock"></i> ${event.time}</p>
                            <p><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                        </div>
                        <a href="event.html?id=${event.id}" class="btn btn-outline-success">تفاصيل الفعالية</a> <!-- تم التغيير هنا -->
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// عرض تفاصيل الفعالية
function displayEventDetails(eventId) {
    const container = document.getElementById('eventContent');
    if (!container) {
        console.error('❌ عنصر eventContent غير موجود في الصفحة');
        return;
    }
    
    const event = eventsData.find(e => e.id === eventId);
    
    if (event) {
        console.log('✅ تم العثور على الفعالية:', event.title);
        container.innerHTML = `
            <div class="event-detail-card">
                <div class="event-header text-center mb-5">
                    <span class="event-category-badge">${event.category}</span>
                    <h1>${event.title}</h1>
                    <p class="lead">${event.description}</p>
                </div>
                
                <div class="row">
                    <div class="col-md-6">
                        <div class="event-image-container">
                            <img src="${event.image}" alt="${event.title}" class="img-fluid">
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="event-info">
                            <h3>معلومات الفعالية</h3>
                            <div class="info-item">
                                <i class="fas fa-calendar-alt"></i>
                                <div>
                                    <strong>التاريخ:</strong>
                                    <span>${formatDate(event.date)}</span>
                                </div>
                            </div>
                            <div class="info-item">
                                <i class="fas fa-clock"></i>
                                <div>
                                    <strong>الوقت:</strong>
                                    <span>${event.time}</span>
                                </div>
                            </div>
                            <div class="info-item">
                                <i class="fas fa-map-marker-alt"></i>
                                <div>
                                    <strong>المكان:</strong>
                                    <span>${event.location}</span>
                                </div>
                            </div>
                            <div class="info-item">
                                <i class="fas fa-tag"></i>
                                <div>
                                    <strong>التصنيف:</strong>
                                    <span>${event.category}</span>
                                </div>
                            </div>
                            
                            <div class="event-actions mt-4">
                                <button class="btn btn-primary">احجز تذكرتك</button>
                                <a href="events.html" class="btn btn-outline-secondary">العودة للفعاليات</a>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="event-details mt-5">
                    <h3>تفاصيل إضافية</h3>
                    <div class="details-content">
                        <p>${event.details}</p>
                    </div>
                    
                    <div class="contact-info mt-4">
                        <h4>معلومات الاتصال</h4>
                        <div class="contact-details">
                            <p><i class="fas fa-phone"></i> +963 11 123 4567</p>
                            <p><i class="fas fa-envelope"></i> info@damascus-events.com</p>
                            <p><i class="fas fa-globe"></i> www.damascus-events.com</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else {
        showErrorMessage('الفعالية غير موجودة');
    }
}

// ========== وظائف المساعدة ==========

// الحصول على معرف الفعالية من URL
function getEventIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

// عرض رسالة خطأ
function showErrorMessage(message) {
    const container = document.getElementById('eventContent');
    if (container) {
        container.innerHTML = `
            <div class="error-message text-center">
                <i class="fas fa-exclamation-triangle fa-3x mb-3"></i>
                <h3>${message}</h3>
                <p class="mb-4">يرجى التأكد من الرابط أو اختيار فعالية من قائمة الفعاليات</p>
                <a href="events.html" class="btn btn-primary">استعرض جميع الفعاليات</a>
            </div>
        `;
    }
}

// تصفية الفعاليات حسب التصنيف
function filterEventsByCategory(category) {
    const eventCards = document.querySelectorAll('.event-card');
    eventCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// تطبيق الفلاتر
function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const date = document.getElementById('dateFilter').value;
    
    const container = document.getElementById('allEvents');
    if (!container) return;
    
    const filteredEvents = eventsData.filter(event => {
        const matchesSearch = event.title.toLowerCase().includes(searchTerm) || 
                             event.description.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || event.category === category;
        const matchesDate = !date || event.date === date;
        
        return matchesSearch && matchesCategory && matchesDate;
    });
    
    let html = '';
    filteredEvents.forEach(event => {
        html += `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card h-100">
                    <img src="${event.image}" class="card-img-top" alt="${event.title}">
                    <div class="card-body">
                        <span class="badge bg-success mb-2">${event.category}</span>
                        <h5 class="card-title">${event.title}</h5>
                        <p class="card-text">${event.description}</p>
                        <div class="event-meta">
                            <p><i class="fas fa-calendar-alt"></i> ${formatDate(event.date)}</p>
                            <p><i class="fas fa-clock"></i> ${event.time}</p>
                            <p><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                        </div>
                        <a href="event.html?id=${event.id}" class="btn btn-outline-success">تفاصيل الفعالية</a> <!-- تم التغيير هنا -->
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// تحميل المزيد من الفعاليات
function loadMoreEvents() {
    const container = document.getElementById('latestEvents');
    if (!container) return;
    
    let html = '';
    eventsData.forEach(event => {
        html += `
            <div class="event-card" data-category="${event.category}">
                <div class="event-image">
                    <img src="${event.image}" alt="${event.title}">
                    <span class="event-category">${event.category}</span>
                </div>
                <div class="event-content">
                    <h3 class="event-title">${event.title}</h3>
                    <p class="event-description">${event.description}</p>
                    <div class="event-meta">
                        <span class="event-date"><i class="fas fa-calendar-alt"></i> ${formatDate(event.date)}</span>
                        <span class="event-location"><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
                    </div>
                    <a href="event.html?id=${event.id}" class="event-link">المزيد من التفاصيل</a> <!-- تم التغيير هنا -->
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    document.getElementById('loadMore').style.display = 'none';
}

// تحديث الإحصائيات
function updateStatistics() {
    const eventsCount = document.getElementById('eventsCount');
    const organizersCount = document.getElementById('organizersCount');
    const visitorsCount = document.getElementById('visitorsCount');
    
    if (eventsCount) eventsCount.textContent = eventsData.length;
    if (organizersCount) organizersCount.textContent = '50';
    if (visitorsCount) visitorsCount.textContent = '10,000';
}

// التعامل مع نموذج الاتصال
function handleContactForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    if (validateContactForm(name, email, message)) {
        const formMessage = document.getElementById('formMessage');
        formMessage.innerHTML = '<div class="alert alert-success">تم إرسال رسالتك بنجاح! سنقوم بالرد عليك قريباً.</div>';
        document.getElementById('contactForm').reset();
    }
}

// التحقق من صحة النموذج
function validateContactForm(name, email, message) {
    let isValid = true;
    
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('messageError').textContent = '';
    
    if (!name.trim()) {
        document.getElementById('nameError').textContent = 'الرجاء إدخال الاسم الكامل';
        isValid = false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = 'الرجاء إدخال بريد إلكتروني صحيح';
        isValid = false;
    }
    
    if (!message.trim()) {
        document.getElementById('messageError').textContent = 'الرجاء إدخال الرسالة';
        isValid = false;
    }
    
    return isValid;
}

// تنسيق التاريخ - نسخة محسنة
function formatDate(dateString) {
    try {
        // إذا كان التاريخ بصيغة YYYY-MM-DD
        if (dateString.match(/^\d{4}-\d{2}-\d{2}$/)) {
            const date = new Date(dateString);
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return date.toLocaleDateString('ar-EG', options);
        }
        // إذا كان التاريخ بصيغة DD/MM/YYYY
        else if (dateString.match(/^\d{2}\/\d{2}\/\d{4}$/)) {
            const parts = dateString.split('/');
            const date = new Date(parts[2], parts[1] - 1, parts[0]);
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return date.toLocaleDateString('ar-EG', options);
        }
        // إذا كان التاريخ غير قياسي
        else {
            return dateString; // إرجاع التاريخ كما هو
        }
    } catch (error) {
        console.error('خطأ في تنسيق التاريخ:', error);
        return dateString; // إرجاع التاريخ كما هو في حالة الخطأ
    }
}

// تسجيل للتصحيح
console.log('🔄 تم تحميل main.js بنجاح');
console.log('📊 عدد الفعاليات:', eventsData.length);

// دالة تهيئة الترجمة
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'ar',
        includedLanguages: 'ar,en',
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false
    }, 'google_translate_element');
}

// إضافة عنصر الترجمة إلى الهيدر
function addTranslateButton() {
    const header = document.querySelector('header');
    const translateElement = document.createElement('div');
    translateElement.id = 'google_translate_element';
    translateElement.style.marginRight = '20px';
    translateElement.style.marginTop = '10px';
    
    // إضافة الزر إلى الهيدر بعد عنصر التنقل
    header.appendChild(translateElement);
}

// إعدادات إضافية للترجمة
function setupTranslation() {
    // إزالة شريط الترجمة العلوي
    const removeGoogleBanner = () => {
        const banner = document.querySelector('.goog-te-banner-frame');
        if (banner) {
            banner.style.display = 'none';
        }
        
        // إزالة المساحة الإضافية التي تضيفها الترجمة
        const topElement = document.querySelector('.goog-te-gadget');
        if (topElement) {
            topElement.style.fontSize = '0';
        }
    };

    // إعادة توجيه الروابط بعد الترجمة
    const fixLinksAfterTranslation = () => {
        const links = document.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                if (window.location.href.includes('#googtrans')) {
                    e.preventDefault();
                    const originalHref = link.href;
                    const translatedHref = originalHref + window.location.hash;
                    window.location.href = translatedHref;
                }
            });
        });
    };

    // مراقبة تغييرات الترجمة
    const observer = new MutationObserver(() => {
        removeGoogleBanner();
        fixLinksAfterTranslation();
        
        // تحديث اتجاه النص بعد الترجمة
        if (document.documentElement.lang === 'en' || document.documentElement.dir === 'ltr') {
            document.body.style.direction = 'ltr';
            document.body.style.textAlign = 'left';
        } else {
            document.body.style.direction = 'rtl';
            document.body.style.textAlign = 'right';
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    // إزالة البانر عند التحميل
    setTimeout(removeGoogleBanner, 100);
}

// دالة لتبديل اللغة يدوياً
function toggleLanguage(lang) {
    const select = document.querySelector('.goog-te-combo');
    if (select) {
        select.value = lang;
        select.dispatchEvent(new Event('change'));
    }
}

// تهيئة كل شيء عندما يتم تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    addTranslateButton();
    setupTranslation();
    
    // إضافة زر يدوي للترجمة إذا لزم الأمر
    const manualTranslateBtn = document.createElement('button');
    manualTranslateBtn.textContent = 'English';
    manualTranslateBtn.style.margin = '10px';
    manualTranslateBtn.style.padding = '5px 10px';
    manualTranslateBtn.style.cursor = 'pointer';
    manualTranslateBtn.addEventListener('click', () => toggleLanguage('en'));
});

// التعامل مع إعادة التحميل بعد الترجمة
window.addEventListener('hashchange', function() {
    setupTranslation();
});

// التحكم في وضع الظلام
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    // التحقق من التفضيل المحفوظ
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    
    // إضافة حدث النقر على زر التبديل
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    });
    
    // دالة تعيين الوضع
    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        
        // تحديث الأيقونة
        themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
        
        // حفظ التفضيل
        localStorage.setItem('theme', theme);
    }
});