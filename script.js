
// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const formStatus = document.getElementById("formStatus");

        if (!name || !email || !subject || !message) {
            formStatus.textContent = "Please fill in all the fields.";
            formStatus.style.color = "red";
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            formStatus.textContent = "Please enter a valid email address.";
            formStatus.style.color = "red";
            return;
        }

        formStatus.textContent =
            "Thank you, " + name + "! Your form has been submitted successfully.";

        formStatus.style.color = "green";

        contactForm.reset();

    });

}
