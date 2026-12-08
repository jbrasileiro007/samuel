import { site } from '../config/site'
import Photo from './Photo'
import Split from './Split'
export default function About() {
  return (
    <section className="about" id="sobre" data-bg="#101D30">
      <div className="about__photo" data-speed="0.2"><Photo {...site.images.about} ratio="3/4" mask="left" alt="Retrato de Samuel" /></div>
      <div className="about__text">
        <Split as="h2" text={site.fullName} scroll />
        <i className="rule" data-line />
        <p className="about__role" data-fade>{site.role} na {site.shop}, em {site.city}.</p>
        {site.about.text
          ? <p data-fade>{site.about.text}</p>
          : <p className="pending" data-fade><b>Olá</b>Desde cedo, tive contato com o universo da beleza por influência da minha mãe, que é cabeleireira. Há 2 anos, decidi seguir meu próprio caminho na área como barbeiro, desenvolvendo minhas habilidades e aperfeiçoando cada vez mais meu trabalho. Hoje, busco oferecer um atendimento de qualidade, com atenção aos detalhes e dedicação a cada cliente.</p>}
      </div>
    </section>
  )
}
