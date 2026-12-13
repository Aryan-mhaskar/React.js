import { useEffect, useState } from "react"
function Profile() {
  
  const [data, setData] = useState([])
  useEffect(() => {
    fetch(`https://api.github.com/users/Aryan-mhaskar`)
    .then(res=>res.json())
    .then(data=>{setData(data)})
  }, [])
  
  return (
    <div className="bg-white p-8 rounded-xl shadow-md max-w-2xl">

      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        My Github Profile
      </h1>

      <div className="flex items-center gap-5 mb-6">
        <div className="w-20 h-20 bg-violet-200 text-violet-700 rounded-full flex items-center justify-center text-3xl font-bold">
          <img src={data.avatar_url} alt="Git img" />
        </div>

        <div>
          <h2 className="text-xl font-semibold">Aryan</h2>
          <p className="text-gray-500">Frontend Developer</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-gray-500 text-sm">Email</label>
          <p className="font-medium">aryan@example.com</p>
        </div>

        <div>
          <label className="text-gray-500 text-sm">Location</label>
          <p className="font-medium">Mumbai, India</p>
        </div>
      </div>

      <button className="mt-6 bg-violet-600 hover:bg-violet-700 text-white px-5 py-2 rounded-lg">
        Edit Profile
      </button>

    </div>
  )
}

export default Profile

