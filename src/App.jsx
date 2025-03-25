import './App.css'
import { Route, Routes, BrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import PageNotFound from '../pages/PageNotFound'
import PowerWall from '../pages/PowerWall'
import Shop from '../pages/Shop'
import ProductDetails from '../pages/ProductDetails'
import AuthLayout from '../layouts/AuthLayout'
import Login from '../pages/Login'
import Signup from '../pages/Signup'
import ForgotPassword from '../pages/ForgotPassword'
import VerifyEmail from '../pages/VerifyEmail'
import ConfirmCode from '../pages/ConfirmCode'
import SetNewPassword from '../pages/SetNewPassword'
import About from '../pages/About'
import SecondaryLayout from '../layouts/SecondaryLayout'
import { ProductsContextProvider } from '../contexts/ProductsContext'
import LoadingContextProvider, { UseLoadingContext } from '../contexts/LoadingContext'
import PowerHub from '../pages/PowerHub'
import SolarPanel from '../pages/SolarPanel'
import EvCharger from '../pages/EvCharger'
import { UserContextProvider } from '../contexts/UserContext'



function App() {

  return (
    <UserContextProvider>
      <ProductsContextProvider>
        <LoadingContextProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path='/powerwall' element={<PowerWall />} />
                <Route path='/powerhub' element={<PowerHub />} />
                <Route path='/solarpanel' element={<SolarPanel />} />
                <Route path='/evcharger' element={<EvCharger />} />
              </Route>
              <Route path="/" element={<SecondaryLayout />}>
                <Route path='/shop' element={<Shop />} />
                <Route path='/about' element={<About />} />
                <Route path='/product/:id' element={<ProductDetails />} />
                <Route path="*" element={<PageNotFound />} />
              </Route>
              <Route path="/auth" element={<AuthLayout />}>
                <Route path='login' element={<Login />} />
                <Route path='signup' element={<Signup />} />
                <Route path='forgot-password' element={<ForgotPassword />} />
                <Route path='confirm-code' element={<ConfirmCode />} />
                <Route path='verify-email' element={<VerifyEmail />} />
                <Route path='set-new-password' element={<SetNewPassword />} />

              </Route>
            </Routes>
          </BrowserRouter>
        </LoadingContextProvider>
      </ProductsContextProvider>
    </UserContextProvider>
  )
}

export default App
