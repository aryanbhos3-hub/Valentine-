const yes = document.getElementById("yes");
const no = document.getElementById("no");
const msg = document.getElementById("msg");

yes.onclick = () => {
  msg.innerHTML = "Yayyy 💖 I knew it 😭❤️";
};

no.onmouseover = () => {
  const x = Math.random() * 160 - 80;
  const y = Math.random() * 160 - 80;
  no.style.transform = `translate(${x}px, ${y}px)`;
};