/* =====================================================
   FX LAYER — motion & interactivity (GSAP + vanilla)
   Loads after script.js. Degrades gracefully if GSAP
   fails to load or the user prefers reduced motion.
===================================================== */
(() => {
    const hasGSAP      = typeof gsap !== 'undefined';
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer  = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const animate      = hasGSAP && !reduceMotion;

    if (hasGSAP && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

    const $  = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

    /* ---------- Split hero name into chars ---------- */
    const nameEl = $('.bio-name');
    let charIndex = 0;
    (function split(node) {
        Array.from(node.childNodes).forEach(child => {
            if (child.nodeType === 3) {
                const frag = document.createDocumentFragment();
                for (const ch of child.textContent) {
                    const s = document.createElement('span');
                    s.className = 'char' + (ch === ' ' ? ' sp' : '');
                    s.textContent = ch === ' ' ? ' ' : ch;
                    s.style.setProperty('--i', charIndex++);
                    s.setAttribute('aria-hidden', 'true');
                    frag.appendChild(s);
                }
                child.replaceWith(frag);
            } else if (child.nodeType === 1) split(child);
        });
    })(nameEl);
    nameEl.setAttribute('aria-label', 'Rayhand N. U. Wumu');

    /* ---------- Role typewriter ---------- */
    const roles = ['Software Engineer', 'Rust & Tauri Builder', 'Android Developer', 'Root Module Developer', 'Automation Nerd', 'Sketch Artist'];
    const roleEl = $('#roleText');
    if (!reduceMotion) {
        let r = 0, i = roles[0].length, deleting = true;
        const tick = () => {
            const word = roles[r];
            if (deleting) {
                i--;
                if (i <= 0) { deleting = false; r = (r + 1) % roles.length; }
            } else {
                i++;
                if (i >= roles[r].length) { deleting = true; roleEl.textContent = roles[r]; return setTimeout(tick, 2200); }
            }
            roleEl.textContent = roles[r].slice(0, Math.max(0, i)) || '​';
            setTimeout(tick, deleting ? 38 : 70);
        };
        setTimeout(tick, 3200);
    }

    /* ---------- Featured card glow ring ---------- */
    $$('.project-card.featured').forEach(c => {
        const g = document.createElement('span');
        g.className = 'card-glow'; g.setAttribute('aria-hidden', 'true');
        c.appendChild(g);
    });

    /* ---------- Scroll progress ---------- */
    const progress = $('#scrollProgress');
    const updateProgress = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    /* ---------- Navbar sliding indicator ---------- */
    const navWrap = $('.navbar-links');
    const indicator = document.createElement('span');
    indicator.className = 'nav-indicator';
    navWrap.prepend(indicator);
    const moveIndicator = (link) => {
        if (!link) { indicator.style.opacity = 0; return; }
        indicator.style.width = link.offsetWidth + 'px';
        indicator.style.transform = `translateX(${link.offsetLeft}px)`;
        indicator.style.opacity = 1;
    };
    $$('.nav-link').forEach(l => l.addEventListener('mouseenter', () => moveIndicator(l)));
    navWrap.addEventListener('mouseleave', () => moveIndicator($('.nav-link.active')));
    addEventListener('scroll', () => {
        if (!navWrap.matches(':hover')) moveIndicator($('.nav-link.active'));
    }, { passive: true });

    /* ---------- Ambient particle constellation ---------- */
    const canvas = $('#fxCanvas');
    if (!reduceMotion && canvas.getContext) {
        const ctx = canvas.getContext('2d');
        const mouse = { x: -9999, y: -9999 };
        let w, h, dpr, pts = [], running = true;

        const resize = () => {
            dpr = Math.min(devicePixelRatio || 1, 2);
            w = innerWidth; h = innerHeight;
            canvas.width = w * dpr; canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.min(90, Math.round(w * h / 18000));
            pts = Array.from({ length: count }, () => ({
                x: Math.random() * w, y: Math.random() * h,
                vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
                r: Math.random() * 1.4 + .4
            }));
        };
        resize();
        addEventListener('resize', resize);
        addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
        document.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
        document.addEventListener('visibilitychange', () => {
            running = !document.hidden;
            if (running) requestAnimationFrame(draw);
        });

        const LINK = 120, MOUSE = 160;
        function draw() {
            if (!running) return;
            ctx.clearRect(0, 0, w, h);
            for (const p of pts) {
                const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
                if (d < MOUSE) { p.vx -= dx / d * .02; p.vy -= dy / d * .02; }
                p.vx *= .985; p.vy *= .985;
                p.vx += (Math.random() - .5) * .01; p.vy += (Math.random() - .5) * .01;
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
                if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
            }
            for (let i = 0; i < pts.length; i++) {
                const a = pts[i];
                for (let j = i + 1; j < pts.length; j++) {
                    const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d < LINK) {
                        ctx.strokeStyle = `rgba(126,184,212,${(1 - d / LINK) * .18})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                    }
                }
                const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
                ctx.fillStyle = md < MOUSE ? 'rgba(168,212,234,.9)' : 'rgba(126,184,212,.45)';
                ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
            }
            requestAnimationFrame(draw);
        }
        requestAnimationFrame(draw);
    }

    /* ---------- Click sparkles ---------- */
    if (animate) {
        addEventListener('pointerdown', e => {
            for (let i = 0; i < 6; i++) {
                const s = document.createElement('span');
                s.className = 'spark'; s.textContent = '✦';
                s.style.left = e.clientX - 6 + 'px'; s.style.top = e.clientY - 6 + 'px';
                document.body.appendChild(s);
                const ang = (Math.PI * 2 / 6) * i + Math.random() * .5;
                const dist = 28 + Math.random() * 22;
                gsap.fromTo(s, { scale: .4, autoAlpha: 1 }, {
                    x: Math.cos(ang) * dist, y: Math.sin(ang) * dist,
                    scale: Math.random() * .6 + .5, rotation: 120, autoAlpha: 0,
                    duration: .6, ease: 'power3.out', onComplete: () => s.remove()
                });
            }
        });
    }

    /* ---------- Custom cursor follower ---------- */
    if (animate && finePointer) {
        const dot = $('#cursorDot'), ring = $('#cursorRing');
        const dx = gsap.quickTo(dot, 'x', { duration: .1, ease: 'power3' });
        const dy = gsap.quickTo(dot, 'y', { duration: .1, ease: 'power3' });
        const rx = gsap.quickTo(ring, 'x', { duration: .45, ease: 'power3' });
        const ry = gsap.quickTo(ring, 'y', { duration: .45, ease: 'power3' });
        addEventListener('pointermove', e => {
            document.body.classList.add('cursor-on');
            dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
        }, { passive: true });
        document.addEventListener('pointerleave', () => document.body.classList.remove('cursor-on'));
        document.addEventListener('pointerover', e => {
            const t = e.target;
            document.body.classList.toggle('cursor-view', !!t.closest('.gallery-item'));
            document.body.classList.toggle('cursor-hover', !!t.closest('a, button, input, .skill-tag, .stat, .marquee-item'));
        });
    }

    /* ---------- Magnetic buttons ---------- */
    if (animate && finePointer) {
        $$('.nav-contact-btn, .social-btn, .play-pause-btn, .footer-social-btn, .lang-btn, .scroll-top-btn').forEach(el => {
            const xTo = gsap.quickTo(el, 'x', { duration: .4, ease: 'power3' });
            const yTo = gsap.quickTo(el, 'y', { duration: .4, ease: 'power3' });
            el.addEventListener('pointermove', e => {
                const r = el.getBoundingClientRect();
                xTo((e.clientX - r.left - r.width / 2) * .3);
                yTo((e.clientY - r.top - r.height / 2) * .35);
            });
            el.addEventListener('pointerleave', () => {
                gsap.to(el, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1, 0.4)' });
            });
        });
    }

    /* ---------- Project card spotlight + 3D tilt ---------- */
    $$('.project-card').forEach(card => {
        card.addEventListener('pointermove', e => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
        if (!(animate && finePointer)) return;
        card.classList.add('fx-tilt');
        card.addEventListener('pointermove', e => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - .5;
            const py = (e.clientY - r.top) / r.height - .5;
            gsap.to(card, { rotationY: px * 8, rotationX: -py * 8, y: -6, transformPerspective: 900, duration: .4, ease: 'power2.out' });
        });
        card.addEventListener('pointerleave', () => {
            gsap.to(card, { rotationY: 0, rotationX: 0, y: 0, duration: .6, ease: 'power3.out' });
        });
    });

    /* ---------- Gallery parallax hover ---------- */
    if (animate && finePointer) {
        $$('.gallery-item').forEach(item => {
            const img = $('img', item);
            item.addEventListener('pointermove', e => {
                const r = item.getBoundingClientRect();
                gsap.to(img, { x: ((e.clientX - r.left) / r.width - .5) * -14, y: ((e.clientY - r.top) / r.height - .5) * -14, duration: .5, ease: 'power2.out' });
            });
            item.addEventListener('pointerleave', () => gsap.to(img, { x: 0, y: 0, duration: .6, ease: 'power3.out' }));
        });
    }

    /* ---------- Text scramble for section labels ---------- */
    const GLYPHS = '!<>-_\\/[]{}—=+*^?#01';
    function scramble(el) {
        const final = el.textContent;
        let frame = 0; const total = 22;
        const run = () => {
            const reveal = Math.floor(final.length * frame / total);
            el.textContent = final.split('').map((c, i) =>
                i < reveal || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            ).join('');
            if (++frame <= total) requestAnimationFrame(run); else el.textContent = final;
        };
        run();
    }

    /* ---------- Live audio visualizer (Web Audio) ---------- */
    (function visualizer() {
        const audio = $('#audioPlayer');
        const bars  = $$('.wave-bar');
        const disc  = $('#disc');
        const card  = $('.player-card');
        // MediaElementSource mutes cross-origin/file:// media in Chromium, so only use it over http(s)
        const canAnalyse = /^https?:/.test(location.protocol) && (window.AudioContext || window.webkitAudioContext);
        let actx, analyser, data, raf;

        audio.addEventListener('play', () => {
            card.classList.add('is-playing');
            if (!canAnalyse || reduceMotion) return;
            try {
                if (!actx) {
                    actx = new (window.AudioContext || window.webkitAudioContext)();
                    const src = actx.createMediaElementSource(audio);
                    analyser = actx.createAnalyser();
                    analyser.fftSize = 64;
                    analyser.smoothingTimeConstant = .8;
                    src.connect(analyser); analyser.connect(actx.destination);
                    data = new Uint8Array(analyser.frequencyBinCount);
                }
                actx.resume();
                $('#waveBars').classList.add('live');
                const loop = () => {
                    analyser.getByteFrequencyData(data);
                    bars.forEach((b, i) => {
                        const v = data[Math.min(data.length - 1, Math.floor(i * data.length / bars.length * .85))] / 255;
                        b.style.height = (4 + v * 24) + 'px';
                    });
                    const bass = (data[1] + data[2] + data[3]) / 765;
                    disc.style.boxShadow = `0 0 ${8 + bass * 30}px rgba(126,184,212,${.15 + bass * .5})`;
                    raf = requestAnimationFrame(loop);
                };
                cancelAnimationFrame(raf); loop();
            } catch (err) { /* fall back to CSS wave animation */ }
        });
        audio.addEventListener('pause', () => {
            card.classList.remove('is-playing');
            cancelAnimationFrame(raf);
            $('#waveBars').classList.remove('live');
            bars.forEach(b => b.style.height = '');
            disc.style.boxShadow = '';
        });
    })();

    /* ---------- Section title underline (works without GSAP) ---------- */
    const io = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in-view');
        if (en.target.classList.contains('section-label') && !reduceMotion) scramble(en.target);
        io.unobserve(en.target);
    }), { threshold: .6 });
    $$('.section-title, .section-label').forEach(el => io.observe(el));

    /* ---------- Stat counters ---------- */
    function countUp(el) {
        const target = +el.dataset.count;
        if (!animate) { el.textContent = target; return; }
        const o = { v: 0 };
        gsap.to(o, { v: target, duration: 1.4, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v) });
    }

    /* ---------- No-GSAP / reduced-motion exit ---------- */
    const preloader = $('#preloader');
    if (!animate) {
        preloader.remove();
        $$('.stat-num').forEach(countUp);
        return;
    }

    /* ---------- Scroll reveals ---------- */
    const revealTargets = '.project-card, .gallery-item, .archive-header, .gallery-intro, .site-footer .footer-inner';
    gsap.set(revealTargets, { autoAlpha: 0, y: 40 });
    ScrollTrigger.batch(revealTargets, {
        start: 'top 88%',
        onEnter: batch => gsap.to(batch, {
            autoAlpha: 1, y: 0, duration: .8, ease: 'power3.out',
            stagger: { each: .08, grid: 'auto' }, overwrite: true,
            clearProps: 'visibility'
        })
    });

    // Marquee drifts against scroll direction for a touch of parallax
    gsap.to('.marquee', { xPercent: -4, ease: 'none', scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: true } });

    // Hero gently recedes while scrolling away
    gsap.to('.bio-section', { y: -40, autoAlpha: .35, ease: 'none', scrollTrigger: { trigger: '.about-hero', start: 'top top', end: 'bottom top', scrub: true } });

    /* ---------- Preloader → hero intro ---------- */
    const heroBits = ['.lang-switcher', '.bio-avatar-wrap', '.bio-role', '.bio-desc', '.social-btn', '.stat', '.skills-group-title', '.skill-tag'];
    gsap.set(heroBits, { autoAlpha: 0, y: 18 });
    gsap.set('.bio-name .char', { yPercent: 110, autoAlpha: 0 });
    gsap.set('.player-card', { autoAlpha: 0, x: 40, rotationY: -12, transformPerspective: 900 });
    gsap.set('.navbar', { yPercent: -100 });

    const counter = { v: 0 };
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to(counter, {
        v: 100, duration: 1, ease: 'power2.inOut',
        onUpdate: () => { $('#preloaderCount').textContent = String(Math.round(counter.v)).padStart(3, '0'); }
    })
      .to('#preloaderFill', { scaleX: 1, duration: 1, ease: 'power2.inOut' }, 0)
      .to('.preloader-inner', { y: -20, autoAlpha: 0, duration: .35, ease: 'power2.in' }, '+=0.1')
      .to(preloader, { yPercent: -100, duration: .7, ease: 'power4.inOut', onComplete: () => preloader.remove() }, '-=0.1')
      .to('.navbar', { yPercent: 0, duration: .6 }, '-=0.3')
      .to('.bio-avatar-wrap', { autoAlpha: 1, y: 0, duration: .6, ease: 'back.out(1.6)' }, '-=0.4')
      .to('.bio-name .char', { yPercent: 0, autoAlpha: 1, duration: .7, stagger: .025 }, '-=0.35')
      .to('.lang-switcher', { autoAlpha: 1, y: 0, duration: .5 }, '<')
      .to('.bio-role', { autoAlpha: 1, y: 0, duration: .5 }, '-=0.45')
      .to('.bio-desc', { autoAlpha: 1, y: 0, duration: .6 }, '-=0.35')
      .to('.player-card', { autoAlpha: 1, x: 0, rotationY: 0, duration: .9 }, '-=0.6')
      .to('.social-btn', { autoAlpha: 1, y: 0, duration: .45, stagger: .06 }, '-=0.6')
      .to('.stat', { autoAlpha: 1, y: 0, duration: .45, stagger: .07, onStart: () => $$('.stat-num').forEach(countUp) }, '-=0.35')
      .to('.skills-group-title', { autoAlpha: 1, y: 0, duration: .4 }, '-=0.3')
      .to('.skill-tag', { autoAlpha: 1, y: 0, duration: .4, stagger: .035, clearProps: 'transform' }, '-=0.25')
      .add(() => { moveIndicator($('.nav-link.active')); ScrollTrigger.refresh(); });

    // Safety net: never leave the page covered if something stalls
    setTimeout(() => { if (document.body.contains(preloader)) { tl.progress(1); } }, 6000);
})();
