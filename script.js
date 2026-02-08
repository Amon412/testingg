const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

function moveButton() {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseenter", moveButton);
noBtn.addEventListener("touchstart", moveButton);

yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
  <div style="
    display:flex;
    flex-direction:column;
    justify-content:center;
    align-items:center;
    height:100vh;
    background: linear-gradient(135deg, #ffb6c1, #ffe6ea);
    font-family: 'Pacifico', cursive;
  ">

      <h1 style="font-size:3.5rem; color:#ff3366;">I know you will </h1>
      <img src="https://i.imgur.com/8Km9tLL.png" style="width:250px;">
    </div>
  `;
});
