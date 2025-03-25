import { Popover, PopoverButton, PopoverPanel, PopoverGroup } from '@headlessui/react'
import { HelpOutline, Login, Logout, Menu, Person, ShoppingCart } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import PowerWallDropDown from './PowerWallDropDown';
import SolarPanelDropDown from './SolarPanelDropDown';
import PowerHubDropDown from './PowerHubDropDown';
import EvDropDown from './EvDropDown';
import Cart from './Cart';

import { UseCartContext } from '../contexts/CartContext';
import { PowerIcon, ShoppingBagIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import MobileSideBar from './MobileSideBar'
import { UseCartNavContext } from '../contexts/CartNavContext';
import { UseLoadingContext } from "../contexts/LoadingContext";
import toastMessage from "../utils/toast";
import { POST } from "../utils/request";
import { UseUserContext } from '../contexts/UserContext';
import { logout } from '../utils/auth';


export default function Header({ mode }) {
  const { user, setUser } = UseUserContext()
  // alert(user)
  const { cartProducts, setCartProducts } = UseCartContext()
  const { cartNavStatus, setCartNavStatus } = UseCartNavContext()
  const destroyUserData = () => {
    logout().then((response) => {
      if (response) {
        setUser(() => false)
        localStorage.clear()
      }
    })
  }
  return (

    <div className={`w-full justify-center p-5 ${ mode == 'primary' ? 'text-white pb-14' : 'text-black border-b-1 border-gray bg-success'}  fixed z-10`}
      style={mode == 'secondary'?{} : {
        backdropFilter: 'blur(1px)',
        backgroundImage: 'linear-gradient(to bottom,  rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0) 100%)'
      }}>
      <div className="flex-row w-full flex justify-between relative">
        <div className='flex-1'>
          <Link to={'/'}>
            <img src="/images/lyron_logo.png" className='h-10 w-20' alt="" />
          </Link>

        </div>
        <div className='lg:flex justify-between flex-row flex-[2.5] lg:visible hidden '>
          <div className='flex-row flex gap-2 '>
            <PopoverGroup className={'flex-row flex gap-2 '}>
              <Popover>
                <PopoverButton className='hover:bg-gray-200 hover:text-gray-900 rounded-md px-4 p-1 text-sm'>Solar panels</PopoverButton>
                <SolarPanelDropDown></SolarPanelDropDown>
              </Popover>

              <Popover>
                <PopoverButton className='hover:bg-gray-200 hover:text-gray-900 rounded-md px-4 p-1 text-sm'>Power hub</PopoverButton>
                <PowerHubDropDown></PowerHubDropDown>
              </Popover>

              <Popover className={''}>
                <PopoverButton className='hover:bg-gray-200 hover:text-gray-900 rounded-md px-4 p-1 text-sm'>Power wall</PopoverButton>
                <PowerWallDropDown></PowerWallDropDown>
              </Popover>
              <Popover>
                <PopoverButton className='hover:bg-gray-200 hover:text-gray-900 rounded-md px-4 p-1 text-sm'>EV Charger</PopoverButton>
                <EvDropDown></EvDropDown>
              </Popover>
            </PopoverGroup>
            <div>
              <Link to={'/shop'} className='hover:bg-gray-200 hover:text-gray-900 rounded-md px-4 p-1 text-sm'>
                Shop
              </Link>
            </div>

          </div>


          <div className='flex-row gap-5 flex items-center'>
            {/* <Link to={'/auth/login'}>
              <UserCircleIcon width={25}></UserCircleIcon>
              <div uk-dropdown></div>
            </Link> */}
            <div className="uk-inline">
              <UserCircleIcon width={25} color={`${mode == 'primary' ? 'white' : 'black'}`}></UserCircleIcon>
              <div uk-dropdown="mode: click" className='uk-padding-remove'>
                <div className='p-3'>
                  {
                    user && <p >Hi, <span className='uk-text-bold'>{user.first_name}</span> </p>
                  }
                  <ul className="uk-nav uk-dropdown-nav">
                    <li className="border-bottom uk-nav-item">
                      {
                        user ? <a onClick={destroyUserData} className='flex-row justify-between uk-text-danger'>
                          <span>Logout</span>  <Logout width={20} color={`${mode == 'primary' ? 'white' : 'black'}`} />

                        </a> :
                          <Link to={'/auth/login'} className='justify-between flex-row flex uk-text-danger'>

                            <span>Login</span>
                            <span>
                              <Login width={20} color={`${mode == 'primary' ? 'white' : 'black'}`}></Login>
                            </span>
                          </Link>
                      }

                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <Link to={'/about'}>
              <HelpOutline color={`${mode == 'primary' ? 'white' : 'black'}`} />
            </Link>

            <button className='cursor-pointer relative mr-5' onClick={() => setCartNavStatus(!cartNavStatus)}>
              <ShoppingBagIcon width={25} color={`${mode == 'primary' ? 'white' : 'black'}`} />
              <span
                className='absolute w-6 h-6 bg-blue-800 rounded-full top-[-5px] ml-3
               text-xs justify-center items-center flex text-white '>{cartProducts.length}</span>
            </button>
          </div>
        </div>
      </div>
      <div className='right-0 top-0 absolute lg:hidden w-full h-screen '>
        <MobileSideBar></MobileSideBar>
      </div>
      <Cart isOpen={cartNavStatus} setOpen={setCartNavStatus} />
    </div>

  )
}