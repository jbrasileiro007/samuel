import { site } from '../config/site'
export default function Footer() {
  return (
    <footer className="footer">
      <div><b>{site.fullName}</b><br />{site.shop}<br />{site.city}</div>
      <div>
        <a href={site.instagram.personal.url} target="_blank" rel="noopener noreferrer">Instagram do Samuel</a>
        <a href={site.instagram.shop.url} target="_blank" rel="noopener noreferrer">Instagram da Clubs Barbearia</a>
        {site.whatsapp ? <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a> : <span className="muted">WhatsApp: pendente</span>}
        <a href={site.booking.url} target="_blank" rel="noopener noreferrer">AppBarber</a>
      </div>
      <small>© {new Date().getFullYear()} {site.fullName}. Todos os direitos reservados.</small>
      <p>
  Desenvolvido por{' '}
  <a
    href="https://github.com/jbrasileiro007"
    target="_blank"
    rel="noopener noreferrer"
  >
    Júlia Brasileiro
  </a>
</p>
    </footer>
  )
}
