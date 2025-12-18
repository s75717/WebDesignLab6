function validateNumericInput() {
    // Get the value of the age input field
    var age = document.forms["numericForm"]["age"].value;
    
    // Case 1: Check if the field is empty
    if (age == "") {
        alert("Age field cannot be empty.");
        return false;
    }
    
    // Case 2: Check if the input is numeric
    if (isNaN(age)) {
        alert("Please enter a valid numeric value");
        return false;
    }
    
    // Case 3: Check if the number is within the valid range
    if (age < 1 || age > 120) {
        alert("Please enter a number between 1 and 120.");
        return false;
    }
    
    // Case 4: If validation passes
    alert("Form submitted successfully!");
    return true;
}
