/* YARMEX — يعرض اسم الطالب وحروفه الأولى في ترويسة الصفحات
   من البيانات المحفوظة عند التسجيل (yarmex_student_profile).
   عند ربط Laravel يمكن استبدال المصدر بـ window.YARMEX_STATE.student. */
(function () {
    "use strict";

    function readProfile() {
        var external = window.YARMEX_STATE && window.YARMEX_STATE.student;
        if (external && typeof external === "object") return external;
        try {
            var parsed = JSON.parse(window.localStorage.getItem("yarmex_student_profile"));
            return parsed && typeof parsed === "object" ? parsed : null;
        } catch (error) {
            return null;
        }
    }

    function getInitials(name) {
        var parts = String(name || "").trim().split(/\s+/).filter(Boolean);
        if (parts.length === 0) return "";
        if (parts.length === 1) return parts[0].charAt(0);
        return parts[0].charAt(0) + parts[parts.length - 1].charAt(0);
    }

    function applyProfile() {
        var profile = readProfile();
        if (!profile || !profile.name) return;

        var initialsEl = document.querySelector("header span.w-7.h-7.rounded-full");
        var nameEl = initialsEl ? initialsEl.nextElementSibling : null;

        var initials = getInitials(profile.name);
        window.YARMEX_STUDENT = { name: profile.name, initials: initials };

        if (initialsEl) initialsEl.textContent = initials;
        if (nameEl) nameEl.textContent = profile.name;
        Array.prototype.forEach.call(document.querySelectorAll("[data-student-initials]"), function (el) {
            el.textContent = initials;
        });
    }

    (function exposeEarly() {
        var profile = readProfile();
        if (profile && profile.name) {
            window.YARMEX_STUDENT = { name: profile.name, initials: getInitials(profile.name) };
        }
    })();

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", applyProfile);
    } else {
        applyProfile();
    }
})();
