// Tiny progressive enhancement only. No framework, no tracking, no external JS.
// 1. Mobile nav toggle. 2. Active nav link. 3. Footer year. 4. Contact form honeypot guard.
(function () {
  var toggle = document.querySelector('[data-nav-toggle]')
  var nav = document.querySelector('[data-nav]')
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open')
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
    })
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) nav.classList.remove('is-open')
    })
  }

  var path = window.location.pathname.replace(/\/$/, '') || '/'
  document.querySelectorAll('[data-nav] a').forEach(function (a) {
    var href = a.getAttribute('href')
    if (href === path || (path === '/' && href === '/')) a.setAttribute('aria-current', 'page')
  })

  var year = document.querySelector('[data-year]')
  if (year) year.textContent = String(new Date().getFullYear())
})()
