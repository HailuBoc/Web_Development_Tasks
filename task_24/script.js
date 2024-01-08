// Task 24: Form Handling with JavaScript

const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");
const formData = document.getElementById("formData");

// Form validation
function validateForm(event) {
    event.preventDefault();
    
    // Clear previous errors
    document.querySelectorAll(".error").forEach(error => error.textContent = "");
    successMessage.style.display = "none";
    formData.style.display = "none";
    
    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();
    const agree = document.getElementById("agree").checked;
    
    let isValid = true;
    
    // Validate name
    if (name === "") {
        document.getElementById("nameError").textContent = "Name is required";
        isValid = false;
    } else if (name.length < 3) {
        document.getElementById("nameError").textContent = "Name must be at least 3 characters";
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        document.getElementById("emailError").textContent = "Email is required";
        isValid = false;
    } else if (!emailRegex.test(email)) {
        document.getElementById("emailError").textContent = "Please enter a valid email";
        isValid = false;
    }
    
    // Validate phone (optional but if provided, must be valid)
    if (phone !== "") {
        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(phone.replace(/\D/g, ""))) {
            document.getElementById("phoneError").textContent = "Please enter a valid 10-digit phone number";
            isValid = false;
        }
    }
    
    // Validate message
    if (message === "") {
        document.getElementById("messageError").textContent = "Message is required";
        isValid = false;
    } else if (message.length < 10) {
        document.getElementById("messageError").textContent = "Message must be at least 10 characters";
        isValid = false;
    }
    
    // Validate checkbox
    if (!agree) {
        document.getElementById("agreeError").textContent = "You must agree to the terms";
        isValid = false;
    }
    
    // If valid, show success message and form data
    if (isValid) {
        successMessage.style.display = "block";
        formData.style.display = "block";
        
        const dataContent = document.getElementById("dataContent");
        dataContent.innerHTML = `
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong> ${message}</p>
        `;
        
        console.log("Form Data:", {
            name: name,
            email: email,
            phone: phone,
            subject: subject,
            message: message
        });
    }
}

// Add event listener to form
form.addEventListener("submit", validateForm);
