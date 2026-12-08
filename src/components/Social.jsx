import { site } from '../config/site'
import Photo from './Photo'
import Split from './Split'
const Ig = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg>
function Profile({ p, img, cls, mask }) {
  return (
    <a className={`profile ${cls}`} href={p.url} target="_blank" rel="noopener noreferrer" data-cursor="Instagram">
      {img.logo ? (
        <div className="photo profile__logo" style={{ aspectRatio: '1/1' }} data-mask={mask}>
          <div className="photo__inner"><img src={img.src} alt="Logo da Clubs Barbearia" loading="lazy" decoding="async" /></div>
        </div>
      ) : <Photo {...img} ratio="4/5" mask={mask} alt="" />}
      <span className="profile__label"><Ig /><b>{p.label}</b><small>{p.handle}</small></span>
    </a>
  )
}
export default function Social() {
  return (
    <section className="social" id="instagram" data-bg="#080D15">
      <Split as="h2" text="Dois perfis, dois lugares" scroll />
      <div className="social__grid">
        <Profile p={site.instagram.personal} img={site.images.socialPersonal} cls="profile--a" mask="right" />
        <Profile p={site.instagram.shop} img={{ ...site.images.shopLogo, logo: true }} cls="profile--b" mask="left" />
      </div>
    </section>
  )
}
