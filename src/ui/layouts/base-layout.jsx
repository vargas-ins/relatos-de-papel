import { Outlet } from 'react-router'
import { Footer } from './footer'
import { Header } from './header'

export const BaseLayout = () => {
  return (
    <>
      <Header />
      <div className="w-full min-h-[calc(100dvh-280px)] py-18 px-36">
        <Outlet />
      </div>
      <Footer />
    </>
  )
}
