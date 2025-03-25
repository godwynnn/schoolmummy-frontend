import { createContext, useContext, useState } from "react";

const CartNavContext = createContext()
export const UseCartNavContext = () => useContext(CartNavContext)
export const CartNavContextProvider = ({ children }) => {

  const [cartNavStatus, setCartNavStatus] = useState(false)

  return (
    <CartNavContext.Provider value=
     {{cartNavStatus, setCartNavStatus}}
    >
      {children}
    </CartNavContext.Provider>
  )
}