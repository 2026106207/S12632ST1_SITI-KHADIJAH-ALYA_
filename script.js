// Print or Save E-Resume as PDF
function printResume() {
    window.print();
}

// Contact Form Validation
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("inquiryForm");
    const feedbackBox = document.getElementById("formFeedback");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("senderName").value.trim();
            const email = document.getElementById("senderEmail").value.trim();
            const message = document.getElementById("senderMessage").value.trim();

            if (name === "" || email === "" || message === "") {
                feedbackBox.style.display = "block";
                feedbackBox.style.backgroundColor = "#FDECEA";
                feedbackBox.style.color = "#A94442";
                feedbackBox.textContent = "Please complete all required fields before submitting.";
                return;
            }

            feedbackBox.style.display = "block";
            feedbackBox.style.backgroundColor = "#EDF7ED";
            feedbackBox.style.color = "#2E7D32";
            feedbackBox.textContent = "Thank you, " + name + "! Your inquiry has been validated and recorded.";
            contactForm.reset();
        });
    }
});