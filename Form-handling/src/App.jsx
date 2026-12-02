import { useState } from "react"

function App() {
  const [form, setform] = useState({
    name: "",
    email: "",
    password: "",
    fruit: ""
  })

  function handleSubmit(e) {
    e.preventDefault()
    console.log(form);
  }

  function handleChange(e) {
    setform(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <>
      <form onSubmit={handleSubmit}>

        <input
        className='bg-amber-50'
          type="text"
          name="name"
          placeholder="Enter name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="email"
          placeholder="Enter email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
        />
        
        <label htmlFor="fruit-select">Choose a fruit:</label>
        <select
        onChange={handleChange} 
        id="fruit-select" 
        name="fruit"
        value={form.fruit}>
          <option value="">--Please choose an option--</option>
          <option value="Apple">Apple</option>
          <option value="Banana">Banana</option>
          <option value="Cherry">Cherry</option>
        </select>

        <button type="submit">Submit</button>
      </form>
    </>
  )
}
export default App