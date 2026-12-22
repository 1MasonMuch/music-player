// 1. Grab the elements from the page
const button = document.getElementById("myButton");
const message = document.getElementById("message");

// 2. Define what happens on click
function handleClick() {
message.textContent = "Button was clicked!";
}

// 3. Connect the button to the function
button.addEventListener("click", handleClick);

// 1. Change text immediately when the page loads
const heading = document.getElementById("main-heading");
heading.textContent = "Updated Title";

// 2. Change text when a button is clicked
const message = document.getElementById("message");
const button = document.getElementById("change-btn");

function updateMessage() {
message.textContent = "The text has been updated!";
}

button.addEventListener("click", updateMessage);
