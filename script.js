// ── LOADER OUT MECHANIC ────────────────────────────────
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    if (loader) loader.classList.add('out');
  }, 3000); // انميشن خروج شاشة التحميل بعد ثانية ونصف تقريباً
});

// ── NAVIGATION BACKGROUND STICKY TRANSITION ─────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.classList.add('stuck');
  } else {
    nav.classList.remove('stuck');
  }
}, { passive: true });

// ── HAMBURGER & MOBILE MENU CONTROL ───────────────────
function toggleMobile() {
  const menu = document.getElementById('mobileMenu');
  const burger = document.getElementById('burger');
  menu.classList.toggle('open');
  burger.classList.toggle('active');
}

function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('burger').classList.remove('active');
}

// ── SCROLL REVEAL OBSERVER ENGINE ─────────────────────
const srEls = document.querySelectorAll('.sr');
const srObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
    }
  });
}, { threshold: 0.12 });
srEls.forEach(el => srObs.observe(el));

// ── SKILL BAR DATA ANIMATION FILLER ───────────────────
const barEls = document.querySelectorAll('.skill-bar-val');
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.w + '%';
      barObs.unobserve(e.target); // تشغيل الأنيميشن لمرة واحدة فقط عند الرؤية
    }
  });
}, { threshold: 0.3 });
barEls.forEach(el => barObs.observe(el));

// ── CONTACT FORM ACTION INTERACTION ────────────────────
function sendMsg(btn) {
  const orig = btn.textContent;
  btn.textContent = 'Sending…'; 
  btn.disabled = true;
  
  setTimeout(() => {
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'rgba(0,229,255,0.2)';
    btn.style.color = 'var(--accent)';
    
    setTimeout(() => {
      btn.textContent = orig; 
      btn.disabled = false;
      btn.style.background = ''; 
      btn.style.color = '';
    }, 3000);
  }, 1500);
}

// ── NUMERICAL STAT COUNTER ANIMATION ───────────────────
function animCount(el, target, suffix) {
  let cur = 0; 
  const step = target / 55; // سرعة عمل العداد المتزايد
  const t = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = Math.floor(cur) + suffix;
    if (cur >= target) clearInterval(t);
  }, 25);
}

// تشغيل العداد تلقائياً بعد خروج شاشة اللودر الأساسية
setTimeout(() => {
  document.querySelectorAll('.stat-num').forEach(el => {
    const txt = el.textContent;
    const num = parseInt(txt);
    const suf = txt.includes('%') ? '%' : '+';
    animCount(el, num, suf);
  });
}, 2000);
function sendMsg() {
    // 1. الإمساك بعناصر الإدخال من خلال الـ ID
    const nameInput = document.getElementById('txtName');
    const emailInput = document.getElementById('txtEmail');
    const msgInput = document.getElementById('txtMessage');

    // 2. جلب القيم المقروءة
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = msgInput.value.trim();

    // 3. التحقق المبدئي في الـ Frontend
    if (!name || !email || !message) {
        alert("برجاء ملء جميع الخانات قبل الإرسال.");
        return;
    }

    // 4. إرسال البيانات إلى ملف الـ PHP باستخدام Fetch API
    fetch('send_message.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: name, email: email, message: message })
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === "success") {
            alert(data.message); // هيعرض رسالة النجاح
            // تفريغ الخانات بعد نجاح الإرسال
            nameInput.value = '';
            emailInput.value = '';
            msgInput.value = '';
        } else {
            alert("خطأ: " + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("حدث خطأ في الاتصال بالسيرفر.");
    });
}