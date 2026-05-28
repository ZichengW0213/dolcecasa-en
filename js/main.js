// Slideshow
(function () {
  var slideshows = document.querySelectorAll('.slideshow');
  slideshows.forEach(function (ss) {
    var slides = ss.querySelector('.slides');
    var dots = ss.querySelectorAll('.slide-dot');
    var count = ss.querySelectorAll('.slide').length;
    var cur = 0;
    var timer;

    function go(n) {
      cur = (n + count) % count;
      slides.style.transform = 'translateX(-' + cur * 100 + '%)';
      dots.forEach(function (d, i) { d.classList.toggle('active', i === cur); });
    }

    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); reset(); }); });

    function reset() { clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 5000); }
    reset();
  });
})();

// Mark active nav link
(function () {
  var path = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href && path.endsWith(href.replace(/^\.\.\//, '').replace(/^\.\//, ''))) {
      a.closest('li').classList.add('active');
    }
  });
})();
