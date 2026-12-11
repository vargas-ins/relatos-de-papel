import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { cn } from '../../helpers/merge-classes'

const ALIGNMENTS = {
  start: 'left-0',
  center: 'left-1/2 -translate-x-1/2',
  end: 'right-0',
}

const DropdownMenuContext = createContext(null)

const useDropdownMenuContext = (component) => {
  const context = useContext(DropdownMenuContext)
  if (!context)
    throw new Error(`${component} must be used inside <DropdownMenu>`)
  return context
}

export const DropdownMenu = ({
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  className,
}) => {
  const isControlled = open !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isOpen = isControlled ? open : internalOpen
  const containerRef = useRef(null)

  const setOpen = useCallback(
    (next) => {
      if (!isControlled) setInternalOpen(next)
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange],
  )

  const close = useCallback(() => setOpen(false), [setOpen])
  const toggle = useCallback(() => setOpen(!isOpen), [isOpen, setOpen])

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) close()
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, close])

  const value = useMemo(
    () => ({ isOpen, toggle, close, containerRef }),
    [isOpen, toggle, close],
  )

  return (
    <DropdownMenuContext.Provider value={value}>
      <div
        ref={containerRef}
        className={cn('relative inline-block', className)}
      >
        {children}
      </div>
    </DropdownMenuContext.Provider>
  )
}

export const DropdownMenuTrigger = ({
  children,
  asChild = false,
  className,
  ...rest
}) => {
  const { isOpen, toggle } = useDropdownMenuContext('DropdownMenuTrigger')

  const triggerProps = {
    'aria-haspopup': 'menu',
    'aria-expanded': isOpen,
    'data-state': isOpen ? 'open' : 'closed',
    onClick: (event) => {
      children?.props?.onClick?.(event)
      toggle()
    },
  }

  if (asChild && isValidElement(children)) {
    return cloneElement(children, {
      ...triggerProps,
      className: cn(children.props.className, className),
      ...rest,
    })
  }

  return (
    <button type="button" className={className} {...rest} {...triggerProps}>
      {children}
    </button>
  )
}

export const DropdownMenuContent = ({
  children,
  align = 'start',
  className,
  ...rest
}) => {
  const { isOpen, close } = useDropdownMenuContext('DropdownMenuContent')

  if (!isOpen) return null

  return (
    <div
      role="menu"
      data-state="open"
      className={cn(
        'absolute top-full mt-2 z-50 min-w-40 rounded-lg border border-border-card bg-paper-50 p-1 shadow-lg',
        ALIGNMENTS[align] ?? ALIGNMENTS.start,
        className,
      )}
      {...rest}
    >
      {Children.map(children, (child) =>
        isValidElement(child) && child.type === DropdownMenuItem
          ? cloneElement(child, { onAfterSelect: close })
          : child,
      )}
    </div>
  )
}

export const DropdownMenuItem = ({
  children,
  onSelect,
  onAfterSelect,
  disabled = false,
  className,
  ...rest
}) => {
  const handleClick = (event) => {
    if (disabled) return
    onSelect?.(event)
    onAfterSelect?.()
  }

  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        'flex w-full items-center gap-2 rounded-md px-3 py-2 text-left font-sans text-ink-900 hover:bg-paper-200 focus:bg-paper-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
