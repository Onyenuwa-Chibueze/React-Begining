import React from 'react'
import "./App.css"
import CardForm from './Component/CardForm'


const App = () => {
  return (
    
    <div className="app">
      <CardForm image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScw3FfFVAmAZawYT5nlvhcy7bjrpTVK7ASNA&s" 
      title="Monkey D Luffy" 
      description="The main protagonist of One Piece, known for his rubber powers and dream to become the Pirate King."
       me="View Details"
       bgc="	#fcd3b8"
       btnbgc="black"
       wc="white"/>

        <CardForm image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnyo0TGtsegwgPl9bxpUpi9Dy66RwXJgBF8g&s" 
      title="Uzumaki Naruto" 
      description="The main protagonist of Naruto, known for his determination and dream to become the Hokage."
       me="View Details"
       bgc="#C5A07D"
       btnbgc="black"
       wc="white"/>


        <CardForm image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi0TMwm0liBd8-1GnZTmGoAP3MnM94RfCdyA&s" 
      title="Ichigo Kurosaki" 
      description="The main protagonist of Bleach, known for his determination and ability to see ghosts."
       me="View Details"
       bgc="#968478"
        btnbgc="black"
       wc="white"/>


       <CardForm image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJXANoJGaL4AjIcvowBLi1dtADFqFJ3q6YUQ&s" 
      title="Eren Yeager" 
      description="The main protagonist of Attack on Titan, known for his determination and ability to transform into a Titan."
       me="View Details"
       bgc="#da730d"
       btnbgc="black"
       wc="white"/>

            <CardForm image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdH5vmDZdaH4aTNcPkycIVlWo5gOH_an6Gdg&s" 
      title="Kuroko no Basket" 
      description="The main protagonist of Kuroko no Basket, known for his ability to become invisible."
       me="View Details"
       bgc="#966F33"
       btnbgc="black"
       wc="white"/>
    </div>
  )
}

export default App

