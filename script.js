/* ═══════════════════════════════════════════════════
   PROVED — Retro Poster | GSAP Animations (Fixed)
   Key fixes:
   • All scroll-triggered elements START visible (no opacity:0 in CSS)
   • ScrollTrigger uses 'once: true' + lower threshold
   • Hero elements use simple timeline (no scroll dependency)
   ═══════════════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger);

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

/* ─────────────────────────────────────────────────
   COUNTDOWN TIMER
───────────────────────────────────────────────── */
// Target: 45 days from now
const launchDate = new Date();
launchDate.setDate(launchDate.getDate() + 45);

function pad(n) { return String(n).padStart(2, '0'); }

function tick() {
    const diff = launchDate - Date.now();
    if (diff <= 0) {
        ['days','hours','minutes','seconds'].forEach(id => document.getElementById(id).textContent = '00');
        return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000)  / 60000);
    const s = Math.floor((diff % 60000)    / 1000);
    document.getElementById('days').textContent    = pad(d);
    document.getElementById('hours').textContent   = pad(h);
    document.getElementById('minutes').textContent = pad(m);
    document.getElementById('seconds').textContent = pad(s);
}
tick();
setInterval(tick, 1000);

/* ─────────────────────────────────────────────────
   FORM SUBMISSION
───────────────────────────────────────────────── */
const successModal = document.getElementById('successModal');
const closeModalBtn = document.getElementById('closeModal');

function showModal() {
    successModal.classList.add('active');
    gsap.fromTo(successModal, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo('.modal-box', { scale: 0.88, y: 20 }, { scale: 1, y: 0, duration: 0.4, ease: 'back.out(1.4)' });
}

function hideModal() {
    gsap.to(successModal, {
        opacity: 0, duration: 0.25,
        onComplete: () => successModal.classList.remove('active')
    });
}

document.querySelectorAll('.signup-form').forEach(form => {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = form.querySelector('.btn-primary');
        const btnText = btn.querySelector('.btn-text');
        const originalText = btnText ? btnText.textContent : btn.textContent;
        const email = form.querySelector('input[type="email"]').value;

        if (btnText) btnText.textContent = 'Sending…';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        try {
            const action = form.getAttribute('action');
            if (!action || action.includes('YOUR_FORM_ID')) {
                await new Promise(r => setTimeout(r, 900)); // demo delay
            } else {
                await fetch(action, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify({ email })
                });
            }
            form.reset();
            showModal();
        } catch (err) {
            console.error(err);
            if (btnText) btnText.textContent = 'Try Again';
        }

        setTimeout(() => {
            if (btnText) btnText.textContent = originalText;
            btn.disabled = false;
            btn.style.opacity = '';
        }, 2000);
    });
});

closeModalBtn.addEventListener('click', hideModal);
successModal.addEventListener('click', e => { if (e.target === successModal) hideModal(); });

/* ─────────────────────────────────────────────────
   BUTTON PRESS EFFECT (tactile)
───────────────────────────────────────────────── */
document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
    btn.addEventListener('mousedown', () => {
        gsap.to(btn, { scale: 0.97, duration: 0.1 });
    });
    btn.addEventListener('mouseup', () => {
        gsap.to(btn, { scale: 1, duration: 0.2, ease: 'back.out(2)' });
    });
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { scale: 1, duration: 0.2 });
    });
});

/* ─────────────────────────────────────────────────
   STEP CARD HOVER (poster lift effect)
───────────────────────────────────────────────── */
document.querySelectorAll('.step-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, { y: -4, duration: 0.25, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { y: 0, duration: 0.3, ease: 'power2.out' });
    });
});

console.log('%c✓ Proved — Where Talent Meets Proof', 'color: #2A6041; font-size: 15px; font-weight: bold; font-style: italic;');
