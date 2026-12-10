const toggleNavbar = document.querySelector('.menu-button');
const linkContainer = document.querySelector('.link-container');

toggleNavbar.addEventListener('click', () => {
  linkContainer.classList.toggle('is-open');
});

document.body.addEventListener('click', (e) => {
  if (!linkContainer.contains(e.target) && !toggleNavbar.contains(e.target)) {
    linkContainer.classList.remove('is-open')
  }
})