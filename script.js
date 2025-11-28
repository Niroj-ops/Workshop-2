console.log("js")
// MOBILE MENU TOGGLE
const menuButton = document.getElementById('menu-button');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
    navLinks.classList.toggle('open');

    const expanded = navLinks.classList.contains('open');
    menuButton.setAttribute("aria-expanded", expanded);
    menuButton.textContent = expanded ? "✕" : "☰";
});

// FORM VALIDATION
const contactForm = document.getElementById('contact-form-id');
const messageDiv = document.getElementById('form-message');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (name === "" || email === "") {
        messageDiv.textContent = "Please fill out all required fields.";
        messageDiv.style.color = "red";
    } else {
        messageDiv.textContent = "Thank you! Your message has been sent.";
        messageDiv.style.color = "green";
        contactForm.reset();
    }
});