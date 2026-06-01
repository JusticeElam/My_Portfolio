const bars = document.querySelector('.fa-bars');
const sideNav = document.querySelector('.side-nav-container');
const closeBtn = document.querySelector('.fa-close');

bars.addEventListener('click', () => {
    sideNav.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    sideNav.style.display = 'none';
});