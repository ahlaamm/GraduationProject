import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Components/Home' // استيراد Home من مجلد Components
import Services from './Components/Services' // استيراد الصفحات الأخرى من مجلد Components
import Company from './Components/Company'
import Aboutus from './Components/Aboutus'
import Contactus from './Components/Contactus'
import Solutions from './Components/Solutions'
import Footer from './Components/Footer'
import NavBar from './Components/NavBar'
import ScrollToTop from './Components/ScrollToTop'


function App() {
  return (
    <div className="flex flex-col min-h-screen">
            <NavBar/>
      <div className="flex-grow">

      <ScrollToTop /> {/* إضافة المكون هنا */}


      <Routes>
      <Route index element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/solutions" element={<Solutions/>} />
        <Route path="/company" element={<Company />} />
        <Route path="/about-us" element={<Aboutus />} />
        <Route path="/contact-us" element={<Contactus />} />

      </Routes>

    </div>
    <Footer/>
    </div>
    
    

  )
}

export default App