// ✅ تفعيل وإغلاق السايدبار عند الضغط على الشرطات
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('active');
}

// ✅ تغيير النص عند المرور على الأيقونات بالماوس (اختياري فقط)
document.querySelectorAll('.icon').forEach(icon => {
  icon.addEventListener('mouseenter', () => {
    const text = icon.getAttribute('data-text');
    document.getElementById('main-instruction').textContent = 'يتم اختيار: ' + text;
    speakText(text);
  });

  icon.addEventListener('mouseleave', () => {
    document.getElementById('main-instruction').textContent = 'انظر إلى ما تريد قوله';
  });
});

// ✅ دالة تحويل النص إلى صوت
function speakText(text) {
  const synth = window.speechSynthesis;
  if (synth.speaking) return;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ar-SA';
  synth.speak(utterance);
}

// ✅ عند تحميل الصفحة
window.onload = function () {
  const gazeArrow = document.getElementById("gazeArrow");
  let lastSpoken = '';
  let lastTime = 0;

  // ✅ إعداد WebGazer
  webgazer
    .setGazeListener((data, elapsedTime) => {
      if (data == null) return;

      const x = data.x;
      const y = data.y;

      // ✅ تحريك السهم حسب النظرة
      gazeArrow.style.left = `${x}px`;
      gazeArrow.style.top = `${y}px`;

      // ✅ التحقق من النظر إلى أيقونة
      checkIcons(x, y);
    })
    .setRegression('ridge')
    .saveDataAcrossSessions(true)
    .showPredictionPoints(false)
    .begin();

  // ✅ ضبط إعدادات الكاميرا
  webgazer.setVideoViewerSize(420, 250);   // ← حجم الفيديو مساوي لمربع الكاميرا
  webgazer.params.showVideo = true;        // ← فعل عرض الفيديو
  webgazer.showVideo(true);                // ← عرض الكاميرا فعليًا
  webgazer.showFaceOverlay(false);         // ← إخفاء الفريم على الوجه
  webgazer.showFaceFeedbackBox(false);     // ← إخفاء المربعات

  // ✅ نقل الكاميرا داخل المربع الأوسط
  const videoContainer = document.getElementById("videoContainer");
  const webgazerVideoFeed = document.getElementById("webgazerVideoFeed");

  if (webgazerVideoFeed && videoContainer) {
    webgazerVideoFeed.style.position = "absolute";
    webgazerVideoFeed.style.top = "0";
    webgazerVideoFeed.style.left = "0";
    webgazerVideoFeed.style.width = "100%";
    webgazerVideoFeed.style.height = "100%";
    webgazerVideoFeed.style.zIndex = "1";
    webgazerVideoFeed.style.borderRadius = "15px";
    videoContainer.appendChild(webgazerVideoFeed);
  }

  // ✅ التحقق من موقع النظر وتفعيل الأيقونة
  function checkIcons(x, y) {
    const now = Date.now();

    document.querySelectorAll('.icon').forEach(icon => {
      const rect = icon.getBoundingClientRect();

      if (
        x >= rect.left && x <= rect.right &&
        y >= rect.top && y <= rect.bottom
      ) {
        icon.classList.add('active'); // ← يضيف تظليل

        const text = icon.dataset.text;
        if (text !== lastSpoken || now - lastTime > 3000) {
          speakText(text);
          lastSpoken = text;
          lastTime = now;
        }
      } else {
        icon.classList.remove('active'); // ← يشيل التظليل
      }
    });
  }
};



// ✅ فتح/إغلاق السايدبار بالشرطات
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('active');
}

// ✅ إغلاق السايدبار عند الضغط خارجها
document.addEventListener('click', function(event) {
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.querySelector('.menu-toggle');

  // إذا القائمة مفتوحة والضغط خارجها وخارج زر الشرطات → تتقفل
  if (
    sidebar.classList.contains('active') &&
    !sidebar.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    sidebar.classList.remove('active');
  }
});

