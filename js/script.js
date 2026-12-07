
/* =====================================================
   MAYSON MCQUEENEY
   CREATIVE PORTFOLIO — MASTER JAVASCRIPT
   ===================================================== */


/* =====================================================
   01. BACKGROUND SHOWREEL CONTROLS
   ===================================================== */

const video = document.getElementById('background-reel');
const videoToggle = document.getElementById('video-toggle');
const videoIcon = document.getElementById('video-icon');

if (video && videoToggle && videoIcon) {

    function updateVideoButton() {

        videoIcon.textContent = video.paused ? '▶' : 'Ⅱ';

        videoToggle.setAttribute(
            'aria-label',
            video.paused
                ? 'Play background video'
                : 'Pause background video'
        );

    }


    /* PLAY AND PAUSE */

    videoToggle.addEventListener('click', async function () {

        if (video.paused) {

            try {

                await video.play();

            } catch (error) {

                console.warn('Video playback unavailable.', error);

            }

        } else {

            video.pause();

        }

        updateVideoButton();

    });


    video.addEventListener('play', updateVideoButton);
    video.addEventListener('pause', updateVideoButton);


    /* REDUCED MOTION ACCESSIBILITY */

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

        video.autoplay = false;
        video.pause();

    }

    updateVideoButton();

}


/* =====================================================
   02. MOBILE NAVIGATION
   ===================================================== */

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

if (menuToggle && navigation) {

    function closeMenu() {

        navigation.classList.remove('open');

        menuToggle.setAttribute('aria-expanded', 'false');

        menuToggle.textContent = '☰';

    }


    /* OPEN AND CLOSE MENU */

    menuToggle.addEventListener('click', function () {

        const isOpen = navigation.classList.toggle('open');

        menuToggle.setAttribute('aria-expanded', String(isOpen));

        menuToggle.textContent = isOpen ? '✕' : '☰';

    });


    /* CLOSE MENU WHEN A LINK IS CLICKED */

    navigation.querySelectorAll('a').forEach(function (link) {

        link.addEventListener('click', closeMenu);

    });


    /* CLOSE MENU WHEN CLICKING OUTSIDE */

    document.addEventListener('click', function (event) {

        if (
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            closeMenu();

        }

    });


    /* CLOSE MENU WITH ESCAPE KEY */

    document.addEventListener('keydown', function (event) {

        if (
            event.key === 'Escape' &&
            navigation.classList.contains('open')
        ) {

            closeMenu();

            menuToggle.focus();

        }

    });

}


/* =====================================================
   03. CONTACT FORM — FORMSPREE
   ===================================================== */

const contactForm = document.getElementById('contact-form');
const submitButton = document.getElementById('submit-button');
const formStatus = document.getElementById('form-status');
const formSuccess = document.getElementById('form-success');
const sendAnother = document.getElementById('send-another');

if (contactForm && submitButton && formStatus && formSuccess) {

    contactForm.addEventListener('submit', async function (event) {

        event.preventDefault();


        /* PREVENT DUPLICATE SUBMISSIONS */

        if (submitButton.disabled) {

            return;

        }


        /* LOADING STATE */

        submitButton.disabled = true;

        submitButton.textContent = 'Sending...';

        formStatus.textContent = '';

        formStatus.classList.remove('error');

        contactForm.setAttribute('aria-busy', 'true');


        /* COLLECT FORM DATA */

        const formData = new FormData(contactForm);


        try {


            /* SEND MESSAGE TO FORMSPREE */

            const response = await fetch(contactForm.action, {

                method: 'POST',

                body: formData,

                headers: {

                    'Accept': 'application/json'

                }

            });


            /* SUCCESSFUL SUBMISSION */

            if (response.ok) {

                contactForm.reset();

                contactForm.hidden = true;

                formSuccess.hidden = false;

                formSuccess.focus();

            } else {


                /* HANDLE SUBMISSION ERRORS */

                let errorMessage =
                    'Something went wrong. Please try again.';


                if (response.status === 429) {

                    errorMessage =
                        'Too many submissions. Please try again later.';

                } else {

                    const result = await response.json()
                        .catch(() => null);

                    if (result && Array.isArray(result.errors)) {

                        errorMessage = result.errors
                            .map(error => error.message)
                            .filter(Boolean)
                            .join(', ') || errorMessage;

                    }

                }


                formStatus.textContent = errorMessage;

                formStatus.classList.add('error');

            }

        } catch (error) {


            /* NETWORK ERROR */

            formStatus.textContent =
                'Unable to confirm your submission. Please check your internet connection before trying again.';

            formStatus.classList.add('error');

        } finally {


            /* RESTORE SUBMIT BUTTON */

            submitButton.disabled = false;

            submitButton.textContent = 'Send Message ↗';

            contactForm.removeAttribute('aria-busy');

        }

    });


    /* SEND ANOTHER MESSAGE */

    if (sendAnother) {

        sendAnother.addEventListener('click', function () {

            formSuccess.hidden = true;

            contactForm.hidden = false;

            formStatus.textContent = '';

            formStatus.classList.remove('error');

            contactForm.querySelector('#name').focus();

        });

    }

}


/* =====================================================
   END OF MASTER JAVASCRIPT
   ===================================================== */
