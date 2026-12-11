// CONTACT FORM INTERACTION

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    // Prevent the browser from reloading the page
    event.preventDefault();

    // Open the confirmation page
    window.location.href = "sent.html";

});