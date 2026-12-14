import { Button } from '../../ui/button/button'

const ProfileCard = ({ name, email, postalCode, address, city, onLogout }) => {
  return (
    <div className="flex flex-col p-6 bg-paper-200 rounded-lg border border-border-card w-full gap-4 shrink-0 lg:w-90 xl:w-105">
      <div className="flex items-center gap-4">
        <span className="flex items-center justify-center w-16 h-16 shrink-0 rounded-full bg-terracotta-600 text-paper-50 font-display text-2xl">
          {name[0]}
        </span>
        <div className="flex flex-col">
          <span className="font-display text-2xl text-ink-900">{name}</span>
          <span className="text-sm text-ink-600">Cuenta de cliente</span>
        </div>
      </div>

      <div className="flex flex-col">
        <span className="text-sm text-ink-600">Correo electrónico</span>
        <span className="font-semibold">{email}</span>
      </div>
      <div className="flex flex-col">
        <span className="text-sm text-ink-600">Dirección de envío</span>
        <span className="font-semibold">{address}</span>
      </div>
      <div className="flex flex-col">
        <span className="text-sm text-ink-600">Ciudad</span>
        <span className="font-semibold">
          {city} ({postalCode})
        </span>
      </div>

      <Button
        className="w-full [&>span]:justify-center"
        variant="secondary"
        onClick={onLogout}
      >
        Cerrar sesión
      </Button>
    </div>
  )
}
export default ProfileCard
