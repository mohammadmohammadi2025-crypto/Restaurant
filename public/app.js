document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const emailInput = form.querySelector('input[type="email"]');
  const passwordInput = form.querySelector("#password");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // جلوگیری از ارسال پیش‌فرض فرم

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (email === "" || password === "") {
      alert("لطفاً همه فیلدها را پر کنید.");
      return;
    }

    // بررسی ساده صحت ایمیل
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
      alert("لطفاً یک ایمیل معتبر وارد کنید.");
      return;
    }

    // اینجا می‌تونی به‌جای alert، ارسال به سرور یا هر کاری انجام بدی
    alert("ورود با موفقیت انجام شد!");

    // می‌تونی اینجا ریدایرکت هم انجام بدی اگه لازم بود:
    // window.location.href = "index.html";
  });
});
