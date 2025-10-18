document.addEventListener("DOMContentLoaded", () => {
  const nombreAmor = localStorage.getItem("nombreAmor") || "mi amor";

  const pregunta = document.getElementById("pregunta");
  const btnSi = document.getElementById("btnSi");
  const btnNo = document.getElementById("btnNo");
  const notificacion = document.getElementById("notificacion");
  const mensaje = document.getElementById("mensaje");
  const img = document.getElementById("imagenRespuesta");
  const btnContinuar = document.getElementById("btnContinuar");
  const contenedorPreguntas = document.getElementById("contenedorPreguntas");
  const final = document.getElementById("final");
  
  const audioSi = new Audio('sonido_si.mp3');
  const audioFinal = new Audio('sonido_final.mp3');

  const datos = [
    {
      pregunta: `Aunque estemos a kilómetros, ${nombreAmor}, ¿me sentiste cerquita de ti hoy? ❤️‍🩹`,
      si: "Yo también te sentí conmigo a cada segundo. ¡Esta distancia no es nada para nosotros! 😍",
      no: "Ay... yo sí te sentí muy cerca. Quizás tengo que abrazar más fuerte mi almohada. 🥺"
    },
    {
      pregunta: "Si te dijera que tu sonrisa mejora mis días, ¿me regalarías una ahora? 😊",
      si: "Sabía que sí, tu sonrisa es mi lugar favorito. 💕",
      no: "Qué pena… la mía solo aparece cuando pienso en ti. 💔"

    },
    {
      pregunta: `¿Te imaginas el abrazo GIGANTE que nos vamos a dar cuando nos volvamos a ver? 🤗`,
      si: "¡Pienso en ese abrazo todos los días! Estoy contando los segundos para no soltarte nunca más.",
      no: "Pero... si es lo que más he estado esperando. ¿Ya no lo quieres? 😭"
    },
    {
      pregunta: `${nombreAmor}, ¿crees que nuestro amor es más grande que toda esta distancia? 🌍`,
      si: "Sabía que sentías lo mismo. Contigo, siento que podemos conquistar el mundo entero. 💞",
      no: "No digas eso, nuestro amor puede con esto y más. Yo confío en nosotros. 💔"
    },
    {
      pregunta: "¿Me prometes que aunque la vida cambie, no dejarás de sentir lo mismo por mí? 🌸",
      si: "Entonces ya tengo la promesa más bonita de todas. 💕",
      no: "Yo sí lo prometo… porque lo que siento no se apaga. 💔"

    }
  ];
  // --- FIN DE LAS MODIFICACIONES ---

  let indice = 0;
  let respondioSi = false;

  function efectoEscritura(elemento, texto, velocidad = 80) {
    let i = 0;
    elemento.textContent = '';
    const intervalo = setInterval(() => {
      if (i < texto.length) {
        elemento.textContent += texto.charAt(i);
        i++;
      } else {
        clearInterval(intervalo);
      }
    }, velocidad);
  }

  function iniciarPregunta() {
    efectoEscritura(pregunta, datos[indice].pregunta);
  }

  iniciarPregunta();

  btnNo.addEventListener("mouseover", () => {
    const contenedorRect = contenedorPreguntas.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();
    let newX = Math.random() * (contenedorRect.width - btnRect.width);
    let newY = Math.random() * (contenedorRect.height - btnRect.height);
    if(newX < 0) newX = 0;
    if(newY < 0) newY = 0;
    btnNo.style.position = 'absolute';
    btnNo.style.left = `${newX}px`;
    btnNo.style.top = `${newY}px`;
  });

  btnSi.addEventListener("click", () => {
    audioSi.play();
    mostrarNotificacion(datos[indice].si, "Gen.png"); // Recuerda tener tus imágenes
    respondioSi = true;
  });

  btnNo.addEventListener("click", () => {
    mostrarNotificacion(datos[indice].no, "ratita.jpg"); // Recuerda tener tus imágenes
    respondioSi = false;
  });

  btnContinuar.addEventListener("click", () => {
    notificacion.classList.add("oculto");
    
    if (respondioSi) {
      indice++;
      if (indice < datos.length) {
        contenedorPreguntas.classList.add('desvanecer-salida');
        setTimeout(() => {
          iniciarPregunta();
          btnNo.style.position = 'relative'; 
          btnNo.style.left = 'auto';
          btnNo.style.top = 'auto';
          contenedorPreguntas.classList.remove('desvanecer-salida');
          contenedorPreguntas.classList.add('desvanecer-entrada');
        }, 500);
        setTimeout(() => contenedorPreguntas.classList.remove('desvanecer-entrada'), 1000);
      } else {
        mostrarPantallaFinal();
      }
    }
  });

  function mostrarPantallaFinal() {
    audioFinal.play();
    contenedorPreguntas.classList.add("oculto");
    final.classList.remove("oculto");
    document.getElementById("mensajeFinal").textContent = `Te amo más que a la distancia que nos separa, ${nombreAmor} 💞`;
    lanzarConfeti();
  }

  function mostrarNotificacion(texto, imagen) {
    mensaje.textContent = texto;
    img.src = imagen;
    notificacion.classList.remove("oculto");
  }

  function crearCorazon() {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon");
    const iconos = ["💖", "💞", "💘", "💝", "💕", "❤️"];
    corazon.textContent = iconos[Math.floor(Math.random() * iconos.length)];
    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.animationDuration = (Math.random() * 3 + 4) + 's';
    corazon.style.fontSize = (Math.random() * 20 + 15) + 'px';
    corazon.style.opacity = Math.random() * 0.7 + 0.3;
    document.body.appendChild(corazon);
    setTimeout(() => corazon.remove(), 7000);
  }
  setInterval(crearCorazon, 300);
  
  const confettiScript = document.createElement('script');
  confettiScript.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js';
  document.head.appendChild(confettiScript);

  function lanzarConfeti() {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };
    function randomInRange(min, max) { return Math.random() * (max - min) + min; }
    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) { return clearInterval(interval); }
      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  }
});