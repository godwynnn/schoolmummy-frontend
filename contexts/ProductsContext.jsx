import { createContext, useContext, useEffect, useState } from "react";
import { GET } from '../utils/request'

const ProductsContext = createContext()
export const UseProductsContext = () => useContext(ProductsContext)
export const ProductsContextProvider = ({ children }) => {
    const getProducts = async () => {
        GET({ url: '/products' }).then((response) => {
            if (response?.['status'] == 'success') {
                setProducts(response.products)
            }
        })
    }
    const [products, setProducts] = useState([])

    useEffect(() => {
        // getProducts()
    }, [])


    return (
        <ProductsContext.Provider value=
           {{ products, setProducts}}
        >
            {children}
        </ProductsContext.Provider>
    )
}