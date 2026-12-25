// PERSONALIZA AQUÍ los nombres, recuerdos, fechas e imágenes.
const coupleNames = {
  one: "Escarlet",
  two: "Sebas"
};

// Para agregar una foto: guarda el archivo dentro de la carpeta img
// y escribe, por ejemplo, image: "img/recuerdo-1.jpg".
// Si dejas image vacío, se mostrará el símbolo decorativo.

const memories = [
  {
    
    title: "Nuestra primera cita ❤️",
    description: "Uno de los días más especiales de nuestra historia. Recuerdo aquella primera cita, cuando te pregunté si querías ser mi novia y después te invité a comer. Terminamos con una pizza que no te comiste y que, para no desperdiciarla, acabamos regalándole a una persona en la calle. Tal vez no fue la cita más perfecta, pero sí una de las más bonitas, porque fue el comienzo de nosotros. 🍕❤️",
    date: "El comienzo de nuestra historia",
    image: "img/recuerdo-1.jpeg"
  },
  {
    title: "Por mañosos 🚔",
    description: "¿Quién diría que nuestras travesuras terminarían llevándonos con la policía? 😂 .",
    date: "Una aventura que no olvidaremos",
    image: "img/recuerdo-2.jpeg"
  },
  {
    title: "Un poquito de amor en cada comida 🍱",
    description: "Recuerdo aquellas veces en las que te llevaba la comida que preparaba mi mamá. Puede parecer algo sencillo, pero para mí era una manera de compartir contigo un poquito de mi hogar y demostrarte mi cariño. Porque muchas veces el amor también se demuestra con pequeños detalles. ❤️",
    date: "Hecho con cariño",
    image: "img/recuerdo-3.jpg"
  },
  {
    title: "El Grinch nos estaba viendo 🎄😂",
    description: "Aquella vez que fuimos al cine a ver al Grinch. Aunque se suponía que nosotros íbamos a verlo a él, creo que él terminó viéndonos a nosotros. 😂.",
    date: "Una película para recordar",
    image: "img/recuerdo-4.jpeg"
  },
  {
    title: "Un boleto 🎸",
    description: "Nunca voy a olvidar aquella vez que te regalé tu boleto para ver a Zoé. Aunque al final no pudiste ir, ese día terminó convirtiéndose en otro recuerdo especial para nosotros, porque nos quedamos en Chamilpa compartiendo nuestro tiempo. 🎶❤️",
    date: "Me viste roncar",
    image: "img/recuerdo-5.jpeg"
  },
  {
    title: "El Monumento a la Revolución 🏛️",
    description: "Aquella salida al Monumento a la Revolución, otro lugar que ahora forma parte de nuestros recuerdos. Lo bonito no era solamente conocer lugares nuevos, sino tener la oportunidad de recorrerlos contigo.",
    date: "Cumplía años yo",
    image: "img/recuerdo-6.jpeg"
  },
  {
    title: "Hasta lo más alto por tu cumpleaños 🎂",
    description: "Cuando subimos a la Torre Latino por tu cumpleaños, con una vista increíble y un momento que se quedó guardado en nuestra historia. Me gusta recordar que pudimos compartir ese día y crear otro recuerdo que siempre tendrá un significado especial. 🌆❤️",
    date: "Dijiste que de bebé fuiste con tus papás",
    image: "img/recuerdo-7.jpeg"
  },
  {
    title: "Detalles que vienen del corazón 🎁",
    description: "Cada uno de los regalos que me has dado tiene algo especial. No solamente por lo que son, sino porque detrás de ellos está el tiempo, el cariño y la intención con la que los elegiste. Son pequeños pedacitos de nuestra historia que guardo con mucho amor chaparrita. ❤️",
    date: "Gracias por todo",
    image: "img/recuerdo-8.jpeg"
  },
  {
    title: "Todas nuestras salidas 🍔🍟",
    description: "Todas esas salidas, comidas, pláticas y momentos en los que simplemente disfrutábamos estar juntos. No importaba tanto el lugar ni lo que fuéramos a comer, porque muchas veces los mejores recuerdos nacen de los planes más sencillos.",
    date: "Tu pozole",
    image: "img/recuerdo-9.jpeg"
  },
  {
    title: "Cuando viniste a la ciudad 🌃❤️",
    description: "Ya te extrañaba mucho y que vinieras fue muy especial. Hicimos lo que creo que nunca me imaginé hacer a tu lado. Nos faltaron un par de cosas, pero me encantó pasar todo el día a tu lado y verte antes de que acabara el año.",
    date: "Te enojaste pero llegaste",
    image: "img/recuerdo-10.jpeg"
  },
  {
    title: "Admiro la persona que eres 🥹❤️",
    description: "Admiro muchísimo la fuerza que tienes para seguir adelante, incluso en los días más pesados. Quiero recordarte que cada paso que has dado ha valido la pena, que eres una persona increíble y que el mundo es un lugar mucho más bonito contigo aquí. Nunca olvides lo mucho que vales, todo lo que has superado y todo lo bonito que todavía te espera. ❤️✨",
    date: "Quisiera que el tiempo y la vida nos hubieran permitido algo distinto, pero hoy entiendo con calma que nos toca ser el recuerdo más bonito el uno del otro. Te amo, y justamente porque es un amor real, te deseo paz, libertad y un futuro tan hermoso como tú. Hasta siempre, en cada pedacito bonito que fuimos.",
    image: "img/recuerdo-11.jpeg"
  }

];


document.getElementById("nameOne").textContent = coupleNames.one;
document.getElementById("nameTwo").textContent = coupleNames.two;

const giftsContainer = document.getElementById("gifts");
const opened = new Set();
const positions = [
  { left: "46%", top: "105px" }, { left: "28%", top: "170px" },
  { left: "61%", top: "185px" }, { left: "39%", top: "225px" },
  { left: "70%", top: "265px" }, { left: "20%", top: "290px" },
  { left: "49%", top: "300px" }, { left: "34%", top: "350px" },
  { left: "63%", top: "365px" }, { left: "17%", top: "390px" },
  { left: "76%", top: "400px" }
];
const giftIcons = ["🎁","🎀","🧸","🎁","💝","🎁","🎀","🧸","💝","🎁","🎀"];

memories.forEach((memory, index) => {
  const button = document.createElement("button");
  button.className = "gift";
  button.type = "button";
  button.textContent = giftIcons[index];
  button.style.left = positions[index].left;
  button.style.top = positions[index].top;
  button.setAttribute("aria-label", `Abrir regalo ${index + 1}`);
  button.addEventListener("click", () => openMemory(index, button));
  giftsContainer.appendChild(button);
});

const modalElement = document.getElementById("memoryModal");
const memoryModal = new bootstrap.Modal(modalElement);

function openMemory(index, button) {
  const memory = memories[index];
  document.getElementById("memoryNumber").textContent =
    `RECUERDO ${String(index + 1).padStart(2, "0")} / 11`;
  document.getElementById("memoryTitle").textContent = memory.title;
  document.getElementById("memoryDescription").textContent = memory.description;
  document.getElementById("memoryDate").textContent = memory.date;

  const photo = document.getElementById("memoryPhoto");
  const fallback = document.getElementById("photoFallback");
  if (memory.image) {
    photo.src = memory.image;
    photo.alt = memory.title;
    photo.style.display = "block";
    fallback.style.display = "none";
    photo.onerror = () => {
      photo.style.display = "none";
      fallback.style.display = "block";
    };
  } else {
    photo.removeAttribute("src");
    photo.style.display = "none";
    fallback.style.display = "block";
  }

  opened.add(index);
  button.classList.add("opened");
  button.setAttribute("aria-label", `Recuerdo ${index + 1} abierto`);
  document.getElementById("progressText").textContent = `${opened.size} de 11`;
  document.getElementById("progressBar").style.width = `${(opened.size / 11) * 100}%`;
  document.getElementById("progressBar").setAttribute("aria-valuenow", String(opened.size));
  memoryModal.show();
}

/* ==================================
   ACCESO A LOS RECUERDOS
================================== */

const formAcceso = document.getElementById("formAcceso");

formAcceso.addEventListener("submit", function(e) {
    e.preventDefault();

    const password = document.getElementById("passwordAcceso").value;

    // CAMBIA AQUÍ TU CONTRASEÑA
    const claveCorrecta = "613millones";

    if (password === claveCorrecta) {

        document.getElementById("pantallaAcceso").style.display = "none";

        document.getElementById("contenidoPrincipal").style.display = "block";

    } else {

        document.getElementById("mensajeAcceso").textContent =
            "🎅 ¡Ups! Santa dice que esa contraseña no es correcta.";

        document.getElementById("passwordAcceso").value = "";

    }
});
