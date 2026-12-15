import { Outlet } from 'react-router'
import { Footer } from './footer'
import { Header } from './header'

export const BaseLayout = () => {
  return (
    <>
      <Header />
      <div className="w-full min-h-[calc(100dvh-280px)] py-10 px-10 md:px-15 xl:py-18 xl:px-30">
        <Outlet />
      </div>
      <Footer />
    </>
  )
}
