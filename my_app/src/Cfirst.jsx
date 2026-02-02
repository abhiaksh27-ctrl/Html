import React from "react"
class Cfirst extends React.Component{
    state=100;
    state=null;
    constructor(){
    super();
    console.log(this);
    state={
        name:"akshabhi",
        id:28,
        skills:["JS","React"],
        Percentage:99
        count:100
    };
    increase=()=>{
        this.setState({count:this.state.count+1})
    };

    render(){
        return<>
         <h1>{this.state.name}</h1>
        <h2>{this.state.id}</h2>
        <h3>{this.state.skills}</h3>
        <h4>{this.state.Percentage}</h4> 
        <h5>count:{this.state.count}</h5>
        <button onClick={this.increase}>Plus</button>
        </>
    }
}
}
export default Cfirst ;