// Contenido centralizado del portafolio.
// Reemplaza los valores de ejemplo (textos, "gradient", "image", "url") por tu contenido real.

import reels1 from '../assets/ReelsImages/reels-1.png'
import reels2 from '../assets/ReelsImages/reels-2.jpeg'
import reels3 from '../assets/ReelsImages/reels-3.png'
import reels4 from '../assets/ReelsImages/reels-4.png'
import reels5 from '../assets/ReelsImages/reels-5.png'
import reels6 from '../assets/ReelsImages/reels-6.jpeg'
import reels7 from '../assets/ReelsImages/reels-7.png'
import reels8 from '../assets/ReelsImages/reels-8.png'
import reels9 from '../assets/ReelsImages/reels-9.png'
import reels10 from '../assets/ReelsImages/reels-10.png'
import reels11 from '../assets/ReelsImages/reels-11.png'




export const profile = {
  name: 'Jared Martínez',
  role: 'Marketing Digital & Estrategia de Marca',
  tagline: 'Convierto ideas en campañas que la gente recuerda.',
  bio: [
    'Soy especialista en marketing digital con experiencia en gestión de redes sociales, creación de contenido y estrategias de marca para negocios que quieren crecer con propósito.',
    'Me apasiona conectar marcas con personas a través de historias visuales, campañas creativas y datos que respaldan cada decisión.',
  ],
  highlights: [

  ],
  skills: [
    'Social Media',
    'Branding',
    'Content Strategy',
    'Paid Ads',
    'Copywriting',
    'Analítica de Datos',
    'Producción Audiovisual',
  ],
}

// Enlaces a Instagram y videos.
export const socialLinks = [
  { id: 1, platform: 'Instagram', label: '@jd.by2004', url: 'https://www.instagram.com/jd.by2004/', icon: 'instagram' },
  { id: 2, platform: 'Email', label: 'martineznavarrojareddavid@gmail.com', url: 'mailto:martineznavarrojareddavid@gmail.com', icon: 'mail' },
]

const igHandle = socialLinks.find((link) => link.icon === 'instagram')?.label ?? '@jd.by2004'

// Publicaciones de Instagram para el carrusel de artes promocionales.
// Cada publicación tiene su propio set de "slides" (páginas) navegables, igual que un carrusel real de Instagram.
// Puedes usar "image": '/images/tu-imagen.jpg' (colócala en /public/images) o dejar "gradient" como placeholder.
// "link" es la URL real de la publicación en Instagram — se abre con el botón que aparece al lado del post.
export const instagramPosts = [
  {
    id: 1,
    handle: igHandle,
    title: 'Campaña Nike - In The Mix',
    caption: 'Cuando el ruido se convierte en identidad. Sumergimos el Jordan 1 en un collage de logos y tipografía icónica para demostrar algo simple: en medio del caos visual, la marca siempre se reconoce a primera vista. No pide atención — la exige.',
    link: 'https://www.canva.com/design/DAHCcwDrJHw/rudTeXv1HiKwRR3iKeGbFg/view',
    slides: [
      { id: 1, gradient: 'linear-gradient(135deg,#f2d879,#b8860b)', image: 'src/assets/CampañaNike/nike.png' },
    ],
  },
  {
    id: 2,
    handle: igHandle,
    title: 'Flashprints',
    caption: 'No somos los más grandes, pero sí los que más se esfuerzan. Gracias por apoyar lo hecho con corazón. 🤍📸 #FlashPrints',
    link: 'https://www.canva.com/design/DAGs4UH64XY/Vhe0JGgkT5oyuEme-NZaPw/view',
    slides: [
      { id: 1, gradient: 'linear-gradient(135deg,#0b1e3d,#2f6fed)', image: 'src/assets/Flashprints/1.png' },
      { id: 2, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/Flashprints/2.png' },
    ],
  },
  {
    id: 3,
    handle: igHandle,
    title: 'Captura de Momentos Especiales',
    caption: 'Capturar el amor es congelar el tiempo en su mejor momento.',
    link: 'https://www.canva.com/design/DAGssF5Wh6Q/QKJuSBNQsZiXkM9iKGXGFQ/view',
    slides: [
      { id: 1, gradient: 'linear-gradient(135deg,#05060a,#0b1e3d)', image: 'src/assets/FotosCapturas/1.png' },
      { id: 2, gradient: 'linear-gradient(135deg,#2f6fed,#05060a)', image: 'src/assets/FotosCapturas/2.png' },
    ],
  },
  {
    id: 4,
    handle: igHandle,
    title: 'Declaraciones de la Presidenta de México',
    caption: 'La Presidenta de México, Claudia Sheinbaum afirma que el mundial sigue en pie.',
    link: 'https://www.canva.com/design/DAHCROpJZpo/56SPYx37hHWQzFmEwYLMSw/view',
    slides: [
      { id: 1, gradient: 'linear-gradient(135deg,#2f6fed,#d4af37)', image: 'src/assets/PresiMexico/1.png' },
      { id: 2, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/PresiMexico/2.png' },
    ],
  },
  {
    id: 5,
    handle: igHandle,
    title: 'Mundial en duda por violencia en México',
    caption: 'La principal preocupación es proteger vidas y la imagen del Mundial.',
    link: 'https://www.canva.com/design/DAHCLHjE8fc/RXOrJKeqkzhgFwe8JrcgXQ/view',
    slides: [
      { id: 1, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/MundialMexico/1.png' },
      { id: 2, gradient: 'linear-gradient(135deg,#0b1e3d,#2f6fed)', image: 'src/assets/MundialMexico/2.png' },
      { id: 3, gradient: 'linear-gradient(135deg,#f2d879,#b8860b)', image: 'src/assets/MundialMexico/3.png' },
      { id: 4, gradient: 'linear-gradient(135deg,#f2d879,#b8860b)', image: 'src/assets/MundialMexico/4.png' },
    ],
  },
  {
    id: 6,
    handle: igHandle,
    title: 'Nuevo director técnico para Honduras',
    caption: 'La FFH confirmó a José Francisco Molina, como nuevo técnico de Honduras; por cuatro años rumbo al Mundial 2030.',
    link: 'https://www.canva.com/design/DAHCiOB16QI/PmC049xAUG3BdWJRq3gwDw/view',
    slides: [
      { id: 1, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/DirecTecnico/1.png' },
      { id: 2, gradient: 'linear-gradient(135deg,#0b1e3d,#2f6fed)', image: 'src/assets/DirecTecnico/2.png' },
    ],
  },
  {
    id: 7,
    handle: igHandle,
    title: '¿Peligra la Finalissima?',
    caption: 'La crisis en Medio Oriente pone en riesgo la Finalissima 2026, ya que no se puede garantizar la seguridad de jugadores y todo el personal deportivo.',
    link: 'https://www.canva.com/design/DAHC0ZU1nJA/rGNBVpFOw2MdYMBMghBX1g/view',
    slides: [
      { id: 1, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/Finalissima/1.png' },
      { id: 2, gradient: 'linear-gradient(135deg,#0b1e3d,#2f6fed)', image: 'src/assets/Finalissima/2.png' },
      { id: 3, gradient: 'linear-gradient(135deg,#f2d879,#b8860b)', image: 'src/assets/Finalissima/3.png' },
      { id: 4, gradient: 'linear-gradient(135deg,#f2d879,#b8860b)', image: 'src/assets/Finalissima/4.png' },
    ],
  },
  {
    id: 8,
    handle: igHandle,
    title: 'Aniversario de 124 años - Real Madrid',
    caption: '124 años haciendo latir al mundo en blanco.',
    link: 'https://www.canva.com/design/DAHDMAVVJKA/QyNFqMaumqrDz8i3ctwvvA/view',
    slides: [
      { id: 1, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/124Years/124.png' },
    ],
  },
  {
    id: 9,
    handle: igHandle,
    title: '¿Messi marcó gol en tu cumpleaños?',
    caption: 'Busca tu día de cumpleaños en el calendario.',
    link: 'https://www.canva.com/design/DAHEO8cNi7Q/uyBl2DuCgqki3bR6UMYyOw/view',
    slides: [
      { id: 1, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/GolMessi/1.png' },
      { id: 2, gradient: 'linear-gradient(135deg,#0b1e3d,#2f6fed)', image: 'src/assets/GolMessi/Sunday-start.png' },
      { id: 3, gradient: 'linear-gradient(135deg,#f2d879,#b8860b)', image: 'src/assets/GolMessi/Sunday-start (2).png' },
    ],
  },
  {
    id: 10,
    handle: igHandle,
    title: '¿Canción del mundial por Carín León?',
    caption: 'Carín y Jelly Roll lanzarán la primera canción del álbum oficial de la Copa Mundial de la FIFA 2026.',
    link: 'https://www.canva.com/design/DAHETxJYzPo/n0wmnkcpLCM5_Z7DwLv8PA/view',
    slides: [
      { id: 1, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/CarinLeon/1.png' },
      { id: 2, gradient: 'linear-gradient(135deg,#0b1e3d,#2f6fed)', image: 'src/assets/CarinLeon/2.png' },

    ],
  },
  {
    id: 11,
    handle: igHandle,
    title: '¿El último mundial de Messi?',
    caption: 'Ya que se exige un físico muy alto, incluso para élites, por eso es muy poco probable que Lionel Messi juegue otro después de 2026.',
    link: 'https://www.canva.com/design/DAHDAGCW-Zk/7WdizHloS-4-xtNf7gzFxA/view',
    slides: [
      { id: 1, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/MessiFuera/1.png' },
      { id: 2, gradient: 'linear-gradient(135deg,#0b1e3d,#2f6fed)', image: 'src/assets/MessiFuera/2.png' },

    ],
  },
  {
    id: 12,
    handle: igHandle,
    title: '¿Guerra en Mercedes?',
    caption: 'El título del mejor apunta a quedarse dentro del equipo tras la victoria de Antonelli en China.',
    link: 'https://www.canva.com/design/DAHE-rAKE_o/kz65h10UK6faZkCV-rZuKA/view',
    slides: [
      { id: 1, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/GuerraMercedes/1.png' },
      { id: 2, gradient: 'linear-gradient(135deg,#0b1e3d,#2f6fed)', image: 'src/assets/GuerraMercedes/2.png' },

    ],
  },
  {
    id: 13,
    handle: igHandle,
    title: 'Disco Stereo Tour - Banda Matute',
    caption: 'Matute trajo el Disco Stereo Tour a Tegucigalpa y la ciudad no lo olvidará 🎤❤️ Con Banco Atlántida Honduras como patrocinador, el escenario reunió a abuelos, papás e hijos bajo una sola promesa: tres horas de música ininterrumpida que ninguno quería ver terminar.',
    link: 'https://www.canva.com/design/DAHEURdqggQ/2jh68EjPyYrPFCLQEj-U4g/view',
    slides: [
      { id: 1, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/BandaMatute/1.png' },
      { id: 2, gradient: 'linear-gradient(135deg,#0b1e3d,#2f6fed)', image: 'src/assets/BandaMatute/2.png' },
      { id: 3, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/BandaMatute/3.png' },
      { id: 4, gradient: 'linear-gradient(135deg,#0b1e3d,#2f6fed)', image: 'src/assets/BandaMatute/4.png' },
      { id: 5, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/BandaMatute/5.png' },
      { id: 6, gradient: 'linear-gradient(135deg,#0b1e3d,#2f6fed)', image: 'src/assets/BandaMatute/6.png' },
      { id: 7, gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)', image: 'src/assets/BandaMatute/7.png' },

    ],
  },
]

// Trabajos / proyectos destacados.
// Puedes agregar "image": '/images/tu-imagen.jpg' (o un import como con los reels) a cualquier tarjeta
// para mostrar una foto real en vez del gradiente de fondo.
export const workItems = [
  {
    id: 1,
    title: 'Propuesta de Discord · Doble Play, Canal 11 ',
    category: 'Estrategia',
    description: 'Propuesta de Discord como estrategia para conectar con audiencias juveniles por medio de incentivos.',
    gradient: 'linear-gradient(135deg,#0b1e3d,#2f6fed)',
    link: 'https://www.canva.com/design/DAHCRv6zOtc/GitvRcNq76aKxGIOwNqXvg/view',
    image: 'src/assets/PropuestaDiscord.png'
  },
  {
    id: 2,
    title: 'Once Mundialista · Once Deportes, Canal 11',
    category: 'Campaña 360 · Estrategia',
    description: 'Campaña enfocada en atraer a la audiencia mundialista mediante el análisis, el debate y la discusión de los partidos.',
    gradient: 'linear-gradient(135deg,#f2d879,#b8860b)',
    link: 'https://www.canva.com/design/DAHCb42ac_c/4T-aR55lOyXxBQ4vej0aFA/view',
    image: 'src/assets/OnceDeportes.png',
  },
  {
    id: 3,
    title: 'Propuesta de Mejora - Práctica Profesional · Canal 11',
    category: 'Estrategia',
    description: 'Conclusiones y recomendaciones para Canal 11.',
    gradient: 'linear-gradient(135deg,#2f6fed,#05060a)',
    link: 'https://www.canva.com/design/DAHPiT2oXYQ/K4UFMmM9kTSiolFkBrF-Ag/view',
    image: 'src/assets/PracticaProfesional.png'

  },
  {
    id: 4,
    title: 'Estrategia de Contenido Digital · Vaicent Bakery',
    category: 'Estrategia · Positioning · Análisis',
    description: 'Desarrollo de una estrategia de contenido digital basada en investigación de audiencia, análisis de mercado y construcción de identidad de marca.',
    gradient: 'linear-gradient(135deg,#d4af37,#0b1e3d)',
    link: 'https://www.canva.com/design/DAHPiVZ4Ibk/mXjOy_my713YCfG3wSbhVQ/view',
    image: 'src/assets/Bakery.png'
  },
]

// Videos destacados: cada tarjeta muestra una vista previa y redirige a su reel/post de Instagram
// al hacer clic. Reemplaza "url" por el link real de cada reel.
export const videos = [
  { id: 1, title: '🔥 ¡Esto es #DoblePlay! De lunes a viernes a las 3:00 PM, no te pierdas lo mejor del entretenimiento, música y todo lo que te gusta. 🎶📺 Solo por el #11, ¡la diversión está garantizada! ✨', url: 'https://www.instagram.com/reels/DVuSbxZxaZI/', background: reels1 },
  { id: 2, title: 'Se viene el gran día 😎☀️ ¿Ya tenés tus entradas para el Party del Verano y venir a bailar rolones con nosotros? 🔥🎶', url: 'https://www.instagram.com/reels/DV1yiczALeh/', background: reels2 },
  {
    id: 3, title: 'Ya casi llega el gran día… 🌴🔥 El Party del Verano está a la vuelta de la esquina. ¿Ya tenés todo listo para sacar los permitidos y disfrutar como se debe ? 😏🎉', url: 'https://www.instagram.com/reels/DV9dvOVjkkw/', background: reels3
  },
  {
    id: 4, title: 'Este verano se baila, se siente y se vive aquí 👇 #TuVeranoEstáEnElOnce ☀️✨📺', url: 'https://www.instagram.com/reels/DWrW3uAiiqO/', background: reels4
  },
  {
    id: 5, title: 'Creo que a todos nos pasó… 😅En pleno horario laboral y justo Barcelona vs Newcastle. ¿Lo pudiste ver o te tocó disimular? 👀', url: 'https://www.instagram.com/reels/DWFJSiHFOsy/', background: reels5
  },
  {
    id: 6, title: '¿Quiere conocer más sobre la tosferina? Nuestra experta le explica todo lo que usted necesita saber.', url: 'https://www.instagram.com/reels/DVwkpfkAqwu/', background: reels6
  },
  {
    id: 7, title: '¡Golpe de autoridad! El Real Madrid venció 3-0 al Manchester City en una noche espectacular. ¿Qué opinan de esta victoria?', url: 'https://www.instagram.com/reels/DVwwp_PDnIL/', background: reels7
  },
  {
    id: 8, title: '¿Conocen a alguien más delicado? En la final de la 2017 UEFA Champions League Final, Juan Cuadrado fue expulsado tras un choque con Sergio Ramos, generando gran polémica. ⚽🔥', url: 'https://www.instagram.com/reels/DVgoq4DgCgr/', background: reels8
  },
  {
    id: 9, title: 'Hoy fuimos al cine a ver HAMNET 🎬 gracias a @distribuidorarock. Una historia intensa y súper emotiva que te pega directo al corazón… imposible salir igual de la sala 🥹✨', url: 'https://www.instagram.com/reels/DU7InlyEQIz/', background: reels9
  },
  {
    id: 10, title: 'Hoy tuvimos el placer de recibir a Los Rabanes 🤘✨ Qué buena vibra tenerlos con nosotros, felices de compartir este momentazo 🔥🎶', url: 'https://www.instagram.com/reels/DUEjYG8AHXl/', background: reels10
  },
  {
    id: 11, title: 'Les dije que confiaran en el proceso… y salió mejor de lo que esperaba 😂🙌.', url: 'https://www.instagram.com/reels/DUEGstDidmH/', background: reels11
  },
]
