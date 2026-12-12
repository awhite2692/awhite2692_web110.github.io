// CONTACT FORM INTERACTION

const contactForm = document.getElementById("contact-form");

// CONFIRM BEFORE CLEARING THE FORM

contactForm.addEventListener("reset", function(event) {

    const confirmed = confirm(
        "Are you sure you want to clear all the fields in this form?"
    );

    if (!confirmed) {
        event.preventDefault();
    }

});

// REDIRECT AFTER SUBMISSION

contactForm.addEventListener("submit", function(event) {

    // Prevent the browser from reloading the page
    event.preventDefault();

    // Play the confirmation sound
    const sentSound = new Audio("audio/StreamSent.mp3");
    sentSound.play().catch(() => {});

    // Open the confirmation page after a brief moment
    setTimeout(() => {
        window.location.href = "sent.html";
    }, 700);

});