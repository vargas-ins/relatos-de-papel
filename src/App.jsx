import { BrowserRouter, Route, Routes } from 'react-router'
import { ProtectedRoute } from './components/protected-route/protected-route'
import {
  BOOK_PATH,
  CATALOG_PATH,
  CHECKOUT_PATH,
  LOGIN_PATH,
  PROFILE_PATH,
} from './constants/paths'
import { Catalog } from './containers/catalog'
import { Landing } from './containers/landing'
import { LoginPage } from './containers/login'
import { BookPlaceholder } from './containers/placeholders/book-placeholder'
import { CheckoutPlaceholder } from './containers/placeholders/checkout-placeholder'
import { ProfilePlaceholder } from './containers/placeholders/profile-placeholder'
import { BaseLayout } from './ui/layouts/base-layout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<BaseLayout />}>
          <Route index element={<Landing />} />
          <Route path={CATALOG_PATH} element={<Catalog />} />
          <Route path={LOGIN_PATH} element={<LoginPage />} />
          <Route path={BOOK_PATH} element={<BookPlaceholder />} />
          <Route element={<ProtectedRoute />}>
            <Route path={PROFILE_PATH} element={<ProfilePlaceholder />} />
            <Route path={CHECKOUT_PATH} element={<CheckoutPlaceholder />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
