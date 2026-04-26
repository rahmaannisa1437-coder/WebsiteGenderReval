const button = document.getElementById("openBtn");
const envelope = document.getElementById("envelope");
const container = document.getElementById("container");

function openInvitation() {

  envelope.style.transform = "scale(1.2)";

  setTimeout(() => {
    container.classList.add("fade-out");
  }, 300);

  setTimeout(() => {
    window.location.href = "home.html";
  }, 800);

}

button.addEventListener("click", openInvitation);
envelope.addEventListener("click", openInvitation);