import ProfileCard from '../components/profile-card/profile-card'
import { PageAccentTitle } from '../ui/titles/page-accent-title'

export const Profile = () => {
  return (
    <section className="flex flex-col w-full gap-2">
      <PageAccentTitle>Mi cuenta</PageAccentTitle>
      <h1>Perfil</h1>
      <ProfileCard
        name="Juan Perez"
        email="juan@gmail.com"
        phone="0992546321"
        address="Bernardino Caballero 2da. Proyectada"
        city="Caacupe"
      />
    </section>
  )
}
