/* ============================================================
   Speech Therapy Course Landing Page - Editable Configuration
   Update this object to change course info without touching HTML
   ============================================================ */
const COURSE_CONFIG = {
    brandName: "كورس التخاطب الشامل",
    whatsappNumber: "201000000000", // include country code without +
    whatsappMessage: "أهلاً، أنا سجلت في كورس التخاطب الشامل، وعايز أعرف تفاصيل تأكيد الحجز.",
    heroHeadline: "ابدأ رحلتك عشان تبقى أخصائي تخاطب فاهم وواعي",
    heroSubtitle: "كورس شامل هيساعدك تبني أساس علمي قوي، وتفهم اضطرابات التواصل والكلام واللغة، وتتعرف على طرق التقييم والتدخل بشكل منظم وعملي.",

    stats: [
        { label: "مستوى تعليمي", value: 12 },
        { label: "محاضرة مسجلة ومباشرة", value: 45 },
        { label: "ساعة تدريبية معتمدة", value: 60 },
        { label: "محور علمي رئيسي", value: 6 }
    ],

    features: [
        { title: "أساس علمي قوي", desc: "هتبني قاعدة صلبة من معلومات التخاطب والنطق اللي تساعدك تبدأ بقوة.", icon: "fa-book-open" },
        { title: "فهم الاضطرابات بشكل منظم", desc: "هتعرف تميز أنواع اضطرابات النطق واللغة وتتعامل معاها بشكل منظم.", icon: "fa-layer-group" },
        { title: "تطبيق عملي وأمثلة للحالات", desc: "تطبيقات على حالات فعلية عشان تفهم كيف تطبق اللي تعلمته.", icon: "fa-hands" },
        { title: "مراجع وأدوات تساعدك في شغلك", desc: "هتاخد نماذج وأوراق تقييم ومراجع تخدمك في عملك اليومي.", icon: "fa-tools" }
    ],

    levels: [
        {
            number: 1,
            title: "مقدمة في النطق والتخاطب",
            topics: "أساسيات النطق، تطور اللغة عند الأطفال، الفرق بين النطق واللغة.",
            chapters: ["مقدمة عامة لمجال التخاطب", "مراحل تطور النطق واللغة", "العوامل المؤثرة في النطق"],
            lectures: ["المحاضرة 1: ما هو التخاطب؟", "المحاضرة 2: مراحل نمو اللغة", "المحاضرة 3: الفرق بين النطق واللغة"],
            objectives: ["فهم أساسيات التواصل البشري", "تمييز مراحل النمو اللغوي الطبيعية", "التعرف على التأخيرات البسيطة في النطق"]
        },
        {
            number: 2,
            title: "اضطرابات النطق والتحدث",
            topics: "أنواع اضطرابات النطق، أسبابها، علامات ظهورها على مختلف الأعمار.",
            chapters: ["تعذر النطق (Apraxia)", "تأتأة النطق (Stuttering)", "خلل النطق الوظيفي"],
            lectures: ["المحاضرة 1: أنواع اضطرابات النطق", "المحاضرة 2: أسباب واضطرابات التحدث", "المحاضرة 3: علامات الظهور"],
            objectives: ["تحديد نوع اضطراب النطق", "فهم أسباب كل اضطراب", "وضع خطة تدخل مبدئية"]
        },
        {
            number: 3,
            title: "اضطرابات اللغة والتواصل",
            topics: "فهم وتعبير اللغة، اضطراب طيف التوحد، تأخر النمو اللغوي.",
            chapters: ["اضطراب الاستيعاب اللغوي", "اضطراب التعبير اللغوي", "التواصل الاجتماعي"],
            lectures: ["المحاضرة 1: فهم وتعبير اللغة", "المحاضرة 2: طيف التوحد والتواصل", "المحاضرة 3: تأخر النمو اللغوي"],
            objectives: ["تمييز بين فهم وتعبير اللغة", "التعرف على علامات التوحد", "تقييم مهارات التواصل"]
        },
        {
            number: 4,
            title: "طرق التقييم والتشخيص",
            topics: "أدوات التقييم، كتابة التقارير، تحديد مستوى الاضطراب.",
            chapters: ["مقاييس التقييم القياسية", "ملاحظة الحالة سريرياً", "كتابة تقرير التقييم"],
            lectures: ["المحاضرة 1: أدوات التقييم", "المحاضرة 2: الملاحظة السريرية", "المحاضرة 3: كتابة التقرير"],
            objectives: ["تطبيق أدوات التقييم", "تحليل نتائج التقييم", "توثيق الحالة بشكل احترافي"]
        },
        {
            number: 5,
            title: "طرق التدخل والعلاج",
            topics: "استراتيجيات العلاج، جلسات التدخل، قياس التقدم.",
            chapters: ["خطط التدخل الفردية", "تقنيات تحسين النطق", "قياس التقدم وتعديل الخطة"],
            lectures: ["المحاضرة 1: خطة التدخل الفردية", "المحاضرة 2: تحسين النطق", "المحاضرة 3: قياس التقدم"],
            objectives: ["تصميم خطة تدخل", "تنفيذ جلسات العلاج", "قياس التقدم وتعديل الخطة"]
        },
        {
            number: 6,
            title: "التطبيق العملي والحالات الدراسية",
            topics: "دراسة حالات فعلية، مناقشة جماعية، تطبيقات نهائية.",
            chapters: ["دراسة حالة طفل", "دراسة حالة بالغ", "مناقشة نهائية وتقييم"],
            lectures: ["المحاضرة 1: دراسة حالة طفل", "المحاضرة 2: دراسة حالة بالغ", "المحاضرة 3: مناقشة نهائية"],
            objectives: ["تحليل حالات فعلية", "تطبيق المعرفة عملياً", "إعداد خطة علاج متكاملة"]
        }
    ],

    skills: [
        "فهم اضطرابات النطق واللغة",
        "التعرف على العرض السريري للحالات",
        "فهم إجراءات التقييم والتشخيص",
        "فهم طرق التدخل والعلاج",
        "تحليل الحالات السريرية",
        "قياس التقدم وتوثيقه"
    ],

    methods: [
        { num: "01", title: "محاضرات مباشرة ومسجلة", desc: "تقدر تحضر المحاضرات مباشرة أو تشاهد التسجيل في أي وقت يناسبك للمراجعة." },
        { num: "02", title: "تدريب عملي ومناقشة حالات", desc: "تطبيق عملي على حالات فعلية ومناقشة جماعية لوضع خطط تدخل مناسبة لكل حالة." }
    ],

    benefits: [
        { title: "الملفات العلمية", desc: "ملخصات ومراجع علمية لكل مستوى في الكورس.", icon: "fa-file-alt" },
        { title: "أوراقと評ات", desc: "نماذج استماراتと評 حالات تساعدك في تقييم المرضى.", icon: "fa-clipboard-list" },
        { title: "شهادة إتمام", desc: "حصولك على شهادة إتمام الكورس بعد الانتهاء من جميع المحاضرات.", icon: "fa-certificate" }
    ],

    instructor: {
        name: "أ. أحمد محمد",
        title: "أخصائي علاج نطق وتخاطب",
        bio: "حاصل على بكالوريوس علاج طبيعي وتخاطب، وبخبرة عملية تتجاوز 5 سنوات في التعامل مع حالات النطق واللغة المختلفة.",
        stats: [
            { label: "سنوات خبرة", value: "5+" },
            { label: "طالب تم تدريبه", value: "100+" }
        ],
        personal: "بشرح بطريقة بسيطة وواضحة، وأهتم إن كل طالب يفهم عملياً وليس نظرياً فقط."
    },

    faqs: [
        { q: "الكورس مناسب لحديثي التخرج؟", a: "نعم، الكورس مصمم ليبدأ من الصفر ويناسب الخريجين الجدد بدون خبرة سابقة." },
        { q: "هل محتاج خبرة سابقة؟", a: "لا، لا تحتاج أي خبرة سابقة، الكورس يغطي الأساسيات قبل الدخول للمستويات المتقدمة." },
        { q: "الكورس أونلاين ولا أوفلاين؟", a: "الكورس أونلاين مع محاضرات مباشرة ومسجلة تقدر تشاهدها في أي وقت." },
        { q: "عدد ساعات الكورس قد إيه؟", a: "إجمالي الساعات التدريبية 60 ساعة موزعة على المستويات الستة." },
        { q: "هل فيه تدريب عملي؟", a: "نعم، يحتوي الكورس على تطبيقات عملية ومناقشة حالات فعلية." },
        { q: "هل فيه شهادة؟", a: "نعم، شهادة إتمام تُمنح بعد الانتهاء من جميع المحاضرات والاختبارات." },
        { q: "إزاي أسجل؟", a: "املأ نموذج التسجيل في أسفل الصفحة وهن التواصل معاك على واتساب." },
        { q: "طرق الدفع إيه؟", a: "طرق الدفع متاحة عبر التحويل البنكي أو الدفع عند الاستلام، وهنوضحلك التفاصيل على واتساب." }
    ]
};

/* ============================================================
   Initialization
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
    initNavbar();
    initScrollTop();
    initCounter();
    renderLevels();
    renderFAQs();
    initRegistrationForm();
    initSmoothScroll();
});

/* ============================================================
   Navbar scroll effect
   ============================================================ */
function initNavbar() {
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
}

/* ============================================================
   Scroll to top
   ============================================================ */
function initScrollTop() {
    const btn = document.getElementById("scroll-top");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            btn.classList.add("show");
        } else {
            btn.classList.remove("show");
        }
    });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ============================================================
   Animated counter for stats
   ============================================================ */
function initCounter() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = +el.getAttribute("data-target");
                let current = 0;
                const increment = target / 60;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        el.textContent = target;
                        clearInterval(timer);
                    } else {
                        el.textContent = Math.floor(current);
                    }
                }, 16);
                observer.unobserve(el);
            }
        });
    });
    document.querySelectorAll(".stat-number[data-target]").forEach(el => observer.observe(el));
}

/* ============================================================
   Render levels (course content)
   ============================================================ */
function renderLevels() {
    const container = document.getElementById("levels-container");
    container.innerHTML = COURSE_CONFIG.levels.map(level => `
        <div class="col-md-6 col-lg-4 d-flex">
            <div class="level-card w-100">
                <span class="level-badge">المستوى ${level.number}</span>
                <h3>${level.title}</h3>
                <div class="level-topics">${level.topics}</div>
                <button class="btn btn-outline-primary mt-auto" type="button" onclick="openLevelDetail(${level.number})">اعرف تفاصيل المستوى</button>
            </div>
        </div>
    `).join("");
}

/* ============================================================
   Open level detail (expandable)
   ============================================================ */
window.openLevelDetail = function(levelNum) {
    const level = COURSE_CONFIG.levels.find(l => l.number === levelNum);
    if (!level) return;
    document.getElementById("chapters-list").innerHTML = level.chapters.map(c => `<li>${c}</li>`).join("");
    document.getElementById("lectures-list").innerHTML = level.lectures.map(l => `<li>${l}</li>`).join("");
    const topicsItems = level.topics.split("،").map(t => t.trim()).filter(Boolean).map(t => `<li>${t}</li>`).join("");
    document.getElementById("topics-list").innerHTML = topicsItems;
    document.getElementById("objectives-list").innerHTML = level.objectives.map(o => `<li>${o}</li>`).join("");
    const detail = document.getElementById("level-detail");
    detail.style.display = "block";
    detail.scrollIntoView({ behavior: "smooth" });
};

window.closeLevelDetail = function() {
    document.getElementById("level-detail").style.display = "none";
};

/* ============================================================
   Render FAQ accordion
   ============================================================ */
function renderFAQs() {
    const container = document.getElementById("faqAccordion");
    container.innerHTML = COURSE_CONFIG.faqs.map((faq, i) => `
        <div class="accordion-item">
            <h2 class="accordion-header" id="heading${i}">
                <button class="accordion-button ${i === 0 ? "" : "collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${i}" aria-expanded="${i === 0}" aria-controls="collapse${i}">
                    ${faq.q}
                </button>
            </h2>
            <div id="collapse${i}" class="accordion-collapse collapse ${i === 0 ? "show" : ""}" aria-labelledby="heading${i}" data-bs-parent="#faqAccordion">
                <div class="accordion-body">${faq.a}</div>
            </div>
        </div>
    `).join("");
}

/* ============================================================
   Smooth scroll for nav links
   ============================================================ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
                const collapse = document.querySelector(".navbar-collapse");
                if (collapse.classList.contains("show")) {
                    const bsCollapse = bootstrap.Collapse.getInstance(collapse);
                    if (bsCollapse) bsCollapse.hide();
                }
            }
        });
    });
}

/* ============================================================
   Registration form - validation, save, WhatsApp
   ============================================================ */
function initRegistrationForm() {
    const form = document.getElementById("registrationForm");
    const msg = document.getElementById("formMessage");
    const submitBtn = document.getElementById("submitBtn");

    const phoneInput = document.getElementById("phone");
    phoneInput.addEventListener("input", () => {
        let val = phoneInput.value.replace(/\D/g, "");
        if (val.startsWith("0")) val = "2" + val; // Egypt mobile prefix fallback
        phoneInput.value = val;
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!form.checkValidity()) {
            form.classList.add("was-validated");
            return;
        }

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const experience = document.getElementById("experience").value;

        // Phone validation: Egyptian mobile format (10 or 11 digits starting with 01)
        const phoneRegex = /^(01[0-25][0-9]{8})$/;
        if (!phoneRegex.test(phone)) {
            showFieldError("phone", "برجاء إدخال رقم واتساب مصري صحيح (يبدأ بـ 01 ويحتوي على 11 رقم).");
            return;
        }

        // Duplicate prevention via localStorage
        const existing = JSON.parse(localStorage.getItem("registrations") || "[]");
        if (existing.some(r => r.phone === phone)) {
            showMessage("لقد قمت بالتسجيل مسبقاً باستخدام هذا رقم الواتساب. سيتم التواصل معاك قريباً.", "info");
            openWhatsApp(name, phone);
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML = "<i class='fas fa-circle-notch fa-spin me-2'></i>جاري الإرسال...";

        setTimeout(() => {
            const registration = { name, phone, email, experience, date: new Date().toISOString(), status: "pending" };
            existing.push(registration);
            localStorage.setItem("registrations", JSON.stringify(existing));

            submitBtn.disabled = false;
            submitBtn.innerHTML = "سجل مكانك دلوقتي";
            form.reset();
            form.classList.remove("was-validated");

            showMessage("تم استلام طلب تسجيلك بنجاح! هنتواصل معاك على واتساب لتأكيد الحجز وإرسال التفاصيل.", "success");
            openWhatsApp(name, phone);
        }, 800);
    });
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    field.classList.add("is-invalid");
    field.focus();
    const msg = document.getElementById("formMessage");
    msg.className = "error";
    msg.textContent = message;
    msg.style.display = "block";
}

function showMessage(text, type) {
    const msg = document.getElementById("formMessage");
    msg.className = type === "success" ? "success" : (type === "error" ? "error" : "info");
    msg.textContent = text;
    msg.style.display = "block";
    setTimeout(() => { msg.style.display = "none"; }, 7000);
}

function openWhatsApp(name, phone) {
    const encodedMsg = encodeURIComponent(`أهلاً ${name}، أنا سجلت في كورس التخاطب الشامل، وعايز أعرف تفاصيل تأكيد الحجز.`);
    const waUrl = `https://wa.me/${COURSE_CONFIG.whatsappNumber}?text=${encodedMsg}`;
    const btn = document.createElement("a");
    btn.href = waUrl;
    btn.target = "_blank";
    btn.style.display = "none";
    document.body.appendChild(btn);
    btn.click();
    document.body.removeChild(btn);
}

/* ============================================================
   Floating WhatsApp button href
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
    const floatBtn = document.getElementById("whatsapp-float");
    if (floatBtn && COURSE_CONFIG.whatsappNumber) {
        floatBtn.href = `https://wa.me/${COURSE_CONFIG.whatsappNumber}?text=${encodeURIComponent(COURSE_CONFIG.whatsappMessage)}`;
    }
});
