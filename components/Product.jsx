import React from 'react'
import { Link } from 'react-router-dom'
import Button from './Button'
import { UseCartContext } from '../contexts/CartContext'
import addToCart from '../utils/CartUtilities'
import { useLoadingContext } from '../contexts/LoadingContext'
import { useUserContext } from '../contexts/UserContext'


const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT


function Product({ product }) {
        const {cartProducts, setCartProducts} = UseCartContext()
    const { isLoading, setIsLoading } = useLoadingContext()
  const { user, setUser } = useUserContext()

    return (
        <div key={product.id} className="group relative">
                <img
                    alt={product.name}
                    src={`${ENDPOINT}${product.images[0]}`}
                    className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
                />
            <div className="mt-4 flex justify-between">
                <div>
                    <h3 className="text-sm text-gray-700">
                        <Link to={`/product/${product.id}`}>
                            <span aria-hidden="true" className="" />
                            {product.name}
                        </Link>
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">{product.color}</p>
                </div>
                <p className="text-sm font-medium text-gray-900">{product.price}</p>
            </div>
            <Button onClick={()=>addToCart({product,cartProducts,setCartProducts,setIsLoading, user})} text={'Add to cart'} className={'mt-5'} backgroundColor={'bg-black'} textColor={'text-white'} />
        </div>
    )
}

export default Product