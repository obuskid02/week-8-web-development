document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Navigation Active State Highlighter (Existing) ---
    function highlightActiveNav() {
        const path = window.location.pathname.split('/').pop();
        const navLinks = document.querySelectorAll('nav ul li a');

        navLinks.forEach(link => {
            link.classList.remove('active');

            if (path === '' || path === 'index.html' || path.startsWith('index.htm')) {
                if (link.getAttribute('href') === 'index.html') {
                    link.classList.add('active');
                }
            } else if (link.getAttribute('href') === path) {
                link.classList.add('active');
            }
        });
    }

    // --- 2. Scroll-based Fade-In Interactivity (Existing) ---
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0,
        rootMargin: "0px 0px -100px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
    
    // --- 3. Form Validation Interactivity (NEW) ---

    const contactForm = document.querySelector('.contact-form');

    // Only run validation if the contact form exists on the page
    if (contactForm) {
        
        // Helper function for basic email validation
        function isValidEmail(email) {
            const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
            return re.test(String(email).toLowerCase());
        }

        contactForm.addEventListener('submit', function(event) {
            
            // Get form inputs
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const subjectInput = document.getElementById('subject');
            const messageInput = document.getElementById('message');
            
            let isValid = true;
            
            // Clear previous error styles
            document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea')
                    .forEach(input => input.classList.remove('input-error'));

            // Validation checks
            
            // 1. Name Check
            if (nameInput.value.trim() === '') {
                nameInput.classList.add('input-error');
                isValid = false;
            }

            // 2. Email Check (Empty and Format)
            if (emailInput.value.trim() === '' || !isValidEmail(emailInput.value.trim())) {
                emailInput.classList.add('input-error');
                isValid = false;
            }

            // 3. Subject Check (Ensure an option other than the default placeholder is selected)
            if (subjectInput.value === '') {
                subjectInput.classList.add('input-error');
                isValid = false;
            }

            // 4. Message Check
            if (messageInput.value.trim() === '') {
                messageInput.classList.add('input-error');
                isValid = false;
            }

            // Prevent submission if validation fails
            if (!isValid) {
                event.preventDefault();
                alert('Please fill out all required fields correctly (highlighted in red).');
            } else {
                // In a real application, you would use fetch() here to send data to a server.
                // For this front-end validation, we'll just prevent default submission
                // and show a confirmation, then let the form process its 'action'.
                event.preventDefault();
                alert('Thank you for contacting Christ Kingdom Energy! We will respond shortly.');
                contactForm.reset(); // Clear the form after success
            }
        });
    }

    // Initialize functions
    highlightActiveNav();
});ss