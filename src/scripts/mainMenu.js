document.addEventListener("DOMContentLoaded", () => {
  const menuOpen = document.querySelector('.menuOpen');
  const navlinks = document.querySelector('.navlinks');
  const closeMenu = document.getElementById('close-menu');
  const blurBg = document.querySelector('.blur-background');

  const lockPageScroll = () => {
    document.body.style.overflow = 'hidden';
  };

  const unlockPageScroll = () => {
    document.body.style.overflow = '';
  };

  menuOpen?.addEventListener('click', () => {
    navlinks?.classList.add('expanded');
    closeMenu?.classList.add('show');
    blurBg?.classList.add('active');
    lockPageScroll();
  });

  closeMenu?.addEventListener('click', () => {
    navlinks?.classList.remove('expanded');
    closeMenu.classList.remove('show');
    blurBg?.classList.remove('active');
    unlockPageScroll();
  });

  document.querySelectorAll('.navlinks a').forEach(link => {
    link.addEventListener('click', () => {
      navlinks?.classList.remove('expanded');
      closeMenu?.classList.remove('show');
      blurBg?.classList.remove('active');
      unlockPageScroll();
    });
  });

  window.addEventListener('popstate', () => {
    navlinks?.classList.remove('expanded');
    closeMenu?.classList.remove('show');
    blurBg?.classList.remove('active');
    unlockPageScroll();
  });
});