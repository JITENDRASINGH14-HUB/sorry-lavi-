// Typing effect
const text = "I am really really sorry 💔\nWill you forgive me?";
let i = 0;
const typing = document.getElementById("typing");

(function type() {
  if (i < text.length) {
    typing.innerHTML += text[i] === "\n" ? "<br>" : text[i];
    i++;
    setTimeout(type, 60);
  }
})();

// No button escape
const noBtn = document.getElementById("noBtn");
function moveBtn() {
  noBtn.style.left = Math.random() * (innerWidth - 100) + "px";
  noBtn.style.top = Math.random() * (innerHeight - 100) + "px";
}
noBtn.addEventListener("mouseover", moveBtn);
noBtn.addEventListener("touchstart", moveBtn);

// Yes button kiss + redirect
document.getElementById("yesBtn").onclick = () => {
  const kiss = document.getElementById("kiss");
  kiss.style.left = "50%";
  kiss.style.top = "50%";
  kiss.style.opacity = 1;

  setTimeout(() => {
    window.location.href = "forgiven.html";
  }, 900);
};