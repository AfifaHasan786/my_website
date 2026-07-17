/* ==========================================================================
   JavaScript Functionality for Afifa Bintul Hasan Resume Website
   Handles: Theme Selection, Quick Copy, Skills Filter, Form Submission, Scroll spy
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initThemes();
    initCopyButtons();
    initSkillsFilter();
    initContactForm();
    initScrollSpy();
});

/* --------------------------------------------------------------------------
   1. Theme Management (Lavender Sky, Mint Breeze, Sunny Peach)
   -------------------------------------------------------------------------- */
function initThemes() {
    const themeSwitcher = document.querySelector('.theme-switcher');
    if (!themeSwitcher) return;

    const themeButtons = themeSwitcher.querySelectorAll('.theme-btn');
    
    // Load persisted theme or default to lavender
    const savedTheme = localStorage.getItem('afifa-resume-theme') || 'lavender';
    setTheme(savedTheme);

    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-theme');
            setTheme(theme);
        });
    });

    function setTheme(themeName) {
        // Remove existing theme classes from body
        document.body.classList.forEach(className => {
            if (className.startsWith('theme-')) {
                document.body.classList.remove(className);
            }
        });

        // Add new theme class
        document.body.classList.add(`theme-${themeName}`);
        
        // Save choice
        localStorage.setItem('afifa-resume-theme', themeName);

        // Update button active state
        themeButtons.forEach(btn => {
            if (btn.getAttribute('data-theme') === themeName) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
}

/* --------------------------------------------------------------------------
   2. Copy to Clipboard Utility
   -------------------------------------------------------------------------- */
function initCopyButtons() {
    // Note: The copy function copyText is called inline in HTML as well.
    // Making it global so the inline onclick triggers can access it cleanly.
    window.copyText = function(text, buttonElement) {
        if (!navigator.clipboard) {
            // Fallback for older browsers
            const textArea = document.createElement("textarea");
            textArea.value = text;
            textArea.style.position = "fixed";  // Avoid scrolling to bottom
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
                triggerCopySuccess(buttonElement);
            } catch (err) {
                console.error('Fallback copy failed', err);
            }
            document.body.removeChild(textArea);
            return;
        }

        navigator.clipboard.writeText(text).then(() => {
            triggerCopySuccess(buttonElement);
        }).catch(err => {
            console.error('Clipboard copy failed', err);
        });
    };

    function triggerCopySuccess(button) {
        button.classList.add('tooltip-success');
        
        // Change icon to a checkmark temporarily
        const originalSVG = button.innerHTML;
        button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="width:16px;height:16px;color:var(--primary-color);"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
        
        setTimeout(() => {
            button.classList.remove('tooltip-success');
            button.innerHTML = originalSVG;
        }, 1800);
    }
}

/* --------------------------------------------------------------------------
   3. Interactive Skills Dashboard Filter
   -------------------------------------------------------------------------- */
function initSkillsFilter() {
    const tabContainer = document.querySelector('.skills-tabs');
    if (!tabContainer) return;

    const tabs = tabContainer.querySelectorAll('.tab-btn');
    const skillCards = document.querySelectorAll('.skill-category-card');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filterValue = tab.getAttribute('data-tab');

            // Toggle active class on tabs
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    // Show Card
                    card.classList.remove('fade-out');
                    card.classList.add('fade-in');
                    // Ensure display property is restored for grid layout
                    setTimeout(() => {
                        card.style.display = 'block';
                    }, 50);
                } else {
                    // Hide Card
                    card.classList.remove('fade-in');
                    card.classList.add('fade-out');
                    // Soft delay for fade animation before setting display: none
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 350);
                }
            });
        });
    });
}

/* --------------------------------------------------------------------------
   4. Contact Form Simulated Actions
   -------------------------------------------------------------------------- */
function initContactForm() {
    const contactForm = document.getElementById('resume-contact-form');
    const successOverlay = document.getElementById('form-success-message');
    const senderNameSpan = document.getElementById('sender-name');

    if (!contactForm || !successOverlay) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('form-name');
        const senderName = nameInput ? nameInput.value.trim() : 'Guest';

        // Personalize success message
        if (senderNameSpan) {
            senderNameSpan.textContent = senderName;
        }

        // Show animated success overlay
        successOverlay.classList.add('active');
    });

    // Globally expose form resetter for the overlay button
    window.resetForm = function() {
        successOverlay.classList.remove('active');
        contactForm.reset();
    };
}

/* --------------------------------------------------------------------------
   5. Floating Navigation Scroll Spy
   -------------------------------------------------------------------------- */
function initScrollSpy() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!sections.length || !navLinks.length) return;

    // Use Intersection Observer for highly efficient scroll spying
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Target middle zone of screen
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}
