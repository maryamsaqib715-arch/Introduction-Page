// Contact Form

const form = document.querySelector("form");

form.addEventListener("submit", function(event) {

    // Page refresh hone se rokta hai
    event.preventDefault();

    // Form ki values lena
    let name = document.querySelector('input[type="text"]').value;
    let email = document.querySelector('input[type="email"]').value;
    let subject = document.querySelectorAll('input[type="text"]')[1].value;
    let message = document.querySelector("textarea").value;

    // Validation
    if (name === "" || email === "" || subject === "" || message === "") {

        alert("Please fill all the fields.");

        return;
    }

    // Success Message
    alert("Thank you " + name + "!\n\nYour message has been sent successfully.");

    // Form clear
    form.reset();

});