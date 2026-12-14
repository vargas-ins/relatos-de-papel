import { useCallback, useEffect, useMemo, useState } from 'react'
import { readStorage, writeStorage } from '../helpers/storage'
import { CartContext } from './cart-context'

const STORAGE_KEY = 'relatos:cart'
const MAX_QUANTITY = 99

const clampQuantity = (value) => {
  const quantity = Number(value)
  if (!Number.isFinite(quantity)) return 0
  return Math.min(Math.max(Math.trunc(quantity), 0), MAX_QUANTITY)
}

const isValidItem = (item) =>
  Boolean(item) &&
  typeof item.id === 'string' &&
  Number.isFinite(item.price) &&
  Number.isInteger(item.quantity) &&
  item.quantity > 0

const loadItems = () => {
  const stored = readStorage(STORAGE_KEY, [])
  return Array.isArray(stored) ? stored.filter(isValidItem) : []
}

const toCartItem = (book, quantity) => ({
  id: book.id,
  title: book.title,
  author: book.author,
  price: Number(book.price),
  color: book.color,
  variant: book.variant,
  quantity,
})

const roundMoney = (value) => Math.round(value * 100) / 100

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(loadItems)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    writeStorage(STORAGE_KEY, items)
  }, [items])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const addToCart = useCallback((book, quantity = 1) => {
    const amount = clampQuantity(quantity)
    if (!book?.id || amount === 0) return

    setItems((current) => {
      const exists = current.some((item) => item.id === book.id)
      if (!exists) return [...current, toCartItem(book, amount)]

      return current.map((item) =>
        item.id === book.id
          ? {
              ...item,
              quantity: Math.min(item.quantity + amount, MAX_QUANTITY),
            }
          : item,
      )
    })
    setIsOpen(true)
  }, [])

  const removeFromCart = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }, [])

  const updateQuantity = useCallback(
    (id, quantity) => {
      const amount = clampQuantity(quantity)
      if (amount === 0) {
        removeFromCart(id)
        return
      }

      setItems((current) =>
        current.map((item) =>
          item.id === id ? { ...item, quantity: amount } : item,
        ),
      )
    },
    [removeFromCart],
  )

  const clearCart = useCallback(() => setItems([]), [])

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  )

  const totalPrice = useMemo(
    () =>
      roundMoney(
        items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      ),
    [items],
  )

  const value = useMemo(
    () => ({
      items,
      totalItems,
      totalPrice,
      isOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
    }),
    [
      items,
      totalItems,
      totalPrice,
      isOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
    ],
  )

  return <CartContext value={value}>{children}</CartContext>
}
