import React from 'react'

const Cards = ({img,names,bio,likes,posts,views}) => {

  function handle(){
    alert (`You are following : ${names}`)
  }
  
  return (
    <div className="profile-card">

    {/* <!-- Cover Section --> */}
    <div className="cover">
      <button onClick={handle} className="follow-btn">Follow +</button>
    </div>

    {/* <!-- Profile Image --> */}
    <div className="profile-image">
      <img src={img} alt={names}/>
    </div>

    {/* <!-- Profile Info --> */}
    <div className="profile-info">
      <p className="experience">exp. <span>▮▮▮▮▮▮▮▮▮</span></p>

      <h2>{names}</h2>
      <p className="bio">{bio}</p>
    </div>

    {/* <!-- Stats Section --> */}
    <div className="stats">
      <div className="stat">
        <h3>{likes}</h3>
        <p>Likes</p>
      </div>

      <div className="stat">
        <h3>{posts}</h3>
        <p>Posts</p>
      </div>

      <div className="stat">
        <h3>{views}</h3>
        <p>Views</p>
      </div>
    </div>

    {/* <!-- Social Links --> */}
    <div className="social-links">
      <div>◎</div>
      <div>𝕏</div>
      <div>＠</div>
    </div>

  </div>
  )
}

export default Cards
