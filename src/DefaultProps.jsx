import { Component } from "react";
export default class DefaultProps extends Component{
    constructor(props)
    {
        super(props);
    }
   static defaultProps={
        email:"princess1234@gmail.com",
        gender:"M"
   }
    render(){
        console.log(this.props);//{mobilenumber:93456789687,usernmae:"prince_babu"}
        return<div>{this.props.gender}</div>
    }
}