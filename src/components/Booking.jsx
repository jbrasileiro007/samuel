import { site } from '../config/site'
import Split from './Split'
export default function Booking() {
  return (
    <section className="booking" id="agendamento" data-bg="#1D3553">
      <Split as="h2" text="Agende seu horário" scroll />
      <p data-fade>O agendamento é feito exclusivamente pelo AppBarber.</p>
      <a className="booking__btn magnetic" href={site.booking.url} target="_blank" rel="noopener noreferrer" data-cursor="Abrir"><span>{site.booking.label}</span></a>
    </section>
  )
}
