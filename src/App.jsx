import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './page/Header'
import Home from './page/Home'
import Run from './page/Run'
import Categories from './page/Categories'
import BestSeller from './page/BestSeller'
import ContactUs from './page/ContactUs'
import AboutUs from './page/AboutUs'
import Footer from './page/Footer'
import Banner from './page/Banner'
import LoginForm from './page/LoginForm'
import SearchLabel from './page/SearchLabel'

function App() {

  return (
    <div>
      <Router>
        <Header/>
        
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/best-seller' element={<BestSeller />} />
          <Route path='/categories' element={<Categories />} />
          <Route path='/contact-us' element={<ContactUs />} />
          <Route path='/about-us' element={<AboutUs />} />
          <Route path='/run' element={<Run />} />
          <Route path='/login' element={<LoginForm/>} />
          <Route path='/search' element={<SearchLabel/>} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
