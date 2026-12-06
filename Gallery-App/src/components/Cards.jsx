
const Cards = ({userData}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">

        {userData.length > 0 ? (

          userData.map((e) => (
            <a href={e.url} target='_blank'>
              <div
                key={e.id}
                className="bg-white p-3 rounded-xl shadow-md hover:shadow-xl transition"
              >
                <img
                  src={e.download_url}
                  alt={e.author}
                  loading="lazy"
                  className="w-full h-48 object-cover rounded-lg"
                />

                <p className="text-center font-semibold text-gray-700 mt-3">
                  {e.author}
                </p>
              </div>
            </a>
          ))
        ) : (
          <h2 className="col-span-full text-center text-gray-500 text-lg top-1/2 left-1/2">
            Loading...
          </h2>
        )}
      </div>
  )
}

export default Cards
