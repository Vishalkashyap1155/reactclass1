import React from 'react'
import './Card.css'
const Card = (props) => {
  return (
    <div className='card' style={{overflow: 'hidden'}}>
      <img src="https://images.pexels.com/photos/3094799/pexels-photo-3094799.jpeg" width="50%" alt="" style={{overflow : 'hidden'}} />
      <h1>{props.title}</h1>
      <p>{props.description}</p>
    </div>
  )
}

export default Card
