//define elements of html
const form = document.getElementById('sign-up-form');
const nameField = document.getElementById('name');
const phoneField = document.getElementById('phone');
const duluxField = document.getElementById('dulux');
const submitBtn = document.getElementById('form-submit-btn');

//validate form fields
const isName = (str) => {
    const nameValue = nameField.value.trim();
    if (nameValue === '') {
        throw('Name cannot be empty');
    }
    return true;
}

//validate phone number
const isPhone = (str) => {
    const phoneValue = phoneField.value.trim();
    const phoneRegex = /^[0-9]{10}$/; // Example: 10 digit number
    if (!phoneRegex.test(phoneValue)) {
        throw('Phone number must be a 10 digit number');
    }
    return true;
}

//validate dulux account
const isDulux = (str) => {
    const duluxValue = duluxField.value.trim();
    if (duluxValue === '') {
        throw('Dulux account cannot be empty');
    }
    return true;
}

//handle form submission
form.addEventListener('submit', function(event) {
    event.preventDefault(); //prevent default form submission

    try {
        //validate each field
        isName(nameField.value);
        isPhone(phoneField.value);
        isDulux(duluxField.value);

        //if all validations pass, submit the form (here we just log a message)
        console.log('Form submitted successfully!');
        form.submit(); 
    } catch (error) {
        //display error message
        alert(error);
    }
});

console.log('Form validation script loaded.');