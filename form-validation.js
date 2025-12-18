function validateForm() {
    // Get the value of the first name input field
    let fname = document.forms["myForm"]["fname"].value;
    
    // Check if the field is empty
    if (fname == "") {
        alert("First name must be filled out");
        return false;
    }
}
