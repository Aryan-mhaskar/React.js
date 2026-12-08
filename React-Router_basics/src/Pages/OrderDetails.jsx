import { useNavigate, useParams } from 'react-router-dom'
import products from '../Components/Products'

const OrderDetails = () => {
    const {id} = useParams()
    const product = products.find((item)=>{
        return item.id === Number(id)
    })

    if (!product) {
    return <h2>Product Not Found</h2>
  }

  const navigate = useNavigate()
  const handleclick = ()=>{
    navigate('/about/orders')
  }
  return (
    <div>
      <h1>{product.name}</h1>
      <p>Product ID: {product.id}</p>
      <p>Price: ₹{product.price}</p>

      <div>
        <button onClick={handleclick}
        className='bg-emerald-300 text-black rounded-md active:scale-90 p-3'>
          Orders
        </button>
      </div>
    </div>
  )
}

export default OrderDetails
