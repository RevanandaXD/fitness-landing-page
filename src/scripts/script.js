const toggleNavbar = document.querySelector('.menu-button');
const linkContainer = document.querySelector('.link-container');
const navLinks = document.querySelectorAll('.link-container li > a');

toggleNavbar.addEventListener('click', () => {
  linkContainer.classList.toggle('is-open');
});

document.body.addEventListener('click', (e) => {
  if (!linkContainer.contains(e.target) && !toggleNavbar.contains(e.target)) {
    linkContainer.classList.remove('is-open')
  }
})

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    linkContainer.classList.remove('is-open');
  });
});