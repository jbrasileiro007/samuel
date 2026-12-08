
// Fonte única de textos, links e slots de imagem. Edite aqui.
export const site = {
  name: 'Samuel',
  fullName: 'Samuel da Rocha Alves',
  role: 'Barbeiro',
  shop: 'Clubs Barbearia',
  city: 'Itapevi — SP',
  slogan: 'Precisão em cada detalhe.',

  whatsapp: '',

  booking: {
    url: 'https://sites.appbarber.com.br/links/melobarbershop-f6kd',
    label: 'AGENDAR HORÁRIO'
  },

  instagram: {
    personal: {
      label: 'Instagram do Samuel',
      handle: '@muel_._',
      url: 'https://www.instagram.com/muel_._/'
    },
    shop: {
      label: 'Clubs Barbearia',
      handle: '@clubsbarbearia',
      url: 'https://www.instagram.com/clubsbarbearia/'
    },
  },

  // Imagens
  images: {
    hero: {
      slot: 'hero/68ffc6230a75e.png',
      src: `${import.meta.env.BASE_URL}images/hero/68ffc6230a75e.png`
    },
    about: { slot: 'portraits/samuel-retrato.jpg', src: null },
    socialPersonal: { slot: 'portfolio/instagram-samuel.jpg', src: null },
    socialShop: { slot: 'portfolio/instagram-clubs.jpg', src: null },
  },

  works: [
    { id: 'a', slot: 'portfolio/trabalho-01.jpg', src: null, ratio: '4/5', caption: 'Legenda pendente' },
    { id: 'b', slot: 'portfolio/trabalho-02.jpg', src: null, ratio: '3/4', caption: 'Legenda pendente' },
    { id: 'c', slot: 'details/detalhe-01.jpg', src: null, ratio: '1/1', caption: 'Legenda pendente' },
    { id: 'd', slot: 'portfolio/trabalho-03.jpg', src: null, ratio: '16/10', caption: 'Legenda pendente' },
    { id: 'e', slot: 'portfolio/trabalho-04.jpg', src: null, ratio: '3/4', caption: 'Legenda pendente' },
    { id: 'f', slot: 'details/detalhe-02.jpg', src: null, ratio: '4/5', caption: 'Legenda pendente' },
    { id: 'g', slot: 'portfolio/trabalho-panoramico.jpg', src: null, ratio: '21/9', caption: 'Legenda pendente' },
  ],

  // Configuração do Hero
  hero: {
    word: 'BARBER',
    chairAt: 3,
    highlight: 2,
    tagline: '',
    chair: {
      slot: 'hero/cadeira-barbeiro.png',
      src: null
    }
  },

  about: { text: null },
}
