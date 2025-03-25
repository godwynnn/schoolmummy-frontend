import React from 'react'
import { Link } from 'react-router-dom'
import Product from './Product'
import { UseProductsContext } from '../contexts/ProductsContext'

function Products({ category }) {
  const {products,setProducts} = UseProductsContext()
  
  const showProducts = []
  if (category) {
    showProducts.push(...products.filter((product, index) => product.category.toLowerCase() == category.toLowerCase()))
  }
  else {
    showProducts.push(...products)
  }

  return (
    <>
    {  showProducts.length ?
      <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8 ">
        
        {showProducts.map((product) => (
          <Product product={product} key={product.id} />
        ))}
      </div>
      : category && <p className='text-red-500'>No product found for category <span className='text-black'>{category}</span></p>  
}  
      </>


  )
}

export default Products