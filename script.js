(function () {
    'use strict';

    /* Mobile navigation ---------------------------------------------------- */
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    function setMenu(open) {
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', open ? 'Close the menu' : 'Open the menu');
        navMenu.classList.toggle('open', open);
    }

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
        });
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setMenu(false));
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                setMenu(false);
                navToggle.focus();
            }
        });
    }

    /* Highlight the menu entry of the section in view --------------------- */
    const navLinks = Array.from(document.querySelectorAll('.nav-menu a[href^="#"]'));
    const sections = navLinks
        .map(link => document.getElementById(link.getAttribute('href').slice(1)))
        .filter(Boolean);

    function updateActiveLink() {
        if (!sections.length) return;
        const probe = window.scrollY + window.innerHeight * 0.3;
        let current = sections[0].id;
        sections.forEach(section => {
            if (section.getBoundingClientRect().top + window.scrollY <= probe) {
                current = section.id;
            }
        });
        // At the very bottom of the page, the last section is the one being read
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
            current = sections[sections.length - 1].id;
        }
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
            updateActiveLink();
            ticking = false;
        });
    }, { passive: true });
    window.addEventListener('resize', updateActiveLink);
    updateActiveLink();

    /* News: show recent items, fold older ones ----------------------------- */
    const newsList = document.querySelector('.news-list');
    const newsMore = document.querySelector('.news-more');
    const olderCount = newsList ? newsList.querySelectorAll('.is-older').length : 0;

    if (newsList && newsMore && olderCount > 0) {
        const showLabel = `Show older news (${olderCount})`;
        newsList.classList.add('is-collapsed');
        newsMore.textContent = showLabel;
        newsMore.hidden = false;
        newsMore.addEventListener('click', () => {
            const collapsed = newsList.classList.toggle('is-collapsed');
            newsMore.setAttribute('aria-expanded', String(!collapsed));
            newsMore.textContent = collapsed ? showLabel : 'Show less';
        });
    }

    /* BibTeX: toggle + copy ------------------------------------------------ */
    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text);
        }
        return new Promise((resolve, reject) => {
            const area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            try {
                document.execCommand('copy') ? resolve() : reject(new Error('copy failed'));
            } catch (err) {
                reject(err);
            } finally {
                area.remove();
            }
        });
    }

    document.querySelectorAll('.bib-toggle').forEach(button => {
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        if (!panel) return;

        const copyButton = document.createElement('button');
        copyButton.type = 'button';
        copyButton.className = 'bibtex-copy';
        copyButton.textContent = 'Copy';
        panel.appendChild(copyButton);

        let resetTimer;
        copyButton.addEventListener('click', () => {
            const code = panel.querySelector('code');
            copyText(code ? code.textContent.trim() : '')
                .then(() => { copyButton.textContent = 'Copied'; })
                .catch(() => { copyButton.textContent = 'Press Ctrl+C'; })
                .finally(() => {
                    clearTimeout(resetTimer);
                    resetTimer = setTimeout(() => { copyButton.textContent = 'Copy'; }, 1600);
                });
        });

        button.addEventListener('click', () => {
            const open = button.getAttribute('aria-expanded') === 'true';
            button.setAttribute('aria-expanded', String(!open));
            panel.hidden = open;
        });
    });

    /* Publication figures: acronym card when missing + lightbox ------------ */
    const thumbs = document.querySelectorAll('.pub-thumb');

    thumbs.forEach(thumb => {
        const img = thumb.querySelector('img');
        if (!img) return;
        const markMissing = () => {
            thumb.classList.add('is-missing');
            thumb.removeAttribute('href');
            thumb.removeAttribute('aria-label');
            thumb.setAttribute('aria-hidden', 'true');
            thumb.setAttribute('tabindex', '-1');
        };
        if (img.complete && img.naturalWidth === 0) {
            markMissing();
        } else {
            img.addEventListener('error', markMissing, { once: true });
        }
    });

    if (thumbs.length) {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', 'Paper overview figure');
        lightbox.innerHTML = `
            <button type="button" class="lightbox-close" aria-label="Close"><i class="fas fa-times" aria-hidden="true"></i></button>
            <figure class="lightbox-figure">
                <img class="lightbox-img" alt="">
                <figcaption class="lightbox-caption"></figcaption>
            </figure>`;
        document.body.appendChild(lightbox);

        const lbImg = lightbox.querySelector('.lightbox-img');
        const lbCaption = lightbox.querySelector('.lightbox-caption');
        const lbClose = lightbox.querySelector('.lightbox-close');
        let lastTrigger = null;

        const openLightbox = thumb => {
            const src = thumb.getAttribute('href');
            const item = thumb.closest('.pub');
            const titleEl = item ? item.querySelector('.pub-title') : null;
            const title = titleEl ? titleEl.textContent.trim() : '';
            const venue = thumb.dataset.venue || '';
            const thumbImg = thumb.querySelector('img');

            lbImg.src = src;
            lbImg.alt = thumbImg ? thumbImg.alt : '';
            lbCaption.textContent = venue ? `${title} (${venue})` : title;
            const full = document.createElement('a');
            full.href = src;
            full.target = '_blank';
            full.rel = 'noopener';
            full.textContent = 'Open full size';
            lbCaption.append(' · ', full);

            lastTrigger = thumb;
            lightbox.classList.add('open');
            document.body.classList.add('lightbox-lock');
            lbClose.focus();
        };

        const closeLightbox = () => {
            if (!lightbox.classList.contains('open')) return;
            lightbox.classList.remove('open');
            document.body.classList.remove('lightbox-lock');
            if (lastTrigger) lastTrigger.focus();
        };

        thumbs.forEach(thumb => {
            thumb.addEventListener('click', e => {
                e.preventDefault();
                if (thumb.classList.contains('is-missing') || !thumb.getAttribute('href')) return;
                openLightbox(thumb);
            });
        });

        lbClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', e => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-figure')) closeLightbox();
        });
        document.addEventListener('keydown', e => {
            if (!lightbox.classList.contains('open')) return;
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'Tab') {
                // Keep keyboard focus inside the dialog
                const focusables = lightbox.querySelectorAll('button, a[href]');
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
    }
})();
