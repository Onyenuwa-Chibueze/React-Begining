import React from 'react'
import "./CardForm.css"

const CardForm = ({image, title, description, me , bgc, btnbgc, wc}) => {
  return (
    <div className="card-form" style={{backgroundColor: bgc}}>
      <img src={image} alt={title} />
      <h2>{title}</h2>
      <p>{description}</p>
      <button style={{backgroundColor: btnbgc, color:wc}}>{me}</button>
    </div>
  )
}

export default CardForm
