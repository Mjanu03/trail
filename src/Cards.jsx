import { Component } from "react";
import HotelCards from "./component/Cards/HotelCards";
import Foodcards from "./component/Cards/FoodCards.jsx";
import ProductCards from "./component/Cards/ProductCards.jsx";
import MovieCards from "./component/Cards/MovieCards.jsx";

import { hotelCards, foodCards,productCards,movieCards } from "./data.jsx";
export default class Cards extends Component{
    constructor(props){
        super(props)
    }
  render(){
     console.log(hotelCards)
     console.log(foodCards)
     console.log(productCards)
     console.log(movieCards)
     return<>
       
       <h1>HOTEL CARDS</h1>
      <div>
           {/* <img src={this.props.Imgsrc} alt={this.props.ImgAlt} />
            <h1>{this.props.Title}</h1>
            <p>{this.props.Description}</p>*/}

            {/*<img src={this.props.FoodImg} alt={this.props.FoodAlt} srcset="" />
            <h1>{this.props. FoodTitle}</h1>
            <img src={this.props. imgSrc} alt="" srcset="" />
            <h1>{this.props.title}</h1>*/}
            
            {hotelCards.map(res =>  {
              return <HotelCards

              title={res.title} 
              src={res.imgSrc} 
              descripition={res.description} 
              location={res.location} 
              price={res.pricePerNight}
               rating={res.rating}
              amenities={res.amenities}/>
            })}
         </div>

         <h1>FOOD CARDS</h1>
         <div>
          {foodCards.map(res =>{

            return <Foodcards  title={res.title}
            src={res.imgSrc} descripition={res.description} category={res.category}
            price={res.price} rating={res.rating} veg={res.isVeg}/>

          })}
          
          </div>

           <h1>PRODUCTS CARDS </h1>
          <div>

            {productCards.map( res =>{
              return<ProductCards title={res.title} src={res.imgSrc} descripition={res.description} brand={res.brand}
            price={res.price} rating={res.rating} stock={res.inStock}/>
            }) }
          </div>

          <h1>MOVIE CARDS</h1>
           <div>
            {movieCards.map(res =>{
              return<MovieCards title={res.title} src={res.imgSrc} desc={res.description}
              genre={res.genre} releaseyear={res.releaseYear} rating={res.rating} duration={res.duration}/>
            })}
           </div>

     </>
  }

}