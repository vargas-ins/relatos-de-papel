import ProfileCard from '../components/profile-card/profile-card'
import { useAuth } from '../hooks/use-auth'
import { PageAccentTitle } from '../ui/titles/page-accent-title'

export const Profile = () => {
  const { user } = useAuth()
  return (
    <section className="flex flex-col w-full gap-2">
      <PageAccentTitle>Mi cuenta</PageAccentTitle>
      <h1>Perfil</h1>
      <ProfileCard
        name={user.name}
        email={user.email}
        postalCode={user.address.postalCode}
        address={user.address.street}
        city={user.address.city}
      />
    </section>
  )
}
