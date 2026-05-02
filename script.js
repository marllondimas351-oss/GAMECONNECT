function login() {
  const name = document.getElementById("username").value;
  if (name) {
    localStorage.setItem("user", name);
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("app").style.display = "block";
    document.getElementById("welcome").innerText = "Bem-vindo, " + name;
  }
}

window.onload = () => {
  const user = localStorage.getItem("user");
  if (user) {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("app").style.display = "block";
    document.getElementById("welcome").innerText = "Bem-vindo, " + user;
  }
};

// LIKE
function like(btn) {
  btn.innerText = "❤️ Curtido";
}

// MODAL
document.querySelectorAll(".open-live").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById("modal").style.display = "flex";
    document.getElementById("modal-content").innerHTML = `
      <h2>🔴 LIVE AO VIVO</h2>
      <img src="https://picsum.photos/600/300">
      <p>Chat: Muito top 🔥</p>
    `;
  });
});

function closeModal() {
  document.getElementById("modal").style.display = "none";
}