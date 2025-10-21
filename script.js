document.addEventListener("DOMContentLoaded", () => {
  const tarjetas = document.querySelectorAll(".tarjeta-materia");
  tarjetas.forEach(tarjeta => {
    tarjeta.addEventListener("click", () => {
      tarjetas.forEach(t => {
        if (t !== tarjeta) t.classList.remove("activo");
      });
      tarjeta.classList.toggle("activo");
    });
  });

  const contadorEl = document.getElementById("contador");
  if (contadorEl) {
    const fechaObjetivo = new Date("Nov 5, 2025 00:00:00").getTime();
    setInterval(() => {
      const ahora = new Date().getTime();
      const distancia = fechaObjetivo - ahora;
      if (distancia < 0) {
        contadorEl.innerHTML = "¡La ExpoTec ha comenzado!";
        return;
      }
      const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
      const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
      const segundos = Math.floor((distancia % (1000 * 60)) / 1000);
      contadorEl.innerHTML = `Faltan ${dias}d ${horas}h ${minutos}m ${segundos}s para la ExpoTec.`;
    }, 1000);
  }
  const aulas = document.querySelectorAll(".aula");
  aulas.forEach(aula => {
    const encabezado = aula.querySelector(".encabezado");
    encabezado.addEventListener("click", () => {
      aulas.forEach(a => a.classList.remove("activa"));
      aula.classList.add("activa");
    });
  });

  // --- Botón de Login (animación Matrix) ---
  const btnLogin = document.getElementById("btnLogin");
  if (btnLogin) {
    btnLogin.addEventListener("click", () => {
      const canvas = document.getElementById("matrix");
      if (!canvas) { window.location.href = "login.html"; return; }

      canvas.style.display = "block";
      const ctx = canvas.getContext("2d");
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      const fontSize = 16;
      const columns = Math.floor(canvas.width / fontSize);
      const drops = Array(columns).fill(1);

      function draw() {
        ctx.fillStyle = "rgba(0,0,0,0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#0F0";
        ctx.font = fontSize + "px monospace";
        for (let i = 0; i < drops.length; i++) {
          const text = letters.charAt(Math.floor(Math.random() * letters.length));
          ctx.fillText(text, i * fontSize, drops[i] * fontSize);
          if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }

      const interval = setInterval(draw, 33);
      setTimeout(() => {
        clearInterval(interval);
        window.location.href = "login.html";
      }, 3000);
    });
  }

  const usuario = localStorage.getItem("usuarioLogueado");
  const foto = localStorage.getItem("fotoPerfil");
  const perfil = document.getElementById("perfil-usuario");
  const nombre = document.getElementById("nombreUsuario");
  const imagen = document.getElementById("fotoPerfil");

  if (usuario && perfil && nombre && imagen) {
    perfil.style.display = "flex";
    nombre.textContent = usuario;
    imagen.src = foto || "https://cdn-icons-png.flaticon.com/512/149/149071.png";
  }

});
