import { cn } from '../../helpers/merge-classes'

export const InfoCard = ({ className = '', title, description, icon }) => {
  return (
    <div
      className={cn(
        'flex flex-col p-6 bg-paper-200 rounded-lg border border-border-card',
        'w-full gap-2 lg:w-70 xl:w-85 xl:gap-3',
        className,
      )}
    >
      {icon}
      <span className="font-semibold text-xl">{title}</span>
      <span className="text-sm text-ink-600">{description}</span>
    </div>
  )
}
