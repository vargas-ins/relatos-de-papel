import { BOOK_LIST } from './book-list'

export const INVALID_CREDENTIALS = 'INVALID_CREDENTIALS'

const LATENCY_MS = 700
const ORDERS_PER_USER = 6
const ORDER_STATUSES = [
  'Procesando',
  'En camino',
  'Entregado',
  'Entregado',
  'Entregado',
  'Cancelado',
]
const AVATAR_COLORS = ['#A8432B', '#6F8F72', '#7A2E18', '#5C5449', '#1F1B16']
const AVATAR_TEXT_COLOR = '#FAF6EF'

const roundMoney = (value) => Math.round(value * 100) / 100

const normalize = (value) =>
  String(value ?? '')
    .trim()
    .toLowerCase()

const avatarFor = (name, background) => {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">' +
    `<rect width="96" height="96" rx="48" fill="${background}"/>` +
    `<text x="48" y="58" font-family="Inter,Arial,sans-serif" font-size="34" font-weight="600" text-anchor="middle" fill="${AVATAR_TEXT_COLOR}">${initials}</text>` +
    '</svg>'

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const buildOrderItems = (userIndex, orderIndex) => {
  const itemCount = 1 + ((userIndex + orderIndex) % 3)

  return Array.from({ length: itemCount }, (_, itemIndex) => {
    const bookIndex =
      (userIndex * 37 + orderIndex * 11 + itemIndex * 5) % BOOK_LIST.length
    const book = BOOK_LIST[bookIndex]

    return {
      bookId: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      quantity: 1 + ((orderIndex + itemIndex) % 2),
    }
  })
}

const buildOrders = (userIndex) =>
  Array.from({ length: ORDERS_PER_USER }, (_, orderIndex) => {
    const books = buildOrderItems(userIndex, orderIndex)
    const total = books.reduce(
      (sum, book) => sum + book.price * book.quantity,
      0,
    )

    return {
      id: `PED-${1000 + userIndex * 100 + orderIndex + 1}`,
      date: new Date(Date.UTC(2026, 10 - orderIndex, 5 + userIndex))
        .toISOString()
        .slice(0, 10),
      books,
      total: roundMoney(total),
      status: ORDER_STATUSES[orderIndex % ORDER_STATUSES.length],
    }
  })

const BASE_USERS = [
  {
    id: 'usr-001',
    name: 'Ana Martínez',
    username: 'ana',
    email: 'ana@relatos.com',
    password: 'Ana#2026',
    address: {
      street: 'Calle 45 # 12-30',
      city: 'Bogotá',
      postalCode: '110111',
      country: 'Colombia',
    },
  },
  {
    id: 'usr-002',
    name: 'Carlos Rivera',
    username: 'carlos',
    email: 'carlos@relatos.com',
    password: 'Carlos#2026',
    address: {
      street: 'Carrera 7 # 80-15',
      city: 'Medellín',
      postalCode: '050021',
      country: 'Colombia',
    },
  },
  {
    id: 'usr-003',
    name: 'Lucía Fernández',
    username: 'lucia',
    email: 'lucia@relatos.com',
    password: 'Lucia#2026',
    address: {
      street: 'Calle Mayor 22, 3.º B',
      city: 'Madrid',
      postalCode: '28013',
      country: 'España',
    },
  },
  {
    id: 'usr-004',
    name: 'Mateo Gómez',
    username: 'mateo',
    email: 'mateo@relatos.com',
    password: 'Mateo#2026',
    address: {
      street: 'Av. Corrientes 1450',
      city: 'Buenos Aires',
      postalCode: 'C1043',
      country: 'Argentina',
    },
  },
  {
    id: 'usr-005',
    name: 'Sofía Herrera',
    username: 'sofia',
    email: 'sofia@relatos.com',
    password: 'Sofia#2026',
    address: {
      street: 'Rua das Flores 98',
      city: 'Lisboa',
      postalCode: '1200-195',
      country: 'Portugal',
    },
  },
  {
    id: 'usr-006',
    name: 'Andrés Castillo',
    username: 'andres',
    email: 'andres@relatos.com',
    password: 'Andres#2026',
    address: {
      street: 'Av. Insurgentes Sur 1602',
      city: 'Ciudad de México',
      postalCode: '03940',
      country: 'México',
    },
  },
  {
    id: 'usr-007',
    name: 'Valentina Ruiz',
    username: 'valentina',
    email: 'valentina@relatos.com',
    password: 'Valentina#2026',
    address: {
      street: 'Calle Larga 5-21',
      city: 'Cuenca',
      postalCode: '010150',
      country: 'Ecuador',
    },
  },
]

export const USERS = BASE_USERS.map((user, index) => ({
  ...user,
  avatar: avatarFor(user.name, AVATAR_COLORS[index % AVATAR_COLORS.length]),
  orders: buildOrders(index),
}))

export const DEMO_CREDENTIALS = {
  identifier: USERS[0].email,
  password: USERS[0].password,
}

const toSessionUser = (user) =>
  Object.fromEntries(Object.entries(user).filter(([key]) => key !== 'password'))

export const authenticateUser = ({ identifier, password }) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const target = normalize(identifier)
      const match = USERS.find(
        (user) =>
          (normalize(user.email) === target ||
            normalize(user.username) === target) &&
          user.password === password,
      )

      if (match) resolve(toSessionUser(match))
      else reject(new Error(INVALID_CREDENTIALS))
    }, LATENCY_MS)
  })
