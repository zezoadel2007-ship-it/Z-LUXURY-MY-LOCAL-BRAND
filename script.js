var brand = {
  name: "Z Luxury",
  owner: "Zeyad Ahmed Adel",
  founded: 2025
};

var bestSellers = [
  "Bleu de Chanel",
  "Oud for Greatness",
  "Tom Ford Ombre Leather"
];

function getWelcomeMessage() {
  return "Welcome to " + brand.name + ", founded by " + brand.owner + " in " + brand.founded + ".";
}

console.log(getWelcomeMessage());
console.log("Best sellers:", bestSellers);

var trailDot = document.getElementById("trailDot");

function updateTrail() {
  var scrollTop = window.scrollY;
  var docHeight = document.documentElement.scrollHeight - window.innerHeight;
  var percent = 0;

  if (docHeight > 0) {
    percent = scrollTop / docHeight;
  }

  trailDot.style.top =
    (percent * document.documentElement.scrollHeight) + "px";
}

window.addEventListener("scroll", updateTrail);
updateTrail();

var newsletterForm = document.getElementById("newsletterForm");
var formMsg = document.getElementById("formMsg");

newsletterForm.addEventListener("submit", function (e) {
  e.preventDefault();

  var email = document.getElementById("email").value;

  if (email.includes("@")) {
    formMsg.textContent =
      "Thank you — " + email + ". Taking you to our contact page...";

    setTimeout(function () {
      window.location.href = "contact.html";
    }, 1500);
  } else {
    formMsg.textContent = "Please enter a valid email.";
  }
});
