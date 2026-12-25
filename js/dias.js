/* =====================================================================
   dias.js  ·  AQUÍ EDITAS TODO EL CONTENIDO
   ---------------------------------------------------------------------
   - Los archivos de media van en las carpetas media/audios, media/videos
     y media/fotos (los nombres ya están puestos abajo, solo súbelos con
     ese mismo nombre, o cambia el nombre aquí).
   - Todo lo que esté entre [[dobles corchetes]] es algo que TIENES que
     reemplazar por algo tuyo. Abre la web con ?prueba=1 y verás un aviso
     con los días que aún tienen [[corchetes]] pendientes.
   - Los saltos de párrafo se escriben con una línea en blanco (\n\n).
   ===================================================================== */

const CONFIG = {
  anio: 2026,                       // año del calendario (diciembre de este año)
  nombreElla: "mi amor",            // cómo aparece en algunos textos
  firma:    "",             // cómo firmas las cartas
  fechasClave: ["03052025", "29032025"], // claves válidas: ddmmaaaa (también acepta ddmmaa)
  pistaClave: "La fecha en que empezó todo (día, mes y año)",
  whatsapp: "967588716",                     // tu número con código de país, ej: "51987654321". Vacío = no abre WhatsApp
  musicaFondo: "media/axel_amo.mp3"
};

const DIAS = [
  /* ---------------------------- DÍA 1 ---------------------------- */
  {
    dia: 1, tipo: "carta",
    titulo: "Aqui empieza el primer dia mi vida 💗",
    texto:
`Hola mi amorcito 💗.

Hoy se abre la primera puerta de algo que hize para ti mi amorcito 💗 Cada dia de que pasa de diciembre vas a abrir una nueva, no te lo di antes porque conociendote se que no aguantarias mi amorcito 💗 jajjaja dia tras dia descubriras lo que hize para ti 💗 Bueno todo esto como sabes comenzo una noche de 29 de marzo del 2025 en la que fuimos a una fiesta sin pensar que nos encontrariamos esa noche y pensar que si cambiabamos algo pequeño no estuvieramos aqui hoy, pero te conoci mi amorcito 💗 decidiste hablarme y desde ese momento te convertiste en el amor de mi vida 💗 gracias por eso mi amorcito 💗 recuerdo que ese dia estuvimos hablando todo el dia y al principio no queria irme de ahi porque pense que quizas no te volveria a ver, pero las cosas se dieron y tuvimos nuestra primera cita y aun recuerdo como si fuera ayer como estabas vestida, te veias muy linda mi vida 💗 lo que me gusto es que me sentia comodo contigo pero a la vez nervioso, senti calidez y paz contigo, en tus ojos podia ver que eras una buena chica y no me equivoque al elegirte mi amorcito 💗 porque ahora que conozco cada parte y cada faceta de ti me doy cuenta que eras mucho mas loca de lo que imagine jjajaja mentira, me di cuenta que no solo eres una buena novia, sino una buena mujer, una buena hija y me enseñaste muchas cosas las cuales no hacia, me hiciste mejor persona de lo que era antes, tengo muchas metas y logros que quiero compartir contigo mi amorcito 💗 se que te esfuerzas mucho a pesar de que digas que no, eres una mujer fuerte a pesar que no te des cuenta, gracias por todo mi amorcito 💗 siempre estare aqui apoyandote y gritando cuando hagas algo cuando nadie mas lo hago y te haga pasar verguenza jajaja, siempre seras mi princesita 💗 a la que siempre cuidare 💗

Te amo mucho mucho muuuuucho 💗.`,
    cierre: "Te amo mucho..."
  },

  /* ---------------------------- DÍA 2 ---------------------------- */
  {
    dia: 2, tipo: "foto",
    titulo: "Dia en que te pedi que fueras mi novia 💗",
    foto: "media/fotos/dia2.jpeg",
    texto:
`Bueno mi amorcito 💗 esta foto la tomamos el dia que te pedi que fueras mi novia, la verdad fue muy especial para mi ya que estaba muy nervioso 💗 porq de verdad queria estar contigo, porque por primera vez me senti enamorado de verdad, hacia cosas que nunca habia hecho por nadie, ese dia nos tomamos unos mikes jajaja yo ya habia preprado para decirtelo ese dia pero tenia miedo a que me rechazes o nose que podia pasar, pero no queria que pase un dia mas sin decirte que fueras mi novia, aun recuerdo que llore ese dia jajaja y bueno mi amorcito 💗 solo recordarte que siempre tratare de hacerte feliz con lo poco o mucho que tenga tratare de dar lo mejor, gracias por todo mi amorcito 💗 te amo mucho mucho muuuuuuuuuucho 💗`,
  },

  /* ---------------------------- DÍA 3 ---------------------------- */
  {
    dia: 3, tipo: "cupon",
    titulo: "Vale por una salida donde quieras",
    descripcion: "Tu eliges donde quieres ir y yo invito",
    vence: "31 de marzo de 2027"
  },

  /* ---------------------------- DÍA 4 ---------------------------- */
  {
    dia: 4, tipo: "audio",
    titulo: "Hola mi amorcito 💗",
    archivo: "media/audios/dia4.mp4",
    texto: "Te hize un pequeño audio mi vida 💗 de un poquito de lo que significas para mi 💗"
  },

  /* ---------------------------- DÍA 5 ---------------------------- */
  {
    dia: 5, tipo: "acertijo",
    titulo: "¿Te acuerdas de esa noche mi amorcito 💗?",
    intro: "Una preguntitas",
    preguntas: [
      { q: "¿Qué me ofreciste la primera vez que me hablaste?",
        respuestas: ["mikes", "mike", "un mikes", "un mike", "mikes ", "mike's", "un mike's"] },

      { q: "¿Qué deje que te llevaras la primera ves que nos vimos?",
        respuestas: ["chompa", "sueter", "tu chompa", "la chompa", "tu manga larga ", "manga larga"] },

       { q: "¿Que es lo que siempre hacemos juntos y nos gusta?",
        respuestas: ["comer", "tragar", "comer juntos", "comer juntitos", "alimentarnos"] }
    ],
    premio: "¡Correcto! mi amorcito 💗 la primera vez que hablamos me ofreciste un mikes y recuerdo muy bien ese dia jjajaa, fue unico la verdad, la forma en como coincidimos, me encanta como tu estabas como si fueras a una pijamada jajajaj pero bueno mi amorcito 💗 gracias a que me hablaste ahora estamos aqui juntitos, gracias por eso mi amorcito 💗 por permitirme conocerte y ahora te convertiste en el amor de mi vida 💗 y tambien si lo que te llevaste fue mi chompa jajaja recuerdo que ese dia estaba haciendo un frio, extraño esos tiempos pero bueno mi amorcito 💗 obviamente preferiria mil veces pasar frio yo a que tu lo hagas mi amorcito 💗 a pesar que recien nos conociamos me tranmitiste mucha confianza y paz, como si ya te hubiera conocido o te esparaba desde antes y no dudo que la persona que espere 21 años eras tu mi amorcito 💗 te amo mucho mucho muuuucho 💗 gracias por siempre estar a mi lado a pesar de todo mi amorcito 💗 eres la mejor novia del mundo 💗 te amooooooooooooo 💗"
  },

  /* ---------------------------- DÍA 6 ---------------------------- */
  {
    dia: 6, tipo: "cupon",
    titulo: "Noche de películas en casa",
    descripcion: "Elegimos la pelicula mi amorcito 💗, compramos snacks, canchita, agüita etc.",
    vence: "31 de marzo de 2027"
    
  },

  /* ---------------------------- DÍA 7 ---------------------------- */
  {
     dia: 7, tipo: "audio",
    titulo: "Una canción para ti mi amorcito 💗",
    archivo: "media/audios/dia9.mp3",
    texto:
`Elegí esta canción porque cada vez que la escucho nose porque pero termino llorando jajaja me transmite muchas cosas y me lleva al dia que te cante esta cancion y termine chillando jajajaj te amo mucho mi amorcito 💗 solo cierra los ojos y escuchala y recuerda la vez que te lo cante (no importa si cante feo) jajaja`
  },

  /* ---------------------------- DÍA 8 ---------------------------- */
  {
    dia: 8, tipo: "razones",
    titulo: "10 razones por las que te amo mi amorcito 💗",
    razones: [
      "Porque siempre tratas de hacerme ver el lado positivo 💗",
      "Porque siempre cuando me siento solo, solo quiero ir y abrazarte eres como mi casita 💗",
      "Porque contigo cualquier plan es perfecto 💗",
      "Porque siempre estamos juntitos a pesar de todo 💗",
      "Porque al verte sonreir darme cuenta que todo valio la pena mi amorcito 💗",
      "Porque contigo puedo ser yo mismo 💗",
      "Porque eres el amor de mi vida 💗",
      "Porque siempre me imagino un futuro jutitos y se que lo lograremos 💗",
      "Porque siempre estas ahi para mi 💗",
      "Porque contigo todo es más fácil y más bonito mi amorcito 💗",
    ],
     texto: "Te amo mucho mucho muuuuucho mi amorcito 💗"
  },

  /* ---------------------------- DÍA 9 ---------------------------- */
  {
       
    dia: 9, tipo: "foto",
    titulo: "Lo que veo cuando te miro mi amorcito 💗",
    foto: "media/fotos/dia9.jpeg",
    texto:
`Bueno mi amorcito 💗 elegi esta foto porque me ecanta es una foto que te tome desprevenida, esta foto me hace pensar en lo afortunado que soy de que estes a mi lado mi amorcito 💗 me hace pensar en que siempre a pesar de todo 
cuidare y estare pendiente de ti, el de protegerte siempre mi amorcito 💗 me doy cuenta de que no dejaria que nadie te lastime ni yo mismo, de cuidar tu corazoncito y a mi princesita chiquita que tanto amo 💗
se que muchas veces te lastimo mi amorcito 💗 perdon por eso, se que aveces no hago un buen trabajo haciendote sentir feliz mi amorcito 💗 pero no dudes de lo mucho que te amo que hasta daria mi vida por ti 💗
gracias por siempre estar para mi amorcito 💗 grcias por entenderme y gracias por siempre apoyarme 💗 y no dudes que yo siempre estare ahi mi vida 💗 de verdad te ves muy hermosa en esta foto mi amorcito 💗 a pesar que digas lo contrario, esos ojito que tanto amo
y que me transportan a otra dimension 💗 y esa sonrisa que hare lo que sea para todos los dias poder verla 💗 te amo mucho mucho muuuuuucho mi amorcito 💗.`  
  },

  /* ---------------------------- DÍA 10 --------------------------- */
  {
     dia: 10, tipo: "cupon",
    titulo: "Dia de cine",
    descripcion: "Tu eliges la pelicula mi amorcito 💗, snacks incluidos, y lo que quieras comer",
    vence: "31 de marzo de 2027"
  },

  /* ---------------------------- DÍA 11 --------------------------- */
  {
     dia: 11, tipo: "carta",
    titulo: "Lo que me enamoró de ti mi amorcito 💗",
    texto:
`Hola de nuevo mi amorcito 💗 si estas leyendo esto hoy ya es el dia 11 ya casi estamos a la mitad del calendario, bueno mi amorcito 💗 comenzar esto agradeciendote por todo este tiempo a mi lado 💗 
y bueno sin saber y darme cuenta me enamore de ti sin saber que lo haria me atrapo la forma en como eras conmigo, por cada detalle que tenias, por cada beso, por cada abrazo, cada momento contigo...,
porque siempre estas a mi lado en las malas y en las buenas, porque siempre tus abrazos me llenan de paz, puede sonar raro jajaja pero a veces me siento un niño chiquito cuando estoy echadito contigo 
abrazandote y sentir tu calidez, y paz que me transmites, por saber quererme, por entenderme cuando a veces ni yo mismo lo hago, por creer en mi siempre a pesar de todo y confiar en mi, entendi que me
enamore y estoy enamorado de ti que cada vez al verte mi corazon siempre se alegra, me enamore de ti y no fue porque mis ojos te vieron, fue porque mi corazon y cuerpo se alegraba cada vez que te veia,
por tu forma de pensar, por tu forma de actuar, por hacerme una mejor persona a tu lado mi amorcito 💗 y si algun dia me preguntan que es el amor para ti diria tu nombre sin pensarlo 2 veces, y ahora
entiendo que tu siempre fuiste la persona borrosa que veia en mis sueños, esa persona que tanto anhelaba tener, al amor de mi vida a mi lado 💗, y podria decir muchas y muchas y muchas cosas mas que 
me enamoraron de ti mi amorcito 💗 te amo mucho mucho mucho mucho muuuuuucho mi amorcito 💗`,
    cierre: "...mucho, mucho..."
  },

  /* ---------------------------- DÍA 12 --------------------------- */
  {
    dia: 12, tipo: "video",
    titulo: "Un video para ti mi amorcito 💗",
    archivo: "media/videos/dia12.mp4",
    texto: "Te amo mucho mucho mucho muuuuucho 💗"
  },

  /* ---------------------------- DÍA 13 --------------------------- */
  {
    dia: 13, tipo: "cupon",
    titulo: "Hacerte el desayuno",
    descripcion: "Yo te preparo el desayuno mi amorcito 💗.",
    vence: "31 de marzo de 2027"
  },

  /* ---------------------------- DÍA 14 --------------------------- */
  {
      dia: 14, tipo: "acertijo",
    titulo: "Trivia de nosotros mi amorcito 💗",
    intro: "Tres preguntas. Si aciertas, te llevas un premio.",
    preguntas: [
      { q: "¿En qué fecha nos conocimos? (día, mes y año)",
        respuestas: ["29032025", "29/03/2025", "29 de marzo de 2025", "29-03-2025", "290325"] },
      { q: "¿En qué fecha fuimos novios? (día, mes y año)",
        respuestas: ["03052025", "3/5/2025", "03/05/2025", "3 de mayo de 2025", "3-5-2025", "030525"] },
      { q: "¿Qué pasa cuando alguien dice \"un mario\"? (jajaja)",
        respuestas: null }
    ],
    premio: "Premio: un cupón sorpresa extra, válido para pedir cuando quieras. 🎟️ [[Cocinarte lo que quieras]]"
  },

  /* ---------------------------- DÍA 15 --------------------------- */
  {
     dia: 15, tipo: "carta",
    titulo: "Lo que he aprendido a tu lado",
    texto:
`Bueno mi amorcito 💗 desde el 3 de mayo cuando te pedi que fueras mi novia, he aprendido muchas cosas que antes las dejaba pasar, gracias por todo este tiempo a tu ladito mi amorcito 💗,
me mostraste cuando se puede amar tanto a una persona e imaginar un futuro juntos, me enseñaste que el amor es lo mas hermoso del mundo 💗 cuando la otra persona te entiende, me enseñaste 
que no tengo que fingir ser alguien con la mujer que realmente amo 💗 aprendi a valorar cada dia que paso contigo, ya que uno nunca sabe que pasara mañana, aprendi amarte cada dia que pasa
mucho mas que ayer, aprendi que a pesar de todo lo malo que pase siempre estaras ahi para mi mi amorcito 💗 me enseñaste que el amor de tu vida si existe 💗 aprendi que a veces no se necesita
de mucho para ser feliz con la persona que amas , aprendi a tener mas paciencia jajaja, aprendi a confiar mas en mi, me enseñaste que a veces un abrazo puede curarlo todo, aprendi que si amas
realmente a una persona uno no se rinde tan facil, aprendi a que a pesar de todo siempre te voy amar mi amorcito 💗 y siempre seras mi princesita chiquita mi amorcito 💗 te amo mucho mucho mucho muuuuuuuuuuuuucho 💗`,
    cierre: "...a la luna..."
  },

  /* ---------------------------- DÍA 16 --------------------------- */
    {
    dia: 16, tipo: "foto",
    titulo: "Mi momento favorito contigo 💗",
    foto: "media/fotos/dia16.jpeg",
    texto: "Elegí esta foto porque esta foto salio de la nada y la verdad me gusto mucho parece de pelicula jajjaj pero cada foto que estoy contigo mi amorcito 💗 y cada vez que te veo me doy cuenta de la suerte que tengo de tenerte 💗 te amo mucho mucho muuuucho 💗"
  },

  /* ---------------------------- DÍA 17 --------------------------- */
  {
    dia: 17, tipo: "foto",
    titulo: "Donde siento paz contigo 💗",
    foto: "media/fotos/a6.jpeg",
    texto: `Hola mi amorcito 💗 si estás leyendo esto hoy quiero que veas esta foto y te acuerdes de lo mucho que me llena estar así contigo, abrazándote y mirándote mientras nos reímos de cualquier cosa 💗 
    no sé si lo notas pero cada vez que te abrazo siento como si el mundo afuera se quedara quieto y solo existiéramos tú y yo, y ahí es donde más tranquilo y feliz me siento 💗 
    gracias por ser mi refugio, por quererme tanto mi amorcito 💗 y por dejarme amarte cada día un poquito más 💗 te amo mucho mucho mucho mucho muuuuuucho 💗`,
    cierre: "...a pasitos de huron..."
  },

  /* ---------------------------- DÍA 18 --------------------------- */
  /* ---------------------------- DÍA 18 --------------------------- */
  {
    dia: 18, tipo: "razones",
    titulo: "Lo que me haces sentir mi amorcito 💗",
    razones: [
      "Contigo me siento en casa mi amorcito 💗",
      "Contigo me dan ganas de ser mejor cada día 💗",
      "Contigo hasta los días malos se hacen los mejores a tu lado 💗",
      "Contigo me siento tranquilo, como si nada pudiera salir mal 💗",
      "Contigo me siento afortunado, cada día, de que me hayas elegido 💗"
    ],
    texto: "Te amo mucho mucho muuuuucho mi amorcito 💗"
  },

  /* ---------------------------- DÍA 19 --------------------------- */
  {
    dia: 19, tipo: "carta",
    titulo: "Para cuando tengas un mal día 💗",
    texto:
`Mi amorcito 💗 si estás leyendo esto es porque quizás hoy no ha sido un buen día, y quería que supieras que no estás sola.

Quiero que recuerdes que eres fuerte, aunque a veces no te des cuenta, que lo estás haciendo mucho mejor de lo que crees, y que no tienes que poder con todo tú sola.

Si hoy estás cansada, descansa. Si estás triste, aquí estoy para escucharte. Y si solo quieres que te abrace sin decir nada, también lo hare mi amorcito 💗

Pase lo que pase, siempre voy a estar de tu lado no lo olvides.

Te amo mucho mucho muuuucho 💗`
  },


  /* ---------------------------- DÍA 20 --------------------------- */
  {
    dia: 20, tipo: "razones",
    titulo: "Cosas que quiero hacer contigo mi amorcito 💗",
    razones: [
      "Viajar juntitos y conocer lugares que nunca hemos visto 💗",
      "Tener una noche de bembos, películas y mantita 💗",
      "Celebrar cada aniversario como si fuera el primero 💗",
      "Seguir tragando cosas ricas juntos jajaja 💗",
      "Hacer muchas fotos nuevas y llenar nuestro álbum que compramos de citas 💗",
      "Cumplir nuestras metas y celebrarlas abrazados 💗",
      "Llegar a viejitos y recordar todo esto riéndonos 💗",
      "Y muchas muchas muchas ... cosas mas mi amorcito 💗",
    ],
    texto: "Y todo lo que se nos ocurra después, siempre que sea contigo mi amorcito 💗 te amo mucho mucho muuuucho 💗"
  },

  /* ---------------------------- DÍA 21 --------------------------- */
  {
    dia: 21, tipo: "foto",
    titulo: "Nuestra línea de tiempo 💗",
    foto: "media/fotos/dia21.jpg",
    texto: "Todo lo que hemos vivido, y lo que nos falta por vivir mi amorcito 💗 te amo mucho mucho muuuucho 💗"
  },

  /* ---------------------------- DÍA 22 --------------------------- */
    {
    dia: 22, tipo: "playlist",
    titulo: "Nuestra playlist 💗",
    texto: "Algunas canciones que me recuerdan a ti, y por qué mi amorcito 💗",
    enlace: "",   // pega aquí el link de tu playlist de Spotify o YouTube (opcional)
    canciones: [
      { nombre: "Solo para ti - Camila",
        motivo: "Porque tú eres el amor de mi vida 💗 esta canción habla de esa persona que siempre estuve esperando, y mi lugar siempre será junto a ti." },

      { nombre: "Solo déjate amar - Kalimba",
        motivo: "Porque fue tanta la espera hasta que te vi y te conocí 💗 eres la que llena mi alma y quiero que te quedes toda la vida." },

      { nombre: "Te voy a amar - Axel",
        motivo: "Porque siempre te voy a amar demasiado, hasta daría mi vida por ti 💗 y quiero hacerte sentir cada día lo mucho que te amo mi amorcito 💗." },

      { nombre: "Amo - Axel",
        motivo: "Porque amo cada parte de ti 💗 amo cómo eres, tu personalidad, cómo eres conmigo, amo todo lo que eres mi amorcito 💗." }
    ]
  },

  /* ---------------------------- DÍA 23 --------------------------- */
  {
    dia: 23, tipo: "carta",
    titulo: "Lo que te prometo mi amorcito 💗",
    texto:
`Bueno mi amorcito 💗 ya casi llegamos al final del calendario y no quería terminar sin hacerte unas promesas para el año que viene.

Te prometo que vamos a salir mucho más, a conocer lugares nuevos y a repetir las coasas que más nos gustan, porque contigo hasta el plan más simple se siente especial mi amorcito 💗

Te prometo que vamos a ver muchas peliculas mas al cine, pero no tantas de terror sino salgo todo arañado jajaja.

Te prometo que mejorare como persona porque quiero estar contigo para toda la vida mi amorcito 💗 hasta viejitos 💗 

Te prometo cuidarte siempre, abrazarte fuerte cuando lo necesites, y tenerte paciencia hasta cuando estés enojadita, mi enojona 💗

Y lo más importante: te prometo seguir eligiéndote cada día, hoy, mañana y siempre mi amorcito 💗

Te amo mucho mucho muuuucho 💗`,
    cierre: "...a pasitos de hurón..."
  },

  /* ---------------------------- DÍA 24 --------------------------- */
  {
    dia: 24, tipo: "enlace",
    titulo: "Mi regalo de Nochebuena",
    texto: `Esta noche te preparé algo especial, mi amorcito: una página solo para ti, con todo lo que hemos vivido juntos. Ábrela cuando quieras y quédate un ratito conmigo 💗`,
    url: "https://ippo34.github.io/nuestra_historia/",
    boton: "Abrir nuestra historia ♡"
  },

  /* ---------------------------- DÍA 25 --------------------------- */
  {
    dia: 25, tipo: "video",
    titulo: "Un pqueño video mi amorcito 💗",
    archivo: "media/videos/dia25.mp4",
    texto: "Hoy se abre la ultima sorpresa mi amorcito 💗 te amo mucho mucho muuuucho 💗"
  }
];

const CARTA = {
  titulo: "Para ti, mi amorcito 💗",
  contenido: [
    `Mi amorcito 💗:`,

    `Bueno mi amorcito 💗 si estas leyendo esto es porque ya es 30 de noviembre y queria hacerte este pequeño detalle para ti mi amorcito 💗 se que quizas no es mucho mi vida 💗 pero lo hago con mucho amor mi amorcito 💗 bueno basicamente lo que hize para ti aqui es algo que descubriras dia a dia, gracias por todo mi amorcito 💗 hasta ahora me haz enseñado muchas cosas y que el verdadero amor si existe porque es lo que estoy viviendo a tu lado, gracias por cada momentito que paso a tu lado y me permitas seguir cuando se que a veces cuesta elegirme cada dia pero te prometo mejorar mi amorcito 💗 aun nos falta mucho lo se mi vida 💗 ya no me imagino con otra persona que no seas tu, me gusta la manera en como me miras y en como te miro yo porque se que no tenemos que fingir el uno al otro 💗 me gusta escucharte hablar incluso cuando no entiendo y aun asi seguirte escuchando en la eternidad 💗 me gusta que el tan solo caminar a tu lado y saber que la felicidad siempre estara a mi lado si estas junto a mi 💗 puede sonar mal esto jajajja pero tambien me gusta discutir contigo y siempre terminar llorando como unos niños sabiendo que a pesar de todo nuestro amor puede mas que eso y todo 💗 me gusta que entre millones de personas que existen mi corazon te conocio y eligió a ti 💗 pero bueno mi amorcito 💗 nunca dudes que te amo hasta la luna a pasitos de huron sin piernitas 💗`,

    "Psdt: un mario?"
  ]
};
