// Nikith Padmanabhuni — portfolio enhancements (content works without JS)
document.addEventListener('DOMContentLoaded', function () {
  // Smooth-scroll offset for sticky header
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length > 1) {
        var el = document.querySelector(id);
        if (el) {
          e.preventDefault();
          window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
          history.replaceState(null, '', id);
        }
      }
    });
  });
  // Reveal cards on scroll
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.style.opacity = '1'; en.target.style.transform = 'none'; io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.card').forEach(function (c) {
      c.style.opacity = '0'; c.style.transform = 'translateY(14px)'; c.style.transition = 'opacity .5s, transform .5s, border-color .2s';
      io.observe(c);
    });
  }
});
