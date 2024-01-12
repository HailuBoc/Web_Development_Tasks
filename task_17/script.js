// Task 17: Responsive multi-page website

function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    
    // Close menu on mobile after clicking
    const navMenu = document.getElementById('navMenu');
    if (window.innerWidth <= 768) {
        navMenu.classList.remove('active');
    }
}

function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}
