import { OrderList } from '../components/order-list/order-list'
import ProfileCard from '../components/profile-card/profile-card'
import { useAuth } from '../hooks/use-auth'
import { PageAccentTitle } from '../ui/titles/page-accent-title'

export const Profile = () => {
  const { user, logout } = useAuth()
  return (
    <section className="flex flex-col w-full gap-2">
      <PageAccentTitle>Mi cuenta</PageAccentTitle>
      <h1>Mi perfil</h1>
      {/* Dos columnas en pantalla grande (lg), una debajo de otra en móvil. CSS generado con IA. */}
      <div className="flex flex-col gap-8 mt-6 lg:flex-row lg:items-start">
        <ProfileCard
          name={user.name}
          email={user.email}
          postalCode={user.address.postalCode}
          address={user.address.street}
          city={user.address.city}
          onLogout={logout}
        />
        <OrderList orders={user.orders.slice(0, 5)} />
      </div>
    </section>
  )
}
