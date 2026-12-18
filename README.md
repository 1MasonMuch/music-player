// 1. Grab the elements from the page
const button = document.getElementById("myButton");
const message = document.getElementById("message");

// 2. Define what happens on click
function handleClick() {
message.textContent = "Button was clicked!";
}

// 3. Connect the button to the function
button.addEventListener("click", handleClick);
