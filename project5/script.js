document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');
    const navigateButtons = document.querySelectorAll('[data-navigate]');
    const footerLinks = document.querySelectorAll('.footer-links a[data-page]');
    const contactForm = document.getElementById('contactForm');

    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
        });

        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        if (navList.classList.contains('active')) {
            navList.classList.remove('active');
        }
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            showPage(pageId);
        });
    });

    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            showPage(pageId);
        });
    });

    navigateButtons.forEach(button => {
        button.addEventListener('click', function() {
            const pageId = this.getAttribute('data-navigate');
            showPage(pageId);
        });
    });

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
        });
    }

    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav') && navList.classList.contains('active')) {
            navList.classList.remove('active');
        }
    });

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formMessage = document.getElementById('formMessage');
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const violationType = document.getElementById('violation-type').value;
            const citationDate = document.getElementById('citation-date').value;
            const message = document.getElementById('message').value;
            const consent = document.getElementById('consent').checked;

            if (!name || !email || !phone || !violationType || !message || !consent) {
                formMessage.className = 'form-message error';
                formMessage.textContent = 'Please fill in all required fields and agree to be contacted.';
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                formMessage.className = 'form-message error';
                formMessage.textContent = 'Please enter a valid email address.';
                return;
            }

            formMessage.className = 'form-message success';
            formMessage.textContent = 'Thank you for your consultation request! We will contact you within 24 hours.';

            contactForm.reset();

            setTimeout(() => {
                formMessage.className = 'form-message';
                formMessage.textContent = '';
            }, 5000);
        });
    }

    const hash = window.location.hash.substring(1);
    if (hash && document.getElementById(hash)) {
        showPage(hash);
    }
});
