/* ═══════════════════════════════════════════════════
   PROVED — Retro Poster | GSAP Animations
   Safety: if GSAP fails to load, content stays visible
   ═══════════════════════════════════════════════════ */

/* ─── GSAP SAFETY GUARD ──────────────────────────────
   If GSAP didn't load (CDN blocked, http:// issue etc.)
   make all content visible immediately and skip animations
───────────────────────────────────────────────────── */
if (typeof gsap === 'undefined') {
    document.querySelectorAll(
        '.hero-eyebrow, .hero-title, .hero-rule, .hero-subtitle, ' +
        '#countdown, .signup-wrapper, .hero-visual, .notif-pill, ' +
        '.retro-header, .step-card, .assess-card, .time-banner, ' +
        '.feat-card, .cta-inner'
    ).forEach(function(el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
    });
    // Still run countdown and forms even without GSAP
    runCountdown();
    runForms();
} else {
    gsap.registerPlugin(ScrollTrigger);
    runAnimations();
}

/* ════════════════════════════════════════════════
   ALL ANIMATION CODE (only runs if GSAP loaded)
════════════════════════════════════════════════ */
function runAnimations() {

/* ─────────────────────────────────────────────────
   UTILITY: animateIn helper
   Sets initial state then animates to final state
───────────────────────────────────────────────── */
function animateIn(targets, vars = {}, fromVars = {}) {
    const defaults = { opacity: 0, y: 20 };
    const from = Object.assign({}, defaults, fromVars);
    gsap.set(targets, from);
    return gsap.to(targets, Object.assign({ opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, vars));
}

/* ─────────────────────────────────────────────────
   NAV SCROLL STATE
───────────────────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* ─────────────────────────────────────────────────
   HERO ENTRANCE (timeline, no scroll dependency)
───────────────────────────────────────────────── */
// Set initial states
gsap.set('#heroBadge', { opacity: 0, y: -16 });
gsap.set('#heroTitle', { opacity: 0, y: 30 });
gsap.set('.hero-rule', { opacity: 0, scaleX: 0, transformOrigin: 'left center' });
gsap.set('#heroSubtitle', { opacity: 0, y: 20 });
gsap.set('#countdown', { opacity: 0, y: 16 });
gsap.set('#signupWrapper', { opacity: 0, y: 16 });
gsap.set('#heroVisual', { opacity: 0, x: 40, scale: 0.96 });
gsap.set('#floatCard1', { opacity: 0, x: 20 });
gsap.set('#floatCard2', { opacity: 0, x: -20 });
gsap.set('#floatCard3', { opacity: 0, x: 20 });

const heroTL = gsap.timeline({ delay: 0.2, defaults: { ease: 'power3.out' } });
heroTL
    .to('#heroBadge',    { opacity: 1, y: 0, duration: 0.6 })
    .to('#heroTitle',    { opacity: 1, y: 0, duration: 0.9 }, '-=0.3')
    .to('.hero-rule',    { opacity: 1, scaleX: 1, duration: 0.5 }, '-=0.4')
    .to('#heroSubtitle', { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
    .to('#countdown',    { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
    .to('#signupWrapper',{ opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
    .to('#heroVisual',   { opacity: 1, x: 0, scale: 1, duration: 1.0 }, 0.4)
    .to('#floatCard1',   { opacity: 1, x: 0, duration: 0.5 }, 1.2)
    .to('#floatCard2',   { opacity: 1, x: 0, duration: 0.5 }, 1.4)
    .to('#floatCard3',   { opacity: 1, x: 0, duration: 0.5 }, 1.6);

/* ─ Floating pill animation ─ */
gsap.to('#floatCard1', { y: -6, duration: 2.8, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2 });
gsap.to('#floatCard2', { y:  5, duration: 3.2, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2.4 });
gsap.to('#floatCard3', { y: -4, duration: 2.5, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2.8 });

/* ─────────────────────────────────────────────────
   SCORE RING ANIMATION (triggered after hero loads)
───────────────────────────────────────────────── */
const targetScore = 85;
const circumference = 2 * Math.PI * 58; // r=58
const scoreRingEl = document.getElementById('scoreRing');
const scoreNumEl  = document.getElementById('scoreNumber');

// Wait for hero to mostly appear then animate score
setTimeout(() => {
    // Animate the SVG ring
    const targetOffset = circumference - (circumference * targetScore / 100);
    gsap.fromTo(scoreRingEl,
        { attr: { 'stroke-dashoffset': circumference } },
        { attr: { 'stroke-dashoffset': targetOffset }, duration: 2.2, ease: 'power2.out' }
    );

    // Animate score number counter
    gsap.to({ val: 0 }, {
        val: targetScore,
        duration: 2.2,
        ease: 'power2.out',
        onUpdate: function () {
            scoreNumEl.textContent = Math.round(this.targets()[0].val);
        }
    });

    // Animate detail bars
    document.querySelectorAll('.bar-fill').forEach((bar, i) => {
        const w = bar.getAttribute('data-width');
        gsap.to(bar, { width: w + '%', duration: 1.6, delay: i * 0.2, ease: 'power2.out' });
    });
}, 1400);

/* ─────────────────────────────────────────────────
   SCROLL-TRIGGERED SECTIONS
   Fix: use 'top 95%' so animations fire BEFORE
   the element is scrolled past, not after.
───────────────────────────────────────────────── */
function scrollReveal(selector, fromVars = {}, stagger = 0) {
    const els = gsap.utils.toArray(selector);
    if (!els.length) return;

    // Set initial state immediately
    gsap.set(els, Object.assign({ opacity: 0, y: 30 }, fromVars));

    ScrollTrigger.create({
        trigger: els[0],
        start: 'top 90%',
        once: true,
        onEnter: () => {
            gsap.to(els, {
                opacity: 1,
                y: 0,
                duration: 0.65,
                stagger: stagger,
                ease: 'power2.out',
                clearProps: 'transform'
            });
        }
    });
}

function scrollRevealHeader(selector) {
    const el = document.querySelector(selector);
    if (!el) return;
    gsap.set(el, { opacity: 0, y: 24 });
    ScrollTrigger.create({
        trigger: el,
        start: 'top 92%',
        once: true,
        onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', clearProps: 'transform' })
    });
}

/* How it works section */
document.querySelectorAll('.retro-header').forEach(header => {
    gsap.set(header, { opacity: 0, y: 20 });
    ScrollTrigger.create({
        trigger: header,
        start: 'top 92%',
        once: true,
        onEnter: () => gsap.to(header, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', clearProps: 'transform' })
    });
});

/* Step cards */
scrollReveal('.step-card', { y: 24 }, 0.1);

/* Assessment cards */
scrollReveal('.assess-card', { y: 32 }, 0.12);

/* Time banner */
scrollReveal('.time-banner', { y: 20 });

/* Feature cards */
scrollReveal('.feat-card', { y: 28 }, 0.1);

/* CTA */
scrollReveal('.cta-inner', { y: 24 });

    // Countdown + forms run inside animations too
    runCountdown();
    runForms();

} // end runAnimations()

/* ═════════════════════════════════════════════════
   COUNTDOWN — works with or without GSAP
═════════════════════════════════════════════════ */
function runCountdown() {
    const launchDate = new Date();
    launchDate.setDate(launchDate.getDate() + 45);
    function pad(n) { return String(n).padStart(2, '0'); }
    function tick() {
        var diff = launchDate - Date.now();
        if (diff <= 0) {
            ['days','hours','minutes','seconds'].forEach(function(id) {
                var el = document.getElementById(id);
                if (el) el.textContent = '00';
            });
            return;
        }
        var d = Math.floor(diff / 86400000);
        var h = Math.floor((diff % 86400000) / 3600000);
        var m = Math.floor((diff % 3600000)  / 60000);
        var s = Math.floor((diff % 60000)    / 1000);
        var days = document.getElementById('days');
        var hours = document.getElementById('hours');
        var minutes = document.getElementById('minutes');
        var seconds = document.getElementById('seconds');
        if (days) days.textContent = pad(d);
        if (hours) hours.textContent = pad(h);
        if (minutes) minutes.textContent = pad(m);
        if (seconds) seconds.textContent = pad(s);
    }
    tick();
    setInterval(tick, 1000);
}

/* ═════════════════════════════════════════════════
   FORMS — works with or without GSAP
═════════════════════════════════════════════════ */
function runForms() {
    var successModal = document.getElementById('successModal');
    var closeModalBtn = document.getElementById('closeModal');

    function showModal() {
        successModal.classList.add('active');
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(successModal, { opacity: 0 }, { opacity: 1, duration: 0.3 });
            gsap.fromTo('.modal-box', { scale: 0.88, y: 20 }, { scale: 1, y: 0, duration: 0.4, ease: 'back.out(1.4)' });
        } else {
            successModal.style.opacity = '1';
        }
    }

    function hideModal() {
        if (typeof gsap !== 'undefined') {
            gsap.to(successModal, {
                opacity: 0, duration: 0.25,
                onComplete: function() { successModal.classList.remove('active'); }
            });
        } else {
            successModal.classList.remove('active');
        }
    }

    document.querySelectorAll('.signup-form').forEach(function(form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            var btn = form.querySelector('.btn-primary');
            var btnText = btn.querySelector('.btn-text');
            var originalText = btnText ? btnText.textContent : btn.textContent;
            var email = form.querySelector('input[type="email"]').value;

            if (btnText) btnText.textContent = 'Sending…';
            btn.disabled = true;
            btn.style.opacity = '0.7';

            try {
                var action = form.getAttribute('action');
                if (!action || action.includes('YOUR_FORM_ID')) {
                    await new Promise(function(r) { setTimeout(r, 900); });
                } else {
                    await fetch(action, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                        body: JSON.stringify({ email: email })
                    });
                }
                form.reset();
                showModal();
            } catch (err) {
                console.error(err);
                if (btnText) btnText.textContent = 'Try Again';
            }

            setTimeout(function() {
                if (btnText) btnText.textContent = originalText;
                btn.disabled = false;
                btn.style.opacity = '';
            }, 2000);
        });
    });

    if (closeModalBtn) closeModalBtn.addEventListener('click', hideModal);
    if (successModal) successModal.addEventListener('click', function(e) {
        if (e.target === successModal) hideModal();
    });
}

console.log('%c✓ Proved — proved.co.in', 'color: #2A6041; font-size: 15px; font-weight: bold; font-style: italic;');
