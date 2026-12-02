import { BrowserRouter, Route, Routes } from 'react-router'
import { Landing } from './containers/landing'
import { BaseLayout } from './ui/layouts/base-layout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<BaseLayout />}>
          <Route index element={<Landing />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
