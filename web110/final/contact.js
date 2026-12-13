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

// SUBMIT FORM THROUGH FORMSPREE

contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;

    try {

        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {

            // Play the confirmation sound
            const sentSound = new Audio("audio/StreamSent.mp3");
            sentSound.play().catch(() => {});

            // Open confirmation page
            setTimeout(() => {
                window.location.href = "sent.html";
            }, 700);

        } else {

            alert("Sorry, your message could not be sent. Please try again.");
            submitButton.disabled = false;

        }

    } catch (error) {

        alert("Unable to send your message. Please check your connection and try again.");
        submitButton.disabled = false;

    }

});