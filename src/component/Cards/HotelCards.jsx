import { Component } from "react";
import { hotelCards } from "../../data";

export default class HotelCards extends Component{

    constructor(props){
        super(props)
    }
    render(){
     
        return <>
        

        <div id="cardContainer"  >
            <div id="CardContainer1">
                
            <h1>{this.props.title}</h1>
            <img id ="imgcard" src={this.props.src} alt={this.props.title}  />
            <p>{this.props.descripition}</p>
            <span>📍{this.props.location}</span><br/>
            <em>   &#8377;  {this.props.price}</em>
            <p>Rating :<span> {this.props.rating}</span></p>
            <strong>Amenities :</strong>
           <ol>{this.props.amenities.map( res =>{
            return <li>{res}</li>
           })}</ol>
           </div>
        </div>
    

           
        </>
    }
 } 