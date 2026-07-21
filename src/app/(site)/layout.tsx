import Header from "@/components/Header"
import Footer from "@/components/Footer"
import StickyContactBar from "@/components/StickyContactBar"

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <StickyContactBar />
    </>
  )
}
