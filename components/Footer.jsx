import { Popover, PopoverButton, PopoverPanel, PopoverGroup } from '@headlessui/react'
import { HelpOutline, Menu, ShoppingCart } from '@mui/icons-material';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <div className="w-full justify-center p-5 py-2  text-black z-10 bg-gray-200">
      <div className="lg:flex-row flex-col w-full flex items-center justify-center gap-8 ">
        <div>
          <p className='text-sm'>Lyron Energy &copy; 2025</p> 
        </div>
        <div className=''>
        <Link to={'/shop'} className='hover:bg-black hover:text-gray-100 rounded-md px-4 p-1 text-sm'>
              Shop
            </Link> 

        </div>

      </div>
    </div>
  )
}