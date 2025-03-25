import * as React from 'react';
import { Link } from 'react-router-dom';
import { Menu as MenuContainer, MenuButton, MenuItem, MenuItems,} from '@headlessui/react';
import { Bars2Icon, XMarkIcon } from '@heroicons/react/20/solid';
import { ShoppingBagIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import { UseCartContext } from '../contexts/CartContext';
import { UseCartNavContext } from '../contexts/CartNavContext';
import { HelpOutline, Login, Logout } from '@mui/icons-material';
import { UseUserContext } from '../contexts/UserContext';

export default function BasicPopover({iconColor}) {
    const { cartNavStatus, setCartNavStatus } = UseCartNavContext()
    const { cartProducts, setCartProducts } = UseCartContext()
  const { user, setUser } = UseUserContext()

    return (

        <MenuContainer  >
            <MenuButton className={'absolute right-3 top-4'}> <Bars2Icon width={25} color={iconColor} /> </MenuButton>

            <MenuItems anchor="" className="h-full z-20 bg-white w-full absolute p-10  px-4 transition 
                                    data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out 
                                    data-leave:duration-150 data-leave:ease-in">
                <MenuItem classNam=''>
                    {({ close }) => (
                        <XMarkIcon color='black' width={30} className='absolute right-5 top-3' onClick={close} />
                    )}
                </MenuItem>


                <MenuItem className='mt-5'>
                    <Link to={'/powerwall'} className="font-semibold text-lg text-gray-900 hover:bg-gray-100 rounded-lg p-2 px-3 block">
                        Solar panels

                    </Link>
                </MenuItem>
                <MenuItem className='mt-5'>
                    <Link to={'/powerhub'} className="font-semibold text-lg text-gray-900 hover:bg-gray-100 rounded-lg p-2 px-3 block">
                        Powerhub

                    </Link>
                </MenuItem>
                <MenuItem className='mt-5'>
                    <Link to={'/solar'} className="font-semibold text-lg text-gray-900 hover:bg-gray-100 rounded-lg p-2 px-3 block">
                        Powerwalls

                    </Link>
                </MenuItem>
                <MenuItem className='mt-5'>
                    <Link to={'/solar'} className="font-semibold text-lg text-gray-900 hover:bg-gray-100 rounded-lg p-2 px-3 block">
                        EV chargers

                    </Link>
                </MenuItem>
                <MenuItem className='mt-5'>
                    <Link to={'/shop'} className="font-semibold text-lg text-gray-900 hover:bg-gray-100 rounded-lg p-2 px-3 block">
                        Shop
                    </Link>
                </MenuItem>

          <div className='flex-row gap-5 flex items-center'>
            <div className="uk-inline">
              <UserCircleIcon width={25} color='black' />
              <div uk-dropdown="mode: click" className='uk-padding-remove'>
                <div className='p-3'>
                  {
                    user && <p >Hi, <span className='uk-text-bold'>{user.first_name}</span> </p>
                  }
                  <ul className="uk-nav uk-dropdown-nav">
                    <li className="border-bottom uk-nav-item">
                      {
                        user ? <Link onClick={()=>logout().then((response)=> response && setUser(()=>false))} className='flex-row justify-between uk-text-danger'>
                          <span>Logout</span>  <Logout width={20} color='black' />

                        </Link> :
                          <Link to={'/auth/login'} className='justify-between flex-row flex uk-text-danger'>

                            <span>Login</span>
                            <span>
                              <Login width={20} color='black' />
                            </span>
                          </Link>
                      }

                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <Link to={'/about'}>
              <HelpOutline />
            </Link>
            
            <button className='cursor-pointer relative mr-5' onClick={() => setCartNavStatus(!cartNavStatus)}>
              <ShoppingBagIcon width={25} color='black' />
              <span
                className='absolute w-6 h-6 bg-blue-800 rounded-full top-[-5px] ml-3
               text-xs justify-center items-center flex text-white '>{cartProducts.length}</span>
            </button>
          </div>
            </MenuItems>
        </MenuContainer>

    );
}
