document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("js-ready");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");
  const hero = document.querySelector("[data-hero]");

  // Tautan lama (#work, #about, ...) tetap mendarat di section yang benar.
  const legacy = { work: "karya", services: "keahlian", skills: "keahlian", stack: "keahlian", about: "jejak", experience: "jejak", contact: "kontak" };
  const openTarget = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (legacy[id]) { location.replace(`#${legacy[id]}`); return; }
    const target = id && document.getElementById(id);
    if (target && target.tagName === "DETAILS") target.open = true;
  };
  window.addEventListener("hashchange", openTarget);
  openTarget();

  const closeMenu = () => {
    nav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  };
  menuToggle?.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

  // Judul dipecah per kata supaya bisa muncul satu per satu.
  const splitWords = (heading) => {
    let index = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.ELEMENT_NODE) { walk(child); return; }
        if (child.nodeType !== Node.TEXT_NODE || !child.textContent.trim()) return;
        const fragment = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { fragment.append(" "); return; }
          const outer = document.createElement("span");
          const inner = document.createElement("span");
          outer.className = "w";
          inner.style.setProperty("--i", index);
          inner.textContent = part;
          index += 1;
          outer.append(inner);
          fragment.append(outer);
        });
        child.replaceWith(fragment);
      });
    };
    heading.setAttribute("aria-label", heading.textContent.replace(/\s+/g, " ").trim());
    walk(heading);
    heading.classList.add("is-split");
  };
  if (!reducedMotion) {
    document.querySelectorAll(".hero h1, .section-title").forEach(splitWords);
    document.querySelectorAll(".log li").forEach((item, n) => item.style.setProperty("--n", n));
  }
  // Dua frame: beri browser waktu memakai keadaan awal sebelum animasi masuk dimulai.
  window.requestAnimationFrame(() => window.requestAnimationFrame(() => hero?.classList.add("is-in")));
  window.setTimeout(() => hero?.classList.add("is-in"), 400);

  // Reveal saat masuk layar.
  const revealItems = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-revealed"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  // Rail stack: isi digandakan lewat skrip (bukan di HTML) supaya bisa berputar tanpa putus.
  const rails = document.querySelector("[data-rails]");
  if (rails && !reducedMotion) {
    rails.querySelectorAll(".rail-track").forEach((track) => {
      [...track.children].forEach((item) => {
        const copy = item.cloneNode(true);
        copy.setAttribute("aria-hidden", "true");
        track.append(copy);
      });
    });
    rails.classList.add("is-marquee");
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => rails.classList.toggle("is-paused", !entry.isIntersecting)).observe(rails);
    }
  }

  // Hujan kode ala terminal: kolom huruf/angka jatuh dengan kepala terang dan ekor memudar.
  // Dua lapis canvas (belakang buram, depan tajam) supaya terasa dalam. Warna diatur di RAIN_RGB.
  const codeLayer = document.querySelector("[data-code]");
  if (codeLayer) {
    const RAIN_RGB = "255,122,51"; // ganti ke "63,191,143" untuk hijau ala Matrix
    const glyphs = "01010101ABCDEF23456789<>/{}$#=+*;";
    const pick = () => glyphs[(Math.random() * glyphs.length) | 0];
    const rand = (min, max) => min + Math.random() * (max - min);
    let layers = [];
    let rafId = 0;
    let last = 0;

    const build = () => {
      layers.forEach((layer) => layer.canvas.remove());
      const small = window.innerWidth < 700;
      const dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5);
      const width = window.innerWidth;
      const height = window.innerHeight;
      const configs = [
        { far: true, size: small ? 12 : 14, fill: 0.92, alpha: 0.6, speed: [5, 10], trail: [12, 24], head: 0.6 },
        { far: false, size: small ? 16 : 19, fill: 0.55, alpha: 1, speed: [9, 17], trail: [14, 28], head: 1 },
      ];
      layers = configs.map((config) => {
        const canvas = document.createElement("canvas");
        canvas.className = "rain-cv" + (config.far ? " is-far" : "");
        canvas.setAttribute("aria-hidden", "true");
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        codeLayer.append(canvas);
        const ctx = canvas.getContext("2d");
        ctx.scale(dpr, dpr);
        ctx.font = `${config.size}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        const step = config.size * 1.15;
        const columns = [];
        for (let x = step / 2; x < width; x += step) {
          if (Math.random() > config.fill) continue;
          const len = Math.round(rand(config.trail[0], config.trail[1]));
          columns.push({ x, y: -rand(0, 40), v: rand(config.speed[0], config.speed[1]), len, chars: Array.from({ length: len }, pick) });
        }
        return { canvas, ctx, config, columns, width, height };
      });
    };

    const advance = (layer, dt) => {
      const { config, columns, height } = layer;
      columns.forEach((col) => {
        const before = Math.floor(col.y);
        col.y += col.v * dt;
        const steps = Math.floor(col.y) - before;
        for (let i = 0; i < steps; i += 1) { col.chars.unshift(pick()); col.chars.length = col.len; }
        if (Math.random() < 0.08) col.chars[(Math.random() * col.len) | 0] = pick();
        if ((col.y - col.len) * config.size > height) {
          col.y = -rand(0, 24);
          col.v = rand(config.speed[0], config.speed[1]);
        }
      });
    };

    const draw = (layer) => {
      const { ctx, config, columns, width, height } = layer;
      ctx.clearRect(0, 0, width, height);
      columns.forEach((col) => {
        const headRow = Math.floor(col.y);
        for (let i = 0; i < col.len; i += 1) {
          const top = (headRow - i) * config.size;
          if (top < -config.size || top > height) continue;
          if (i === 0) {
            ctx.fillStyle = `rgba(255,236,222,${config.head})`;
          } else {
            const fade = 1 - i / col.len;
            ctx.fillStyle = `rgba(${RAIN_RGB},${(fade * fade * config.alpha).toFixed(3)})`;
          }
          ctx.fillText(col.chars[i], col.x, top);
        }
      });
    };

    const frame = (time) => {
      rafId = window.requestAnimationFrame(frame);
      if (time - last < 33) return; // sekitar 30 fps cukup dan hemat baterai
      const dt = Math.min(0.1, (time - last) / 1000);
      last = time;
      layers.forEach((layer) => { advance(layer, dt); draw(layer); });
    };
    const start = () => { if (!rafId && !reducedMotion) { last = performance.now(); rafId = window.requestAnimationFrame(frame); } };
    const stop = () => { window.cancelAnimationFrame(rafId); rafId = 0; };

    build();
    if (reducedMotion) {
      layers.forEach((layer) => { for (let i = 0; i < 90; i += 1) advance(layer, 0.1); draw(layer); });
    } else {
      start();
    }
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    let resizeTimer = 0;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => { build(); if (reducedMotion) layers.forEach((layer) => { for (let i = 0; i < 90; i += 1) advance(layer, 0.1); draw(layer); }); }, 250);
    });
  }

  // Terminal: mengetik saat terlihat. Tanpa JavaScript teks lengkap tetap terbaca.
  const term = document.querySelector("[data-term] .term-body");
  if (term) {
    const full = term.textContent;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      term.innerHTML = full.split("\n").map((line) => line.startsWith("$ ") ? `<span class="p">$</span>${line.slice(1)}` : line).join("\n");
    } else {
      const lines = full.split("\n");
      term.textContent = "";
      const render = (shown) => shown.map((line) => line.startsWith("$ ") ? `<span class="p">$</span>${line.slice(1)}` : line).join("\n") + '<span class="caret"></span>';
      new IntersectionObserver(([entry], observer) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let lineIndex = 0;
        let charIndex = 0;
        const shown = [""];
        const tick = () => {
          const line = lines[lineIndex];
          if (line === undefined) { term.innerHTML = render(shown); return; }
          charIndex += 1;
          shown[lineIndex] = line.slice(0, charIndex);
          term.innerHTML = render(shown);
          if (charIndex >= line.length) {
            lineIndex += 1; charIndex = 0; shown.push("");
            window.setTimeout(tick, line.startsWith("$ ") ? 380 : 220);
          } else {
            window.setTimeout(tick, line.startsWith("$ ") ? 55 : 14);
          }
        };
        tick();
      }, { threshold: 0.5 }).observe(term);
    }
  }

  // Hero interaktif: sorotan mengikuti kursor atau jari, node peta ikut tertarik dan melayang.
  const spot = document.querySelector("[data-spot]");
  const map = document.querySelector("[data-netmap]");
  let pointer = null;
  let mapRunning = false;
  let startMap = () => {};
  if (hero && spot) {
    const track = (event) => {
      const bounds = hero.getBoundingClientRect();
      spot.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
      spot.style.setProperty("--my", `${event.clientY - bounds.top}px`);
      if (!map) return;
      const box = map.getBoundingClientRect();
      pointer = { x: ((event.clientX - box.left) / box.width) * 100, y: ((event.clientY - box.top) / box.height) * 100 };
    };
    hero.addEventListener("pointermove", track);
    hero.addEventListener("pointerdown", track);
    hero.addEventListener("pointerleave", () => { pointer = null; });
  }
  if (map && !reducedMotion) {
    const nodes = [...map.querySelectorAll(".node")];
    const spokes = [...map.querySelectorAll(".spoke")];
    const packets = [...map.querySelectorAll(".pkt")];
    const meshes = [...map.querySelectorAll(".mesh")];
    const base = nodes.map((node) => ({ x: parseFloat(node.style.getPropertyValue("--x")), y: parseFloat(node.style.getPropertyValue("--y")) }));
    const offset = base.map(() => ({ x: 0, y: 0 }));
    let width = map.clientWidth;
    let height = map.clientHeight;
    window.addEventListener("resize", () => { width = map.clientWidth; height = map.clientHeight; });

    const frame = (time) => {
      if (!mapRunning) return;
      base.forEach((point, i) => {
        let targetX = Math.sin(time * 0.0007 + i * 1.7) * 1.4;
        let targetY = Math.cos(time * 0.0006 + i * 2.3) * 1.6;
        if (pointer) {
          const dx = pointer.x - point.x;
          const dy = pointer.y - point.y;
          const distance = Math.hypot(dx, dy) || 1;
          const pull = Math.max(0, 1 - distance / 75) * 8;
          targetX += (dx / distance) * pull;
          targetY += (dy / distance) * pull;
        }
        offset[i].x += (targetX - offset[i].x) * 0.08;
        offset[i].y += (targetY - offset[i].y) * 0.08;
        const x = point.x + offset[i].x;
        const y = point.y + offset[i].y;
        nodes[i].style.transform = `translate(-50%, -8px) translate(${(offset[i].x * width) / 100}px, ${(offset[i].y * height) / 100}px)`;
        spokes[i]?.setAttribute("x2", x.toFixed(2));
        spokes[i]?.setAttribute("y2", y.toFixed(2));
        packets[i]?.style.setProperty("--x", x.toFixed(2));
        packets[i]?.style.setProperty("--y", y.toFixed(2));
      });
      meshes.forEach((mesh) => {
        const a = Number(mesh.dataset.a);
        const b = Number(mesh.dataset.b);
        mesh.setAttribute("x1", (base[a].x + offset[a].x).toFixed(2));
        mesh.setAttribute("y1", (base[a].y + offset[a].y).toFixed(2));
        mesh.setAttribute("x2", (base[b].x + offset[b].x).toFixed(2));
        mesh.setAttribute("y2", (base[b].y + offset[b].y).toFixed(2));
      });
      window.requestAnimationFrame(frame);
    };
    startMap = () => {
      if (mapRunning) return;
      mapRunning = true;
      window.requestAnimationFrame(frame);
    };
  }

  // Semua animasi hero berhenti saat hero tidak terlihat, supaya HP tidak bekerja sia-sia.
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      hero.classList.toggle("is-paused", !entry.isIntersecting);
      if (entry.isIntersecting) startMap(); else mapRunning = false;
    }).observe(hero);
  } else {
    startMap();
  }

  // Rel traceroute: paket bergerak dari hop ke hop mengikuti posisi scroll.
  const hops = [...document.querySelectorAll("[data-hop]")];
  const route = document.querySelector("[data-route]");
  const routeLinks = route ? [...route.querySelectorAll("a")] : [];
  const routePkt = document.querySelector("[data-route-pkt]");
  const routeBar = document.querySelector("[data-route-bar]");
  const navLinks = nav ? [...nav.querySelectorAll("a")] : [];
  const parallax = document.querySelector("[data-parallax]");
  let activeIndex = -1;
  let ticking = false;

  const update = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const viewport = window.innerHeight;
    const max = Math.max(1, document.documentElement.scrollHeight - viewport);
    const overall = Math.min(1, scrollY / max);
    header?.classList.toggle("is-scrolled", scrollY > 12);
    if (routeBar) routeBar.style.transform = `scaleX(${overall})`;
    if (parallax && !reducedMotion) parallax.style.transform = `translate3d(0, ${(-overall * 12).toFixed(2)}vh, 0)`;
    if (!hops.length) return;

    const anchor = viewport * 0.4;
    const tops = hops.map((hop) => hop.getBoundingClientRect().top);
    let index = 0;
    for (let i = 0; i < tops.length; i += 1) if (tops[i] <= anchor) index = i;
    let position = index;
    if (index < tops.length - 1) {
      const span = tops[index + 1] - tops[index];
      position += Math.min(1, Math.max(0, (anchor - tops[index]) / span));
    }
    if (overall >= 0.999) { index = hops.length - 1; position = index; }
    if (routePkt && route) routePkt.style.transform = `translate3d(0, ${(position / (hops.length - 1)) * route.offsetHeight}px, 0)`;

    if (index !== activeIndex) {
      activeIndex = index;
      const id = `#${hops[index].id}`;
      routeLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === id));
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === id));
    }
  };
  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  update();
});
