
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Cards from './components/Cards'
import NaviBtns from './components/NaviBtns'

const App = () => {
  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)
  const [loading, setLoading] = useState(false)

  const getData = async () => {
    setLoading(true)
    const res = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=8`
    )
    setUserData(res.data)
  }

  useEffect(() => {
    getData()
  }, [index])


  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Image Gallery
      </h1>

      <Cards userData={userData} />

      <NaviBtns index={index} setIndex={setIndex}/>        

      
    </div>
  )
}

export default App
