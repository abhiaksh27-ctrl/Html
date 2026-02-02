// PARENT COMPONENT:
import React, { Component } from "react";
import Child from "./Child";

class Apx extends Component{
    render(){
        return(
            <div>
                <h1>Hello you are learning Props...</h1>
                <Child name="Honey" id={101} skills={["JS", "React", "Java", "SQL"]}/>
                <Child name="Moon" id={102} skills={["JS", "React", "Express", "Node"]}/>
            </div>
        )
    }
}
export default Apx;
