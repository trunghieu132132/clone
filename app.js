(function () {
  const CARD = window.CARD;
  const nodesEl = document.getElementById("nodes");
  const stageEl = document.getElementById("stage");
  const cardEl = document.getElementById("card");
  const BASE_W = CARD.width;
  const BASE_H = CARD.height;

  const px = (n) => `${Math.round(n * 1000) / 1000}px`;

  const SVG_RSVP_ICON =
    '<svg width="16" height="16" viewBox="0 0 28 28" fill="none" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M20.7064 2.33496C22.3837 2.3344 23.6313 3.88575 23.271 5.52393L21.4971 13.5886C21.3733 14.151 21.1057 14.6511 20.7389 15.0549L20.7394 15.0555L20.7571 15.1432L22.0269 23.65L22.036 23.7394C22.0567 24.1823 21.7388 24.5777 21.2909 24.6446C20.8428 24.7115 20.4234 24.4261 20.3139 23.9963L20.2962 23.9086L19.1182 16.0165C18.8751 16.0753 18.6224 16.1077 18.3634 16.1077H16.9785L16.009 24.8896C15.9557 25.3697 15.523 25.7162 15.0428 25.6632C14.5626 25.61 14.2162 25.1772 14.2692 24.697L15.2183 16.1077H8.43302L6.90861 24.942C6.82638 25.4181 6.37356 25.7378 5.89746 25.6558C5.42137 25.5736 5.10169 25.1207 5.18368 24.6446L6.65739 16.1077H5.74536C5.26222 16.1077 4.87054 15.7158 4.87036 15.2327C4.87036 14.7494 5.26211 14.3577 5.74536 14.3577H9.33993L11.4312 4.85628C11.7548 3.38567 13.0574 2.33777 14.5632 2.33724L20.7064 2.33496ZM14.5637 4.08724C13.8793 4.0875 13.2872 4.56381 13.1401 5.23226L11.1321 14.3577H18.3634C19.048 14.3577 19.6409 13.8812 19.7881 13.2126L21.562 5.14795C21.682 4.60193 21.266 4.08477 20.707 4.08496L14.5637 4.08724Z" fill="currentColor"></path></svg>';

  function buildTextNode(node) {
    const el = document.createElement("div");
    el.className = "node node-text";
    const span = document.createElement("span");
    span.innerHTML = node.html || node.text || "";
    span.style.fontSize = `${node.fontSize}px`;
    span.style.fontFamily = node.fontFamily;
    span.style.fontWeight = node.fontWeight || "normal";
    span.style.fontStyle = node.fontStyle || "normal";
    span.style.color = node.color;
    span.style.textAlign = node.textAlign || "center";
    span.style.lineHeight = node.lineHeight;
    span.style.textTransform = node.textTransform || "none";
    span.style.textDecoration = node.textDecoration || "none";
    if (node.letterSpacing !== undefined && node.letterSpacing !== null) {
      span.style.letterSpacing =
        typeof node.letterSpacing === "number" ? `${node.letterSpacing}px` : node.letterSpacing;
    }
    el.appendChild(span);
    return el;
  }

  function buildPhotoNode(node) {
    const el = document.createElement("div");
    el.className = "node node-photo";
    const masked = document.createElement("div");
    masked.className = "photo-masked";
    const bg = document.createElement("div");
    bg.className = "photo-bg";
    bg.style.backgroundImage = `url("assets/img/${node.img}")`;
    if (node.mask) {
      masked.style.webkitMaskImage = `url("assets/img/${node.mask}")`;
      masked.style.maskImage = `url("assets/img/${node.mask}")`;
    }
    masked.appendChild(bg);
    el.appendChild(masked);
    return el;
  }

  function buildMaterialNode(node) {
    const el = document.createElement("div");
    el.className = "node node-svg";
    el.innerHTML = node.svg || "";
    return el;
  }

  function buildMapNode() {
    const el = document.createElement("div");
    el.className = "node node-map";
    const iframe = document.createElement("iframe");
    iframe.src =
      "https://maps.google.com/maps?q=21.0228148,105.7957638&t=&z=14&ie=UTF8&iwloc=&output=embed";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.title = "Bản đồ";
    el.appendChild(iframe);
    return el;
  }

  function buildQrNode(node) {
    const el = document.createElement("div");
    el.className = "node node-qr";
    el.innerHTML = `<div class="qr-inner"><div class="qr-heart" style="background-image:url('assets/img/${node.heart}')"></div></div>`;
    el.addEventListener("click", () => openModal("gift"));
    return el;
  }

  function buildRsvpNode(node) {
    const el = document.createElement("div");
    el.className = "node node-rsvp";
    el.style.fontFamily = node.fontFamily;
    el.innerHTML = `
      <div class="rsvp-view">
        <div class="rsvp-head">
          <span class="rsvp-eng">R.S.V.P.</span>
          <h3 class="rsvp-title">${node.title}</h3>
        </div>
        <p class="rsvp-desc">${node.description}</p>
        <button type="button" class="rsvp-button" style="background-color:${node.buttonColor};color:${node.buttonTextColor};border-radius:${node.buttonBorderRadius}px">
          ${SVG_RSVP_ICON}
          <span>${node.button}</span>
        </button>
      </div>`;
    el.querySelector(".rsvp-button").addEventListener("click", () => openModal("rsvp"));
    return el;
  }

  function renderNode(node) {
    let el;
    if (node.type === "TextBox" || node.type === "PluginDynamicText") el = buildTextNode(node);
    else if (node.type === "PhotoBox") el = buildPhotoNode(node);
    else if (node.type === "MaterialBox") el = buildMaterialNode(node);
    else if (node.map) el = buildMapNode();
    else if (node.qr) el = buildQrNode(node);
    else if (node.rsvp) el = buildRsvpNode(node);
    else {
      el = document.createElement("div");
      el.className = "node";
    }

    el.dataset.nodeId = node.id;
    el.style.top = px(node.top);
    el.style.left = px(node.left);
    el.style.width = px(node.width);
    if (node.height !== undefined) el.style.height = px(node.height);
    el.style.zIndex = String(node.z);
    if (node.rotate) el.style.transform = `rotate(${node.rotate}deg)`;
    if (node.opacity !== 1) el.style.opacity = String(node.opacity);

    if (node.transition && node.transition.effectEnabled) {
      el.classList.add("reveal");
      el.dataset.fx = node.transition.effectType || "slide-up";
      el.style.setProperty("--dur", `${node.transition.effectDuration || 1.3}s`);
      el.style.setProperty("--delay", `${node.transition.effectDelay || 0}s`);
      el.style.setProperty("--ease", node.transition.effectEasing || "ease-out");
    }

    return el;
  }

  function layout() {
    const target = stageEl.clientWidth || BASE_W;
    const scale = target / BASE_W;

    nodesEl.style.width = px(BASE_W);
    nodesEl.style.height = px(BASE_H);
    nodesEl.style.transform = `scale(${scale})`;
    nodesEl.style.transformOrigin = "top left";
    cardEl.style.height = px(BASE_H * scale);

    if (!nodesEl.childElementCount) {
      const frag = document.createDocumentFragment();
      CARD.nodes.forEach((node) => frag.appendChild(renderNode(node)));
      nodesEl.appendChild(frag);
      setupReveal();
    }
  }

  let observer;
  function setupReveal() {
    const reveals = nodesEl.querySelectorAll(".reveal");
    if (!reveals.length) return;
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-in"));
      return;
    }
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.04 }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  // ---------- Opening ----------
  const opening = document.getElementById("opening");
  const soundBtn = document.getElementById("sound");
  const bgm = document.getElementById("bgm");
  let opened = false;

  function setSoundBars(playing) {
    soundBtn.querySelectorAll("span").forEach((bar) => {
      bar.classList.toggle("paused", !playing);
    });
    soundBtn.setAttribute("aria-label", playing ? "Tạm dừng nhạc nền" : "Phát nhạc nền");
  }

  function playMusic() {
    const p = bgm.play();
    if (p && p.then) {
      p.then(() => setSoundBars(true)).catch(() => setSoundBars(false));
    } else {
      setSoundBars(true);
    }
  }

  function pauseMusic() {
    bgm.pause();
    setSoundBars(false);
  }

  bgm.addEventListener("play", () => setSoundBars(true));
  bgm.addEventListener("pause", () => setSoundBars(false));

  function openInvitation() {
    if (opened) return;
    opened = true;
    document.body.classList.remove("is-locked");
    opening.classList.add("is-open");
    playMusic();
    window.setTimeout(() => {
      opening.style.display = "none";
      setupReveal();
      startLiveComments();
      // Auto scroll starts only when the user taps the play button
      stopAuto(true);
    }, 3200);
  }

  document.body.classList.add("is-locked");

  // The invitation opens by itself (pageSettings.openingEffect.openOnTap === false)
  window.setTimeout(openInvitation, 220);

  // If the browser blocks autoplay, start the music on the first interaction
  const resumeMusicOnGesture = (event) => {
    if (event.target instanceof Element && event.target.closest("#sound")) return;
    if (bgm.paused && opened) playMusic();
  };
  window.addEventListener("pointerdown", resumeMusicOnGesture);
  window.addEventListener("keydown", resumeMusicOnGesture);

  bgm.addEventListener("playing", () => {
    window.removeEventListener("pointerdown", resumeMusicOnGesture);
    window.removeEventListener("keydown", resumeMusicOnGesture);
  });

  soundBtn.addEventListener("click", () => {
    if (bgm.paused) playMusic();
    else pauseMusic();
  });

  // ---------- Modals ----------
  const modalLayer = document.getElementById("modalLayer");
  const modals = {
    guestbook: document.getElementById("modalGuestbook"),
    rsvp: document.getElementById("modalRsvp"),
    gift: document.getElementById("modalGift"),
  };

  function openModal(name) {
    const modal = modals[name];
    if (!modal) return;
    Object.values(modals).forEach((m) => (m.hidden = true));
    modal.hidden = false;
    modalLayer.hidden = false;
    document.body.classList.add("is-locked");
    modal.querySelector(".modal-inner").scrollTop = 0;
  }

  function closeModal() {
    modalLayer.hidden = true;
    Object.values(modals).forEach((m) => (m.hidden = true));
    document.body.classList.remove("is-locked");
  }

  document.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.open));
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalLayer.hidden) closeModal();
  });

  document.querySelectorAll(".toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".toggle-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const submit = modals.rsvp.querySelector(".submit");
      submit.classList.add("is-ready");
      submit.disabled = false;
    });
  });

  const gbName = modals.guestbook.querySelector('input[type="text"]');
  const gbText = modals.guestbook.querySelector("textarea");
  const gbSubmit = modals.guestbook.querySelector(".submit");

  function syncGuestbook() {
    const ready = gbName.value.trim().length > 0 && gbText.value.trim().length > 0;
    gbSubmit.disabled = !ready;
    gbSubmit.classList.toggle("is-ready", ready);
  }
  gbName.addEventListener("input", syncGuestbook);
  gbText.addEventListener("input", syncGuestbook);

  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-shown");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-shown"), 2400);
  }

  gbSubmit.addEventListener("click", () => {
    if (gbSubmit.disabled) return;
    showToast("Cảm ơn bạn đã gửi lời chúc!");
    closeModal();
    gbName.value = "";
    gbText.value = "";
    syncGuestbook();
  });

  modals.rsvp.querySelector(".submit").addEventListener("click", function () {
    if (this.disabled) return;
    showToast("Đã gửi xác nhận tham dự. Hẹn gặp bạn!");
    closeModal();
  });

  // ---------- Live guestbook comments ----------
  const liveWrap = document.getElementById("guestbook-live-comments");
  const LIVE_BG = "rgba(225, 117, 117, 0.5)";
  const LIVE_TEXT = "#FFFFFF";
  const LANE_TOP = 110;
  const LANE_STEP = 35;
  const SPEED = 60; // px per second, matches the original

  // Fake data until there is a backend
  const FAKE_COMMENTS = [
    { name: "Ngọc Anh", text: "Chúc mừng hai bạn! Hạnh phúc thật trăm năm nhé" },
    { name: "Minh Tuấn", text: "Mới hôm nào còn đi học, giờ đã lên xe hoa" },
    { name: "Hương Giang", text: "Thiệp đẹp lắm, tiếc là mình không đến được" },
    { name: "2312312", text: "ewqew322321321321" },
    { name: "Sose", text: "dseqwqwe12312" },
    { name: "Chú Hùng", text: "Nhà trai sang đón dâu thật đúng giờ" },
    { name: "Thùy Linh", text: "Cô dâu xinh quá, chú rể đẹp trai quá" },
    { name: "Bảo Trâm", text: "Mong sớm được ăn cỗ nhà hai đứa" },
  ];

  let laneIndex = 0;
  const laneFreeAt = [];

  function nextLane(now) {
    for (let i = 0; i < 4; i++) {
      const lane = (laneIndex + i) % 4;
      if ((laneFreeAt[lane] || 0) <= now) {
        laneIndex = (lane + 1) % 4;
        laneFreeAt[lane] = now + 1350;
        return lane;
      }
    }
    laneIndex = (laneIndex + 1) % 4;
    return laneIndex;
  }

  function spawnComment(data) {
    const el = document.createElement("div");
    el.className = "guestbook-live-comment";
    el.style.setProperty("--gb-bg", LIVE_BG);
    el.style.setProperty("--gb-color", LIVE_TEXT);
    el.innerHTML = `<span class="guestbook-live-comment__text"><strong></strong>: <span></span></span>`;
    el.querySelector("strong").textContent = data.name;
    el.querySelector(".guestbook-live-comment__text span").textContent = data.text;

    const lane = nextLane(performance.now() + 1200);
    let top = LANE_TOP + lane * LANE_STEP;

    el.style.top = `${top}px`;
    el.style.opacity = "1";
    liveWrap.appendChild(el);

    let opacity = 1;
    let last = performance.now() / 1000;

    function step() {
      const nowMs = performance.now();
      const dt = nowMs / 1000 - last;
      last = nowMs / 1000;
      top -= SPEED * dt;
      if (top < 20) opacity = Math.max(0, (top - 4) / 16);
      el.style.top = `${top}px`;
      if (opacity < 1) el.style.opacity = String(opacity);
      if (top <= -40) {
        el.remove();
        return;
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function startLiveComments() {
    liveWrap.classList.add("is-visible");
    const queue = FAKE_COMMENTS.slice();
    let i = 0;
    const emit = () => {
      if (!queue.length) return;
      const data = queue[i % queue.length];
      spawnComment(data);
      i++;
      window.setTimeout(emit, 1900 + Math.random() * 900);
    };
    window.setTimeout(emit, 1200);
  }

  // ---------- Auto scroll ----------
  const resumeBtn = document.getElementById("autoScrollResume");
  const AUTO_SPEED = 60;
  let autoOn = true;
  let lastFrame = 0;
  let rafId = null;

  function autoStep(ts) {
    if (!autoOn) return;
    if (!lastFrame) lastFrame = ts;
    const dt = (ts - lastFrame) / 1000;
    lastFrame = ts;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const next = window.scrollY + AUTO_SPEED * dt;
    if (next >= max) {
      window.scrollTo(0, max);
      stopAuto(false);
      return;
    }
    window.scrollTo(0, next);
    rafId = requestAnimationFrame(autoStep);
  }

  function startAuto() {
    autoOn = true;
    lastFrame = 0;
    resumeBtn.classList.remove("is-shown");
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(autoStep);
  }

  function stopAuto(showButton = true) {
    autoOn = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    lastFrame = 0;
    if (showButton) resumeBtn.classList.add("is-shown");
  }

  resumeBtn.addEventListener("click", startAuto);

  const stopOnUserScroll = () => {
    if (autoOn) stopAuto(true);
  };
  window.addEventListener("wheel", stopOnUserScroll, { passive: true });
  window.addEventListener("touchstart", stopOnUserScroll, { passive: true });
  window.addEventListener("keydown", (e) => {
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) {
      stopOnUserScroll();
    }
  });

  // ---------- Side QR ----------
  const sideQr = document.getElementById("sideQr");
  const sideQrMini = document.getElementById("sideQrMini");
  const sideQrImg = document.getElementById("sideQrImg");

  fetch("assets/img/qr.svg")
    .then((r) => r.text())
    .then((svg) => {
      sideQrImg.innerHTML = svg;
    })
    .catch(() => {});

  document.getElementById("sideQrClose").addEventListener("click", () => {
    sideQr.classList.add("is-collapsed");
    sideQrMini.classList.add("is-shown");
  });

  sideQrMini.addEventListener("click", () => {
    sideQr.classList.remove("is-collapsed");
    sideQrMini.classList.remove("is-shown");
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(layout, 180);
  });

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.copy;
      const done = () => showToast("Đã sao chép số tài khoản");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(done);
      } else {
        done();
      }
    });
  });

  layout();
})();
