const themeToggle = document.getElementById("themeToggle");
const registrationForm = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");
const gradeForm = document.getElementById("gradeForm");
const marksInput = document.getElementById("marksInput");
const gradeResult = document.getElementById("gradeResult");
const toggleLabel = themeToggle.querySelector(".toggle-label");

function setTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    toggleLabel.textContent = isDark ? "Dark" : "Light";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
}

setTheme(localStorage.getItem("theme") === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", function () {
    const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";

    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
});

const requestExplanations = {
    frontend: "Frontend: HTML displays the login form, CSS styles it, and JavaScript collects the user's action before a request is sent.",
    backend: "Backend: Server-side code validates the request securely and decides whether the login attempt can proceed.",
    database: "Database: The backend retrieves stored account information and compares credentials securely.",
    response: "Response: The backend sends a success or error result, and the frontend updates what the user sees."
};

const requestResult = document.getElementById("requestResult");
const requestSteps = document.querySelectorAll(".request-step");

requestSteps.forEach(function (button) {
    button.addEventListener("click", function () {
        requestSteps.forEach(function (step) {
            step.classList.remove("btn-primary");
            step.classList.add("btn-outline-primary");
        });

        button.classList.remove("btn-outline-primary");
        button.classList.add("btn-primary");
        requestResult.textContent = requestExplanations[button.dataset.step];
    });
});

registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const requiredFields = registrationForm.querySelectorAll("[required]");
    let firstInvalidField = null;

    requiredFields.forEach(function (field) {
        const isValid = field.checkValidity();
        field.classList.toggle("is-invalid", !isValid);

        if (!isValid && !firstInvalidField) {
            firstInvalidField = field;
        }
    });

    if (firstInvalidField) {
        formMessage.textContent = "Please enter a name, a valid email address and a course before submitting.";
        formMessage.classList.add("show-message", "message-error");
        firstInvalidField.focus();
        return;
    }

    const name = document.getElementById("studentName").value.trim();
    const course = document.getElementById("studentCourse").value;

    formMessage.textContent = "Registration example submitted for " + name + " on the " + course + " course.";
    formMessage.classList.remove("message-error");
    formMessage.classList.add("show-message");
});

const profileCard = document.getElementById("profileCard");
const profileMessage = document.getElementById("profileMessage");
const styleDescriptions = {
    ocean: "Ocean uses a blue gradient, rounded avatar, spacing and shadow to create visual hierarchy.",
    sunset: "Sunset replaces the colour palette while the HTML structure remains unchanged.",
    minimal: "Minimal removes the shadow and uses strong borders to show how CSS changes visual style."
};

document.querySelectorAll(".style-choice").forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedStyle = button.dataset.styleChoice;

        profileCard.dataset.style = selectedStyle;
        profileMessage.textContent = styleDescriptions[selectedStyle];

        document.querySelectorAll(".style-choice").forEach(function (choice) {
            choice.classList.toggle("active", choice === button);
        });
    });
});

const bootstrapMessage = document.getElementById("bootstrapMessage");

document.querySelectorAll(".bootstrap-info").forEach(function (button) {
    button.addEventListener("click", function () {
        bootstrapMessage.textContent = button.dataset.message;
        bootstrapMessage.classList.add("show-message");
    });
});

gradeForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const marks = Number(marksInput.value);
    const isValidMark = marksInput.value !== "" && marksInput.checkValidity();

    marksInput.classList.toggle("is-invalid", !isValidMark);

    if (!isValidMark) {
        gradeResult.textContent = "Invalid marks. Please enter a whole number between 0 and 100.";
        gradeResult.classList.add("result-error");
        marksInput.focus();
        return;
    }

    let grade = "Fail";

    if (marks >= 80) {
        grade = "A - Excellent";
    } else if (marks >= 70) {
        grade = "B - Very Good";
    } else if (marks >= 60) {
        grade = "C - Good";
    } else if (marks >= 50) {
        grade = "D - Pass";
    }

    gradeResult.textContent = "Your marks: " + marks + ". Your grade: " + grade + ".";
    gradeResult.classList.remove("result-error");
});

const observedSections = document.querySelectorAll("#fullstack, #html, #css, #bootstrap, #javascript, #evidence");
const navLinks = document.querySelectorAll(".nav-link");

const navigationObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
            return;
        }

        navLinks.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
    });
}, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

observedSections.forEach(function (section) {
    navigationObserver.observe(section);
});
