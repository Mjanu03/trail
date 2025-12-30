import { Component } from "react";

export default class Foodcards extends Component{
    constructor(){
        super()
    }

    render(){
        return<>
        <div id="cardContainer" >
            <div id="CardContainer1">
            <h1>{this.props.title}</h1>
            <img id="foodimg" src={this.props.src} alt={this.props.title} srcset=""  />
            <p>{this.props.descripition}</p>
            <strong>{this.props.category}</strong><br/>
            <em>₹{this.props.price}</em>
            <p>Rating :<span>{this.props.rating}</span></p>   
            <p>Veg :{this.props.veg ? "Veg" :"Non-veg"}</p>
            </div>   
        </div>
        
        </>
    }
}