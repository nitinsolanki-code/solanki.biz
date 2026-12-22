/* Solanki.biz — Navigation */
document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 20);
        }, { passive: true });
    }

    const hamburger = document.getElementById('hamburger');
    const overlay   = document.getElementById('navOverlay');
    if (hamburger && overlay) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            overlay.classList.toggle('open');
            document.body.style.overflow = overlay.classList.contains('open') ? 'hidden' : '';
        });
        overlay.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                hamburger.classList.remove('active');
                overlay.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    /* Mark current nav link */
    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.header-nav .nv, .nav-overlay a').forEach(a => {
        const href = a.getAttribute('href');
        if (href === page || (page === 'index.html' && (href === '/' || href === 'index.html'))) {
            a.classList.add('active');
        }
    });
});
