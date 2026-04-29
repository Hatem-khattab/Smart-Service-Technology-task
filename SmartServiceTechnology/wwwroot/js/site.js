// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.


(function () {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const overlay = document.getElementById('menuOverlay');
    const headerLinks = document.querySelectorAll('.nav-links a');

    function closeMenu() {
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            if (overlay) overlay.classList.remove('active');
            if (menuToggle) {
                menuToggle.setAttribute('aria-expanded', 'false');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
            document.body.style.overflow = '';
        }
    }

    function openMenu() {
        if (navLinks && !navLinks.classList.contains('active')) {
            navLinks.classList.add('active');
            if (overlay) overlay.classList.add('active');
            if (menuToggle) {
                menuToggle.setAttribute('aria-expanded', 'true');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                }
            }
            document.body.style.overflow = 'hidden';
        }
    }

    function toggleMenu() {
        if (navLinks.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });
    }

    if (overlay) {
        overlay.addEventListener('click', () => {
            closeMenu();
        });
    }

    headerLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (window.innerWidth <= 900 && navLinks.classList.contains('active')) {
                closeMenu();
            }
            if (window.innerWidth <= 900) {
                document.body.style.overflow = '';
            }
        });
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 900) {
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (overlay) overlay.classList.remove('active');
                if (menuToggle) {
                    menuToggle.setAttribute('aria-expanded', 'false');
                    const icon = menuToggle.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
                document.body.style.overflow = '';
            }
        } else {
            if (!navLinks.classList.contains('active')) {
                document.body.style.overflow = '';
            }
        }
    });

    document.body.style.overflow = '';
})();

    (function() {
      const form = document.getElementById('contactFormSection5');
    const nameField = document.getElementById('nameInput');
    const emailField = document.getElementById('emailInput');
    const messageField = document.getElementById('msgInput');
    const feedbackDiv = document.getElementById('formFeedback');

    function showFeedback(msg, isError = false) {
        feedbackDiv.innerHTML = '';
    const msgEl = document.createElement('div');
    msgEl.textContent = msg;
    msgEl.style.padding = '10px 16px';
    msgEl.style.borderRadius = '40px';
    msgEl.style.fontSize = '0.9rem';
    msgEl.style.fontWeight = '500';
    msgEl.style.marginTop = '8px';
    if (isError) {
        msgEl.style.backgroundColor = '#ffe6e5';
    msgEl.style.color = '#b13e3e';
    msgEl.style.borderLeft = '3px solid #d9534f';
        } else {
        msgEl.style.backgroundColor = '#eaf8e4';
    msgEl.style.color = '#2c6e2c';
    msgEl.style.borderLeft = '3px solid #D4A373';
        }
    feedbackDiv.appendChild(msgEl);
    if (!isError) {
        setTimeout(() => {
            if (feedbackDiv.firstChild === msgEl) {
                feedbackDiv.innerHTML = '';
            }
        }, 5000);
        }
      }

    function validateForm() {
        const nameVal = nameField.value.trim();
    const emailVal = emailField.value.trim();
    const msgVal = messageField.value.trim();

    if (nameVal === '') {
        showFeedback('❌ Please enter your name.', true);
    nameField.focus();
    return false;
        }
    if (emailVal === '') {
        showFeedback('❌ Please enter your email address.', true);
    emailField.focus();
    return false;
        }
    const emailPattern = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
    if (!emailPattern.test(emailVal)) {
        showFeedback('❌ Please enter a valid email address (e.g., name@example.com).', true);
    emailField.focus();
    return false;
        }
    if (msgVal === '') {
        showFeedback('❌ Please write your message before sending.', true);
    messageField.focus();
    return false;
        }
    return true;
      }

    function handleFormSubmit(e) {
        e.preventDefault();
    if (!validateForm()) return;

    const submitBtn = document.getElementById('sendMessageBtn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '⏳ Sending...';
    submitBtn.disabled = true;

        setTimeout(() => {
        showFeedback('✓ Message sent successfully! We\'ll reply soon.', false);
    nameField.value = '';
    emailField.value = '';
    messageField.value = '';
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    nameField.blur();
    emailField.blur();
    messageField.blur();
        }, 800);
      }

    form.addEventListener('submit', handleFormSubmit);
    })();