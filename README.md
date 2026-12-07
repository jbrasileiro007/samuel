# Portfólio — Samuel da Rocha Alves (Clubs Barbearia)

React + Vite + GSAP (ScrollTrigger) + Lenis.

    npm install
    npm run dev      # desenvolvimento
    npm run build    # produção (pasta dist/)

## Trocar as fotos
1. Copie os arquivos para `public/images/<pasta>/` (hero, portfolio, portraits, details, branding).
2. Em `src/config/site.js`, troque `src: null` por `src: '/images/hero/arquivo.jpg'`.
   O caminho esperado de cada foto aparece escrito dentro de cada moldura "FOTO PENDENTE".
3. Otimize as fotos (WebP/AVIF, até ~2400px no lado maior) sem alterar a aparência do Samuel.

## Pendências (tudo em src/config/site.js)
- `whatsapp` (ex.: '5511999999999'): sem ele o formulário valida, mas não abre o WhatsApp.
- `booking.url`: confirmar se o link do AppBarber é o da Clubs Barbearia.
- `about.text`: apresentação escrita pelo Samuel.
- Legendas dos trabalhos, fotos e logotipo oficial (em `public/images/branding/`).
- Agendamento e Instagram são links externos; nenhum sistema próprio de reservas.

## Acessibilidade e movimento
Com `prefers-reduced-motion`, nenhuma animação nem rolagem suave é ativada. No celular, parallax e deslocamentos são reduzidos à metade.
