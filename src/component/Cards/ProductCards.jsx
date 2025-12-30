import { Component } from "react";
 export default class ProductCards extends Component{
    constructor(props){
        super(props)
    }

    render(){
        return<>
        <div id="cardContainer" >
            <div id="CardContainer1">
            <h1>{this.props.title}</h1>
            <img  id="productimg"src={this.props.src} alt={this.props.title} srcset=""  />
            <p>{this.props.description}</p>
            <strong>{this.props.brand}</strong><br/>
            <em>₹{this.props.price}</em>
            <p>Rating :<span>{this.props.rating}</span></p>
            <p>Instock :{this.props.stock ? "True":"False"}</p>
            
            </div>
          </div>
        
        
        </>

    
    }
 }