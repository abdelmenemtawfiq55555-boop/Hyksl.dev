document.addEventListener('DOMContentLoaded', () => {
    // -----------------------------------
    // 1. وظيفة تبديل اللغة
    // -----------------------------------

    const langButtons = document.querySelectorAll('.lang-btn');
    const body = document.body;
    const currentYearSpan = document.getElementById('current-year');
    const nav = document.querySelector('.nav');
    const navToggle = document.querySelector('.nav-toggle');

    // تحديد السنة الحالية في التذييل
    currentYearSpan.textContent = new Date().getFullYear();

    // القاموس للترجمة (Translation Dictionary)
    const translations = {
        'ar': {
            'nav-home': 'الرئيسية',
            'nav-services': 'الخدمات',
            'nav-pricing': 'الأسعار',
            'nav-portfolio': 'المشاريع',
            'nav-contact': 'تواصل معنا',
            'hero-heading': 'مطور ويب محترف جاهز لتحويل أفكارك إلى واقع 💡',
            'hero-text': 'متخصص في بناء حلول برمجية سريعة ومتجاوبة ومتقنة باستخدام أحدث التقنيات.',
            'hero-cta': 'ابدأ مشروعك الآن',
            'services-heading': 'ماذا نقدم؟',
            'service-1-title': 'تصميم متجاوب',
            'service-1-desc': 'مواقع تعمل بكفاءة تامة على جميع الأجهزة (موبايل، تابلت، ديسكتوب).',
            'service-2-title': 'سرعة فائقة',
            'service-2-desc': 'بناء مواقع سريعة جداً لتحسين تجربة المستخدم ونتائج محركات البحث.',
            'service-3-title': 'كود نظيف',
            'service-3-desc': 'كتابة أكواد نظيفة ومهيكلة يسهل صيانتها وتطويرها مستقبلاً.',
            'service-4-title': 'دعم فني',
            'service-4-desc': 'خدمة دعم فني لمدة شهر بعد التسليم لضمان عمل الموقع بدون مشاكل.',
            'pricing-heading': 'خطط الأسعار',
            'pricing-intro': 'اختر الباقة المناسبة لك، أو تواصل معنا لتصميم خطة مخصصة.',
            'plan-1-title': 'الباقة الأساسية',
            'plan-1-price': '400$',
            'plan-1-feature-1': 'تصميم متجاوب لصفحة واحدة',
            'plan-1-feature-2': 'تحسين سرعة الموقع',
            'plan-1-feature-3': 'دعم فني بعد التسليم',
            'plan-1-feature-4': 'لوحة تحكم (CMS)',
            'plan-1-cta': 'اطلب الآن',
            'plan-2-title': 'الباقة القياسية',
            'plan-2-price': '900$',
            'plan-2-feature-1': 'تصميم متجاوب لـ 5 صفحات',
            'plan-2-feature-2': 'تكامل مع وسائل التواصل الاجتماعي',
            'plan-2-feature-3': 'تحسين محركات البحث الأساسي (SEO)',
            'plan-2-feature-4': 'لوحة تحكم (CMS)',
            'plan-2-cta': 'اطلب الآن',
            'plan-3-title': 'الباقة المتقدمة',
            'plan-3-price': '1500$',
            'plan-3-feature-1': 'موقع كامل (10+ صفحات)',
            'plan-3-feature-2': 'تصميم لوحة تحكم مخصصة (CMS)',
            'plan-3-feature-3': 'دعم فني لمدة شهرين',
            'plan-3-feature-4': 'ربط بوابة دفع (إذا لزم الأمر)',
            'plan-3-cta': 'اطلب الآن',
            'portfolio-heading': 'أحدث أعمالنا.',
            'filter-all': 'الكل',
            'filter-ecommerce': 'متاجر إلكترونية',
            'filter-corporate': 'مواقع شركات',
            'filter-blog': 'مدونات',
            'project-1-title': 'منصة مدونة تقنية',
            'project-1-category': 'مدونات',
            'project-2-title': 'موقع شركة استشارية',
            'project-2-category': 'مواقع شركات',
            'project-3-title': 'متجر لبيع المنتجات الرقمية',
            'project-3-category': 'متاجر إلكترونية',
            'project-4-title': 'صفحة هبوط تسويقية',
            'project-4-category': 'مواقع شركات',
            'contact-heading': 'تواصل معنا',
            'form-name-label': 'الاسم الكامل:',
            'form-name-placeholder': 'أدخل اسمك هنا',
            'form-email-label': 'البريد الإلكتروني:',
            'form-email-placeholder': 'example@domain.com',
            'form-message-label': 'رسالتك:',
            'form-message-placeholder': 'صف مشروعك واحتياجاتك بالتفصيل',
            'bank-intro': 'يمكنكم تحويل الدفعة المقدمة على حسابنا البنكي:',
            'bank-iban': 'الآيبان: SA01 0000 0000 0000 0000 0000',
            'form-agreement': 'أوافق على الشروط والأحكام وسياسة الخصوصية.',
            'form-submit-button': 'إرسال الرسالة',
            'footer-privacy-policy': 'سياسة الخصوصية',
            'footer-terms': 'الشروط والأحكام',
            'footer-text': 'جميع الحقوق محفوظة لمطور الويب هيكل.',
        },
        'en': {
            'nav-home': 'Home',
            'nav-services': 'Services',
            'nav-pricing': 'Pricing',
            'nav-portfolio': 'Portfolio',
            'nav-contact': 'Contact Us',
            'hero-heading': 'Professional Web Developer Ready to Bring Your Ideas to Life 💡',
            'hero-text': 'Specialized in building fast, responsive, and robust software solutions using the latest technologies.',
            'hero-cta': 'Start Your Project Now',
            'services-heading': 'What We Offer',
            'service-1-title': 'Responsive Design',
            'service-1-desc': 'Websites fully functional across all devices (mobile, tablet, desktop).',
            'service-2-title': 'Ultra Speed',
            'service-2-desc': 'Building lightning-fast websites to improve user experience and search engine results.',
            'service-3-title': 'Clean Code',
            'service-3-desc': 'Writing clean, structured code that is easy to maintain and develop in the future.',
            'service-4-title': 'Technical Support',
            'service-4-desc': 'One month of free technical support after delivery to ensure the website runs smoothly.',
            'pricing-heading': 'Pricing Plans',
            'pricing-intro': 'Choose the plan that suits you, or contact us for a custom package.',
            'plan-1-title': 'Basic Plan',
            'plan-1-price': '$400',
            'plan-1-feature-1': 'Responsive 1-page design',
            'plan-1-feature-2': 'Website speed optimization',
            'plan-1-feature-3': 'Post-delivery technical support',
            'plan-1-feature-4': 'Content Management System (CMS)',
            'plan-1-cta': 'Order Now',
            'plan-2-title': 'Standard Plan',
            'plan-2-price': '$900',
            'plan-2-feature-1': 'Responsive 5-page design',
            'plan-2-feature-2': 'Social media integration',
            'plan-2-feature-3': 'Basic Search Engine Optimization (SEO)',
            'plan-2-feature-4': 'Content Management System (CMS)',
            'plan-2-cta': 'Order Now',
            'plan-3-title': 'Advanced Plan',
            'plan-3-price': '$1500',
            'plan-3-feature-1': 'Full website (10+ pages)',
            'plan-3-feature-2': 'Custom CMS design',
            'plan-3-feature-3': 'Two months technical support',
            'plan-3-feature-4': 'Payment gateway integration (if required)',
            'plan-3-cta': 'Order Now',
            'portfolio-heading': 'Our Latest Work.',
            'filter-all': 'All',
            'filter-ecommerce': 'E-commerce',
            'filter-corporate': 'Corporate Sites',
            'filter-blog': 'Blogs',
            'project-1-title': 'Technical Blog Platform',
            'project-1-category': 'Blogs',
            'project-2-title': 'Consulting Company Website',
            'project-2-category': 'Corporate Sites',
            'project-3-title': 'Digital Products Store',
            'project-3-category': 'E-commerce',
            'project-4-title': 'Marketing Landing Page',
            'project-4-category': 'Corporate Sites',
            'contact-heading': 'Contact Us',
            'form-name-label': 'Full Name:',
            'form-name-placeholder': 'Enter your name here',
            'form-email-label': 'Email Address:',
            'form-email-placeholder': 'example@domain.com',
            'form-message-label': 'Your Message:',
            'form-message-placeholder': 'Describe your project and needs in detail',
            'bank-intro': 'You can transfer the down payment to our bank account:',
            'bank-iban': 'IBAN: SA01 0000 0000 0000 0000 0000',
            'form-agreement': 'I agree to the Terms & Conditions and Privacy Policy.',
            'form-submit-button': 'Send Message',
            'footer-privacy-policy': 'Privacy Policy',
            'footer-terms': 'Terms & Conditions',
            'footer-text': 'All rights reserved to Hykl Web Developer.',
        }
    };

    function setLanguage(lang) {
        // تحديث اتجاه الصفحة (RTL/LTR)
        document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        body.className = lang;
        
        // تحديث النص بناءً على مفاتيح البيانات
        document.querySelectorAll('[data-key]').forEach(element => {
            const key = element.getAttribute('data-key');
            if (translations[lang] && translations[lang][key]) {
                const translation = translations[lang][key];

                // التعامل مع placeholders (للحقول)
                if (element.placeholder) {
                    element.placeholder = translation;
                } 
                // التعامل مع محتوى الروابط (لتضمين HTML داخل الـ label)
                else if (element.tagName === 'LABEL' && element.htmlFor === 'agree') {
                    // يحافظ على روابط الشروط والأحكام وسياسة الخصوصية
                    let termsLink = lang === 'ar' ? '<a href="terms.html">الشروط والأحكام</a>' : '<a href="terms.html">Terms & Conditions</a>';
                    let privacyLink = lang === 'ar' ? '<a href="privacy.html">سياسة الخصوصية</a>' : '<a href="privacy.html">Privacy Policy</a>';
                    
                    let htmlContent = lang === 'ar' ? `أوافق على ${termsLink} و ${privacyLink}.` : `I agree to the ${termsLink} and ${privacyLink}.`;

                    element.innerHTML = htmlContent;

                }
                // التعامل مع العناوين والفقرات والأزرار
                else {
                    element.textContent = translation;
                }
            }
        });

        // تحديث حالة أزرار اللغة (Active/Inactive)
        langButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.lang === lang) {
                btn.classList.add('active');
            }
        });
    }

    langButtons.forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.dataset.lang;
            setLanguage(lang);
        });
    });

    // -----------------------------------
    // 2. وظيفة قائمة الموبايل
    // -----------------------------------

    navToggle.addEventListener('click', () => {
        nav.classList.toggle('is-open');
    });

    // إغلاق القائمة عند النقر على رابط
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('is-open')) {
                nav.classList.remove('is-open');
            }
        });
    });

    // -----------------------------------
    // 3. وظيفة تصفية المشاريع
    // -----------------------------------

    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.g-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // إزالة حالة النشاط من كل الأزرار
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // تعيين حالة النشاط للزر المضغوط
            button.classList.add('active');

            const filterValue = button.dataset.filter;

            galleryItems.forEach(item => {
                const itemCategory = item.dataset.category;

                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});