var submitted = false;

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('entryForm');
    const successMessage = document.getElementById('successMessage');
    const nameInput = document.getElementById('name');

    // When the iframe loads after submission (handled by the onload inline in HTML)
    // we can assume success for this simple use case.

    form.addEventListener('submit', function () {
        submitted = true;
        // Show success message immediately to give instant feedback
        successMessage.classList.remove('hidden');

        // Hide success message and reset after a short delay
        setTimeout(function () {
            form.reset();
            successMessage.classList.add('hidden');
            nameInput.focus(); // Ready for next entry
            submitted = false;
        }, 2000); // 2 seconds delay for faster throughput
    });
});
