
function Settings() {
  return (
    <div className="bg-white p-8 rounded-xl shadow-md max-w-2xl">

      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Settings
      </h1>

      <div className="space-y-6">

        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-semibold">Dark Mode</h2>
            <p className="text-sm text-gray-500">
              Enable dark theme
            </p>
          </div>

          <input type="checkbox" className="w-5 h-5 accent-violet-600" />
        </div>

        <hr />

        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-semibold">Notifications</h2>
            <p className="text-sm text-gray-500">
              Receive notifications
            </p>
          </div>

          <input type="checkbox" defaultChecked className="w-5 h-5 accent-violet-600" />
        </div>

        <hr />

        <div>
          <h2 className="font-semibold">Language</h2>

          <select className="mt-2 w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-violet-500">
            <option>English</option>
            <option>Hindi</option>
            <option>Marathi</option>
          </select>
        </div>

        <button className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-2 rounded-lg">
          Save Changes
        </button>

      </div>
    </div>
  )
}

export default Settings
