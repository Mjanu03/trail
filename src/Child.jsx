import { Component } from "react";

export default class Child extends Component{
      constructor(props){
        super(props)
      }
    render(){
        console.log(this.props)
        return(<>
           
            <div> <p>My name is {this.props.ename} age is {this.props.age}  and job is {this.props.job},
               skills {this.props.skills[1]} and address is {this.props.empaddress.street}
                and she says{this.props.empdata()}</p>
            </div>
            </>
            )
        
    }
}