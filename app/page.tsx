import About from "@/components/About"
import Product from "@/components/Product"
import Footer from "@/components/Footer"
export default function Home() {
  return (
    <>
      <main id="about" className="scroll-mt-16"></main>
      <About />
      <Product />
      <Footer />
    </>
  )
}