const form = document.getElementById("contactForm");
const fields = form.querySelectorAll("input, select, textarea");
const messageBox = document.getElementById("message");
const counter = document.getElementById("charCounter");
const status = document.getElementById("statusMessage");

function getFieldName(field) {
    const label = form.querySelector(`label[for="${field.id}"]`);
    return label ? label.textContent.replace(":", "").trim() : field.name;
}

function showCounter() {
    const typed = messageBox.value.trim().length;
    const minNeeded = messageBox.minLength > 0 ? messageBox.minLength : 0;
    counter.textContent = `${typed} / ${minNeeded} characters`;
}

function isFieldValid(field) {
    const name = getFieldName(field);
    const text = field.value.trim();

    if (field.required && text === "") {
        status.textContent = `${name} is required.`;
        field.focus();
        return false;
    }

    if (field.minLength > 0 && text.length < field.minLength) {
        status.textContent = `${name} needs at least ${field.minLength} characters.`;
        field.focus();
        return false;
    }

    if (field.type === "email" && !field.checkValidity()) {
        status.textContent = `Enter a valid ${name.toLowerCase()}.`;
        field.focus();
        return false;
    }

    return true;
}

messageBox.addEventListener("input", showCounter);
showCounter();

form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.textContent = "";

    for (let i = 0; i < fields.length; i++) {
        if (!isFieldValid(fields[i])) {
            return;
        }
    }

    const userName = document.getElementById("fullName").value.trim();
    const method = document.getElementById("contactMethod").value;

    status.textContent = `Thanks, ${userName}! Preferred contact: ${method}.`;
    form.reset();
    showCounter();
});