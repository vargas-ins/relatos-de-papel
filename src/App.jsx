import { BrowserRouter, Route, Routes } from 'react-router'
import { CATALOG_PATH } from './constants/paths'
import { Catalog } from './containers/catalog'
import { Landing } from './containers/landing'
import { BaseLayout } from './ui/layouts/base-layout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<BaseLayout />}>
          <Route index element={<Landing />} />
          <Route path={CATALOG_PATH} element={<Catalog />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
