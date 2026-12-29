message = "Daughter of a black whole ";
function step() {
message = message.substr(1) + message.substr(0,1);
document.title = message.substr(0,15);
}

const url = window.location.href;
if (url.includes("online%20read")) {
  alert("Please read the caption at the bottom of the page carefully. By using this site you agree to everything in the caption. Do not skip the note in the book before reading.");
}



if (url.includes("indexg1")){
  document.addEventListener('click', () => { 
  document.getElementById('warning').style.display = "none"; 
  document.getElementById('sound').play();
 
  });
}

if (url.includes("indexg2")){
  document.addEventListener('click', () => { 
  document.getElementById('warning').style.display = "none"; 
  document.getElementById('introduction').play();
  });
}

const video = document.getElementById('introduction');
if (video) {
  video.addEventListener("ended", () => {
    window.location.replace("indexg3.html");
  });
}


if (url.includes("indexg3")){
document.addEventListener('click', () => { 
document.getElementById('warning').style.display = "none"; 
});
}

if (url.includes("indexg4")){
document.addEventListener('click', () => { 
 window.location.replace("https://253-mathilde.github.io/My-story/online%20read")
});
}


if (url.includes("indexg5")){
document.addEventListener('click', () => { 
document.getElementById('warning').style.display = "none"; 
});
}

if (url.includes("indexg6")){
document.addEventListener('click', () => { 
document.getElementById('warning').style.display = "none"; 
});
}

if (url.includes("indexg7")){
document.addEventListener('click', () => { 
document.getElementById('warning').style.display = "none"; 
});
}

if (url.includes("indexg8")){
document.addEventListener('click', () => { 
 window.location.replace("https://253-mathilde.github.io/My-story/online%20read")
});
}

if (url.includes("indexg9")){
document.addEventListener('click', () => { 
 window.location.replace("https://253-mathilde.github.io/My-story/online%20read")
});
}

