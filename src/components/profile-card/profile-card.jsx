// Tarjeta con los datos del usuario (vista 7, perfil).

const ProfileCard = ({ name, email, postalCode, address, city }) => {
  return (
    <div className="flex flex-col p-6 bg-paper-200 rounded-lg border border-border-card w-full gap-2 lg:w-70 xl:w-85 xl:gap-3">
      <span className="flex items-center justify-center w-12 h-12 rounded-full bg-terracotta-600 text-paper-50 font-bold w-12 h-12">
        {name[0]}
      </span>
      <span>{name}</span>
      <span className="text-sm text-ink-600">Cuenta de cliente</span>
      <span>{email}</span>
      <span>{postalCode}</span>
      <span>{address}</span>
      <span>{city}</span>
    </div>
  )
}
export default ProfileCard
