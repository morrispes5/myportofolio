/* ============================================
   RIZKI PORTFOLIO — MASTER SCRIPT
   v2.0 — Enhanced Interactive Features
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // 1. LOADING SCREEN
  // ============================================
  const loadingScreen = document.getElementById('loading-screen');
  if (loadingScreen) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loadingScreen.classList.add('hidden');
      }, 600);
    });
    // Fallback: hide after 2.5s max
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
    }, 2500);
  }

  // ============================================
  // 1.1. MOBILE MENU TOGGLE
  // ============================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuDropdown = document.getElementById('mobile-menu-dropdown');
  if (mobileMenuBtn && mobileMenuDropdown) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuDropdown.classList.toggle('hidden');
    });
  }


  // ============================================
  // 2. DYNAMIC TIME-BASED GREETING
  // ============================================
  const greetingEl = document.getElementById('dynamic-greeting');
  if (greetingEl) {
    const hour = new Date().getHours();
    let greeting, emoji;
    if (hour >= 5 && hour < 12) {
      greeting = 'Selamat Pagi';
      emoji = '☀️';
    } else if (hour >= 12 && hour < 15) {
      greeting = 'Selamat Siang';
      emoji = '🌤️';
    } else if (hour >= 15 && hour < 18) {
      greeting = 'Selamat Sore';
      emoji = '🌅';
    } else {
      greeting = 'Selamat Malam';
      emoji = '🌙';
    }
    greetingEl.textContent = `${emoji} ${greeting}! Welcome to my portfolio.`;
  }

  // ============================================
  // 3. SCROLL REVEAL (IntersectionObserver)
  // ============================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // ============================================
  // 4. ANIMATED SKILL BARS
  // ============================================
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  if (skillBars.length > 0) {
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const targetWidth = bar.getAttribute('data-width');
          bar.style.width = targetWidth;
          bar.classList.add('animated');
          skillObserver.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });

    skillBars.forEach(bar => skillObserver.observe(bar));
  }

  // ============================================
  // 5. 3D TILT CARD EFFECT
  // ============================================
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
    });
  });

  // ============================================
  // 6. FLOATING PARTICLES
  // ============================================
  const particlesCanvas = document.getElementById('particles-canvas');
  if (particlesCanvas) {
    const pCtx = particlesCanvas.getContext('2d');
    let particles = [];
    const PARTICLE_COUNT = 35;

    function resizeParticles() {
      particlesCanvas.width = window.innerWidth;
      particlesCanvas.height = window.innerHeight;
    }
    resizeParticles();
    window.addEventListener('resize', resizeParticles);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * particlesCanvas.width;
        this.y = Math.random() * particlesCanvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > particlesCanvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > particlesCanvas.height) this.speedY *= -1;
      }
      draw() {
        pCtx.beginPath();
        pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        pCtx.fillStyle = `rgba(245, 176, 65, ${this.opacity})`;
        pCtx.fill();
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle());
    }

    function drawLines() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            pCtx.beginPath();
            pCtx.moveTo(particles[i].x, particles[i].y);
            pCtx.lineTo(particles[j].x, particles[j].y);
            pCtx.strokeStyle = `rgba(245, 176, 65, ${0.06 * (1 - dist / 150)})`;
            pCtx.lineWidth = 0.5;
            pCtx.stroke();
          }
        }
      }
    }

    function animateParticles() {
      pCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      drawLines();
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  // ============================================
  // 7. BACK TO TOP BUTTON
  // ============================================
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================
  // 8. SECURE CONTACT FORM HANDLER
  // ============================================
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const messageInput = document.getElementById('form-message');

      function sanitizeInput(str) {
        if (!str) return '';
        return str
          .trim()
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#x27;')
          .replace(/\//g, '&#x2F;');
      }

      const sanitizedName = sanitizeInput(nameInput.value);
      const sanitizedEmail = sanitizeInput(emailInput.value);
      const sanitizedMessage = sanitizeInput(messageInput.value);

      if (!sanitizedName || !sanitizedEmail || !sanitizedMessage) {
        showFeedback('Semua field wajib diisi dengan benar.', 'error');
        return;
      }

      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(sanitizedEmail)) {
        showFeedback('Alamat email tidak valid.', 'error');
        return;
      }

      showFeedback('Mengirim pesan secara aman...', 'success');
      
      setTimeout(() => {
        formFeedback.textContent = ''; 
        const successMsg = document.createElement('div');
        successMsg.textContent = `Terima kasih, ${sanitizedName}! Pesan Anda telah terkirim. Kami akan menghubungi Anda di ${sanitizedEmail}.`;
        formFeedback.appendChild(successMsg);
        formFeedback.className = 'p-3 rounded-xl text-center text-xs font-semibold success animate-fade-in block';
        contactForm.reset();
      }, 1200);
    });
  }

  function showFeedback(message, type) {
    if (!formFeedback) return;
    formFeedback.textContent = message;
    formFeedback.classList.remove('hidden');
    formFeedback.className = `p-3 rounded-xl text-center text-xs font-semibold ${type} animate-fade-in block`;
  }

  // ============================================
  // 9. INTERACTIVE TERMINAL (RizkiOS v2.0)
  // ============================================
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');
  const shortcuts = document.querySelectorAll('.term-shortcut');
  const matrixCanvas = document.getElementById('matrix-canvas');

  const commands = {
    help: `Perintah tersedia:
  profile   - Ringkasan profil Rizki
  skills    - Grafik keahlian ASCII
  contact   - Info kontak resmi
  education - Riwayat pendidikan
  hobbies   - Minat & hobi
  neofetch  - System info ala Linux
  date      - Tanggal & waktu sekarang
  ls        - Daftar halaman portfolio
  matrix    - Aktifkan screensaver Matrix
  clear     - Bersihkan layar`,

    profile: `╔═══════════════════════════════════════════╗
║  MOCHAMMAD RIZKI ANUGRAH                ║
║  Junior IT | UI/UX | Web & Android Dev  ║
╠═══════════════════════════════════════════╣
║  Lahir    : 2005                        ║
║  Lokasi   : Pamulang, Tangerang Selatan ║
║  Kampus   : Universitas Budi Luhur      ║
║  Jurusan  : S1 Teknik Informatika       ║
║  Status   : Open to Projects ✔          ║
╚═══════════════════════════════════════════╝`,

    skills: `╔══════════════════════════════════════╗
║         TECH STACK & SKILLS          ║
╠══════════════════════════════════════╣
║ [FRONTEND]                           ║
║  ├─ HTML5, CSS3, JavaScript          ║
║  └─ Tailwind CSS                     ║
║                                      ║
║ [BACKEND]                            ║
║  └─ Node.js, PHP                     ║
║                                      ║
║ [DATABASE & ORM]                     ║
║  ├─ MySQL (Database)                 ║
║  └─ Prisma (ORM)                     ║
║                                      ║
║ [MOBILE DEVELOPMENT]                 ║
║  ├─ Java, Kotlin, Android            ║
║  └─ Android XML Layout               ║
║                                      ║
║ [TOOLS & DESIGN]                     ║
║  ├─ Git, GitHub, Figma               ║
║  └─ google stich                     ║
║                                      ║
║ [IT INFRASTRUCTURE]                  ║
║  ├─ IT Support, Computer Networking  ║
║  └─ Router Config, Troubleshooting   ║
╚══════════════════════════════════════╝`,

    contact: `╔═══════════════════════════════════════════╗
║  KONTAK RESMI                           ║
╠═══════════════════════════════════════════╣
║  ✉ morrizzzrizky@gmail.com              ║
║  📞 08777 - 228 - 3010                  ║
║  📍 Pamulang, Tangerang Selatan         ║
║  🔗 github.com/morrispes5               ║
║  📸 instagram.com/kenzy_play            ║
╚═══════════════════════════════════════════╝`,

    education: `RIWAYAT PENDIDIKAN:
─────────────────────────────────────
 🎓 Universitas Budi Luhur (2024-Now)
    └─ S1 Teknik Informatika
 🏫 SMK Bakti Idata (2021-2024)
    └─ Teknik Komputer & Jaringan
─────────────────────────────────────`,

    hobbies: `MINAT & HOBI:
─────────────────────
 💻 Membuat Program
 🎵 Mendengarkan Musik
 📚 Membaca Buku
─────────────────────
"Code is poetry." ✨`,

    neofetch: `        .--.          rizki@portfolio
       |o_o |         ─────────────────────
       |:_/ |         OS: RizkiOS v2.0
      //   \\ \\        Host: Portfolio Site
     (|     | )       Kernel: Vanilla JS
    /'|_   _/'\\_      Shell: rizki-shell
    \\___)=(___/       Stack: Tailwind CSS
                      Uptime: since 2005
                      Lang: ID / EN`,

    ls: `📁 Daftar halaman portfolio:
──────────────────────────
 → index.html     (Home)
 → resume.html    (Resume)
 → projects.html  (Projects)
 → about.html     (About Me)
 → contact.html   (Contact)
──────────────────────────`,
  };

  if (terminalInput) {
    const terminalBody = document.getElementById('terminal-body');
    terminalBody.addEventListener('click', () => {
      terminalInput.focus();
    });

    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = terminalInput.value.trim().toLowerCase();
        terminalInput.value = '';
        executeCommand(cmd);
      }
    });

    shortcuts.forEach(btn => {
      btn.addEventListener('click', () => {
        const cmd = btn.getAttribute('data-cmd');
        executeCommand(cmd);
      });
    });
  }

  let typingTimer;
  function typeWriterEffect(text, element, speed = 5) {
    clearTimeout(typingTimer);
    let i = 0;
    element.textContent = '';
    
    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        typingTimer = setTimeout(type, speed);
        // Auto-scroll terminal
        const terminalBody = document.getElementById('terminal-body');
        if (terminalBody) terminalBody.scrollTop = terminalBody.scrollHeight;
      }
    }
    type();
  }

  function executeCommand(cmd) {
    if (!terminalOutput) return;

    if (cmd !== 'matrix') {
      stopMatrixRain();
    }

    if (cmd === 'clear') {
      terminalOutput.textContent = '';
      return;
    }

    if (cmd === 'matrix') {
      toggleMatrixRain();
      return;
    }

    if (cmd === 'date') {
      const now = new Date();
      const formatted = now.toLocaleString('id-ID', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
      typeWriterEffect(`📅 ${formatted}`, terminalOutput);
      return;
    }

    if (commands.hasOwnProperty(cmd)) {
      typeWriterEffect(commands[cmd], terminalOutput);
    } else if (cmd === '') {
      terminalOutput.textContent = 'rizki-os: input kosong. Ketik "help" untuk bantuan.';
    } else {
      terminalOutput.textContent = `rizki-os: perintah "${cmd}" tidak ditemukan. Ketik "help".`;
    }
  }

  // ============================================
  // 10. MATRIX DIGITAL RAIN SCREENSAVER
  // ============================================
  let matrixInterval = null;
  let canvasContext = null;
  let drops = [];
  const fontSize = 11;
  const matrixChars = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%+*リスキ";

  function toggleMatrixRain() {
    if (matrixInterval) {
      stopMatrixRain();
      terminalOutput.textContent = 'Matrix screensaver OFF. Ketik "help" untuk kembali.';
    } else {
      startMatrixRain();
      terminalOutput.textContent = '> Matrix screensaver activated. Run any other command to stop.';
    }
  }

  function startMatrixRain() {
    if (!matrixCanvas) return;
    matrixCanvas.style.opacity = '1';
    matrixCanvas.style.pointerEvents = 'auto';

    canvasContext = matrixCanvas.getContext('2d');
    const rect = matrixCanvas.parentElement.getBoundingClientRect();
    matrixCanvas.width = rect.width;
    matrixCanvas.height = rect.height;

    const columns = Math.floor(matrixCanvas.width / fontSize);
    drops = Array(columns).fill(1);
    matrixInterval = setInterval(drawMatrixRain, 35);
  }

  function drawMatrixRain() {
    if (!canvasContext || !matrixCanvas) return;
    canvasContext.fillStyle = 'rgba(0, 0, 0, 0.08)';
    canvasContext.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

    canvasContext.fillStyle = '#2ECC71';
    canvasContext.font = `bold ${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
      canvasContext.fillText(char, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  function stopMatrixRain() {
    if (matrixInterval) {
      clearInterval(matrixInterval);
      matrixInterval = null;
    }
    if (matrixCanvas) {
      matrixCanvas.style.opacity = '0';
      matrixCanvas.style.pointerEvents = 'none';
      canvasContext = null;
    }
  }

});
