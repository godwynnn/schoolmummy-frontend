import React, { useEffect } from 'react'
import Header from '../components/Header'
import { Outlet, useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import { CartContextProvider } from '../contexts/CartContext'
import { CartNavContextProvider } from '../contexts/CartNavContext'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import { ProductsContextProvider } from '../contexts/ProductsContext'
import { UseUserContext } from '../contexts/UserContext'

function MainLayout() {
  const  {user} = UseUserContext()
  const navigate = useNavigate();

  useEffect(() => {
    console.log('Existing user')
    console.log(user)
    if (!user) {
      navigate("auth/login");
    }
  },[user])
  return (
    <>
        <ProductsContextProvider>

          <CartContextProvider>
            <CartNavContextProvider>
              <Header mode={'primary'}></Header>
              <Outlet></Outlet>
              <Footer></Footer>
            </CartNavContextProvider>
            <ToastContainer />

          </CartContextProvider>
        </ProductsContextProvider>
    </>
  )
}

export default MainLayout