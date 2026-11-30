(() => {
    'use strict';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const make = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    };
    const coding = document.querySelector('.vibe-tech-block');
    if (coding) coding.id = 'coding-work';
    const folderize = (track, label) => {
        const cards = [...track.children];
        if (cards.length < 2) return;
        const shell = make('div', 'folder-carousel');
        shell.setAttribute('role', 'region'); shell.setAttribute('aria-label', label);
        track.before(shell); shell.append(track);
        track.classList.add('folder-track'); track.tabIndex = 0;
        track.setAttribute('aria-label', `${label} 영상 목록`);
        cards.forEach((card, i) => {
            card.classList.add('folder-card');
            card.prepend(make('span', 'folder-tab', `${String(i + 1).padStart(2, '0')} / ${label}`));
        });
        const controls = make('div', 'folder-controls');
        const count = make('span', 'folder-count'); count.setAttribute('aria-live', 'polite');
        const button = (icon, label) => {
            const b = make('button'); b.type = 'button'; b.title = label; b.setAttribute('aria-label', label);
            const image = make('img'); image.src = `assets/intro/icons/${icon}.svg`; image.alt = ''; b.append(image); return b;
        };
        const prev = button('arrow-left', '이전 영상'), next = button('arrow-right', '다음 영상');
        prev.className = 'folder-edge folder-edge-prev';
        next.className = 'folder-edge folder-edge-next';
        let active = 0;
        const update = () => {
            const left = track.getBoundingClientRect().left + parseFloat(getComputedStyle(track).paddingLeft);
            let nearest = Infinity;
            cards.forEach((card, i) => { const distance = Math.abs(card.getBoundingClientRect().left - left); if (distance < nearest) {nearest = distance; active = i;} });
            cards.forEach((card, i) => card.classList.toggle('folder-active', i === active));
            count.textContent = `${String(active + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
            prev.disabled = track.scrollLeft <= 2;
            next.disabled = track.scrollWidth - track.clientWidth - track.scrollLeft <= 2;
        };
        const move = delta => {
            const index = Math.max(0, Math.min(cards.length - 1, active + delta));
            const offset = cards[index].getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft - parseFloat(getComputedStyle(track).paddingLeft);
            track.scrollTo({left: offset, behavior: reduced.matches ? 'instant' : 'smooth'});
        };
        prev.addEventListener('click', () => move(-1)); next.addEventListener('click', () => move(1));
        track.addEventListener('keydown', event => {
            if (event.target !== track) return;
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); }
        });
        track.addEventListener('scroll', update, {passive: true});
        track.addEventListener('focusin', event => {
            const card = event.target.closest('.folder-card');
            if (card) track.scrollTo({left: card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft - parseFloat(getComputedStyle(track).paddingLeft), behavior: 'instant'});
        });
        controls.append(count); shell.append(prev, next, controls);
        new ResizeObserver(update).observe(track); update();
    };
    [['.feature-work-grid', '대표 실무'], ['.additional-work-grid', '추가 실무']].forEach(([selector, label]) => {
        document.querySelectorAll(selector).forEach(track => folderize(track, label));
    });
})();
