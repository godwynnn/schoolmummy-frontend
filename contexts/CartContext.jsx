import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../utils/request";
import { useUserContext } from "./UserContext";

const CartContext = createContext()
export const UseCartContext = () => useContext(CartContext)
export const CartContextProvider = ({ children }) => {
    const { user } = useUserContext()

    const productsInCart = []

    const [cartProducts, setCartProducts] = useState(productsInCart)
    const getCartProducts = async () => {
        let response = await GET({ url: '/cart' })
        if (response.status == 'success') {
            localStorage.setItem("cartProducts", JSON.stringify(response.cart_products));
            setCartProducts(() => response.cart_products)
        }
    }

    useEffect(() => {
        // if (user) {
        //     getCartProducts()
        // }

        // else {
        //     const itemsInCart = JSON.parse(localStorage.getItem("cartProducts")) || []
        //     setCartProducts(() => itemsInCart)
        // }
    }, [user])

    return (
        <CartContext.Provider value=
            {{ cartProducts, setCartProducts }}
        >
            {children}
        </CartContext.Provider>
    )
}