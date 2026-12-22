const menuToggle = document.getElementById('menu-toggle');
    const mobileNavigation = document.getElementById('mobile-navigation');

    menuToggle.addEventListener('click', function () {
      const menuIsOpen = mobileNavigation.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', menuIsOpen);
      menuToggle.innerHTML = menuIsOpen
        ? '<i class="fa-solid fa-xmark text-xl" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars text-xl" aria-hidden="true"></i>';
    });

    mobileNavigation.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNavigation.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '<i class="fa-solid fa-bars text-xl" aria-hidden="true"></i>';
      });
    });