// Contact form component
export const initContactForm = () => {
    const form = document.getElementById('contact-form');
    
    form.addEventListener('submit', handleSubmit);
    
    // Add input validation
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => validateInput(input));
    });
};

const validateInput = (input) => {
    const value = input.value.trim();
    const errorElement = input.nextElementSibling?.classList.contains('error-message')
        ? input.nextElementSibling
        : createErrorElement(input);
    
    let isValid = true;
    let errorMessage = '';
    
    switch (input.type) {
        case 'email':
            isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            errorMessage = 'Please enter a valid email address';
            break;
        case 'text':
            isValid = value.length >= 2;
            errorMessage = 'Please enter at least 2 characters';
            break;
        case 'textarea':
            isValid = value.length >= 10;
            errorMessage = 'Please enter at least 10 characters';
            break;
    }
    
    if (!isValid) {
        input.classList.add('invalid');
        errorElement.textContent = errorMessage;
    } else {
        input.classList.remove('invalid');
        errorElement.textContent = '';
    }
    
    return isValid;
};

const createErrorElement = (input) => {
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    input.parentNode.insertBefore(errorElement, input.nextSibling);
    return errorElement;
};

const handleSubmit = async (e) => {
    e.preventDefault();
    
    const form = e.target;
    const inputs = form.querySelectorAll('input, textarea');
    let isValid = true;
    
    // Validate all inputs
    inputs.forEach(input => {
        if (!validateInput(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        return;
    }
    
    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    try {
        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Show success message
        window.showModal(`
            <h2>Thank you!</h2>
            <p>Your message has been sent successfully.</p>
            <p>We'll get back to you soon.</p>
        `);
        
        // Reset form
        form.reset();
        
    } catch (error) {
        // Show error message
        window.showModal(`
            <h2>Error</h2>
            <p>Sorry, there was an error sending your message.</p>
            <p>Please try again later.</p>
        `);
    } finally {
        // Reset button state
        const submitButton = form.querySelector('button[type="submit"]');
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
}; 