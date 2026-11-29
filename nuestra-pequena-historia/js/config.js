// ===== CONFIGURACIÓN EDITABLE =====
const CONFIG = {
  startDate: "2026-10-24T00:00:00",        // inicio del noviazgo
  secretWord: "Perdon",                    // palabra secreta (no distingue mayúsculas ni tildes)
  heroPhoto: "assets/images/foto-04.jpg",
  finalPhoto: "assets/images/foto-05.jpg",
  song: {
    title: "Disfruto", artist: "Carla Morrison",
    audioSrc: "",                          // opcional: "assets/music/disfruto.mp3" (activa reproductor)
    spotify: "https://open.spotify.com/search/Disfruto%20Carla%20Morrison",
    youtube: "https://www.youtube.com/results?search_query=Disfruto+Carla+Morrison"
  },
  timelineIntro: "Hay días que se quedan conmigo para siempre. Estos son algunos de los nuestros.",
  timeline: [
    { date: "2 de octubre de 2026", title: "El día que la vida nos cruzó", text: "Nos conocimos en el Centro Comercial Fabricato, sin imaginar que aquel encuentro iba a convertirse en uno de mis recuerdos favoritos.", photos: ["assets/images/foto-11.jpg"] },
    { date: "16 de octubre de 2026", title: "Nuestra primera cita", text: "Ese día confirmé que quería seguir descubriendo todo lo bonito que hay en ti.", photos: [], video: "assets/video/primera-cita.mp4" },
    { date: "24 de octubre de 2026", title: "Cuando empezó lo nuestro", text: "Elegimos intentarlo juntos. Desde entonces, hasta el camino más sencillo se siente distinto si lo comparto contigo.", photos: ["assets/images/foto-04.jpg"] }
  ],
  fitParagraphs: [
    "Creo que encajamos porque, aunque somos diferentes en muchas cosas, hay algo en ti que me gusta y me hace querer seguir conociéndote cada día más.",
    "Me gusta tu forma de ser, lo tierna que puedes llegar a ser, tus ocurrencias, tus celos, tu manera de consentirme y hasta esas pequeñas cosas tuyas que a veces me sacan una sonrisa sin que te des cuenta.",
    "Yo sé que tampoco soy perfecto, tengo mi carácter, mi orgullo y mis cosas por mejorar, pero también tengo muchas ganas de hacer las cosas bien contigo.",
    "Me gusta que podamos salir, hablar de cualquier cosa, compartir momentos y crear recuerdos que quizás para otras personas sean simples, pero para nosotros significan mucho.",
    "No somos iguales, y tampoco quiero que lo seamos. Me gusta que cada uno tenga su manera de pensar y de ser.",
    "Al final, no se trata de tener una relación perfecta, sino de que los dos pongamos de nuestra parte, nos cuidemos, nos respetemos y tengamos ganas de seguir eligiéndonos.",
    "Y sinceramente, me gusta mucho que seas tú con quien estoy viviendo esta historia. ❤️"
  ],
  // Agrega fotos aquí: { src, caption }
  photos: [
    { src: "assets/images/foto-04.jpg", caption: "Tú y yo, y un recuerdo que siempre me hace sonreír ❤️", featured: true },
    { src: "assets/images/foto-05.jpg", caption: "Hasta cuando te escondes, me encanta tenerte cerquita" },
    { src: "assets/images/foto-08.jpg", caption: "A tu lado, lo sencillo también se vuelve recuerdo" },
    { src: "assets/images/foto-03.jpg", caption: "No sé qué tiene esta foto; simplemente me gusta porque estás tú" },
    { src: "assets/images/foto-06.jpg", caption: "Esa forma tan tuya de ser, que no cambiaría por nada" },
    { src: "assets/images/foto-01.jpg", caption: "Un día cualquiera que terminó siendo uno de mis recuerdos favoritos" },
    { src: "assets/images/foto-07.jpg", caption: "Qué bonito es poder compartir un pedacito de vida contigo" },
    { src: "assets/images/foto-10.jpg", caption: "Nos quedan tantos lugares y tantas historias por descubrir" },
    { src: "assets/images/foto-09.jpg", caption: "Si es contigo, hasta el camino se vuelve destino" },
    { src: "assets/images/foto-02.jpg", caption: "Me gusta saber que puedo contar contigo" },
    { src: "assets/images/foto-12.jpg", caption: "Un pedacito de mí, guardado aquí para ti" },
    { src: "assets/images/foto-11.jpg", caption: "Hasta los lugares de siempre se ven distintos contigo" },
    { src: "assets/images/foto-13.jpg", caption: "A veces basta mirar hacia arriba y tenerte al lado" }
  ],
  details: [
    ["💌", "Esa forma de llamarte", "Mi amor, siempre"], ["🏍️", "Nuestras salidas", "Que el camino nos encuentre juntos"],
    ["💬", "Nuestras conversaciones", "De esas que no quiero que terminen"], ["🌙", "Las noches tranquilas", "Cuando estar juntos ya es suficiente"],
    ["✨", "Lo que vamos viviendo", "Y todo lo bonito que aún nos espera"], ["☕", "Nuestra primera cita", "Un día que guardo con cariño"],
    ["📍", "El día que nos conocimos", "El comienzo de tantos recuerdos"]
  ],
  plans: [
    ["🏞️", "Perdernos por un pueblito"], ["🧳", "Hacer un viaje juntitos"], ["🗺️", "Descubrir un lugar nuevo"], ["🎞️", "Llenar la cámara de recuerdos"]
  ],
  reasons: [
    "Porque tu sonrisa se me queda en la cabeza incluso cuando ya no estás.", "Porque me gusta conocerte tal como eres.",
    "Porque contigo hasta un plan sencillo se vuelve especial.", "Porque admiro la fuerza y la ternura que viven en ti.",
    "Porque todavía me emociona descubrir cosas nuevas de ti.", "Porque me ilusiona todo lo que aún podemos vivir juntos."
  ]
};
