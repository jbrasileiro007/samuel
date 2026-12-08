// Fonte única de textos, links e slots de imagem. Edite aqui.
export const site = {
  name: 'Samuel', fullName: 'Samuel da Rocha Alves', role: 'Barbeiro', shop: 'Clubs Barbearia',
  city: 'Itapevi — SP', slogan: 'Precisão em cada detalhe.',
  // WhatsApp: só dígitos, com país e DDD. Ex.: '5511999999999'. PENDENTE.
  whatsapp: '',
  // PENDENTE: confirmar com o cliente se este link é o da Clubs Barbearia.
  booking: { url: 'https://sites.appbarber.com.br/links/melobarbershop-f6kd', label: 'AGENDAR HORÁRIO' },
  instagram: {
    personal: { label: 'Instagram do Samuel', handle: '@muel_._', url: 'https://www.instagram.com/muel_._/' },
    shop: { label: 'Clubs Barbearia', handle: '@clubsbarbearia', url: 'https://www.instagram.com/clubsbarbearia/' },
  },
  // Quando houver foto: troque src: null por '/images/hero/arquivo.jpg'
  // Caminhos usam BASE_URL para funcionar com qualquer `base` do Vite (ex.: GitHub Pages em /samuel/)
  images: {
    hero: { slot: 'hero/samuel-hero.webp', src: `${import.meta.env.BASE_URL}images/hero/samuel-hero.webp` },
    about: { slot: 'portraits/samuel-retrato.webp', src: `${import.meta.env.BASE_URL}images/portraits/samuel-retrato.webp` },
    socialPersonal: { slot: 'portfolio/trabalho-06.webp', src: `${import.meta.env.BASE_URL}images/portfolio/trabalho-06.webp` },
    // Logo oficial da Clubs Barbearia (só ampliada, sem alterações). Trocar por versão original/vetor quando houver.
    shopLogo: { slot: 'branding/clubs-logo.png', src: `${import.meta.env.BASE_URL}images/branding/clubs-logo.png` },
  },
  works: [
    { id: 'a', slot: 'portfolio/trabalho-01.webp', src: `${import.meta.env.BASE_URL}images/portfolio/trabalho-01.webp`, ratio: '3/4', caption: 'Barba com toalha quente' },
    { id: 'b', slot: 'portfolio/trabalho-02.webp', src: `${import.meta.env.BASE_URL}images/portfolio/trabalho-02.webp`, ratio: '3/4', caption: 'Tranças com degradê na nuca' },
    { id: 'c', slot: 'portfolio/trabalho-03.webp', src: `${import.meta.env.BASE_URL}images/portfolio/trabalho-03.webp`, ratio: '4/5', caption: 'Tranças com coque e detalhes dourados' },
    { id: 'd', slot: 'portfolio/trabalho-04.webp', src: `${import.meta.env.BASE_URL}images/portfolio/trabalho-04.webp`, ratio: '3/4', caption: 'Degradê com textura no topo' },
    { id: 'e', slot: 'portfolio/trabalho-05.webp', src: `${import.meta.env.BASE_URL}images/portfolio/trabalho-05.webp`, ratio: '3/4', caption: 'Barba grisalha alinhada' },
    { id: 'f', slot: 'portfolio/trabalho-06.webp', src: `${import.meta.env.BASE_URL}images/portfolio/trabalho-06.webp`, ratio: '4/5', caption: 'Topete com degradê' },
  ],
  // Hero: tagline vazia por padrão (sem texto provisório). chairAt = posição da cadeira (4ª letra = 2º B); highlight = letra em destaque.
  hero: { word: 'BARBER', chairAt: 3, highlight: 2, tagline: '', chair: { slot: 'hero/cadeira-barbeiro.png', src: null } },
  about: { text: null }, // PENDENTE: apresentação escrita pelo Samuel
}
