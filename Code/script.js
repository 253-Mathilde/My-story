message = "Daughter of a black whole ";
function step() {
message = message.substr(1) + message.substr(0,1);
document.title = message.substr(0,15);
}

const url = window.location.href;
if (url.includes("online%20read.html")) {
  alert();
  alert("Please read the caption at the bottom of the page carefully. By using this site you agree to everything in the caption. Do not skip the note in the book before reading.");
}