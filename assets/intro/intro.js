(() => {
    const intro = document.getElementById('intro-experience');
    const portfolio = document.getElementById('portfolio-content');
    const video = document.getElementById('intro-video');
    const enter = document.getElementById('intro-enter');
    const reopen = document.createElement('button');
    reopen.type = 'button';
    reopen.className = 'intro-reopen';
    reopen.textContent = '소개 영상 보기';
    document.querySelector('.top-utility-bar').prepend(reopen);

    function showFilm() {
        portfolio.hidden = true;
        intro.hidden = false;
        document.body.classList.add('intro-open');
        video.currentTime = 0;
        video.play().catch(() => { /* Native controls allow manual playback. */ });
    }

    function showPortfolio() {
        video.pause();
        intro.hidden = true;
        portfolio.hidden = false;
        document.body.classList.remove('intro-open');
        window.scrollTo({top: 0, behavior: 'instant'});
        document.querySelector('#career-selector [aria-pressed="true"]').focus({preventScroll: true});
    }

    enter.addEventListener('click', showPortfolio);
    video.addEventListener('ended', showPortfolio);
    reopen.addEventListener('click', () => { showFilm(); enter.focus(); });
    document.addEventListener('keydown', event => {
        if (!intro.hidden && event.key === 'Escape') showPortfolio();
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) video.pause(); });
    showFilm();
})();
