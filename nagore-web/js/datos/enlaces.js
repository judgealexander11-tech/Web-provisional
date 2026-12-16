/* =====================================================================
   BASE DE DATOS DE ENLACES EXTERNOS  (los usa la página "Patio de juegos")
   ===================================================================== */

/* ENLACES: tarjetas de "Para jugar y curiosear".
   Para añadir uno, copia un bloque { ... } y cambia sus campos:
     titulo  nombre que se ve en grande
     url     dirección completa (con https://)
     texto   frase corta que lo explica
     host    el dominio que sale abajo (solo decorativo)                    */
var ENLACES = [
  { titulo: 'Neal.fun', url: 'https://neal.fun/',
    texto: 'Juguetes y experimentos web con los que se pasa media hora sin darse cuenta.',
    host: 'neal.fun' },
  { titulo: 'Patatap', url: 'https://patatap.com/',
    texto: 'Pulsa teclas, o toca la pantalla, y salen formas y sonidos.',
    host: 'patatap.com' },
  { titulo: 'Silk', url: 'https://weavesilk.com/',
    texto: 'Dibuja trazos de seda con simetría y colores.',
    host: 'weavesilk.com' },
  { titulo: 'This Is Sand', url: 'https://thisissand.com/',
    texto: 'Deja caer arena de colores y haz tu propio paisaje.',
    host: 'thisissand.com' },
  { titulo: 'Quick, Draw!', url: 'https://quickdraw.withgoogle.com/',
    texto: 'Dibuja algo contra el reloj y una red neuronal intenta adivinar qué es.',
    host: 'quickdraw.withgoogle.com' },
  { titulo: 'Museo Ghibli', url: 'https://www.ghibli-museum.jp/en/',
    texto: 'La web oficial del museo de Mitaka: cortos propios y una exposición nueva cada año (en inglés).',
    host: 'ghibli-museum.jp' }
];

/* NOTICIAS: últimos titulares guardados de cada web (title, link, date).
   Si la página está en un alojamiento normal (o abierta desde el ordenador),
   además intenta leer los feeds (rss) en directo; si no puede, muestra estos.
   "updated" es la fecha en que se guardaron.                                 */
var NOTICIAS = {
  updated: '2026-10-13T01:20:00Z',
  sources: [
    {
      name: 'Animation Obsessive', site: 'https://animationobsessive.substack.com/', rss: 'https://animationobsessive.substack.com/feed',
      about: 'Animación y cine de autor (en inglés)', lang: 'en',
      items: [
        { title: '‘Niu Lai’ and Animated ‘Trash’ in China', link: 'https://animationobsessive.substack.com/p/niu-lai-and-animated-trash-in-china', date: '2026-09-25T02:52:42Z' },
        { title: 'Visions in Uzbekistan', link: 'https://animationobsessive.substack.com/p/visions-in-uzbekistan-828', date: '2026-09-21T03:14:35Z' }
      ]
    },
    {
      name: 'Naukas', site: 'https://naukas.com/', rss: 'https://naukas.com/feed/',
      about: 'Ciencia en español', lang: 'es',
      items: [
        { title: 'Programa completo de Naukas Valladolid (Sábado 07 noviembre, Teatro CARRIÓN)', link: 'https://naukas.com/2026/10/08/programa-completo-de-naukas-valladolid-sabado-07-noviembre-teatro-carrion/', date: '2026-10-08T10:01:18Z' },
        { title: 'Este sábado 10 de octubre nos vemos en el Teatro Central para el evento Naukas Sevilla FUSIÓN Ciencia y Arte', link: 'https://naukas.com/2026/10/05/este-sabado-10-de-octubre-nos-vemos-en-el-teatro-central-para-el-evento-naukas-sevilla-fusion-ciencia-y-arte/', date: '2026-10-05T09:10:25Z' },
        { title: 'Programa definitivo de charlas Naukas Navarra «Más Planeta Next-Gen» este sábado 03 de octubre', link: 'https://naukas.com/2026/09/30/programa-definitivo-de-charlas-naukas-navarra-mas-planeta-next-gen-este-sabado-03-de-octubre/', date: '2026-09-30T09:42:20Z' },
        { title: 'Ya tenemos fecha y programa provisional de Naukas Palma 2026', link: 'https://naukas.com/2026/09/24/ya-tenemos-fecha-y-programa-provisional-de-naukas-palma-2026/', date: '2026-09-24T07:59:46Z' },
        { title: 'Pronto estaremos en el Passion for Knowledge de San Sebastián y en Naukas Navarra', link: 'https://naukas.com/2026/09/21/pronto-estaremos-en-el-passion-for-knowledge-de-san-sebastian-y-en-naukas-navarra/', date: '2026-09-21T09:35:01Z' }
      ]
    },
    {
      name: 'Cultura Inquieta', site: 'https://culturainquieta.com/', rss: 'https://culturainquieta.com/feed/',
      about: 'Arte y cultura', lang: 'es',
      items: [
        { title: '«TACÓN [bailar el impacto]»: un proyecto expositivo que golpea el alma', link: 'https://culturainquieta.com/estimulante/tacon_bailar-el-impacto-un-proyecto-expositivo-que-golpea-el-alma/', date: '2026-10-09T06:16:00Z' },
        { title: 'Anne Carson, Premio Nobel de Literatura 2026: «El dolor es el eco del amor perdido»', link: 'https://culturainquieta.com/literatura/el-dolor-es-el-eco-del-amor-perdido-anne-carson-premio-nobel-de-literatura-2026/', date: '2026-10-08T11:47:36Z' },
        { title: 'Raquel Figueiras: habitar lo invisible, construir el misterio', link: 'https://culturainquieta.com/arte/escultura/raquel-figueiras-habitar-lo-invisible-construir-el-misterio/', date: '2026-10-05T14:50:37Z' },
        { title: 'Dime cómo eres y te diré con qué serie conectas', link: 'https://culturainquieta.com/cine/dime-como-eres-y-te-dire-con-que-serie-conectas/', date: '2026-10-05T10:56:27Z' },
        { title: 'Pepe Gallart: el pintor que emociona entre números y pinceles', link: 'https://culturainquieta.com/arte/pintura/pepe-gallart-el-pintor-que-emociona-entre-numeros-y-pinceles/', date: '2026-10-02T13:04:24Z' }
      ]
    }
  ]
};
