import React, { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import { CartContextProvider } from '../contexts/CartContext'
import { CartNavContextProvider } from '../contexts/CartNavContext'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import { ProductsContextProvider } from '../contexts/ProductsContext'
import { UseUserContext } from '../contexts/UserContext'
import SideNav from '../components/student/Sidenav'
import { SchoolsContextProvider } from '../contexts/student/SchoolsContext'
import Header from '../components/student/Header'

function StudentLayout() {
  const { user } = UseUserContext()
  const navigate = useNavigate();

  useEffect(() => {

    if (!user) {
      navigate("/auth/login");
    }
  }, [user])
  return (
    <>
      <SchoolsContextProvider>

        <div className='flex flex-row'>
          <div className=' hidden md:block'>
          <SideNav></SideNav>            
          </div>

          <div className='h-screen w-full relative flex-1'>
            <Header mode={'primary'}></Header>
            <div className='mt-16 p-10 bg-gray-100'>
              <div className='rounded-4xl bg-white p-5'>
              <Outlet></Outlet>
              </div>
            </div>
            <Footer></Footer>
          </div>
        </div>

      </SchoolsContextProvider >
    </>
  )
}

export default StudentLayout