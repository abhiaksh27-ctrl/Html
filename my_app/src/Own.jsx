import React,{useState} from "react";
import natural from "./image.png"
function Own(){
    const[image,setImage] = 
    useState(natural);
    
    return(
        <>
        <img src={image} alt="img"/>
        </>
    );
}
export default Own;