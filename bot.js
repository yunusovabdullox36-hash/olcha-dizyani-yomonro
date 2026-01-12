document.addEventListener("DOMContentLoaded", () => {







    const modal = document.getElementById("authModal");
    const openAuth = document.getElementById("openAuth");
    const closeAuth = document.getElementById("closeAuth");

    const authWrapper = document.querySelector(".auth-wrapper");
    const registerTrigger = document.querySelector(".register-trigger");
    const loginTrigger = document.querySelector(".login-trigger");

    if (openAuth && modal) {
        openAuth.addEventListener("click", e => {
            e.preventDefault();
            modal.classList.add("active");
        });
    }

    if (closeAuth && modal) {
        closeAuth.addEventListener("click", () => {
            modal.classList.remove("active");
        });

        modal.addEventListener("click", e => {
            if (e.target === modal) modal.classList.remove("active");
        });
    }

    if (registerTrigger && authWrapper) {
        registerTrigger.addEventListener("click", e => {
            e.preventDefault();
            authWrapper.classList.add("toggled");
        });
    }

    if (loginTrigger && authWrapper) {
        loginTrigger.addEventListener("click", e => {
            e.preventDefault();
            authWrapper.classList.remove("toggled");
        });
    }














    const registerBtn = document.querySelector(".signup .submit-button");

    if (registerBtn) {
        registerBtn.addEventListener("click", async () => {
            const isimEl = document.querySelector(".reguser");
            const familyaEl = document.querySelector(".regusername");
            const nomerEl = document.querySelector(".regnumber");
            const isim = isimEl ? isimEl.value.trim() : "";
            const familya = familyaEl ? familyaEl.value.trim() : "";
            const nomer = nomerEl ? nomerEl.value.trim() : "";

            if (!isim || !familya || !nomer) {
                alert("Hammasini toldir");
                return;
            }

            try {
                await fetch("http://localhost:3001/users", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ isim, familya, nomer })
                });

                alert("Royxatdan otdingiz");
                const signupForm = document.querySelector(".signup form");
                if (signupForm) signupForm.reset();

            } catch (err) {
                alert("Xatolik");
            }
        });
    }
















    const phoneInput = document.querySelector(".signin .field-wrapper input");
    const sendBtn = document.querySelector(".signin button:nth-of-type(1)");
    const codeWrapper = document.querySelector(".signin .field-wrapper:nth-of-type(2)");
    const codeInput = codeWrapper ? codeWrapper.querySelector("input") : null;
    const loginBtn = document.querySelector(".signin button:nth-of-type(2)");



    const BOT_TOKEN = "7899631422:AAEbc1ecXyVi_ShiARZgYdN0qPj1gFmbLIg";
    const CHAT_ID = "7254093696";




    let secretCode = null;



    if (sendBtn) {
        sendBtn.addEventListener("click", async () => {
            const phone = phoneInput ? phoneInput.value.trim() : "";

            if (!phone) {
                alert("Nomer yoz");
                return;
            }

            try {
                const res = await fetch("http://localhost:3001/");
                const users = await res.json();

                const user = users.find(u => u.nomer === phone);

                if (!user) {
                    alert("Registratsiya qilinmagan");
                    return;
                }

                secretCode = Math.floor(100000 + Math.random() * 900000);

                await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        chat_id: CHAT_ID,
                        text: `Login kodi: ${secretCode}`
                    })
                });

                alert("Kod Telegramga yuborildi");
                if (codeWrapper) codeWrapper.classList.remove("hidden");

            } catch (err) {
                alert("Telegram xatosi");
            }
        });
    }

    if (loginBtn) {
        loginBtn.addEventListener("click", () => {
            const code = codeInput ? codeInput.value.trim() : "";

            if (!secretCode) {
                alert("Avval kod oling");
                return;
            }

            if (code === String(secretCode)) {
                alert("Muvaffaqiyatli kirdingiz");

                secretCode = null;
                if (phoneInput) phoneInput.value = "";
                if (codeInput) codeInput.value = "";
                if (codeWrapper) codeWrapper.classList.add("hidden");
                if (modal) modal.classList.remove("active");

            } else {
                alert("Kod notogri");
            }
        });
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const nav = document.getElementById("mainNav");
  let lastScrollTop = 0;

  window.addEventListener("scroll", () => {
    let scrollTop = window.scrollY;

    if (scrollTop > 50) {
            if (nav) nav.classList.add("fixed");
    } else {
            if (nav) nav.classList.remove("fixed");
    }

    lastScrollTop = scrollTop;
  });
});
