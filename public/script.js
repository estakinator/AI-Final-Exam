// Leave a short-lived trail of stars behind the pointer on desktop devices.
(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine)');

    if (reduceMotion.matches || !finePointer.matches) return;

    let lastStarAt = 0;
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.setAttribute('aria-hidden', 'true');
    document.body.append(trail);

    document.addEventListener('pointermove', (event) => {
        const now = performance.now();
        if (now - lastStarAt < 45) return;
        lastStarAt = now;

        const star = document.createElement('span');
        star.className = 'cursor-star';
        star.textContent = Math.random() > 0.7 ? '✧' : '✦';
        star.style.left = `${event.clientX}px`;
        star.style.top = `${event.clientY}px`;
        star.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 34}px`);
        star.style.setProperty('--drift-y', `${-12 - Math.random() * 30}px`);
        trail.append(star);
        star.addEventListener('animationend', () => star.remove(), { once: true });
    }, { passive: true });
})();

(() => {
    const dialog = document.querySelector('#project-dialog');
    if (!dialog) return;

    const projects = [
        {
            category: 'Our planet',
            description: 'Satellites give us a continuous view of Earth’s atmosphere, oceans, forests, and ice. This project explores how those observations help researchers track change, understand natural systems, and share timely information with communities.',
            extra: 'From measuring sea level to spotting shifts in vegetation, looking back at Earth from orbit helps us make better decisions here at home.'
        },
        {
            category: 'The Moon & Mars',
            description: 'Longer missions beyond Earth depend on systems that can support crews far from home. We look at habitats, life-support systems, power, and resource use that could make exploration of the Moon and Mars more sustainable.',
            extra: 'These technologies also teach us how to work safely in remote, demanding environments.'
        },
        {
            category: 'Deep space',
            description: 'Telescopes collect light across the universe, letting astronomers study stars, galaxies, and distant worlds. This project follows the observatories and instruments that turn faint signals into new questions about how the cosmos formed.',
            extra: 'Every observation adds another piece to our picture of the universe and our place within it.'
        }
    ];

    const cards = [...document.querySelectorAll('.article-card')];
    cards.forEach((card, index) => {
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-haspopup', 'dialog');
        card.addEventListener('click', (event) => {
            if (event.target.closest('a')) event.preventDefault();
            const project = projects[index];
            if (!project) return;
            dialog.querySelector('#dialog-category').textContent = project.category;
            dialog.querySelector('#dialog-title').textContent = card.querySelector('h3').textContent;
            dialog.querySelector('#dialog-description').textContent = project.description;
            dialog.querySelector('#dialog-extra').textContent = project.extra;
            dialog.showModal();
        });
        card.addEventListener('keydown', (event) => {
            if (event.target !== card || (event.key !== 'Enter' && event.key !== ' ')) return;
            event.preventDefault();
            card.click();
        });
    });

    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });
})();

(() => {
    const dialog = document.querySelector('#contact');
    if (!dialog) return;

    document.querySelectorAll('a[href="#contact"]').forEach((link) => {
        link.addEventListener('click', (event) => {
            if (event.defaultPrevented) return;
            event.preventDefault();
            dialog.showModal();
        });
    });

    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });
})();

(() => {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('#main-navigation');
    if (!toggle || !nav) return;

    const closeMenu = () => {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
        nav.classList.remove('is-open');
    };

    toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
        nav.classList.toggle('is-open', !isOpen);
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            closeMenu();
            toggle.focus();
        }
    });
    document.addEventListener('click', (event) => {
        if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
})();
