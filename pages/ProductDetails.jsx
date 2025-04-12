import { useEffect, useState } from 'react'
import Spinner from '../components/Spinner'
import { ShoppingCart } from '@mui/icons-material'
import { useParams } from 'react-router-dom'
import { UseProductsContext } from '../contexts/ProductsContext'
import addToCart from '../utils/CartUtilities'
import { UseCartContext } from '../contexts/CartContext'
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT



export default function ProductDetails() {
    const {cartProducts, setCartProducts} = UseCartContext()
    const {products, setProducts} = UseProductsContext()
    const [product, setProduct] = useState(null)
    const [currentImage, setCurrentImage] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const { id } = useParams()
    
    useEffect(() => {
       if(products) {
        setProduct(products.filter((product, index) => product.id == id)[0])
    }
    }, [products])

    useEffect(() => {
       if(product) {
        setCurrentImage(product.images[0])   
        setIsLoading(false)
    }
    }, [product])



    return (
        <>
            <section className="pt-32 p-10">
                {isLoading ? <Spinner /> :
                    <div className="px-4 px-lg-5 my-5">
                        <div className="lg:flex-row flex-col flex gap-4 mt-10">
                            <div className="lg:flex-2">
                                <img className="h-96" src={`${ENDPOINT}${currentImage}`} alt="..." />
                                <div className='flex-row flex gap-4 overflow-x-auto mt-10'>
                                    {
                                        product.images.map((item, index) =>
                                        (<div onClick={() => setCurrentImage(item)} className='w-40 p-2 hover:bg-gray-200 rounded-xl cursor-pointer'>
                                            <img src={`${ENDPOINT}${item}`} className='aspect-auto rounded-md ' alt="" />
                                        </div>
                                        ))
                                    }


                                </div>
                            </div>
                            <div className="lg:flex-1">
                                <h2 className="text-4xl font-semibold">{product.name}</h2>
                                <div className="text-sm font-semibold">SKU: BST-498</div>
                                <div className="font-semibold">
                                    <span>{product.price}</span>
                                </div>
                                <div className="flex flex-col mt-10 gap-5">
                                    <input className="text-black text-center bg-gray-300 h-10 w-20 rounded-md" id="inputQuantity" type='text'
                                        value="1" />
                                    <button onClick={()=>addToCart(product,cartProducts,setCartProducts)} className="bg-blue-700 text-white px-5 py-1 w-58 rounded-md hover:bg-blue-800" type="button">
                                        <ShoppingCart className='mr-3' />
                                        Add to cart
                                    </button>
                                </div>
                                <div className='mt-10'>

                                    <h2 className="">{product.description}</h2>
                                </div>

                            </div>
                        </div>
                    </div>

                } </section> </>
    )
}
