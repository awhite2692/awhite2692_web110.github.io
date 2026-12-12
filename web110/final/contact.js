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

    // Open the confirmation page
    window.location.href = "sent.html";

});