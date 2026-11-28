// =========================
// Contact Us Page
// =========================


// =========================
// Select Form Elements
// =========================

const contactForm = document.getElementById("contactForm");

const fullName = document.getElementById("fullName");

const email = document.getElementById("email");

const phone = document.getElementById("phone");

const subject = document.getElementById("subject");

const message = document.getElementById("message");

const messageCount = document.getElementById("messageCount");

const submitBtn = document.getElementById("submitBtn");

const contactSuccessMessage = document.getElementById(
    "contactSuccessMessage"
);


// =========================
// Show Validation Error
// =========================

function showError(field, errorMessage) {

    const errorElement = document.getElementById(
        `${field.id}Error`
    );

    field.classList.remove("valid");

    field.classList.add("invalid");

    field.setAttribute("aria-invalid", "true");

    errorElement.textContent = errorMessage;

    return false;

}


// =========================
// Show Valid Field
// =========================

function showValid(field) {

    const errorElement = document.getElementById(
        `${field.id}Error`
    );

    field.classList.remove("invalid");

    field.classList.add("valid");

    field.setAttribute("aria-invalid", "false");

    errorElement.textContent = "";

    return true;

}


// =========================
// Clear Field Validation
// =========================

function clearFieldValidation(field) {

    const errorElement = document.getElementById(
        `${field.id}Error`
    );

    field.classList.remove("valid", "invalid");

    field.removeAttribute("aria-invalid");

    errorElement.textContent = "";

}


// =========================
// Validate Full Name
// =========================

function validateFullName() {

    const value = fullName.value.trim();


    if (value === "") {

        return showError(
            fullName,
            "Please enter your full name."
        );

    }


    if (value.length < 2) {

        return showError(
            fullName,
            "Name must contain at least 2 characters."
        );

    }


    if (value.length > 100) {

        return showError(
            fullName,
            "Name cannot exceed 100 characters."
        );

    }


    return showValid(fullName);

}


// =========================
// Validate Email Address
// =========================

function validateEmail() {

    const value = email.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (value === "") {

        return showError(
            email,
            "Please enter your email address."
        );

    }


    if (!emailPattern.test(value)) {

        return showError(
            email,
            "Please enter a valid email address."
        );

    }


    return showValid(email);

}


// =========================
// Validate Phone Number
// =========================

function validatePhone() {

    const value = phone.value.trim();


    // Phone Number Is Optional

    if (value === "") {

        clearFieldValidation(phone);

        return true;

    }


    const phonePattern = /^\+?[0-9\s()-]+$/;

    const digits = value.replace(/\D/g, "");


    if (
        !phonePattern.test(value) ||
        digits.length < 10 ||
        digits.length > 15
    ) {

        return showError(
            phone,
            "Please enter a valid phone number with 10 to 15 digits."
        );

    }


    return showValid(phone);

}


// =========================
// Validate Subject
// =========================

function validateSubject() {

    const value = subject.value;

    const validSubjects = [
        "course-inquiry",
        "learning-support",
        "technical-issue",
        "feedback",
        "general",
        "other"
    ];


    if (!validSubjects.includes(value)) {

        return showError(
            subject,
            "Please select a subject."
        );

    }


    return showValid(subject);

}


// =========================
// Validate Message
// =========================

function validateMessage() {

    const value = message.value.trim();


    if (value === "") {

        return showError(
            message,
            "Please enter your message."
        );

    }


    if (value.length < 10) {

        return showError(
            message,
            "Message must contain at least 10 characters."
        );

    }


    if (message.value.length > 1000) {

        return showError(
            message,
            "Message cannot exceed 1000 characters."
        );

    }


    return showValid(message);

}


// =========================
// Update Message Counter
// =========================

function updateMessageCounter() {

    const currentLength = message.value.length;

    const maximumLength = 1000;


    messageCount.textContent =
        `${currentLength} / ${maximumLength}`;


    messageCount.classList.toggle(
        "limit-reached",
        currentLength >= maximumLength
    );

}


// =========================
// Validate Complete Form
// =========================

function validateContactForm() {

    const isNameValid = validateFullName();

    const isEmailValid = validateEmail();

    const isPhoneValid = validatePhone();

    const isSubjectValid = validateSubject();

    const isMessageValid = validateMessage();


    return (
        isNameValid &&
        isEmailValid &&
        isPhoneValid &&
        isSubjectValid &&
        isMessageValid
    );

}


// =========================
// Real-Time Form Validation
// =========================

fullName.addEventListener("blur", validateFullName);

fullName.addEventListener("input", validateFullName);


email.addEventListener("blur", validateEmail);

email.addEventListener("input", validateEmail);


phone.addEventListener("blur", validatePhone);

phone.addEventListener("input", validatePhone);


subject.addEventListener("change", validateSubject);


message.addEventListener("blur", validateMessage);

message.addEventListener("input", function () {

    updateMessageCounter();

    validateMessage();

});


// =========================
// Contact Form Submission
// =========================

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();


    contactSuccessMessage.hidden = true;


    const isFormValid = validateContactForm();


    if (!isFormValid) {

        const firstInvalidField = contactForm.querySelector(
            ".invalid"
        );


        if (firstInvalidField) {

            firstInvalidField.focus();

        }


        return;

    }


    // Reset Contact Form

    contactForm.reset();


    // Clear All Field Validation

    const formFields = [
        fullName,
        email,
        phone,
        subject,
        message
    ];


    formFields.forEach(function (field) {

        clearFieldValidation(field);

    });


    // Reset Message Character Counter

    updateMessageCounter();


    // Display Success Message

    contactSuccessMessage.hidden = false;


    // Scroll to Success Message

    contactSuccessMessage.scrollIntoView({

        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",

        block: "nearest"

    });

});


// =========================
// Initialize Contact Form
// =========================

updateMessageCounter();

submitBtn.disabled = false;



// =========================
// Hide Success Message
// When User Edits the Form
// =========================

contactForm.addEventListener("input", function () {

    contactSuccessMessage.hidden = true;

});

contactForm.addEventListener("change", function () {

    contactSuccessMessage.hidden = true;

});