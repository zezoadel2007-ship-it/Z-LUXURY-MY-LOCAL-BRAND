function buildMessage(name, email, message) {
  return {
    name: name,
    email: email,
    message: message
  };
}

var contactForm = document.getElementById("contactForm");
var contactMsg = document.getElementById("contactMsg");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value;
  var email = document.getElementById("cemail").value;
  var message = document.getElementById("message").value;

  var customerMessage = buildMessage(name, email, message);

  var cleanName = customerMessage.name.trim();

  contactMsg.textContent = "Thanks " + cleanName + ", we got your message and we'll reply soon.";
  contactForm.reset();
});