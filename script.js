document.querySelectorAll('.menu-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const links = button.parentElement.querySelector('.nav-links');
    links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
    links.style.position = 'absolute';
    links.style.top = '55px';
    links.style.right = '0.75rem';
    links.style.flexDirection = 'column';
    links.style.alignItems = 'flex-start';
    links.style.padding = '0.75rem';
    links.style.background = 'rgba(5, 10, 17, 0.98)';
    links.style.border = '1px solid rgba(255,255,255,0.08)';
    links.style.borderRadius = '18px';
    links.style.boxShadow = '0 18px 35px rgba(3, 7, 18, 0.45)';
  });
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
