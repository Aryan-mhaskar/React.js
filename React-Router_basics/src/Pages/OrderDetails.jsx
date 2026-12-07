import { useParams } from 'react-router-dom'
import products from '../Components/Products'

const OrderDetails = () => {
    const {id} = useParams()
    const product = products.find((item)=>{
        return item.id === Number(id)
    })

    if (!product) {
    return <h2>Product Not Found</h2>
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <p>Product ID: {product.id}</p>
      <p>Price: ₹{product.price}</p>
    </div>
  )
}

export default OrderDetails
