import Cards from './components/Cards'
import './App.css'

function App() {
  const profiles = [
    {
      names: "Noah Thompson",
      bio: "Product Designer who focuses on simplicity & usability.",
      image: "https://media.istockphoto.com/id/2192499195/photo/studio-portrait-of-happy-multiracial-mid-adult-man-wearing-brown-shirt-toothy-smile.jpg?s=612x612&w=0&k=20&c=QO9XdwXJdi9xyqsKWnamn41hPTOMFEHx3P9v4zDvbOk=",
      likes: "72.9K",
      posts: "828",
      views: "342.9K"
    },
    {
      names: "Alex Morgan",
      bio: "Frontend developer building interactive web experiences.",
      image: "https://img.magnific.com/free-photo/close-up-portrait-smiling-young-woman-looking-camera_171337-17994.jpg?semt=ais_hybrid&w=740&q=80",
      likes: "15.2K",
      posts: "450",
      views: "120K"
    },
    {
      names: "Sarah Wilson",
      bio: "Creative UI designer who loves modern and minimal design.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZCqNoeTs880Iqwmyph2eNb6qOnrV5Z9ePAsiFcJnJJj7yDS-PKpWbpN8&s=10",
      likes: "98.5K",
      posts: "1,240",
      views: "560K"
    },
    {
      names: "Ethan Carter",
      bio: "Full stack developer exploring new technologies.",
      image: "https://img.magnific.com/free-photo/waist-up-portrait-handsome-serious-unshaven-male-keeps-hands-together-dressed-dark-blue-shirt-has-talk-with-interlocutor-stands-against-white-wall-self-confident-man-freelancer_273609-16320.jpg?semt=ais_hybrid&w=740&q=80",
      likes: "45.8K",
      posts: "632",
      views: "210.4K"
    },
    {
      names: "Olivia Martin",
      bio: "Digital creator sharing lifestyle and creative inspiration.",
      image: "https://plus.unsplash.com/premium_photo-1664299351634-684052395b05?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      likes: "120K",
      posts: "956",
      views: "890K"
    },
    {
      names: "Liam Anderson",
      bio: "Photographer capturing beautiful moments around the world.",
      image: "https://images.unsplash.com/photo-1730458000798-0c7ac6f01155?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      likes: "34.6K",
      posts: "312",
      views: "185K"
    },
    {
      names: "Emma Davis",
      bio: "UX researcher making digital products easier to use.",
      image: "https://i.pravatar.cc/150?img=49",
      likes: "86.3K",
      posts: "745",
      views: "432K"
    },
    {
      names: "James Rodriguez",
      bio: "Tech enthusiast sharing coding tips and projects.",
      image: "https://i.pravatar.cc/150?img=15",
      likes: "52.1K",
      posts: "1,105",
      views: "275.8K"
    },
    {
      names: "Sophia Taylor",
      bio: "Artist and illustrator creating colorful digital artwork.",
      image: "https://i.pravatar.cc/150?img=45",
      likes: "210K",
      posts: "1,520",
      views: "1.2M"
    },
    {
      names: "Daniel Brown",
      bio: "Software engineer passionate about innovation and technology.",
      image: "https://i.pravatar.cc/150?img=60",
      likes: "28.7K",
      posts: "389",
      views: "156.3K"
    }
  ];

  return (
    <div className='cards-container'>
      {profiles.map((e, index) => {
        return (
        <Cards
        key={index}
          names={e.names}
          bio={e.bio}
          img={e.image}
          likes={e.likes}
          posts={e.posts}
          views={e.views} 
          />
        )
      })}
    </div>
  )
}

export default App
