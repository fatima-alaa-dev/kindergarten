// ===== 1) القائمة المنسدلة للجوال =====
const menuBtn = document.getElementById("menu-btn"); // نجيب الزر من الصفحة
const mainNav = document.getElementById("main-nav"); // نجيب القائمة

// لما يندس الزر ننفذ الدالة
menuBtn.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open");   // نضيف أو نشيل كلاس open
  menuBtn.setAttribute("aria-expanded", isOpen);     // نخبر قارئ الشاشة بالحالة
});

// ===== 2) التحقق من نموذج اتصل بنا =====
const form = document.getElementById("contact-form"); // موجود بصفحة contact فقط

if (form) { // إذا الصفحة ما بيها نموذج، لا تنفذ شي

  // دالة تعرض رسالة خطأ تحت الحقل
  function showError(fieldId, text) {
    document.getElementById(fieldId + "-error").textContent = text;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // نمنع إرسال الصفحة حتى نتحقق أول

    // نقرأ القيم ونشيل المسافات الزايدة بـ trim()
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();
    let valid = true; // نفترض إن كل شي صحيح

    // نمسح الأخطاء القديمة
    ["name", "email", "subject", "message"].forEach(function (id) {
      showError(id, "");
    });
    document.getElementById("form-status").textContent = "";

    if (name.length < 3) {
      showError("name", "اكتب اسمك (3 أحرف على الأقل).");
      valid = false;
    }

    // تعبير منتظم بسيط: شي@شي.شي
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showError("email", "اكتب بريد إلكتروني صحيح مثل name@mail.com");
      valid = false;
    }

    if (subject.length < 3) {
      showError("subject", "اكتب موضوع الرسالة.");
      valid = false;
    }

    if (message.length < 10) {
      showError("message", "الرسالة قصيرة، اكتب 10 أحرف على الأقل.");
      valid = false;
    }

    // إذا كلشي صح نعرض رسالة نجاح ونفرغ النموذج
    if (valid) {
      document.getElementById("form-status").textContent = "تم إرسال رسالتك، شكراً لك.";
      form.reset();
    }
  });
}
