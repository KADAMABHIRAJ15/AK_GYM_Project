import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './pages/About'
import Services from './pages/Services'
import Membership from './pages/Membership'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import ClientReviews from './pages/ClientReviews'
import Footer from './components/Footer'
function App() {
  

  return (
    <>
    <Navbar></Navbar>
    <Hero></Hero>
    <About></About>
    <Services></Services>
    <Membership></Membership>
    <Gallery></Gallery>
    <Contact></Contact>
    <ClientReviews></ClientReviews>
    <Footer></Footer>
    </>
  )
}
export default App
