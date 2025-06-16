// Namespace setup
var NX = NX || {};
var NXFORM = NXFORM || {};
NXFORM.DOM = {};
NXFORM.VALIDATION = {};
NXFORM.DATA = {};

NX.log = function (data1, data2) {
  if (data1) console.log(data1);
  if (data2) console.log(data2);
};

NX.uniqueID = function () {
  return "xxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = (Math.random() * 16) | 0,
      v = c == "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

// Validate name
NXFORM.VALIDATION.validateName = function (value) {
  return value.trim() !== "";
};

// Validate email
NXFORM.VALIDATION.validateEmail = function (value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

// Validate message
NXFORM.VALIDATION.validateMessage = function (value) {
  return value.trim().length >= 10;
};

// Show validation errors
NXFORM.DOM.validateForm = function () {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  let isValid = true;

  // Name
  if (!NXFORM.VALIDATION.validateName(name)) {
    document.getElementById("nameError").innerText = "Name is required.";
    isValid = false;
  } else {
    document.getElementById("nameError").innerText = "";
  }

  // Email
  if (!NXFORM.VALIDATION.validateEmail(email)) {
    document.getElementById("emailError").innerText = "Invalid email.";
    isValid = false;
  } else {
    document.getElementById("emailError").innerText = "";
  }

  // Message
  if (!NXFORM.VALIDATION.validateMessage(message)) {
    document.getElementById("messageError").innerText = "Message too short.";
    isValid = false;
  } else {
    document.getElementById("messageError").innerText = "";
  }

  return isValid;
};

// AJAX submit
NXFORM.DOM.handleSubmit = function () {
  if (!NXFORM.DOM.validateForm()) {
    NX.log("Validation failed");
    return;
  }

  const formMessage = document.getElementById("formMessage");
  formMessage.innerHTML = '<p class="loading">Sending message...</p>';

  const data = {
    id: NX.uniqueID(),
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim(),
  };

  NX.log("Sending data:", data);

  fetch("https://httpbin.org/post", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
    .then((res) => res.json())
    .then((response) => {
      NX.log("Server response:", response);
      formMessage.innerHTML =
        '<p class="success">Message sent successfully!</p>';
      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("message").value = "";
    })
    .catch((err) => {
      NX.log("Error:", err);
      formMessage.innerHTML =
        '<p class="error">Failed to send message. Please try again.</p>';
    });
};
