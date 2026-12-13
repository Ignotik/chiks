import Header from './components/Header'
import Hero from './components/Hero'
import { Formats, Price, Dancers, Videos } from './components/Sections'
import { Booking, Footer } from './components/Booking'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Formats />
        <Price />
        <Dancers />
        <Videos />
        <Booking />
      </main>
      <Footer />
    </>
  )
}
