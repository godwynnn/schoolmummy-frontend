'use client'

import { useState } from 'react'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { TrashIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { UseCartContext } from '../contexts/CartContext'
import { removeFromCart } from '../utils/CartUtilities'
import { UseUserContext } from '../contexts/UserContext'
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT


export default function Cart({ isOpen, setOpen }) {
  const { cartProducts, setCartProducts } = UseCartContext()
  const { user, setUser } = UseUserContext()

  return (
    <Dialog open={isOpen} onClose={setOpen} className="relative z-10">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/75 transition-opacity duration-500 ease-in-out data-closed:opacity-0"
      />

      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
            <DialogPanel
              transition
              className="pointer-events-auto w-screen max-w-md transform transition duration-500 ease-in-out data-closed:translate-x-full sm:duration-700"
            >
              <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
                <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                  <div className="flex items-start justify-between">
                    <DialogTitle className="text-lg font-medium text-gray-900">Shopping cart</DialogTitle>
                    <div className="ml-3 flex h-7 items-center">
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="relative -m-2 p-2 text-gray-400 hover:text-gray-500"
                      >
                        <span className="absolute -inset-0.5" />
                        <span className="sr-only">Close panel</span>
                        <XMarkIcon aria-hidden="true" className="size-6" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flow-root">
                      <p><span className='font-semibold'>{cartProducts.length}</span> product(s) in cart</p>
                      <ul role="list" className="-my-6 divide-y divide-gray-200 mt-5">
                        {cartProducts.map((cartProduct) => (
                          <li key={cartProduct.id} className="flex py-6">
                            <div className="size-24 shrink-0 overflow-hidden rounded-md border border-gray-200">
                              <img alt={cartProduct.name} src={`${ENDPOINT}${cartProduct.images[0]}`} className="size-full object-cover" />
                            </div>

                            <div className="ml-4 flex flex-1 flex-col">
                              <div>
                                <div className="flex justify-between text-base font-medium text-gray-900">
                                  <h3>
                                    <a href={cartProduct.href}>{cartProduct.name}</a>
                                  </h3>
                                  <p className="ml-4">{cartProduct.price}</p>
                                </div>
                                <p className="mt-1 text-sm text-gray-500">{cartProduct.color}</p>
                              </div>
                              <div className="flex flex-1 items-end justify-between text-sm">
                                {/* <p className="text-gray-500">Qty {product.quantity}</p> */}

                                <div className="flex">
                                  <button onClick={() => removeFromCart({ cartProduct, cartProducts, setCartProducts, user })} type="button"
                                    className="hover:text-indigo-500">
                                    <TrashIcon width={20} className='text-black hover:text-gray-500' />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
                  <div className="flex justify-between text-base font-medium text-gray-900">
                    <p>Subtotal</p>
                    <p>$262.00</p>
                  </div>
                  <p className="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
                  <div className="mt-6">
                    <a
                      href="#"
                      className="flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-xs hover:bg-indigo-700"
                    >
                      Checkout
                    </a>
                  </div>
                  <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                    <p>
                      or{' '}
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="font-medium text-indigo-600 hover:text-indigo-500"
                      >
                        Continue Shopping
                        <span aria-hidden="true"> &rarr;</span>
                      </button>
                    </p>
                  </div>
                </div> */}
              </div>
            </DialogPanel>
          </div>
        </div>
      </div>
    </Dialog>
  )
}
