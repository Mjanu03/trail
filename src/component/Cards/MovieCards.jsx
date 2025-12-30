import { Component } from "react";

export default class MovieCards extends Component{
    constructor(props){
        super(props)
    }

    render(){
         console.log(Object.keys.props)
        return(
            <>
            <div id="cardContainer">
                <div id="CardContainer1">
             <h1>{this.props.title}</h1>
             <img id="movieimg" src={this.props.src} alt={this.props.title} srcset="" />
             <p>{this.props.desc}</p>
             <strong>Genre :{this.props.genre.join("  ,")}</strong><br/>
             <p>releaseYear :{this.props.releaseyear}</p><br/>
             <em>rating :{this.props.rating}</em>
            <p>Duration : {this.props.duration}</p>
             </div>
             </div>

            </>
        )
    }
}