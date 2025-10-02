// ambil tombol
const scrollTopBtn = document.getElementById("scrollTopBtn");

// tampilkan tombol saat scroll ke bawah > 300px
window.addEventListener("scroll", () => {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
});

// klik tombol -> scroll ke atas
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

(function() {
  const wrapper = document.getElementById('bubbleWrap');
  if (!wrapper) return;

  const bubbleColors = [
    'rgba(255,255,255,0.95)',
    'rgba(255,250,230,0.9)',
    'rgba(255,240,245,0.85)'
  ];

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function createBubble(relX, relY) {
    const bubble = document.createElement('span');
    bubble.className = 'bubble';
    const size = Math.floor(rand(8, 28));
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${relX - size/2}px`;
    bubble.style.top = `${relY - size/2}px`;
    const color = bubbleColors[Math.floor(rand(0, bubbleColors.length))];
    bubble.style.background = `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), ${color})`;
    const duration = Math.floor(rand(1200, 2000));
    bubble.style.animation = `bubbleRise ${duration}ms cubic-bezier(.2,.9,.3,1) forwards`;
    wrapper.appendChild(bubble);

    // hapus saat animasi selesai (aman)
    bubble.addEventListener('animationend', () => {
      if (bubble.parentElement) bubble.remove();
    });
    // fallback hapus jika masih ada
    setTimeout(() => {
      if (bubble.parentElement) bubble.remove();
    }, duration + 300);
  }

  // throttle sederhana supaya tidak overload
  let lastSpawn = 0;
  const spawnInterval = 60; // ms

  wrapper.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSpawn < spawnInterval) return;
    lastSpawn = now;

    const rect = wrapper.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    const count = Math.floor(rand(1, 3)); // 1-2 bubble per event
    for (let i = 0; i < count; i++) {
      createBubble(relX + rand(-12, 12), relY + rand(-10, 10));
    }
  });

  // sedikit gelembung saat mouse masuk
  wrapper.addEventListener('mouseenter', () => {
    const rect = wrapper.getBoundingClientRect();
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        createBubble(rand(20, rect.width - 20), rand(20, rect.height - 20));
      }, i * 80);
    }
  });
})();
