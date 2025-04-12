import { Link, useSearchParams } from "react-router-dom"
import Products from "../components/Products"


export default function Shop() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category')

  return (

      <div className="bg-white pt-20">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-gray-900">Shop <span className="capitalize font-normal">{category && `- ${category}`}</span>  </h2>
          <section>
            <Products category={category} />

          </section>

        </div>
      </div>
  )
}
