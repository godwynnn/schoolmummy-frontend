import { PopoverPanel } from '@headlessui/react'
import React from 'react'
import { Link } from 'react-router-dom'

function EvDropDown() {
      const products = [
    
    
        {
          id: 1,
          name: 'Basic Tee',
          href: '#',
          imageSrc: 'https://tailwindui.com/plus/img/ecommerce-images/product-page-01-related-product-01.jpg',
          imageAlt: "Front of men's Basic Tee in black.",
          price: '$35',
          color: 'Black',
        },
        // More products...
      ]
    
  return (
                  <PopoverPanel
                    transition
                    className=" h-[400px]
                    h-max[500px] overflow-y-auto
                    absolute bg-white lg:flex-row drop-shadow-2xl flex-col left-0 p-20 z-10 mt-5 flex w-full -translate-x-1/2 px-4 transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
                  >
                    <div className='flex-2'>
                      <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                        {products.map((product) => (
                          <div key={product.id} className="group relative">
                            <img
                              alt={product.imageAlt}
                              src={product.imageSrc}
                              className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-40"
                            />
                            <div className="mt-4 flex justify-between">
                              <div>
                                <h3 className="text-sm text-gray-700">
                                  <a href={product.href}>
                                    <span aria-hidden="true" className="absolute inset-0" />
                                    {product.name}
                                  </a>
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">{product.color}</p>
                              </div>
                              <p className="text-sm font-medium text-gray-900">{product.price}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
    
                    <div className='flex-1 p-4'>
                      <div className="p-4 lg:border-l-2 border-black border-solid">
    
                        <div className="group relative flex gap-x-6 ">
                          <div>
                          <Link to={'/evcharger'}  className="font-semibold text-sm text-gray-900 hover:bg-gray-50 rounded-lg p-2 px-3">
                              More on EV Chargers
                              <span className="absolute inset-0" />
                            </Link>
                          </div>
                        </div>
    
                      </div>
                    </div>
                  </PopoverPanel>
  )
}

export default EvDropDown