const canvas = document.getElementById("matrix");
if (canvas) {
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const letras = "ESC TECNICA NUMERO 5 INFORMATICA".split("");
  const fontSize = 16;
  const columnas = Math.floor(canvas.width / fontSize);
  const gotas = Array(columnas).fill(1);

  function dibujar() {
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "limegreen";
    ctx.font = fontSize + "px 'Press Start 2P', monospace";

    for (let i = 0; i < gotas.length; i++) {
      const texto = letras[Math.floor(Math.random() * letras.length)];
      ctx.fillText(texto, i * fontSize, gotas[i] * fontSize);
      if (gotas[i] * fontSize > canvas.height && Math.random() > 0.975) gotas[i] = 0;
      gotas[i]++;
    }
  }
  setInterval(dibujar, 40);
}

const btnLogin = document.getElementById("btn-login");
const btnRegistro = document.getElementById("btn-registro");
const formLogin = document.getElementById("login-form");
const formRegistro = document.getElementById("registro-form");

if (btnLogin && btnRegistro && formLogin && formRegistro) {
  btnLogin.addEventListener("click", () => {
    formLogin.style.display = "flex";
    formRegistro.style.display = "none";
    btnLogin.classList.add("activo");
    btnRegistro.classList.remove("activo");
  });

  btnRegistro.addEventListener("click", () => {
    formLogin.style.display = "none";
    formRegistro.style.display = "flex";
    btnRegistro.classList.add("activo");
    btnLogin.classList.remove("activo");
  });
}

if (formRegistro) {
  formRegistro.addEventListener("submit", e => {
    e.preventDefault();
    const usuario = document.getElementById("nuevo-usuario").value.trim();
    const pass = document.getElementById("nuevo-password").value.trim();

    if (usuario === "" || pass === "") {
      alert("⚠️ Completá todos los campos.");
      return;
    }

    localStorage.setItem("usuarioRegistrado", usuario);
    localStorage.setItem("passwordRegistrada", pass);
    localStorage.setItem("fotoPerfil", "https://cdn-icons-png.flaticon.com/512/456/456212.png");

    alert(`🎉 Bienvenido ${usuario}, tu cuenta fue creada correctamente.`);
    mostrarPerfil(usuario);
  });
}

if (formLogin) {
  formLogin.addEventListener("submit", e => {
    e.preventDefault();
    const usuario = document.getElementById("usuario").value.trim();
    const pass = document.getElementById("password").value.trim();

    const registrado = localStorage.getItem("usuarioRegistrado");
    const clave = localStorage.getItem("passwordRegistrada");

    if (usuario === "" || pass === "") {
      alert("⚠️ Completá todos los campos.");
      return;
    }

    if (usuario === registrado && pass === clave) {
      localStorage.setItem("usuarioLogueado", usuario);
      alert(`✅ Bienvenido ${usuario}`);
      mostrarPerfil(usuario);

      setTimeout(() => {
        window.location.href = "index.html";
      }, 2000);
    } else {
      alert("❌ Usuario o contraseña incorrectos.");
    }
  });
}

function mostrarPerfil(usuario) {
  let perfil = document.querySelector(".miniperfil");
  if (!perfil) {
    perfil = document.createElement("div");
    perfil.classList.add("miniperfil");
    perfil.innerHTML = `
      <img src="${localStorage.getItem("fotoPerfil")}" alt="perfil" class="avatar">
      <span>${usuario}</span>
    `;
    document.body.appendChild(perfil);
  }
}
