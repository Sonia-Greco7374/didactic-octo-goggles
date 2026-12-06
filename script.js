const form = document.getElementById("contactForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const message = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const messageError = document.getElementById("messageError");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    messageError.textContent = "";

    if (fullName.value.trim() === "") {
        nameError.textContent = "Name is required.";
        isValid = false;
    }

    if (email.value.trim() === "") {
        emailError.textContent = "Email is required.";
        isValid = false;
    } else if (!email.value.includes("@")) {
        emailError.textContent = "Enter a valid email address.";
        isValid = false;
    }

    if (phone.value.trim() === "") {
        phoneError.textContent = "Phone number is required.";
        isValid = false;
    }

    if (message.value.trim() === "") {
        messageError.textContent = "Message is required.";
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!");
        form.reset();
    }
});

/* Clear errors while user corrects fields */
fullName.addEventListener("input", () => {
    nameError.textContent = "";
});

email.addEventListener("input", () => {
    emailError.textContent = "";
});

phone.addEventListener("input", () => {
    phoneError.textContent = "";
});

message.addEventListener("input", () => {
    messageError.textContent = "";
});

/* Bonus: API Fetch */
document.getElementById("dogFactBtn").addEventListener("click", () => {

    fetch("https://dogapi.dog/api/v2/facts")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch dog fact.");
            }
            return response.json();
        })
        .then(data => {
            document.getElementById("dogFact").textContent =
                data.data[0].attributes.body;
        })
        .catch(error => {
            document.getElementById("dogFact").textContent =
                "Error: " + error.message;
        });
});