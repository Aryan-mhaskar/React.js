import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Navbar from './Components/Navbar'
import NotFound from './Pages/NotFound'
import Profile, { githubLoader } from './Pages/Profile'
import Orders from './Pages/Orders'
import Settings from './Pages/Settings'
import OrderDetails from './Pages/OrderDetails'
import Navigation from './Components/Navigation'

const App = () => {
  return (
    <div>
      <Navbar />

      <Navigation />
      
      <Routes>
        <Route path='/' element={<Home />} />

        <Route path='/about' element={<About />} >
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />

          <Route path="orders" element={<Orders />}>
            <Route path=':id' element={<OrderDetails />} /> 
          </Route>
        </Route>

            <Route path='/contact' element={<Contact />} />

            <Route path='*' element={<NotFound />} />
          </Routes>

        </div>
        )
}

        export default App
