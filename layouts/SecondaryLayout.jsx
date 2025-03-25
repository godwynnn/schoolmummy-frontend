import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import { CartContextProvider } from '../contexts/CartContext'
import { CartNavContextProvider } from '../contexts/CartNavContext'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import Header from '../components/Header'
import { UserContextProvider } from '../contexts/UserContext'

function SecondaryLayout() {
  return (
    <>
      <CartContextProvider>
        <CartNavContextProvider>
          <Header mode={'secondary'}
          ></Header>
          <Outlet></Outlet>
          <Footer></Footer>
        </CartNavContextProvider>
      </CartContextProvider>
      <ToastContainer />
    </>
  )
}

export default SecondaryLayout