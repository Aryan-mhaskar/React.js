import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [post, setpost] = useState([])
  const [userss, setuserss] = useState([])
  const users = async () => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts`)
    const data = await res.json()
    setpost(data)
    console.log(data);
  }

  const axusers = async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );
    setuserss(response.data);
    console.log(response);
  }
  

  useEffect(() => {
    users()
    axusers()
  }, [])

  return (
    <div>
      {post.map((e, idex) => {
        return (
          <div key={idex}>
            <h2>{e.title}</h2>
            <p>{e.body}</p>
          </div>
        )
      })}
    </div>
  )
}

export default App
