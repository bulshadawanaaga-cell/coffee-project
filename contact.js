
const messages = [];

const form = document.querySelector("form");
const nameInput = document.querySelector("input[type='text']");
const emailInput = document.querySelector("input[type='email']");
const messageInput = document.querySelector("textarea");

function isValidEmail(email) {
  return email.includes("@") && email.includes(".");
}


function handleSubmit(event) {
  event.preventDefault(); // stop page reload

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();


  if (name === "" || email === "" || message === "") {
    alert("All fields are required!");
    return;
  }

  if (!isValidEmail(email)) {
    alert("Please enter a valid email address!");
    return;
  }


  const userMessage = {
    userName: name,
    userEmail: email,
    userMessage: message
  };


  messages.push(userMessage);

  if (messages.length > 0) {
    alert("Message sent successfully!");
  }

  form.reset();
}

form.addEventListener("submit", handleSubmit);
