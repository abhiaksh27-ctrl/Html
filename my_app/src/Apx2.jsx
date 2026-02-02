// Accessing in function based:
// Here each and every function based component takes one argument that is props.
// To access the property: pass the props as an argument.
// To access the data: props.name/props.id...
// Eg.
import React from "react";

function Child(props){
    console.log(props);
        return(
            <div>
                <h1>name: {props.name}</h1>
                <h2>id: {props.id}</h2>
                <h2>
                    <ul>
                        {props.skills.map((v,i)=>{
                            <li key={i+1}>{v}</li>
                        })}
                    </ul>
                </h2>               
            </div>
        )
}
export default App;