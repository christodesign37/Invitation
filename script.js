/* ===========================================================
   NEEHARIKA & SRI CHARAN — WEDDING INVITATION
   Mobile-First, Smooth Scroll, Arch-Free Edition
   =========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -----------------------------------------------------------
     DOM REFERENCES
     ----------------------------------------------------------- */
  const loader = document.getElementById('loader');
  const enterBtn = document.getElementById('enterBtn');
  const mainContent = document.getElementById('invitation');
  const openBtn = document.getElementById('openInvitationBtn');
  const invitationSection = document.getElementById('invitation-reveal');
  const soundToggle = document.getElementById('soundToggle');
  const music1 = document.getElementById('music1');
  const music2 = document.getElementById('music2');
  const bellSound = document.getElementById('bellSound');

  /* -----------------------------------------------------------
     AUDIO MANAGER
     ----------------------------------------------------------- */
  let audioEnabled = true;
  let pendingTrack = null;
  let audioUnlocked = false;

  function tryPlay(audioEl) {
    if (!audioEl || !audioEnabled) return;
    const p = audioEl.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => { pendingTrack = audioEl; });
    }
  }

  function unlockAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    if (pendingTrack && audioEnabled) {
      tryPlay(pendingTrack);
      pendingTrack = null;
    }
  }
  document.addEventListener('click', unlockAudio, { once: true });
  document.addEventListener('touchstart', unlockAudio, { once: true });

  if (soundToggle) {
    const iconOn = soundToggle.querySelector('.icon-sound-on');
    const iconOff = soundToggle.querySelector('.icon-sound-off');
    soundToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      audioEnabled = !audioEnabled;
      if (audioEnabled) {
        iconOn.style.display = '';
        iconOff.style.display = 'none';
        if (music2 && music2.currentTime > 0) tryPlay(music2);
        else if (music1 && music1.currentTime > 0) tryPlay(music1);
      } else {
        iconOn.style.display = 'none';
        iconOff.style.display = '';
        if (music1) music1.pause();
        if (music2) music2.pause();
      }
    });
  }

  /* -----------------------------------------------------------
     PETAL FIELD — GPU-accelerated, limited count
     ----------------------------------------------------------- */
  function spawnPetals() {
    const field = document.querySelector('.petal-field');
    if (!field || reduceMotion) return;
    const count = window.innerWidth < 640 ? 37 : 49;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      const isDust = Math.random() > 0.7;
      el.className = 'petal' + (isDust ? ' gold-dust' : '');
      el.style.left = (Math.random() * 100) + 'vw';
      el.style.setProperty('--drift', (Math.random() * 60 - 30) + 'px');
      el.style.animationDuration = (12 + Math.random() * 16) + 's';
      el.style.animationDelay = -(Math.random() * 16) + 's';
      field.appendChild(el);
    }
  }
  spawnPetals();

  /* -----------------------------------------------------------
     MESSAGE PARTICLES — Limited for performance
     ----------------------------------------------------------- */
  function spawnMessageParticles() {
    const container = document.getElementById('messageParticles');
    if (!container || reduceMotion) return;
    for (let i = 0; i < 10; i++) {
      const p = document.createElement('div');
      p.className = 'message-particle';
      p.style.left = (Math.random() * 100) + '%';
      p.style.top = (Math.random() * 100) + '%';
      p.style.animationDelay = (Math.random() * 8) + 's';
      p.style.animationDuration = (6 + Math.random() * 6) + 's';
      container.appendChild(p);
    }
  }
  spawnMessageParticles();

  /* -----------------------------------------------------------
     COUNTDOWN TIMER
     ----------------------------------------------------------- */
  function updateCountdown() {
    const weddingDate = new Date('2026-08-30T09:00:00+05:30');
    const diff = weddingDate - Date.now();
    if (diff > 0) {
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const daysEl = document.getElementById('cdDays');
      const hoursEl = document.getElementById('cdHours');
      const minsEl = document.getElementById('cdMinutes');
      const secsEl = document.getElementById('cdSeconds');
      if (daysEl) daysEl.textContent = String(d).padStart(2, '0');
      if (hoursEl) hoursEl.textContent = String(h).padStart(2, '0');
      if (minsEl) minsEl.textContent = String(m).padStart(2, '0');
      if (secsEl) secsEl.textContent = String(s).padStart(2, '0');
    }
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* -----------------------------------------------------------
     SECTION DIVIDERS
     ----------------------------------------------------------- */
  gsap.utils.toArray('.section-divider').forEach((div) => {
    gsap.fromTo(div,
      { opacity: 0, scale: 0.5 },
      {
        opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(2)',
        scrollTrigger: { trigger: div, start: 'top 95%' }
      }
    );
  });

  /* -----------------------------------------------------------
     LOADER ENTRY ANIMATION — reveals text + Enter button
     (Without this, the loader has no way to hand off to the page)
     ----------------------------------------------------------- */
  function playLoaderIntro() {
    const loaderTl = gsap.timeline({ defaults: { ease: 'power2.out' } });
    loaderTl
      .to('.loader-om', { opacity: 1, y: 0, duration: 0.9 }, 0.4)
      .to('.loader-sub', { opacity: 1, y: 0, duration: 0.9 }, 0.7)
      .to('#enterBtn', { opacity: 1, y: 0, duration: 0.9 }, 1.1);
  }
  gsap.set(['.loader-om', '.loader-sub'], { opacity: 0, y: 14 });
  playLoaderIntro();

  // Safety net: if the loader is somehow never dismissed (e.g. button fails to
  // render on an unusual browser), auto-advance after 6s so the page never gets stuck.
  const loaderSafetyTimeout = setTimeout(() => {
    if (enterBtn && !loader.classList.contains('hidden')) {
      enterBtn.click();
    }
  }, 6000);
  if (enterBtn) {
    enterBtn.addEventListener('click', () => clearTimeout(loaderSafetyTimeout), { once: true });
  }

  /* -----------------------------------------------------------
     HERO INTRO ANIMATION
     ----------------------------------------------------------- */
  function playHeroIntro() {
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    // Halo glow
    tl.to('.halo', { opacity: 1, duration: 1.4 }, 0);

    // Sai Baba ink-wash reveal
    const saiImg = document.getElementById('saiHeroImg');
    if (saiImg) {
      tl.to(saiImg, { opacity: 1, duration: 0.4 }, 0.2);
      tl.to({ p: 0 }, {
        p: 100,
        duration: 2.2,
        ease: 'power1.inOut',
        onUpdate: function () {
          const p = this.targets()[0].p;
          const mask = `linear-gradient(to top, black 0%, black ${p}%, transparent ${Math.min(p + 8, 100)}%)`;
          saiImg.style.webkitMaskImage = mask;
          saiImg.style.maskImage = mask;
        }
      }, 0.2);
    }

    // Bells drop in
    tl.fromTo('.bell-left', { y: -120, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'bounce.out' }, 1.4);
    tl.fromTo('.bell-right', { y: -120, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'bounce.out' }, 1.55);

    // Bells auto-swing forever
    tl.call(() => {
      if (reduceMotion) return;
      gsap.to('.bell-left', { rotation: 8, duration: 2, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: 'top center' });
      gsap.to('.bell-right', { rotation: -8, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: 'top center', delay: 0.3 });
    }, [], 2.5);

    // Start ambient music
    tl.call(() => { if (audioEnabled) tryPlay(music1); }, [], 2.5);

    // Hero text
    tl.to('.om-line', { opacity: 1, y: 0, duration: 1 }, 2.6);
    tl.to('.blessing-line', { opacity: 1, y: 0, duration: 1 }, 2.9);
    tl.fromTo('#openInvitationBtn', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9 }, 3.3);
  }

  /* -----------------------------------------------------------
     ENTER BUTTON — GATEWAY TO THE INVITATION
     ----------------------------------------------------------- */
  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      if (audioEnabled && bellSound) {
        bellSound.currentTime = 0;
        tryPlay(bellSound);
      }

      loader.classList.add('hidden');
      document.body.style.overflow = 'auto';
      mainContent.classList.add('visible');

      setTimeout(() => {
        playHeroIntro();
      }, 300);
    });
  }

  /* -----------------------------------------------------------
     OPEN INVITATION — SCROLL TO SACRED INVITATION SECTION
     ----------------------------------------------------------- */
  if (openBtn && invitationSection) {
    openBtn.addEventListener('click', () => {
      const tl = gsap.timeline();

      // Music crossfade
      if (audioEnabled) {
        if (music1 && !music1.paused) {
          gsap.to(music1, { volume: 0, duration: 0.8, onComplete: () => music1.pause() });
        }
        if (music2) {
          music2.volume = 0;
          tryPlay(music2);
          gsap.to(music2, { volume: 1, duration: 1.2 });
        }
      }

      // Hero fades away
      tl.to('.hero-text', { opacity: 0, y: -30, duration: 0.6 }, 0);
      tl.to('.golden-glow', { scale: 1.6, opacity: 0, duration: 1, ease: 'power2.in' }, 0);

      // Scroll to invitation immediately — no artificial delay before handing
      // control back to the user, so it doesn't feel like scrolling is locked
      invitationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* -----------------------------------------------------------
     SECTION 2 — SACRED INVITATION (Lotus Mandala)
     ----------------------------------------------------------- */
  const inviteTl = gsap.timeline({
    scrollTrigger: { trigger: '#invitation-reveal', start: 'top 70%' }
  });

  // Mandala spins in
  inviteTl.fromTo('.lotus-mandala', { opacity: 0, scale: 0.5, rotation: -30 }, { opacity: 0.6, scale: 1, rotation: 0, duration: 1.5, ease: 'power3.out' }, 0);

  // Glow expands
  inviteTl.fromTo('.invitation-glow', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1.2 }, 0.2);

  // Content card rises
  inviteTl.fromTo('.invitation-content', { opacity: 0, y: 40, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power2.out' }, 0.5);

  // Kicker label fades in first
  inviteTl.to('.invitation-kicker', { opacity: 1, duration: 0.8 }, 0.8);

  // Lead line + divider + remaining text stagger together
  inviteTl.to('.invitation-line-lead', { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' }, 1.05);
  inviteTl.to('.invitation-divider', { opacity: 1, duration: 0.6 }, 1.3);
  inviteTl.to('.invitation-line:not(.invitation-line-lead)', { opacity: 1, y: 0, duration: 0.9, stagger: 0.25, ease: 'power2.out' }, 1.5);

  // Floating diyas appear
  inviteTl.to('.floating-diya', { opacity: 0.7, duration: 0.8, stagger: 0.15 }, 1.2);

  /* -----------------------------------------------------------
     SECTION 3 — NAMES
     ----------------------------------------------------------- */
  gsap.utils.toArray('.ink-name').forEach((name) => {
    gsap.fromTo(name,
      { opacity: 0, letterSpacing: '0.4em', filter: 'blur(6px)' },
      {
        opacity: 1, letterSpacing: '0em', filter: 'blur(0px)',
        duration: 1.4, ease: 'power2.out',
        scrollTrigger: { trigger: name, start: 'top 75%' }
      }
    );
  });

  gsap.utils.toArray('.parent-line').forEach((line) => {
    gsap.fromTo(line, { opacity: 0, y: 20 }, {
      opacity: 1, y: 0, duration: 1, delay: 0.4,
      scrollTrigger: { trigger: line, start: 'top 80%' }
    });
  });

  // Sacred knot
  gsap.fromTo('.knot-path', { strokeDashoffset: 200 }, {
    strokeDashoffset: 0, duration: 1.5, ease: 'power2.out',
    scrollTrigger: { trigger: '.and-symbol', start: 'top 85%' }
  });
  gsap.to('.knot-center', {
    scale: 1, duration: 0.6, ease: 'back.out(3)',
    scrollTrigger: { trigger: '.and-symbol', start: 'top 85%' },
    delay: 0.8
  });

  /* -----------------------------------------------------------
     SECTION 4 — MESSAGE
     ----------------------------------------------------------- */
  gsap.to('.sai-watermark', {
    opacity: 1, duration: 1.5,
    scrollTrigger: { trigger: '#message', start: 'top 70%' }
  });

  gsap.utils.toArray('.message-line').forEach((line, i) => {
    gsap.to(line, {
      opacity: 1, y: 0, duration: 1.2,
      scrollTrigger: { trigger: line, start: 'top 82%' },
      delay: i * 0.4
    });
  });

  /* -----------------------------------------------------------
     SECTION 5 — TIMELINE
     ----------------------------------------------------------- */
  gsap.to('#timelineLine', {
    scaleY: 1, duration: 1.5, ease: 'power2.out',
    scrollTrigger: { trigger: '#timeline', start: 'top 70%' }
  });

  gsap.utils.toArray('.timeline-card').forEach((card) => {
    gsap.to(card, {
      opacity: 1, y: 0, duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 85%' }
    });
  });

  /* -----------------------------------------------------------
     SECTION 6 — COUPLE REVEAL
     ----------------------------------------------------------- */
  const coupleTl = gsap.timeline({
    scrollTrigger: { trigger: '#couple-reveal', start: 'top 60%' }
  });

  coupleTl.to('.golden-light-rise', { opacity: 1, duration: 1.4 }, 0);
  coupleTl.to('.couple-frame', { opacity: 1, scale: 1, y: 0, duration: 1.3, ease: 'power3.out' }, 0.3);

  // Photo sequence
  const seq1 = document.querySelector('.seq-1');
  const seq2 = document.querySelector('.seq-2');
  const seq3 = document.querySelector('.seq-3');

  if (seq1 && seq2 && seq3) {
    coupleTl.to(seq1, { opacity: 1, duration: 0.8 }, 0.5);
    coupleTl.to(seq1, { opacity: 0, duration: 0.6 }, 1.8);
    coupleTl.to(seq2, { opacity: 1, duration: 0.8 }, 2.0);
    coupleTl.to(seq2, { opacity: 0, duration: 0.6 }, 3.3);
    coupleTl.to(seq3, { opacity: 1, duration: 1.0 }, 3.5);
  } else if (seq3) {
    coupleTl.to(seq3, { opacity: 1, duration: 1 }, 0.5);
  }

  // Typewriter text
  const foreverText = document.getElementById('foreverText');
  if (foreverText) {
    coupleTl.call(() => {
      foreverText.style.opacity = '1';
      const str = "Forever begins here...";
      let i = 0;
      const interval = setInterval(() => {
        if (i < str.length) {
          foreverText.textContent += str[i];
          i++;
        } else {
          clearInterval(interval);
        }
      }, 80);
    }, [], 4.2);
  }

  /* -----------------------------------------------------------
     SECTION 7 — GALLERY
     ----------------------------------------------------------- */
  gsap.utils.toArray('.polaroid').forEach((card, i) => {
    gsap.to(card, {
      opacity: 1, y: 0, rotation: i % 2 === 0 ? -6 : 5,
      duration: 1, ease: 'power2.out', delay: i * 0.12,
      scrollTrigger: { trigger: card, start: 'top 88%' }
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  if (lightbox && lightboxImg) {
    document.querySelectorAll('.polaroid').forEach((polaroid) => {
      polaroid.addEventListener('click', () => {
        const img = polaroid.querySelector('.polaroid-img');
        if (img && img.src) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt || '';
          lightbox.classList.add('active');
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
    }
    const backdrop = lightbox.querySelector('.lightbox-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', () => lightbox.classList.remove('active'));
    }
  }

  /* -----------------------------------------------------------
     SECTION 8 — VENUE
     ----------------------------------------------------------- */
  gsap.fromTo('.venue-card', { opacity: 0, y: 40 }, {
    opacity: 1, y: 0, duration: 1,
    scrollTrigger: { trigger: '.venue-card', start: 'top 85%' }
  });

  /* -----------------------------------------------------------
     SECTION 9 — RSVP
     ----------------------------------------------------------- */
  gsap.fromTo('.rsvp-text', { opacity: 0, y: 30 }, {
    opacity: 1, y: 0, duration: 1,
    scrollTrigger: { trigger: '.rsvp-text', start: 'top 85%' }
  });
  gsap.fromTo(['.rsvp-love', '.rsvp-names', '.rsvp-buttons'], { opacity: 0, y: 20 }, {
    opacity: 1, y: 0, duration: 0.9, stagger: 0.15,
    scrollTrigger: { trigger: '.rsvp-love', start: 'top 85%' }
  });

  // Confirm with lotus bloom
  const confirmBtn = document.getElementById('confirmBtn');
  const rsvpMessageField = document.getElementById('rsvpMessageField');

  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      confirmBtn.classList.add('blooming');
      const btnText = confirmBtn.querySelector('.btn-text');
      if (btnText) btnText.textContent = 'Blessing Received ✓';
      gsap.fromTo(confirmBtn, { scale: 0.95 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' });

      setTimeout(() => {
        if (rsvpMessageField) {
          rsvpMessageField.style.display = 'block';
          gsap.fromTo(rsvpMessageField, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 });
        }
      }, 600);

      setTimeout(() => confirmBtn.classList.remove('blooming'), 1000);
    });
  }

  // Send blessing
  const sendBlessingBtn = document.getElementById('sendBlessingBtn');
  if (sendBlessingBtn) {
    sendBlessingBtn.addEventListener('click', () => {
      const msg = document.getElementById('blessingMessage');
      if (msg && msg.value.trim()) {
        alert('Your blessing has been sent to Neeharika & Sri Charan!');
        msg.value = '';
      }
    });
  }

  // Calendar
  const calendarBtn = document.getElementById('calendarBtn');
  if (calendarBtn) {
    calendarBtn.addEventListener('click', () => {
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'BEGIN:VEVENT',
        'SUMMARY:Neeharika and Sri Charan\'s Wedding',
        'LOCATION:Achyuta Subramanyam Kalyana Mandapam, Nellore',
        'DTSTART:20260830T033000Z',
        'DTEND:20260830T063000Z',
        'DESCRIPTION:Marriage ceremony of Neeharika and Sri Charan.',
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');
      const blob = new Blob([ics], { type: 'text/calendar' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Neeharika-SriCharan-Wedding.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  /* -----------------------------------------------------------
     SECTION 10 — FINAL BLESSING
     ----------------------------------------------------------- */
  const finalTl = gsap.timeline({
    scrollTrigger: { trigger: '#final-blessing', start: 'top 70%' }
  });

  finalTl.to('.halo-final', { opacity: 1, duration: 1.2 }, 0);
  finalTl.to('.sai-image-final', { opacity: 1, duration: 1.4, ease: 'power1.inOut' }, 0.2);

  // Aarti sequence: center, left, right
  const diyas = document.querySelectorAll('.diya-wrap');
  const lightOrder = [1, 0, 2];
  lightOrder.forEach((idx, i) => {
    const diya = diyas[idx];
    if (diya) {
      const img = diya.querySelector('.mini-diya-img');
      if (img) {
        finalTl.to(img, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 1.0 + i * 0.4);
      }
      finalTl.call(() => diya.classList.add('lit'), [], 1.4 + i * 0.4);
    }
  });

  finalTl.to('.final-text', { opacity: 1, y: 0, duration: 1 }, 2.8);
  finalTl.to('.share-blessing', { opacity: 1, duration: 0.8 }, 3.5);

  gsap.set('.final-text', { opacity: 0, y: 16 });

  // Share button
  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      const text = `With Sai Baba's blessings, Neeharika & Sri Charan invite you to their wedding on August 30, 2026 at Achyuta Subramanyam Kalyana Mandapam, Nellore.`;
      if (navigator.share) {
        navigator.share({ title: 'Neeharika & Sri Charan - Wedding Invitation', text: text, url: window.location.href });
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(text + ' ' + window.location.href).then(() => {
          alert('Invitation link copied to clipboard! Share the blessing');
        });
      }
    });
  }
});
