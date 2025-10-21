const canvas = document.getElementById("matrix");
if (canvas) {
  const ctx = canvas.getContext("2d");
  canvas.height = window.innerHeight;
  canvas.width = window.innerWidth;

  const letras = "ESC TECNICA NUMERO 5 INFORMATICA".split("");
  const fontSize = 16;
  const columnas = Math.floor(canvas.width / fontSize);
  const gotas = Array(columnas).fill(1);

  function dibujar() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "limegreen";
    ctx.font = fontSize + "px monospace";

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
    formLogin.style.display = "block";
    formRegistro.style.display = "none";
    btnLogin.classList.add("activo");
    btnRegistro.classList.remove("activo");
  });

  btnRegistro.addEventListener("click", () => {
    formLogin.style.display = "none";
    formRegistro.style.display = "block";
    btnRegistro.classList.add("activo");
    btnLogin.classList.remove("activo");
  });
}

if (formRegistro) {
  formRegistro.addEventListener("submit", e => {
    e.preventDefault();
    const nuevoUsuario = document.getElementById("nuevo-usuario").value.trim();
    const nuevaPass = document.getElementById("nueva-pass").value.trim();

    if (nuevoUsuario === "" || nuevaPass === "") {
      alert("⚠️ Por favor completá todos los campos para registrarte.");
      return;
    }

    localStorage.setItem("usuarioRegistrado", nuevoUsuario);
    localStorage.setItem("passwordRegistrada", nuevaPass);

    localStorage.setItem("fotoPerfil", "https://cdn-icons-png.flaticon.com/512/149/149071.png");

    alert("✅ Usuario registrado correctamente. Ahora podés iniciar sesión.");
    formRegistro.reset();

    btnLogin.click();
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
      alert(`✅ Bienvenido ${usuario}.`);

      setTimeout(() => {
        window.location.href = "index.html";
      }, 2000);
    } else {
      alert("❌ Usuario o contraseña incorrectos.");
    }
  });
}
