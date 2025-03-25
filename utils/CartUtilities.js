import { POST, DELETE } from "./request";
import toastMessage from "./toast";
import toast from "./toast";

const addToCart = async ({
  product,
  cartProducts,
  setCartProducts,
  setIsLoading,
  user,
}) => {
  if (user) {
    const uniqueProducts = cartProducts.filter(
      (cartProduct, index) => product.id != cartProduct.id
    );
    let response = await POST({
      url: "/cart",
      body: { product_id: product.id },
    });
    if (response.status == "success") {
      toastMessage("success", "Product added to cart!");
      setCartProducts(()=>response.cart_products);
    } else if (response.error) {
      toastMessage("error", response.error);
    }
  } else {
    const itemsInCart = JSON.parse(localStorage.getItem("cartProducts"));
    if (itemsInCart) {
      localStorage.setItem(
        "cartProducts",
        JSON.stringify([
          ...itemsInCart.filter(
            (currentProduct, index) => currentProduct.id != product.id
          ),
          product,
        ])
      );
    } else {
      localStorage.setItem("cartProducts", JSON.stringify([product]));
    }
    setCartProducts(()=>JSON.parse(localStorage.getItem("cartProducts")))
    toastMessage("success", "Product added to cart!");
  }
};

export const removeFromCart = async ({
  cartProduct,
  cartProducts,
  setCartProducts,
  setIsLoading,
  user,
}) => {
  if (user) {
    let response = await DELETE({
      url: "/cart",
      body: { product_id: cartProduct.id },
    });
    if (response.status == "success") {
      toastMessage("success", "Product removed from cart!");
      setCartProducts(response.cart_products);
    } else if (response.error) {
      toastMessage("error", response.error);
    }
  } else {
    const itemsInCart = JSON.parse(localStorage.getItem("cartProducts"));

    localStorage.setItem(
      "cartProducts",
      JSON.stringify([
        ...itemsInCart.filter(
          (deletedProduct, index) => deletedProduct.id != cartProduct.id
        ),
      ])
    );
    toastMessage("success", "Product removed from cart!");
  }
  setCartProducts(()=>JSON.parse(localStorage.getItem("cartProducts")))

};
export default addToCart;
