// scroll 
const btnTop = document.getElementById('backToTop');

window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
        btnTop.classList.add('show');
    } else {
        btnTop.classList.remove('show');
    }
});

btnTop.addEventListener('click', function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// menu
const areaSections = document.querySelectorAll('section, header');
const menuLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', function () {
    let activeSection = '';
    
    areaSections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            activeSection = section.getAttribute('id');
        }
    });

    menuLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + activeSection) {
            link.style.color = '#e65100'; 
        }
    });
});

// observer
const fadeConfig = {
    threshold: 0.1
};

const scrollObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, fadeConfig);

document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    scrollObserver.observe(section);
});

console.log('Sistem dimuat');