/* =====================================================
   YARMEX — GLOBAL LANGUAGE MANAGEMENT SYSTEM
   Version 2.0
   Arabic / English
===================================================== */

(function() {
    "use strict";

    /* =================================================
           1. TRANSLATIONS
        ================================================= */

    const TRANSLATIONS = {
        ar: {
            // Global
            backToTop: "العودة إلى الأعلى",
            brandSubtitle: "المنصة الجامعية الذكية",
            home: "الرئيسية",
            navHome: "الرئيسية",
            about: "عن المنصة",
            navAbout: "عن المنصة",
            features: "المزايا",
            navFeatures: "المزايا",

            login: "تسجيل الدخول",
            register: "إنشاء حساب",
            logout: "تسجيل الخروج",
            back: "رجوع",
            save: "حفظ",
            cancel: "إلغاء",
            search: "بحث",
            loading: "جارٍ التحميل...",
            university: "كلية هندسة المعلوماتية — جامعة اليرموك",

            // Landing Page
            heroTitle: "كل رحلتك الأكاديمية... في مكان واحد",
            heroTitleStart: "كل رحلتك الأكاديمية...",
            heroTitleEnd: "في مكان واحد",

            heroDescription: "YARMEX منصتك الجامعية الذكية لتنظيم مقرراتك، والوصول إلى محاضراتك، ومتابعة تقدمك الدراسي، والتعلم بمساعدة الذكاء الاصطناعي.",

            createAccount: "أنشئ حسابك الآن",
            discover: "تعرّف على المنصة",

            currentCourses: "مقررات الفصل الحالي",
            organizedStudy: "بيئة الدراسة المنظمة",
            activeSync: "مزامنة نشطة",

            courseOne: "هندسة البرمجيات المتقدمة",
            lectureOne: "المحاضرة ٤: أنماط التصميم المعمارية",
            courseTwo: "هياكل البيانات والخوارزميات",
            training: "تدريب ذكي: الأشجار المتوازنة",

            studyProgress: "تقدمك الدراسي",
            completion: "إنجاز المواد المسجلة",

            aiAssistant: "المساعد الذكي للمقرر",
            aiExample: "لخّص لي مفاهيم المحاضرة الرابعة مع أمثلة تطبيقية",
            ready: "جاهز للشرح",

            vision: "رؤية المنصة",
            whatIs: "ما هي",

            aboutDescription: "منصة أكاديمية ذكية تجمع أهم الأدوات التي يحتاجها الطالب خلال فصله الدراسي، وتوفر له تجربة تعليمية منظمة تساعده على التعلم والمتابعة والتطور.",

            featuresLabel: "ماذا تقدم YARMEX؟",
            featuresTitle: "كل ما تحتاجه في رحلتك الجامعية",

            featuresDescription: "أدوات تعليمية متكاملة تساعدك على تنظيم دراستك وتحقيق تقدم أكاديمي أفضل.",

            featureOneTitle: "محاضراتك ومقرراتك في مكان واحد",

            featureOneDescription: "استعرض موادك الفصلية وملفات المحاضرات والملخصات ضمن مساحة مرتبة تسهل عليك الوصول السريع في أي وقت.",

            featureTwoTitle: "مساعد ذكي مخصص لكل مقرر",

            featureTwoDescription: "اطرح أسئلتك حول مفاهيم المساق واحصل على شروحات مبسطة وأمثلة مرتبطة بمحتوى محاضراتك.",

            featureThreeTitle: "اختبارات تدريبية ذكية",

            featureThreeDescription: "اختبر فهمك عبر أسئلة تدريبية ذكية تساعدك على تثبيت المعلومات والاستعداد للاختبارات الجامعية بثقة.",

            featureFourTitle: "متابعة تقدمك الأكاديمي",

            featureFourDescription: "راقب مستوى إنجازك في كل مقرر بوضوح لتبقى على اطلاع دائم بمسارك الدراسي طوال الفصل.",

            finalTitle: "ابدأ فصلك الدراسي بطريقة أكثر ذكاءً",
            finalTitleStart: "ابدأ فصلك الدراسي بطريقة",
            finalTitleEnd: "أكثر ذكاءً",

            finalDescription: "أنشئ حسابك وابدأ بتنظيم مقرراتك ومتابعة رحلتك الأكاديمية مع YARMEX.",

            footerDescription: "مصممة لطلبة كلية هندسة المعلوماتية — جامعة اليرموك",

            // Registration Page
            registerTitle: "إنشاء حساب الطالب",
            fullName: "الاسم الثلاثي",
            universityNumber: "الرقم الجامعي",
            email: "البريد الإلكتروني الجامعي",
            specialization: "الاختصاص",
            academicYear: "السنة الدراسية",
            password: "كلمة المرور",
            confirmPassword: "تأكيد كلمة المرور",
            optional: "اختياري",
            alreadyAccount: "لديك حساب بالفعل؟",
            createNewAccount: "أنشئ حساباً جديداً",
            registerSubtitle: "أدخل بياناتك الأكاديمية لإنشاء حسابك.",
            requiredFields: "تشير إلى الحقول المطلوبة",
            required: "مطلوب",
            fullNamePlaceholder: "أدخل اسمك الثلاثي",
            universityIdPlaceholder: "أدخل رقمك الجامعي",
            majorPlaceholder: "اختر تخصصك الجامعي",
            academicYearPlaceholder: "اختر السنة الدراسية",
            firstYear: "السنة الأولى",
            secondYear: "السنة الثانية",
            thirdYear: "السنة الثالثة",
            fourthYear: "السنة الرابعة",
            fifthYear: "السنة الخامسة",
            passwordPlaceholder: "٨ أحرف على الأقل",
            confirmPasswordPlaceholder: "أعد كتابة كلمة المرور",
            showPassword: "إظهار كلمة المرور",
            hidePassword: "إخفاء كلمة المرور",
            joinYarmex: "انضم إلى",
            registrationDescription: "ابدأ رحلتك الأكاديمية مع منصة تجمع مقرراتك ومحاضراتك وأدواتك الذكية في مكان واحد.",
            academicIllustration: "رسم هندسي تجريدي يمثل البيئة الأكاديمية الذكية",
            softwareEngineering: "هندسة البرمجيات",
            computerScience: "علم الحاسوب",
            computerInformationSystems: "نظم المعلومات الحاسوبية",
            cybersecurity: "الأمن السيبراني",
            aiDataScience: "الذكاء الاصطناعي وعلم البيانات",
            networkCommunications: "هندسة الاتصالات والمعلومات",
            fullNameRequired: "يرجى إدخال الاسم الكامل.",
            fullNameThreeParts: "يرجى إدخال الاسم الثلاثي (ثلاثة مقاطع).",
            universityIdRequired: "يرجى إدخال الرقم الجامعي.",
            emailInvalid: "يرجى إدخال بريد إلكتروني جامعي صحيح.",
            majorRequired: "يرجى اختيار الاختصاص.",
            passwordMinLength: "يجب أن تتكون كلمة المرور من ٨ أحرف على الأقل.",
            confirmPasswordMismatch: "كلمتا المرور غير متطابقتين.",
            passwordStrengthLabel: "قوة كلمة المرور",
            passwordStrengthEmpty: "لم تُدخل كلمة مرور بعد",
            passwordStrengthWeak: "ضعيفة",
            passwordStrengthMedium: "متوسطة",
            passwordStrengthStrong: "قوية",

            // Login Page
            loginTitle: "تسجيل الدخول",
            welcomeBack: "أهلاً بعودتك إلى رحلتك الأكاديمية.",
            rememberMe: "تذكرني",
            forgotPassword: "نسيت كلمة المرور؟",
            noAccount: "ليس لديك حساب؟",

            emailLabel: "البريد الإلكتروني الجامعي",
            passwordLabel: "كلمة المرور",
            passwordPlaceholderLogin: "أدخل كلمة المرور",
            emailInvalidLogin: "يرجى إدخال بريد إلكتروني صحيح.",
            passwordRequiredLogin: "يرجى إدخال كلمة المرور.",
            loginDemoRedirect: "تم التحقق من البيانات شكلياً. سيتم توجيهك إلى اختيار المقررات. ملاحظة: تسجيل الدخول الفعلي يتطلب ربط الخادم.",
            forgotPasswordUnavailable: "خدمة استعادة كلمة المرور ستكون متاحة بعد ربط النظام بالخادم.",
            createAccountLink: "أنشئ حساباً جديداً",

            loginSuccessDemo: "تم التحقق من صحة البيانات المدخلة. سيتم تفعيل تسجيل الدخول بعد ربط المنصة بالخادم.",

            // Student Dashboard
            dashboard: "لوحة الطالب",
            myCourses: "مقرراتي",
            myLectures: "محاضراتي",
            myTests: "اختباراتي",
            myProgress: "تقدمي الدراسي",
            notesReminders: "الملاحظات والتذكيرات",
            assignments: "الواجبات والتحديات",
            notifications: "الإشعارات",

            // Course
            courseDetails: "تفاصيل المقرر",
            theoreticalLectures: "المحاضرات النظرية",
            practicalLectures: "المحاضرات العملية",
            courseAssistant: "المساعد الذكي للمقرر",
            instructor: "مدرس المقرر",
            practicalInstructor: "مدرس العملي",

            // Tests
            startTest: "ابدأ الاختبار",
            submitTest: "إنهاء الاختبار",
            testResult: "نتيجة الاختبار",

            // Notes
            addNote: "إضافة ملاحظة",
            addReminder: "إضافة تذكير",
        },

        en: {
            // Global
            backToTop: "Back to top",
            brandSubtitle: "Smart Academic Platform",
            home: "Home",
            navHome: "Home",
            about: "About",
            navAbout: "About",
            features: "Features",
            navFeatures: "Features",

            login: "Log In",
            register: "Create Account",
            logout: "Log Out",
            back: "Back",
            save: "Save",
            cancel: "Cancel",
            search: "Search",
            loading: "Loading...",
            university: "Faculty of Informatics Engineering — Yarmouk University",

            // Landing Page
            heroTitle: "Your Entire Academic Journey... In One Place",
            heroTitleStart: "Your Entire Academic Journey...",
            heroTitleEnd: "In One Place",

            heroDescription: "YARMEX is your smart academic platform to organize your courses, access lectures, track your academic progress, and learn with the help of artificial intelligence.",

            createAccount: "Create Your Account",
            discover: "Discover the Platform",

            currentCourses: "Current Semester Courses",
            organizedStudy: "Organized Learning Environment",
            activeSync: "Active Sync",

            courseOne: "Advanced Software Engineering",
            lectureOne: "Lecture 4: Architectural Design Patterns",
            courseTwo: "Data Structures and Algorithms",
            training: "Smart Practice: Balanced Trees",

            studyProgress: "Your Academic Progress",
            completion: "Registered Courses Completion",

            aiAssistant: "Course AI Assistant",
            aiExample: "Summarize the concepts of lecture four with practical examples",
            ready: "Ready to Explain",

            vision: "Our Vision",
            whatIs: "What is",

            aboutDescription: "An intelligent academic platform that brings together the essential tools students need throughout the semester, providing an organized learning experience that supports learning, progress, and development.",

            featuresLabel: "What Does YARMEX Offer?",
            featuresTitle: "Everything You Need for Your University Journey",

            featuresDescription: "Integrated educational tools that help you organize your studies and achieve better academic progress.",

            featureOneTitle: "Your Lectures and Courses in One Place",

            featureOneDescription: "Browse your semester courses, lecture files, and summaries in an organized space that makes accessing your materials easy at any time.",

            featureTwoTitle: "A Smart Assistant for Every Course",

            featureTwoDescription: "Ask questions about course concepts and get simplified explanations and examples related to your lecture content.",

            featureThreeTitle: "Smart Practice Tests",

            featureThreeDescription: "Test your understanding with smart practice questions that help reinforce knowledge and prepare confidently for university exams.",

            featureFourTitle: "Track Your Academic Progress",

            featureFourDescription: "Clearly monitor your progress in every course and stay informed about your academic journey throughout the semester.",

            finalTitle: "Start Your Semester in a Smarter Way",
            finalTitleStart: "Start Your Semester",
            finalTitleEnd: "in a Smarter Way",

            finalDescription: "Create your account and start organizing your courses and tracking your academic journey with YARMEX.",

            footerDescription: "Designed for students of the Faculty of Informatics Engineering — Yarmouk University",

            // Registration Page
            registerTitle: "Student Registration",
            fullName: "Full Name",
            universityNumber: "University ID",
            email: "University Email",
            specialization: "Specialization",
            academicYear: "Academic Year",
            password: "Password",
            confirmPassword: "Confirm Password",
            optional: "Optional",
            alreadyAccount: "Already have an account?",
            createNewAccount: "Create a New Account",
            registerSubtitle: "Enter your academic information to create your account.",
            requiredFields: "Indicates required fields",
            required: "Required",
            fullNamePlaceholder: "Enter your full name",
            universityIdPlaceholder: "Enter your university ID",
            majorPlaceholder: "Select your major",
            academicYearPlaceholder: "Select your academic year",
            firstYear: "First Year",
            secondYear: "Second Year",
            thirdYear: "Third Year",
            fourthYear: "Fourth Year",
            fifthYear: "Fifth Year",
            passwordPlaceholder: "At least 8 characters",
            confirmPasswordPlaceholder: "Re-enter your password",
            showPassword: "Show password",
            hidePassword: "Hide password",
            joinYarmex: "Join",
            registrationDescription: "Start your academic journey with a platform that brings your courses, lectures, and smart tools together in one place.",
            academicIllustration: "Abstract geometric illustration representing the smart academic environment",
            softwareEngineering: "Software Engineering",
            computerScience: "Computer Science",
            computerInformationSystems: "Computer Information Systems",
            cybersecurity: "Cybersecurity",
            aiDataScience: "Artificial Intelligence and Data Science",
            networkCommunications: "Information & Communications Engineering",
            fullNameRequired: "Please enter your full name.",
            fullNameThreeParts: "Please enter your full three-part name.",
            universityIdRequired: "Please enter your university ID.",
            emailInvalid: "Please enter a valid university email address.",
            majorRequired: "Please select your specialization.",
            passwordMinLength: "Your password must contain at least 8 characters.",
            confirmPasswordMismatch: "The passwords do not match.",
            passwordStrengthLabel: "Password strength",
            passwordStrengthEmpty: "No password entered",
            passwordStrengthWeak: "Weak",
            passwordStrengthMedium: "Medium",
            passwordStrengthStrong: "Strong",

            // Login Page
            loginTitle: "Log In",
            welcomeBack: "Welcome back to your academic journey.",
            rememberMe: "Remember Me",
            forgotPassword: "Forgot Password?",
            noAccount: "Don't have an account?",

            emailLabel: "University Email",
            passwordLabel: "Password",
            passwordPlaceholderLogin: "Enter your password",
            emailInvalidLogin: "Please enter a valid email address.",
            passwordRequiredLogin: "Please enter your password.",
            loginDemoRedirect: "Your fields passed the demo validation. Redirecting you to course selection. Note: real authentication requires the backend connection.",
            forgotPasswordUnavailable: "Password recovery will be available after the backend is connected.",
            createAccountLink: "Create a new account",

            loginSuccessDemo: "Your input has been validated. Login will be activated after connecting the platform to the server.",

            // Student Dashboard
            dashboard: "Student Dashboard",
            myCourses: "My Courses",
            myLectures: "My Lectures",
            myTests: "My Tests",
            myProgress: "My Academic Progress",
            notesReminders: "Notes & Reminders",
            assignments: "Assignments & Challenges",
            notifications: "Notifications",

            // Course
            courseDetails: "Course Details",
            theoreticalLectures: "Theoretical Lectures",
            practicalLectures: "Practical Lectures",
            courseAssistant: "Course AI Assistant",
            instructor: "Course Instructor",
            practicalInstructor: "Practical Instructor",

            // Tests
            startTest: "Start Test",
            submitTest: "Submit Test",
            testResult: "Test Result",

            // Notes
            addNote: "Add Note",
            addReminder: "Add Reminder",
        },
    };

    /* =================================================
           2. CONFIGURATION
        ================================================= */

    const LANGUAGE_KEY = "yarmex-language";

    const DEFAULT_LANGUAGE = "ar";

    const warnedElements = new WeakSet();

    /* =================================================
           3. GET CURRENT LANGUAGE
        ================================================= */

    function getYarmexLanguage() {
        try {
            const savedLanguage = localStorage.getItem(LANGUAGE_KEY);

            return TRANSLATIONS[savedLanguage] ? savedLanguage : DEFAULT_LANGUAGE;
        } catch (error) {
            return DEFAULT_LANGUAGE;
        }
    }

    /* =================================================
           4. SAFE TEXT TRANSLATION
           Preserves icons and nested HTML elements.
        ================================================= */

    function translateElement(element, dictionary) {
        const key = element.getAttribute("data-i18n");

        if (!key || !Object.prototype.hasOwnProperty.call(dictionary, key)) {
            return;
        }

        // Preferred method:
        // Translate a dedicated child text element.

        const textTarget = element.querySelector("[data-i18n-text]");

        if (textTarget) {
            textTarget.textContent = dictionary[key];

            return;
        }

        // If the element has no nested HTML,
        // textContent is completely safe.

        if (element.children.length === 0) {
            element.textContent = dictionary[key];

            return;
        }

        // If the element contains icons or other children,
        // update its only direct text node.
        // This preserves all nested elements.

        const directTextNodes = Array.from(element.childNodes).filter(
            (node) =>
            node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== "",
        );

        if (directTextNodes.length === 1) {
            directTextNodes[0].textContent = dictionary[key];

            return;
        }

        // Multiple text nodes mixed with nested elements
        // require explicit markup separation.

        if (!warnedElements.has(element)) {
            warnedElements.add(element);

            console.warn(
                "YARMEX Language System: Element requires a dedicated data-i18n-text child:",
                element,
            );
        }
    }


    /* =================================================
       11. PAGE-WIDE TEXT FALLBACK
       Covers the Stitch-exported internal pages whose
       markup does not yet carry individual data-i18n keys.
    ================================================= */
    const PAGE_TEXT_EN = {
        "المحاضرات المشمولة بالاختبار": "Lectures included in the test",
        "تحديد الكل": "Select all",
        "إلغاء التحديد": "Clear selection",
        "لا توجد محاضرات مرفوعة لهذا المقرر حالياً.": "No lectures have been uploaded for this course yet.",
        "اختر مقرراً يحتوي على محاضرات مرفوعة من تبويب \"إعداد الاختبار\" واضغط على \"إنشاء اختبار\" لتوليد الأسئلة وعرضها هنا.": "Choose a course with uploaded lectures in the Test Setup tab and click Generate Test to create and display questions here.",

        "المنصة الجامعية الذكية": "Smart Academic Platform",
        "الاختبار قيد التقديم": "Test in Progress",
        "العودة إلى إعداد الاختبار": "Back to Test Setup",
        "هندسة البرمجيات وتصميم الأنظمة": "Software Engineering and Systems Design",
        "إجمالي الأسئلة": "Total Questions",
        "السؤال الحالي": "Current Question",
        "الوقت المتبقي": "Time Remaining",
        "السؤال 3 من 10": "Question 3 of 10",
        "لم يتم اختيار إجابة": "No answer selected",
        "السؤال السابق": "Previous Question",
        "السؤال التالي": "Next Question",
        "حفظ الإجابة والانتقال": "Save Answer & Continue",
        "تسليم الاختبار": "Submit Test",
        "أرقام الأسئلة": "Question Numbers",
        "تمت الإجابة عليه": "Answered",
        "لم تتم الإجابة بعد": "Not Answered",
        "تأكيد تسليم الاختبار": "Confirm Test Submission",
        "هل أنت متأكد من رغبتك في تسليم الاختبار الآن؟ لن تتمكن من تعديل إجاباتك بعد التسليم.": "Are you sure you want to submit the test now? You will not be able to change your answers afterward.",
        "متابعة الاختبار": "Continue Test",
        "تأكيد التسليم": "Confirm Submission",
        "الرئيسية": "Home",
        "مقرراتي": "My Courses",
        "اختباراتي": "My Tests",
        "تقدمي الدراسي": "My Progress",
        "الملاحظات والتذكيرات": "Notes & Reminders",
        "أحمد المنصور": "Ahmed Al-Mansour",
        "تفاصيل المقرر": "Course Details",
        "العودة إلى لوحة الطالب": "Back to Dashboard",
        "مقرر دراسي مسجل": "Enrolled Course",
        "دراسة منهجيات تطوير البرمجيات، تحليل المتطلبات، التصميم المعماري للأنظمة، وضمان الجودة وفق المعايير الهندسية الحديثة.": "Study software development methodologies, requirements analysis, system architecture, and quality assurance according to modern engineering standards.",
        "التقدم في المقرر": "Course Progress",
        "المحاضرات المكتملة": "Completed Lectures",
        "مكتبة المحاضرات": "Lecture Library",
        "المساعد الذكي للمقرر": "Course AI Assistant",
        "اختبارات المقرر": "Course Tests",
        "التواصل مع المدرّسين": "Contact Instructors",
        "تصفّح ملفات المحاضرات، نزّلها، وتابع إنجازك أولاً بأول.": "Browse lecture files, download them, and track your progress.",
        "المحاضرات النظرية": "Theoretical Lectures",
        "المحاضرات العملية": "Practical Lectures",
        "ابحث عن محاضرة": "Search Lectures",
        "ترتيب المحاضرات": "Sort Lectures",
        "ترتيب حسب رقم المحاضرة": "Sort by Lecture Number",
        "الأحدث أولاً": "Newest First",
        "لا توجد محاضرات مضافة لهذا القسم حالياً": "No lectures have been added to this section yet",
        "المساعد الذكي للمقرر": "Course AI Assistant",
        "مخصص لهذا المقرر فقط": "Dedicated to This Course",
        "اسأل عن أي موضوع في المقرر واحصل على إجابات مستندة إلى محتوى محاضراتك.": "Ask about any course topic and get answers based on your lecture content.",
        "أسئلة مقترحة:": "Suggested Questions:",
        "اشرح لي هذا الموضوع.": "Explain this topic.",
        "لخّص المحاضرة.": "Summarize the lecture.",
        "ما الفرق بين المفهومين؟": "What is the difference between the two concepts?",
        "وضّح لي هذا المثال.": "Explain this example.",
        "اكتب سؤالك للمساعد الذكي": "Ask the AI assistant a question",
        "إرسال": "Send",
        "إنشاء اختبار جديد": "Generate New Test",
        "عدد الأسئلة": "Number of Questions",
        "5 أسئلة (مراجعة سريعة)": "5 Questions (Quick Review)",
        "10 أسئلة (اختبار متوازن)": "10 Questions (Balanced Test)",
        "20 سؤالاً (تقييم شامل)": "20 Questions (Comprehensive Assessment)",
        "مستوى الصعوبة": "Difficulty Level",
        "أساسي — مفاهيم عامة": "Basic — General Concepts",
        "متوسط — فهم وتطبيق": "Intermediate — Understanding & Application",
        "متقدم — تحليل واستنتاج": "Advanced — Analysis & Inference",
        "ابدأ الاختبار": "Start Test",
        "التقدم العام": "Overall Progress",
        "نسبة الإنجاز الكلية": "Overall Completion",
        "الإجمالي": "Total",
        "المكتملة": "Completed",
        "المتبقية": "Remaining",
        "اختر مقرراتك": "Choose Your Courses",
        "لهذا الفصل الدراسي": "For This Semester",
        "البحث عن مقرر": "Search Courses",
        "التصنيف الأكاديمي": "Academic Category",
        "جميع التصنيفات": "All Categories",
        "متطلبات الجامعة": "University Requirements",
        "متطلبات الكلية": "Faculty Requirements",
        "قسم هندسة البرمجيات": "Software Engineering Department",
        "نوع المتطلب": "Requirement Type",
        "الكل": "All",
        "إجباري": "Required",
        "اختياري": "Elective",
        "توسيع الكل": "Expand All",
        "طي الكل": "Collapse All",
        "لا توجد مقررات مطابقة لبحثك": "No courses match your search",
        "إعادة ضبط الفلاتر": "Reset Filters",
        "مقرراتي المختارة": "My Selected Courses",
        "عدد المقررات المختارة: 0": "Selected Courses: 0",
        "لم تقم باختيار أي مقرر بعد": "You have not selected any courses yet",
        "تأكيد المقررات والمتابعة": "Confirm Courses & Continue",
        "مسح الاختيارات": "Clear Selection",
        "لوحة الطالب": "Student Dashboard",
        "مرحباً بك في": "Welcome to",
        "رحلتك الأكاديمية تبدأ من هنا. تابع مقرراتك وأنجز أهدافك لهذا الفصل.": "Your academic journey starts here. Follow your courses and achieve your goals this semester.",
        "تعديل مقررات الفصل": "Edit Semester Courses",
        "عدد مقرراتي": "My Courses",
        "إجمالي المحاضرات": "Total Lectures",
        "متوسط التقدم": "Average Progress",
        "مقررات هذا الفصل": "This Semester's Courses",
        "تابع محاضراتك وتقدمك في جميع مقرراتك الحالية.": "Follow your lectures and progress across all your current courses.",
        "لم يتم تحديد مقررات لهذا الفصل بعد": "No courses have been selected for this semester yet",
        "اختيار مقررات الفصل": "Select Semester Courses",
        "تذكيراتي القادمة": "Upcoming Reminders",
        "لا توجد تذكيرات محفوظة حالياً.": "There are no saved reminders yet.",
        "عرض جميع التذكيرات": "View All Reminders",
        "وصول سريع": "Quick Access",
        "تسجيل الدخول": "Log In",
        "أهلاً بعودتك إلى رحلتك الأكاديمية.": "Welcome back to your academic journey.",
        "البريد الإلكتروني الجامعي": "University Email",
        "كلمة المرور": "Password",
        "تذكرني": "Remember Me",
        "نسيت كلمة المرور؟": "Forgot Password?",
        "ليس لديك حساب؟": "Don't have an account?",
        "أنشئ حساباً جديداً": "Create a New Account",
        "اختبارات ذكية مولّدة من محاضراتك": "Smart Tests Generated from Your Lectures",
        "اختبر فهمك للمقررات وتعرّف على مستواك الأكاديمي.": "Test your understanding of your courses and discover your academic level.",
        "إعداد الاختبار": "Test Setup",
        "واجهة الاختبار": "Test Interface",
        "النتائج والتحليل الذكي": "Results & Smart Analysis",
        "اختر أحد مقرراتك المسجلة لهذا الفصل لإنشاء اختبار من محاضراته المرفوعة.": "Choose one of your enrolled courses to create a test from its uploaded lectures.",
        "لا توجد مقررات مسجلة بعد": "No courses are enrolled yet",
        "المقرر المحدد": "Selected Course",
        "لم يتم اختيار مقرر بعد": "No course selected yet",
        "مستوى الصعوبة": "Difficulty Level",
        "سهل": "Easy",
        "متوسط": "Medium",
        "صعب": "Hard",
        "إنشاء اختبار": "Generate Test",
        "واجهة الاختبار التفاعلي": "Interactive Test Interface",
        "مولّد تلقائياً من محاضرات المقرر": "Automatically generated from course lectures",
        "السؤال": "Question",
        "لم يبدأ أي اختبار بعد": "No test has started yet",
        "السابق": "Previous",
        "التالي": "Next",
        "مؤشر الأسئلة": "Question Navigator",
        "الحالي": "Current",
        "مُجاب": "Answered",
        "غير مُجاب": "Unanswered",
        "نتيجة الاختبار": "Test Result",
        "النتيجة النهائية": "Final Score",
        "الإجابات الصحيحة": "Correct Answers",
        "الإجابات الخاطئة": "Incorrect Answers",
        "نسبة الإنجاز": "Completion Rate",
        "مراجعة الإجابات": "Review Answers",
        "إنشاء اختبار آخر": "Create Another Test",
        "التحليل الذكي للأداء": "Smart Performance Analysis",
        "الموضوعات التي تحتاج مراجعة": "Topics to Review",
        "المحاضرات المقترحة للمراجعة": "Suggested Lectures for Review",
        "الملاحظات والتذكيرات": "Notes & Reminders",
        "دوّن ملاحظاتك الدراسية المرتبطة بمقرراتك ونظّم مواعيدك الأكاديمية في مكان واحد.": "Write course-related study notes and organize your academic schedule in one place.",
        "إضافة ملاحظة جديدة": "Add New Note",
        "إضافة تذكير": "Add Reminder",
        "أقرب التذكيرات القادمة": "Upcoming Reminders",
        "أولوياتك الزمنية القريبة مرتبة حسب الموعد.": "Your upcoming priorities, ordered by due date.",
        "لا توجد تذكيرات قادمة مجدولة حالياً.": "There are no upcoming scheduled reminders.",
        "الملاحظات": "Notes",
        "ملخصاتك وأفكارك الدراسية مصنّفة حسب المقرر.": "Your summaries and study ideas, organized by course.",
        "ملاحظة جديدة": "New Note",
        "عنوان الملاحظة": "Note Title",
        "المقرر المرتبط": "Related Course",
        "ملاحظة عامة": "General Note",
        "محتوى الملاحظة": "Note Content",
        "إلغاء": "Cancel",
        "حفظ الملاحظة": "Save Note",
        "ابحث في الملاحظات": "Search Notes",
        "تصفية حسب المقرر": "Filter by Course",
        "جميع المقررات": "All Courses",
        "لا توجد ملاحظات محفوظة بعد": "No notes have been saved yet",
        "التذكيرات": "Reminders",
        "مواعيد التسليم والمراجعة مرتبة زمنياً.": "Deadlines and review dates, arranged chronologically.",
        "تذكير جديد": "New Reminder",
        "عنوان التذكير": "Reminder Title",
        "الوصف (اختياري)": "Description (Optional)",
        "المقرر المرتبط (اختياري)": "Related Course (Optional)",
        "بدون مقرر محدد": "No Specific Course",
        "التاريخ": "Date",
        "الوقت": "Time",
        "حفظ التذكير": "Save Reminder",
        "لا توجد تذكيرات مضافة بعد": "No reminders have been added yet",
        "تابع محاضراتك ومقرراتك الدراسية، واستفد من المساعد الذكي، وراقب تقدمك الأكاديمي في مكان واحد.": "Follow your lectures and courses, use the AI assistant, and monitor your academic progress in one place.",
        "إنشاء حساب الطالب": "Student Registration",
        "أدخل بياناتك الأكاديمية لإنشاء حسابك.": "Enter your academic information to create your account.",
        "تشير إلى الحقول المطلوبة": "Indicates required fields",
        "الاسم الكامل": "Full Name",
        "مطلوب": "Required",
        "الرقم الجامعي": "University ID",
        "الاختصاص": "Specialization",
        "اختر تخصصك الجامعي": "Select your specialization",
        "هندسة البرمجيات": "Software Engineering",
        "علم الحاسوب": "Computer Science",
        "نظم المعلومات الحاسوبية": "Computer Information Systems",
        "الأمن السيبراني": "Cybersecurity",
        "الذكاء الاصطناعي وعلم البيانات": "Artificial Intelligence and Data Science",
        "هندسة الشبكات والاتصالات": "Network and Communications Engineering",
        "السنة الدراسية الحالية": "Current Academic Year",
        "اختياري": "Optional",
        "اختر السنة الدراسية": "Select Academic Year",
        "السنة الأولى": "First Year",
        "السنة الثانية": "Second Year",
        "السنة الثالثة": "Third Year",
        "السنة الرابعة": "Fourth Year",
        "السنة الخامسة": "Fifth Year",
        "تأكيد كلمة المرور": "Confirm Password",
        "إنشاء الحساب": "Create Account",
        "لديك حساب بالفعل؟": "Already have an account?",
        "انضم إلى": "Join",
        "مخصصة لطلبة كلية هندسة المعلوماتية — جامعة اليرموك": "Designed for students of the Faculty of Informatics Engineering — Yarmouk University",
        "نتائج الاختبار المولّد من محاضرات المقرر": "Test Results Generated from Course Lectures",
        "إعادة الاختبار": "Retake Test",
        "العودة إلى المقرر": "Back to Course",
        "بانتظار تسليم اختبار": "Awaiting Test Submission",
        "ملخص النتيجة": "Result Summary",
        "الأسئلة غير المجابة": "Unanswered Questions",
        "الوقت المستغرق": "Time Taken",
        "تحليل أدائك بالذكاء الاصطناعي": "AI Performance Analysis",
        "تقييم مبني على إجاباتك الفعلية ومحتوى محاضرات المقرر لتحديد نقاط القوة والجوانب التي تحتاج مراجعة.": "An assessment based on your actual answers and course lecture content to identify strengths and areas for review.",
        "موضوعات تتقنها جيداً": "Topics You Understand Well",
        "موضوعات وقعت فيها أخطاء": "Topics with Incorrect Answers",
        "نقاط الضعف المعرفية": "Knowledge Gaps",
        "توصيات مخصصة للتحسين": "Personalized Improvement Recommendations",
        "استعرض كل سؤال مع إجابتك المختارة والإجابة الصحيحة والتوضيح المستند إلى المقرر.": "Review each question with your selected answer, the correct answer, and a course-based explanation.",
        "الصحيحة": "Correct",
        "الخاطئة": "Incorrect",
        "الخطوة التالية في دراستك": "Your Next Study Step",
        "أعد الاختبار لقياس التحسن أو أنشئ اختباراً جديداً لموضوعات أخرى.": "Retake the test to measure improvement or create a new test on other topics.",
        "YARMEX — الاختبار قيد التقديم": "YARMEX — Test in Progress",
        "YARMEX — تفاصيل المقرر": "YARMEX — Course Details",
        "YARMEX — اختيار المقررات الدراسية": "YARMEX — Course Selection",
        "YARMEX — لوحة الطالب": "YARMEX — Student Dashboard",
        "YARMEX — تسجيل الدخول": "YARMEX — Log In",
        "YARMEX — اختباراتي": "YARMEX — My Tests",
        "YARMEX — الملاحظات والتذكيرات": "YARMEX — Notes & Reminders",
        "YARMEX — تقدمي الدراسي": "YARMEX — Academic Progress",
        "YARMEX — إنشاء حساب طالب": "YARMEX — Student Registration",
        "YARMEX — نتيجة الاختبار": "YARMEX — Test Result",
        "© 2026 YARMEX — كلية الهندسة المعلوماتية والاتصالات، جامعة اليرموك.": "© 2026 YARMEX — Faculty of Informatics Engineering and Communications, Yarmouk University.",
        "بيئة جامعية ذكية": "A Smart University Environment",
        "أهلاً بك. أنا هنا لمساعدتك حصرياً ضمن محتوى محاضرات هذا المقرر دون خلطه بأي مقرر آخر. اكتب سؤالك أو اختر من الأسئلة المقترحة أعلاه.": "Welcome! I am here to help you exclusively with this course's lecture content. Ask a question or choose one of the suggestions above.",
        "اختبارات تدريبية مولّدة تلقائياً استناداً إلى محتوى محاضرات هذا المقرر فقط.": "Practice tests generated automatically using only this course's lecture content.",
        "المحاولات والنتائج السابقة": "Previous Attempts & Results",
        "بانتظار بدء المحاضرات": "Waiting for Lectures to Begin",
        "تقدم المقرر": "Course Progress",
        "توليد تلقائي من المحاضرات": "Automatically Generated from Lectures",
        "ستظهر هنا ملفات المحاضرات النظرية أو العملية الخاصة بالمقرر فور توفرها مع إمكانية البحث والفتح وتحديد حالة الإكمال.": "The course's theoretical or practical lecture files will appear here when available. You will be able to search, open, and mark them as completed.",
        "لخّص لي النقاط الأساسية في المحاضرة الحالية بصيغة منظمة للمراجعة.": "Summarize the key points of the current lecture in an organized revision format.",
        "لم تقم بأي محاولة اختبار في هذا المقرر بعد. أنشئ اختباراً جديداً للبدء.": "You have not attempted a test in this course yet. Create a new test to get started.",
        "0 ساعة معتمدة": "0 Credit Hours",
        "اختيار المقررات": "Course Selection",
        "جرّب البحث بكلمة مختلفة أو أعد ضبط فلاتر التصنيف ونوع المتطلب لعرض جميع مقررات الخطة.": "Try another search term or reset the category and requirement filters to view all courses in the study plan.",
        "حدد المقررات التي تدرسها حالياً من الخطة الدراسية لقسم هندسة البرمجيات، مع إمكانية اختيار مقررات من مختلف المتطلبات والمستويات دون قيود.": "Select the courses you are currently taking from the Software Engineering study plan. You may choose courses from different requirement groups and levels without restrictions.",
        "كلية هندسة المعلوماتية والاتصالات — قسم هندسة البرمجيات": "Faculty of Informatics Engineering and Communications — Software Engineering Department",
        "يمكنك اختيار مقررات من أي تصنيف أو مستوى بحرية لتمثيل فصلك الدراسي الحالي.": "You can freely select courses from any category or level to represent your current semester.",
        "أح": "A",
        "ستظهر هنا جميع المقررات التي تختارها وتؤكدها من صفحة اختيار المقررات الدراسية.": "All courses you select and confirm on the course selection page will appear here.",
        "مرحباً بعودتك إلى": "Welcome back to",
        "1. اختر المقرر الدراسي": "1. Choose a Course",
        "2. إعدادات الاختبار": "2. Test Settings",
        "Difficulty: سهل، متوسط، صعب": "Difficulty: Easy, Medium, Hard",
        "اختر مقرراً يحتوي على محاضرات مرفوعة من تبويب \"إعداد الاختبار\" واضغط على \"إنشاء اختبار\" لتوليد الأسئلة وعرضها هنا.": "Choose a course with uploaded lectures in the Test Setup tab and click Generate Test to create and display questions here.",
        "بانتظار إتمام اختبار": "Waiting for Test Completion",
        "تحليل الموضوعات التي تحتاج إلى تعزيز بناءً على إجاباتك الخاطئة مع المحاضرات المقترحة للمراجعة.": "Analysis of topics to strengthen based on your incorrect answers, with suggested lectures for review.",
        "حدّد مقرراتك الدراسية أولاً ليتمكن النظام الذكي من توليد الاختبارات اعتماداً على ملفات محاضرات كل مقرر.": "Select your courses first so the smart system can generate tests from each course's lecture files.",
        "سيتم ترشيح المحاضرات المرتبطة بالأسئلة الخاطئة فور تسليم الاختبار.": "Lectures related to incorrect answers will be recommended as soon as you submit the test.",
        "سيظهر هنا تحليل نقاط الضعف تلقائياً فور إتمام الاختبار.": "Your areas for improvement will be analyzed here automatically after you complete the test.",
        "ملخص أدائك في الاختبار المولّد من محاضرات المقرر.": "A summary of your performance in the test generated from the course lectures.",
        "يتم توليد الأسئلة تلقائياً من محتوى محاضرات المقرر المحدد فقط.": "Questions are generated automatically using only the selected course's lecture content.",
        "أضف تذكيرك الأول لتحديد موعد مراجعة أو تسليم مهمتك الدراسية.": "Add your first reminder to schedule a review session or assignment deadline.",
        "أضف ملاحظتك الأولى وربطها بأحد مقرراتك للرجوع إليها في أي وقت.": "Add your first note and link it to a course so you can find it whenever you need it.",
        "إدارة مقررات الفصل": "Manage Semester Courses",
        "اختر مقرراتك لهذا الفصل الدراسي لتتمكن من متابعة نسبة إنجازك في المحاضرات النظرية والعملية، ونتائج اختباراتك، والتوصيات الذكية الخاصة بأدائك.": "Choose your courses for this semester to track completion of theoretical and practical lectures, test results, and smart recommendations based on your performance.",
        "الاختبارات المكتملة": "Completed Tests",
        "التقدم الدراسي العام": "Overall Academic Progress",
        "التقدم الفعلي للمقررات": "Actual Course Progress",
        "التقدم حسب المقرر": "Progress by Course",
        "التوصيات الذكية للمراجعة": "Smart Revision Recommendations",
        "المحاضرات المتبقية": "Remaining Lectures",
        "النشاط الدراسي الأخير": "Recent Study Activity",
        "توزيع الإنجاز عبر المقررات المسجلة": "Completion Across Enrolled Courses",
        "سجل زمني للمحاضرات المكتملة والاختبارات المنجزة.": "A timeline of completed lectures and tests.",
        "سيظهر تقدمك الدراسي بعد اختيار مقرراتك": "Your academic progress will appear after you select your courses",
        "متابعة شاملة لإنجازك الفعلي في المحاضرات والاختبارات عبر جميع مقرراتك المسجلة.": "A complete overview of your actual progress in lectures and tests across all your enrolled courses.",
        "متوسط درجات الاختبارات": "Average Test Score",
        "موضوعات تحتاج مراجعة": "Topics to Review",
        "نسبة الإنجاز الفعلي في كل مقرر من مقرراتك المختارة لهذا الفصل.": "Actual completion rate for each course you selected this semester.",
        "نقاط القوة": "Strengths",
        "نقاط القوة والجوانب التي تحتاج تحسيناً": "Strengths and Areas for Improvement",
        "ابدأ رحلتك الأكاديمية مع منصة تجمع مقرراتك ومحاضراتك وأدواتك الذكية في مكان واحد.": "Start your academic journey with a platform that brings your courses, lectures, and smart tools together in one place.",
        "تم التحقق من بياناتك الأكاديمية بنجاح، جارٍ تجهيز حسابك...": "Your academic information has been verified successfully. Preparing your account...",
        "تُحسب جميع الإحصاءات والنسب المئوية مباشرة من إجاباتك الفعلية في الاختبار المُسلّم.": "All statistics and percentages are calculated directly from your actual submitted test answers.",
        "تظهر هنا تفاصيل مراجعة كل سؤال وإجابتك المختارة والإجابة الصحيحة فور تسليم اختبار فعلي.": "Review details for each question, your selected answer, and the correct answer will appear here after you submit a test.",
        "تُرشّح هنا المحاضرات النظرية أو العملية المرتبطة بإجاباتك الخاطئة بعد تسليم الاختبار.": "The theoretical or practical lectures related to your incorrect answers will be recommended here after test submission."

    };

    /* =================================================
           4b. EXTRA TRANSLATIONS (course names, groups, dynamic UI,
               accessibility labels, demo test)
           Existing entries in PAGE_TEXT_EN are never overwritten.
        ================================================= */
    const YARMEX_EXTRA_TEXT_EN = {
        "الطالب": "Student",
        "ط": "S",
        "ابحث عن مقرر بالاسم العربي أو الإنجليزي أو الرمز...": "Search by course name in Arabic or English, or by course code...",
        "إزالة": "Remove",
        "اختيار المقرر": "Select Course",
        "التخصص غير محدد": "Major not specified",
        "المتطلب السابق:": "Prerequisite:",
        "فتح / تحميل": "Open / Download",
        "النظري": "Theoretical",
        "العملي": "Practical",
        "تصفية حسب التصنيف الأكاديمي": "Filter by academic category",
        "تصفية حسب نوع المتطلب": "Filter by requirement type",
        "دليل الخطة الدراسية لتخصص الطالب": "Study plan guide for the student's major",
        "متطلبات التخصص": "Major Requirements",
        "بدون متطلب سابق": "No Prerequisite",
        "ساعات": "Hours",
        "ساعات معتمدة": "Credit Hours",
        "ساعة معتمدة": "Credit Hour",
        "تعذر حفظ المقررات. يرجى المحاولة مرة أخرى.": "Unable to save courses. Please try again.",
        "تم الاختيار": "Selected",
        "إجمالي المقررات": "Total Courses",
        "مقرراً": "Course(s)",
        "مهارات اللغة العربية": "Arabic Language Skills",
        "الحضارة العربية": "Arab Civilization",
        "مهارات الحاسوب (1)": "Computer Skills (1)",
        "مهارات الحاسوب (2)": "Computer Skills (2)",
        "مهارات الكتابة باللغة الإنكليزية (1)": "English Writing Skills (1)",
        "مهارات التواصل والفكر الناقد": "Communication and Critical Thinking Skills",
        "مهارات الكتابة باللغة الإنكليزية (2)": "English Writing Skills (2)",
        "مقدمة في علوم البيئة": "Introduction to Environmental Science",
        "مقدمة في علم النفس": "Introduction to Psychology",
        "تاريخ العرب الحديث": "Modern Arab History",
        "التربية البدنية": "Physical Education",
        "لغة أجنبية ثانية": "Second Foreign Language",
        "مدخل إلى الخوارزميات والبرمجة": "Introduction to Algorithms and Programming",
        "رياضيات (1)": "Mathematics (1)",
        "فيزياء (1)": "Physics (1)",
        "إدارة المشاريع": "Project Management",
        "أسس الوثوقية والنوعية": "Fundamentals of Reliability and Quality",
        "اللغة الإنكليزية التخصصية (1)": "English for Specific Purposes (1)",
        "مشروع تطبيقي": "Applied Project",
        "أساسيات الكهرباء": "Fundamentals of Electricity",
        "أساسيات الإلكترونيات": "Fundamentals of Electronics",
        "أسس القانون": "Fundamentals of Law",
        "أدبيات الحاسوب والإنترنت": "Computer and Internet Literacy",
        "إدارة الشركات": "Business Management",
        "مدخل إلى المحاسبة والتمويل": "Introduction to Accounting and Finance",
        "مدخل إلى الأعمال": "Introduction to Business",
        "مدخل إلى الاقتصاد": "Introduction to Economics",
        "مدخل إلى التسويق": "Introduction to Marketing",
        "اللغة الإنكليزية التخصصية (2)": "English for Specific Purposes (2)",
        "الخوارزميات وبنى المعطيات": "Algorithms and Data Structures",
        "الذكاء الصنعي والشبكات العصبونية": "Artificial Intelligence and Neural Networks",
        "شبكات الاتصالات": "Communication Networks",
        "شبكات الحاسوب (1)": "Computer Networks (1)",
        "بنية الحاسوب وتنظيمه": "Computer Architecture and Organization",
        "تراسل المعطيات": "Data Communications",
        "الاتصالات الرقمية": "Digital Communications",
        "تصميم نظم رقمية": "Digital Systems Design",
        "دارات كهربائية (1)": "Electrical Circuits (1)",
        "دارات كهربائية (2)": "Electrical Circuits (2)",
        "نظرية الحقول الكهرطيسية": "Electromagnetic Field Theory",
        "دارات إلكترونية (1)": "Electronic Circuits (1)",
        "دارات إلكترونية (2)": "Electronic Circuits (2)",
        "أسس الإلكترونيات": "Fundamentals of Electronics",
        "التصميم الهندسي": "Engineering Design",
        "أمن الشبكات والمعلومات": "Network and Information Security",
        "نظرية المعلومات": "Information Theory",
        "مشروع ما قبل التخرج": "Pre-Graduation Project",
        "تصميم الدارات المنطقية": "Logic Circuit Design",
        "رياضيات (2)": "Mathematics (2)",
        "رياضيات (3)": "Mathematics (3)",
        "رياضيات (4)": "Mathematics (4)",
        "رياضيات (5)": "Mathematics (5)",
        "المعالجات والمتحكمات الصغرية": "Microprocessors and Microcontrollers",
        "شبكات الاتصال النقالة": "Mobile Communication Networks",
        "نظم التحكم الحديث": "Modern Control Systems",
        "الفيزياء (2)": "Physics (2)",
        "الاحتمالات والإحصاء": "Probability and Statistics",
        "برمجة (1)": "Programming (1)",
        "مشروع التخرج": "Graduation Project",
        "معالجة إشارة": "Signal Processing",
        "انتشار الأمواج والهوائيات": "Wave Propagation and Antennas",
        "الاتصالات التماثلية": "Analog Communications",
        "شبكات الحاسوب (2)": "Computer Networks (2)",
        "شبكات الحاسوب (3)": "Computer Networks (3)",
        "الآلات الكهربائية": "Electrical Machines",
        "التداخل الكهرطيسي": "Electromagnetic Interference",
        "معالجة الصور": "Image Processing",
        "الشبكات الصناعية": "Industrial Networks",
        "إدارة موارد الاتصال": "Communication Resource Management",
        "نظم القياس": "Measurement Systems",
        "النظم الميكروية": "Microwave Systems",
        "الاتصالات متعددة الأنماط": "Multimode Communications",
        "إدارة الشبكات": "Network Management",
        "التحليل العددي": "Numerical Analysis",
        "الاتصالات الضوئية": "Optical Communications",
        "التعرف على الأشكال": "Pattern Recognition",
        "إلكترونيات الطاقة": "Power Electronics",
        "البرمجة (2)": "Programming (2)",
        "الاتصالات الفضائية": "Satellite Communications",
        "هندسة الحركة": "Traffic Engineering",
        "تحليل وتصميم الخوارزميات": "Algorithm Analysis and Design",
        "تصميم المترجمات": "Compiler Design",
        "قواعد المعطيات (1)": "Database Systems (1)",
        "قواعد المعطيات (2)": "Database Systems (2)",
        "تحليل وتصميم نظم المعلومات": "Information Systems Analysis and Design",
        "تقانات الإنترنت وبرمجة الوب": "Internet Technologies and Web Programming",
        "نظم التشغيل (1)": "Operating Systems (1)",
        "بحوث العمليات": "Operations Research",
        "لغات البرمجة": "Programming Languages",
        "هندسة البرمجيات (1)": "Software Engineering (1)",
        "هندسة البرمجيات (2)": "Software Engineering (2)",
        "هندسة البرمجيات (3)": "Software Engineering (3)",
        "برمجة النظم": "Systems Programming",
        "نظرية الاحتساب": "Theory of Computation",
        "التنقيب عن المعطيات": "Data Mining",
        "النظم المساعدة في اتخاذ القرار": "Decision Support Systems",
        "النظم الموزعة": "Distributed Systems",
        "الخوارزميات الوراثية": "Genetic Algorithms",
        "معالجة الصورة والفيديو": "Image and Video Processing",
        "نظم البحث الذكية": "Intelligent Search Systems",
        "مدخل إلى البيانيات": "Introduction to Computer Graphics",
        "نظم المعرفة": "Knowledge Systems",
        "استكشاف المعرفة": "Knowledge Discovery",
        "التخاطب البشري الحاسوبي": "Human-Computer Interaction",
        "النمذجة والمحاكاة": "Modeling and Simulation",
        "النظم متعددة الأنماط": "Multimodal Systems",
        "معالجة اللغات الطبيعية": "Natural Language Processing",
        "الشبكات العصبونية": "Neural Networks",
        "نظم التشغيل (2)": "Operating Systems (2)",
        "البرمجة المتوازية": "Parallel Programming",
        "نظم الزمن الحقيقي": "Real-Time Systems",
        "أمن النظم": "Systems Security",
        "الحقيقة الافتراضية": "Virtual Reality",
        "البرمجة (1)": "Programming (1)",
        "متطلبات الجامعة الإجبارية": "Compulsory University Requirements",
        "متطلبات الجامعة الاختيارية": "Elective University Requirements",
        "متطلبات الكلية الإجبارية": "Compulsory Faculty Requirements",
        "متطلبات الكلية الاختيارية": "Elective Faculty Requirements",
        "متطلبات هندسة الاتصالات والمعلومات الإجبارية": "Compulsory Information & Communications Engineering",
        "متطلبات هندسة الاتصالات والمعلومات الاختيارية": "Elective Information & Communications Engineering",
        "متطلبات هندسة البرمجيات الإجبارية": "Compulsory Software Engineering",
        "متطلبات هندسة البرمجيات الاختيارية": "Elective Software Engineering",
        "التخصص": "Major",
        "حدد المقررات التي تدرسها حالياً من الخطة الدراسية الخاصة بتخصصك، مع إمكانية الاختيار من متطلبات الجامعة والكلية والتخصص.": "Select the courses you are currently taking from your major's study plan, with the option to choose from university, faculty and major requirements.",
        "كلية هندسة المعلوماتية والاتصالات": "Faculty of Informatics and Communications Engineering",
        "؟": "?",
        "90 ساعة معتمدة": "90 completed credit hours",
        "موافقة القسم (120 ساعة معتمدة)": "Department approval (120 credit hours)",
        "موافقة القسم (130 ساعة معتمدة)": "Department approval (130 credit hours)",
        "موافقة القسم (140 ساعة معتمدة)": "Department approval (140 credit hours)",
        "نهاية المستوى 3 إنكليزي": "Completion of English Level 3",
        "العودة إلى الأعلى": "Back to top",
        "العربية": "Arabic",
        "لوحة التنقل بين الأسئلة": "Question navigation panel",
        "معلومات الاختبار": "Test information",
        "خيارات الإجابة": "Answer options",
        "التنقل الرئيسي": "Main navigation",
        "مسار التنقل": "Breadcrumb",
        "تصنيف المحاضرات": "Lecture categories",
        "الإشعارات": "Notifications",
        "أقسام المقرر": "Course sections",
        "قائمة الطالب": "Student menu",
        "قائمة الجوال": "Mobile menu",
        "إرفاق ملف أو لقطة من المحاضرة": "Attach a file or a lecture screenshot",
        "فتح القائمة": "Open menu",
        "ملخص الفصل الدراسي": "Semester summary",
        "إظهار كلمة المرور": "Show password",
        "إخفاء كلمة المرور": "Hide password",
        "إظهار تأكيد كلمة المرور": "Show password confirmation",
        "مراحل الاختبار": "Test stages",
        "إغلاق محرر الملاحظة": "Close note editor",
        "إغلاق نموذج التذكير": "Close reminder form",
        "إجراءات بعد النتيجة": "Post-result actions",
        "تصفية الإجابات": "Filter answers",
        "رسم هندسي تجريدي يمثل البيئة الأكاديمية الذكية": "Abstract geometric illustration representing the smart academic environment",
        "اسأل عن أي مفهوم أو مثال داخل هذا المقرر": "Ask about any concept or example in this course",
        "ابحث عن محاضرة...": "Search for a lecture...",
        "أدخل كلمة المرور": "Enter your password",
        "مثال: تسليم مشروع هندسة البرمجيات": "Example: Submit the software engineering project",
        "ابحث في الملاحظات...": "Search notes...",
        "اكتب ملاحظتك هنا...": "Write your note here...",
        "مثال: ملخص الفصل الثالث...": "Example: Chapter 3 summary...",
        "تفاصيل إضافية...": "Additional details...",
        "أدخل اسمك الثلاثي": "Enter your full name",
        "أدخل رقمك الجامعي": "Enter your university ID",
        "٨ أحرف على الأقل": "At least 8 characters",
        "أعد كتابة كلمة المرور": "Re-enter your password",
        "محاضرة": "Lecture",
        "مكتملة": "Completed",
        "قيد الدراسة": "In progress",
        "تم الإكمال": "Completed",
        "تحديد كمكتملة": "Mark as completed",
        "اختبار تدريبي": "Practice test",
        "الدخول إلى المقرر": "Open course",
        "قادم": "Upcoming",
        "مكتمل": "Completed",
        "متأخر": "Overdue",
        "تعديل التذكير": "Edit reminder",
        "تعديل الملاحظة": "Edit note",
        "ملاحظة عامة": "General note",
        "إلغاء الإكمال": "Undo completion",
        "تحديد كمكتمل": "Mark as completed",
        "هذا المقرر": "this course",
        "مدرس المقرر النظري": "Theory course instructor",
        "مدرس المقرر العملي": "Practical course instructor",
        "أنجزت جميع محاضرات المقرر": "You completed all course lectures",
        "بانتظار توفر المحاضرات": "Waiting for lectures to become available",
        "مستمر في التقدم الدراسي": "Making steady academic progress",
        "تقدم مستمر ومنتظم": "Steady and consistent progress",
        "تقدم ممتاز في المقررات": "Excellent progress across courses",
        "في بداية الخطة الدراسية": "At the start of your study plan",
        "المكتملة:": "Completed:",
        "المتبقية:": "Remaining:",
        "من": "of",
        "مراجعة": "Review",
        "جميع المحاضرات متقنة في هذا الاختبار.": "All lectures were mastered in this test.",
        "لم تُسجل نقاط ضعف في هذا الاختبار.": "No weak points were recorded in this test.",
        "لا توجد إجابات مسجلة للمراجعة بعد.": "No recorded answers to review yet.",
        "أداء جيد": "Good performance",
        "أداء متميز": "Excellent performance",
        "يحتاج مراجعة مركّزة": "Needs focused review",
        "نظري": "Theory",
        "عملي": "Practical",
        "محتوى المحاضرة": "Lecture content",
        "محاضرة محددة": "selected lecture",
        "إجابة صحيحة": "Correct answer",
        "إجابة خاطئة": "Incorrect answer",
        "غير مُجاب": "Unanswered",
        "لم تتم الإجابة": "Not answered",
        "استمر في المراجعة الدورية للحفاظ على مستواك.": "Keep reviewing regularly to maintain your level.",
        "تظهر هنا التوصيات المخصصة استناداً إلى محتوى محاضرات المقرر.": "Personalized recommendations based on the course lecture content appear here.",
        "تظهر هنا الموضوعات التي تضمنت أخطاء بعد تسليم الاختبار.": "Topics that contained mistakes appear here after you submit the test.",
        "تظهر هنا الموضوعات المتقنة بعد تسليم الاختبار.": "Mastered topics appear here after you submit the test.",
        "تظهر هنا نقاط الضعف المعرفية المستخلصة من إجاباتك.": "Knowledge weak points derived from your answers appear here.",
        "لا توجد فجوات معرفية واضحة في هذا الاختبار.": "There are no clear knowledge gaps in this test.",
        "لم تُسجل أخطاء في الموضوعات المختبرة.": "No mistakes were recorded in the tested topics.",
        "لم تُسجل موضوعات مكتملة الإجابات الصحيحة في هذه المحاولة.": "No topics with fully correct answers were recorded in this attempt.",
        "يرجى اختيار مقرر دراسي مسجل أولاً.": "Please select an enrolled course first.",
        "لا توجد ملفات محاضرات مرفوعة لهذا المقرر حالياً. تُولّد الأسئلة حصرياً من محتوى محاضرات المقرر.": "No lecture files have been uploaded for this course yet. Questions are generated exclusively from the course lecture content.",
        "اختر محاضرة واحدة على الأقل لإنشاء الاختبار.": "Select at least one lecture to generate the test.",
        "لا توجد أسئلة جاهزة للمحاضرات المحددة. جرّب اختيار محاضرات أخرى.": "No questions are available for the selected lectures. Try selecting other lectures.",
        "هل أنت متأكد من رغبتك في تسليم الاختبار الآن؟": "Are you sure you want to submit the test now?",
        "أ": "A",
        "ب": "B",
        "ج": "C",
        "د": "D",
        "أي مما يلي يُعد من المتطلبات غير الوظيفية للنظام؟": "Which of the following is a non-functional requirement of the system?",
        "تسجيل دخول الطالب بالرقم الجامعي": "Student login using the university ID",
        "زمن استجابة الصفحة لا يتجاوز ثانيتين تحت الضغط": "Page response time does not exceed two seconds under load",
        "إضافة مقرر دراسي إلى القائمة": "Adding a course to the list",
        "تحميل ملف المحاضرة بصيغة PDF": "Downloading the lecture file as a PDF",
        "أي من التالي يصف الهدف الأساسي من هندسة البرمجيات؟": "Which of the following describes the main goal of software engineering?",
        "كتابة أكبر عدد ممكن من الأسطر البرمجية دون توثيق": "Writing as many lines of code as possible without documentation",
        "تطوير برمجيات عالية الجودة ضمن الوقت والميزانية المحددين وبمنهجية منظمة": "Developing high-quality software within the given time and budget using an organized methodology",
        "الاستغناء عن مرحلة اختبار البرمجيات لتسريع الإطلاق": "Skipping the software testing phase to speed up release",
        "منع استخدام البرمجة الكائنية التوجه": "Banning the use of object-oriented programming",
        "أي من الممارسات التالية تساعد على تقليل الاقتران (Low Coupling) بين المكونات؟": "Which of the following practices helps reduce coupling (Low Coupling) between components?",
        "اعتماد كل وحدة على التفاصيل الداخلية لبقية الوحدات": "Each module depending on the internal details of other modules",
        "التواصل عبر واجهات مجردة ومحددة بوضوح": "Communicating through clear, well-defined abstract interfaces",
        "الوصول المباشر للمتغيرات العامة بين الوحدات": "Direct access to global variables between modules",
        "تكرار نفس الشيفرة في أكثر من وحدة": "Duplicating the same code across multiple modules",
        "أي نموذج تطوير برمجيات يعتمد على دورات تكرارية قصيرة وتسليمات متزايدة؟": "Which software development model relies on short iterative cycles and incremental deliveries?",
        "نموذج الشلال الخطي الصارم": "The strict linear waterfall model",
        "المنهجية الرشيقة (Agile)": "The Agile methodology",
        "النموذج الهرمي المغلق": "The closed hierarchical model",
        "التطوير غير المخطط": "Unplanned development",
        "أي نوع من الاختبارات يتحقق من عمل الوحدات البرمجية مجتمعة بشكل متكامل؟": "Which type of testing verifies that software units work together as an integrated whole?",
        "اختبار الوحدة الفردية فقط": "Individual unit testing only",
        "اختبار التكامل (Integration Testing)": "Integration Testing",
        "اختبار واجهة المستخدم المرئية فقط": "Visual user interface testing only",
        "اختبار قابلية القراءة": "Readability testing",
        "ما الغرض الرئيسي من مخطط حالات الاستخدام (Use Case Diagram)؟": "What is the main purpose of a Use Case Diagram?",
        "حساب استهلاك الذاكرة أثناء التشغيل": "Calculating memory consumption at runtime",
        "توضيح التفاعلات بين المستخدمين والنظام لتحقيق أهداف محددة": "Illustrating the interactions between users and the system to achieve specific goals",
        "تحديد أنواع البيانات في قاعدة البيانات فقط": "Defining data types in the database only",
        "نشر النظام على الخادم الإنتاجي": "Deploying the system to the production server",
        "ما المرحلة الأولى في دورة حياة تطوير البرمجيات (SDLC)؟": "What is the first phase of the Software Development Life Cycle (SDLC)?",
        "كتابة الشيفرة البرمجية مباشرة": "Writing code directly",
        "جمع وتحليل متطلبات النظام وتحديد أهدافه": "Gathering and analyzing system requirements and defining its objectives",
        "إجراء اختبارات القبول النهائية": "Performing final acceptance testing",
        "ترتيب أولويات الصيانة بعد الإطلاق": "Prioritizing post-release maintenance",
        "ما المقصود بمبدأ التماسك العالي (High Cohesion) في تصميم الوحدات البرمجية؟": "What is meant by the High Cohesion principle in software module design?",
        "دمج جميع وظائف النظام في ملف برمجي واحد": "Merging all system functions into a single code file",
        "تركيز الوحدة البرمجية على أداء مسؤولية واحدة مترابطة بوضوح": "Focusing a module on a single, clearly related responsibility",
        "تضمين منطق قاعدة البيانات داخل واجهة العرض": "Embedding database logic inside the presentation layer",
        "تجاهل فصل المسؤوليات": "Ignoring separation of concerns",
        "ما الهدف من مراجعة الشيفرة البرمجية (Code Review) ضمن فريق التطوير؟": "What is the purpose of Code Review within a development team?",
        "اكتشاف الأخطاء مبكراً وتحسين جودة الشيفرة وتبادل المعرفة": "Detecting errors early, improving code quality and sharing knowledge",
        "زيادة تعقيد الشيفرة دون مبرر": "Increasing code complexity without justification",
        "تأخير تسليم المهام دون سبب تقني": "Delaying task delivery without a technical reason",
        "تقليل توثيق المشروع": "Reducing project documentation",
        "ما فائدة استخدام أنماط التصميم (Design Patterns) في هندسة البرمجيات؟": "What is the benefit of using Design Patterns in software engineering?",
        "توفير حلول مجربة وقابلة لإعادة الاستخدام لمشكلات تصميم متكررة": "Providing proven, reusable solutions to recurring design problems",
        "الاعتماد على التصميم العشوائي لمتطلبات المستخدم": "Relying on random design for user requirements",
        "استبدال الاختبارات الآلية بالكامل": "Replacing automated tests entirely",
        "إلغاء الحاجة إلى تحليل المتطلبات": "Eliminating the need for requirements analysis"
};
    Object.keys(YARMEX_EXTRA_TEXT_EN).forEach((key) => {
        if (!Object.prototype.hasOwnProperty.call(PAGE_TEXT_EN, key)) PAGE_TEXT_EN[key] = YARMEX_EXTRA_TEXT_EN[key];
    });

    const YARMEX_EXTRA_TEXT_EN_2 = {
        "تم اختيار إجابة": "Answer selected",
        "البريد الجامعي": "University email",
        "تيليجرام": "Telegram",
        "واتساب": "WhatsApp",
        "لم تُحدد بيانات المدرّس بعد": "Instructor details have not been specified yet",
        "سؤال": "Question",
        "تعديل": "Edit",
        "حذف": "Delete",
        "عرض تفاصيل التقدم": "View progress details",
        "إجابتك": "Your answer",
        "الإجابة الصحيحة": "Correct answer",
        "مراجعة المحاضرة": "Review lecture",
        "اسأل عن أي مفهوم أو مثال داخل هذا المقرر...": "Ask about any concept or example in this course..."
};
    Object.keys(YARMEX_EXTRA_TEXT_EN_2).forEach((key) => {
        if (!Object.prototype.hasOwnProperty.call(PAGE_TEXT_EN, key)) PAGE_TEXT_EN[key] = YARMEX_EXTRA_TEXT_EN_2[key];
    });

    /* Month names (Levantine + Modern Standard Arabic) used by toLocaleDateString("ar-JO") */
    const AR_MONTHS = {
        "كانون الثاني": "Jan", "يناير": "Jan", "شباط": "Feb", "فبراير": "Feb", "آذار": "Mar", "مارس": "Mar",
        "نيسان": "Apr", "أبريل": "Apr", "إبريل": "Apr", "أيار": "May", "مايو": "May", "حزيران": "Jun", "يونيو": "Jun",
        "تموز": "Jul", "يوليو": "Jul", "آب": "Aug", "أغسطس": "Aug", "أيلول": "Sep", "سبتمبر": "Sep",
        "تشرين الأول": "Oct", "أكتوبر": "Oct", "تشرين الثاني": "Nov", "نوفمبر": "Nov", "كانون الأول": "Dec", "ديسمبر": "Dec"
    };

    function toLatinDigits(value) {
        return String(value).replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
    }

    function plural(count, one, many) {
        return Number(count) === 1 ? one : many;
    }

    /* Patterns for texts that contain numbers or inserted names.
       Each entry: [regular expression, function(...captured) => English text]. */
    const PAGE_PATTERNS = [
        [/^(\d+) \/ (\d+) محاضرة$/, (a, b) => a + " / " + b + " lectures"],
        [/^(\d+) محاضرة$/, (n) => n + " " + plural(n, "lecture", "lectures")],
        [/^محاضرة (\d+)$/, (n) => "Lecture " + n],
        [/^(\d+) سؤال$/, (n) => n + " " + plural(n, "question", "questions")],
        [/^السؤال (\d+) من (\d+)$/, (n, total) => "Question " + n + " of " + total],
        [/^(?:ال)?سؤال (\d+)$/, (n) => "Question " + n],
        [/^(\d+) ساعات? معتمدة$/, (n) => n + " credit hours"],
        [/^([٠-٩\d]+) ([^\d٠-٩]+?) ([٠-٩\d]+)$/, (day, month, year) => {
            const name = AR_MONTHS[month.trim()];
            return name ? toLatinDigits(day) + " " + name + " " + toLatinDigits(year) : null;
        }],
        [/^أجبت عن (\d+) من أصل (\d+) سؤالاً(?: \(يتبقى (\d+) بدون إجابة\))?\. هل تريد تسليم الاختبار الآن؟$/, (answered, total, left) =>
            "You answered " + answered + " of " + total + " questions" + (left ? " (" + left + " unanswered)" : "") + ". Do you want to submit the test now?"],
        [/^سيتم تحليل سؤالك بالاعتماد الحصري على محاضرات "(.*)" وتقديم الإجابة الموثّقة عند ربط ملفات المحاضرات\.$/, (course) =>
            'Your question will be analyzed exclusively based on the lectures of "' + (translateText(course) || course) + '" and a documented answer will be provided once the lecture files are linked.'],
        [/^مراجعة المفاهيم الأساسية والأمثلة التطبيقية الخاصة بموضوع "(.*)" من محاضرات المقرر\.$/, (topic) =>
            'Review the core concepts and practical examples for the topic "' + topic + '" from the course lectures.']
    ];

    /* Page titles look like "YARMEX — اسم الصفحة": translate the page name and keep the brand prefix. */
    function translatePageTitle(originalTitle, titleMap) {
        if (Object.prototype.hasOwnProperty.call(titleMap, originalTitle)) return titleMap[originalTitle];
        const prefix = "YARMEX — ";
        if (originalTitle.indexOf(prefix) === 0) {
            const rest = originalTitle.slice(prefix.length);
            if (Object.prototype.hasOwnProperty.call(titleMap, rest)) return prefix + titleMap[rest];
        }
        return originalTitle;
    }

    /* Translates one piece of Arabic text. Returns null when there is nothing to translate. */
    function translateText(text) {
        if (!text) return null;
        if (Object.prototype.hasOwnProperty.call(PAGE_TEXT_EN, text)) return PAGE_TEXT_EN[text];

        for (let i = 0; i < PAGE_PATTERNS.length; i++) {
            const match = text.match(PAGE_PATTERNS[i][0]);
            if (match) {
                const result = PAGE_PATTERNS[i][1].apply(null, match.slice(1));
                if (result) return result;
            }
        }

        // Composite texts such as "SWE219 — اسم المقرر" or "12 Dec • 5 سؤال": translate each part.
        const separators = [" — ", " • ", " · ", " | "];
        for (let s = 0; s < separators.length; s++) {
            const separator = separators[s];
            if (text.indexOf(separator) === -1) continue;
            const parts = text.split(separator);
            let changed = false;
            const translated = parts.map((part) => {
                const result = translateText(part.trim());
                if (result !== null && result !== part.trim()) {
                    changed = true;
                    return result;
                }
                return part;
            });
            if (changed) return translated.join(separator);
        }
        return null;
    }

    const originalTextNodes = new WeakMap();

    function translatePageText(language) {
        const walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            const parent = node.parentElement;
            if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/i.test(parent.tagName) || parent.closest("[data-i18n]")) continue;
            if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
            const original = originalTextNodes.get(node);
            const trimmed = original.trim();
            if (!trimmed) continue;
            if (language === "ar") {
                node.nodeValue = original;
            } else {
                const translated = translateText(trimmed);
                if (translated !== null) node.nodeValue = original.replace(trimmed, translated);
            }
        }

        // Placeholders
        if (language === "en") {
            document.querySelectorAll("input[placeholder],textarea[placeholder]").forEach(el => {
                if (el.hasAttribute("data-i18n-placeholder")) return;
                if (!el.dataset.yarmexOriginalPlaceholder) el.dataset.yarmexOriginalPlaceholder = el.placeholder;
                const translated = translateText(el.dataset.yarmexOriginalPlaceholder.trim());
                if (translated !== null) el.placeholder = translated;
            });
        } else {
            document.querySelectorAll("[data-yarmex-original-placeholder]").forEach(el => el.placeholder = el.dataset.yarmexOriginalPlaceholder);
        }

        // Accessibility labels, tooltips and image descriptions
        [["aria-label", "data-i18n-aria"], ["title", "data-i18n-title"], ["alt", "data-i18n-alt"]].forEach((pair) => {
            const attr = pair[0];
            const skipAttr = pair[1];
            const originalKey = "yarmexOrig_" + attr.replace("-", "_");
            const appliedKey = "yarmexApplied_" + attr.replace("-", "_");
            document.querySelectorAll("[" + attr + "]").forEach((el) => {
                if (el.hasAttribute(skipAttr)) return;
                const current = el.getAttribute(attr);
                // If a script changed the value after we translated it, treat the new value as the original.
                if (el.dataset[originalKey] === undefined || (el.dataset[appliedKey] !== undefined && current !== el.dataset[appliedKey])) {
                    if (!/[\u0600-\u06FF]/.test(current)) return;
                    el.dataset[originalKey] = current;
                    delete el.dataset[appliedKey];
                }
                const original = el.dataset[originalKey];
                if (language === "ar") {
                    // Restore only values that this script translated; leave values set by the page itself alone.
                    if (el.dataset[appliedKey] !== undefined && current === el.dataset[appliedKey]) el.setAttribute(attr, original);
                    delete el.dataset[appliedKey];
                } else {
                    const translated = translateText(original.trim());
                    if (translated !== null) {
                        el.setAttribute(attr, translated);
                        el.dataset[appliedKey] = translated;
                    }
                }
            });
        });
    }

    /* =================================================
           5. TRANSLATE PAGE
        ================================================= */

    function applyYarmexLanguage(language) {
        if (!TRANSLATIONS[language]) {
            language = DEFAULT_LANGUAGE;
        }

        const dictionary = TRANSLATIONS[language];

        // Set document language and direction.

        document.documentElement.lang = language;

        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
        const pageTitleMap = {
            "YARMEX — منصتك الجامعية الذكية": "YARMEX — Your Smart University Platform",
            "الاختبار قيد التقديم": "Test in Progress",
            "تفاصيل المقرر": "Course Details",
            "اختيار المقررات": "Course Selection",
            "اختيار المقررات الدراسية": "Course Selection",
            "إنشاء حساب طالب": "Student Registration",
            "لوحة الطالب": "Student Dashboard",
            "تسجيل الدخول": "Log In",
            "اختباراتي": "My Tests",
            "الملاحظات والتذكيرات": "Notes & Reminders",
            "تقدمي الدراسي": "Academic Progress",
            "إنشاء حساب الطالب": "Student Registration",
            "نتيجة الاختبار": "Test Result"
        };
        const originalTitle = document.documentElement.dataset.yarmexOriginalTitle || document.title;
        if (!document.documentElement.dataset.yarmexOriginalTitle) document.documentElement.dataset.yarmexOriginalTitle = document.title;
        document.title = language === "ar" ? originalTitle : translatePageTitle(originalTitle, pageTitleMap);

        // Add language classes.

        if (document.body) {
            document.body.classList.toggle("language-ar", language === "ar");

            document.body.classList.toggle("language-en", language === "en");
        }

        // Translate normal text.

        document.querySelectorAll("[data-i18n]").forEach((element) => {
            translateElement(element, dictionary);
        });

        translatePageText(language);

        // Translate placeholders.

        document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
            const key = element.getAttribute("data-i18n-placeholder");

            if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
                element.placeholder = dictionary[key];
            }
        });

        // Translate accessibility labels.

        document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
            const key = element.getAttribute("data-i18n-aria");

            if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
                element.setAttribute("aria-label", dictionary[key]);
            }
        });

        // Translate title attributes.

        document.querySelectorAll("[data-i18n-title]").forEach((element) => {
            const key = element.getAttribute("data-i18n-title");

            if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
                element.setAttribute("title", dictionary[key]);
            }
        });

        // Update language buttons.

        document.querySelectorAll("[data-language]").forEach((button) => {
            const active = button.dataset.language === language;

            button.setAttribute("aria-pressed", String(active));

            button.classList.toggle("language-active", active);
        });

        // Notify other scripts that language has changed.

        document.dispatchEvent(
            new CustomEvent("yarmex-language-changed", {
                detail: {
                    language: language,
                },
            }),
        );
    }

    /* =================================================
           6. CHANGE LANGUAGE
        ================================================= */

    function setYarmexLanguage(language) {
        if (!TRANSLATIONS[language]) {
            console.error("YARMEX: Unsupported language:", language);

            return;
        }

        try {
            localStorage.setItem(LANGUAGE_KEY, language);
        } catch (error) {
            console.warn("YARMEX: Could not save language preference.", error);
        }

        applyYarmexLanguage(language);
    }

    /* =================================================
           7. LANGUAGE BUTTON EVENTS
        ================================================= */

    document.addEventListener("click", function(event) {
        const button = event.target.closest("[data-language]");

        if (!button) return;

        const language = button.dataset.language;

        setYarmexLanguage(language);
    });

    /* =================================================
           8. SUPPORT DYNAMICALLY ADDED ELEMENTS
        ================================================= */

    const observer = new MutationObserver(function(mutations) {
        const language = getYarmexLanguage();

        const dictionary = TRANSLATIONS[language];

        mutations.forEach((mutation) => {
            mutation.addedNodes.forEach((node) => {
                if (node.nodeType !== Node.ELEMENT_NODE) {
                    return;
                }

                if (node.matches("[data-i18n]")) {
                    translateElement(node, dictionary);
                }

                node.querySelectorAll("[data-i18n]").forEach((element) => {
                    translateElement(element, dictionary);
                });

                // Dynamic placeholders.

                if (node.matches("[data-i18n-placeholder]")) {
                    const key = node.getAttribute("data-i18n-placeholder");

                    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
                        node.placeholder = dictionary[key];
                    }
                }

                node.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
                    const key = element.getAttribute("data-i18n-placeholder");

                    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
                        element.placeholder = dictionary[key];
                    }
                });
            });
        });
        translatePageText(language);
    });

    /* =================================================
           9. INITIALIZE
        ================================================= */

    function initializeYarmexLanguage() {
        applyYarmexLanguage(getYarmexLanguage());

        if (document.body) {
            observer.observe(document.body, {
                childList: true,

                subtree: true,
            });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeYarmexLanguage, {
            once: true,
        });
    } else {
        initializeYarmexLanguage();
    }

    /* =================================================
           10. PUBLIC API
        ================================================= */

    window.YARMEX = window.YARMEX || {};

    window.YARMEX.translations = TRANSLATIONS;

    window.YARMEX.getLanguage = getYarmexLanguage;

    window.YARMEX.setLanguage = setYarmexLanguage;

    window.YARMEX.applyLanguage = applyYarmexLanguage;

    // Global compatibility functions.

    window.getYarmexLanguage = getYarmexLanguage;

    window.setYarmexLanguage = setYarmexLanguage;

    window.applyYarmexLanguage = applyYarmexLanguage;
})();