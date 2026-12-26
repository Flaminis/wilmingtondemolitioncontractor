(function(){
  var btn = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }
  var sticky = document.querySelector('.mobile-sticky-bar');
  var heroEl = document.querySelector('.hero, .page-hero');
  if (sticky && heroEl && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ sticky.classList.toggle('is-visible', !en.isIntersecting); });
    }, { threshold: 0.05 });
    io.observe(heroEl);
  } else if (sticky) {
    sticky.classList.add('is-visible');
  }
  var form = document.querySelector('form.lead-form');
  var mailBtn = document.querySelector('[data-mailto-fallback]');
  if (form && mailBtn) {
    var baseEmail = mailBtn.getAttribute('data-email');
    var siteName = mailBtn.getAttribute('data-site') || 'Quote Request';
    function updateMailto() {
      var fd = new FormData(form);
      var lines = [
        'Name: ' + (fd.get('name') || ''),
        'Phone: ' + (fd.get('phone') || ''),
        'Email: ' + (fd.get('email') || ''),
        'Location: ' + (fd.get('location') || ''),
        'Service: ' + (fd.get('service') || ''),
        'Timeline: ' + (fd.get('timeline') || ''),
        '',
        'Project details:',
        (fd.get('details') || '')
      ];
      var subj = 'Quote request: ' + (fd.get('service') || siteName) + ' (' + (fd.get('location') || '') + ')';
      mailBtn.setAttribute('href', 'mailto:' + baseEmail + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines.join('
')));
    }
    form.addEventListener('input', updateMailto);
    form.addEventListener('change', updateMailto);
    updateMailto();
  }
})();
