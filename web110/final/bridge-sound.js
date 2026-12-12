// WOODEN BRIDGE NAVIGATION SOUND

const bridgeSound = new Audio("audio/WoodenStepBridge.mp3");

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(event) {

        // Allow links to open in a new tab normally
        if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            event.button !== 0
        ) {
            return;
        }

        // Play the wooden bridge sound
        event.preventDefault();

        bridgeSound.currentTime = 0;
        bridgeSound.play().catch(() => {});

        // Allow a brief moment for the sound before navigating
        const destination = this.href;

        setTimeout(() => {
            window.location.href = destination;
        }, 500);

    });

});