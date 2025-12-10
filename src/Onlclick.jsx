import { useState } from "react";

function Onlclick(){

    const [count , setcount]= useState(0);

    function Clicked(){
        setcount(count+1);
       
     
    }

    


    return(
        <div>
        <button onClick={Clicked}> click me</button>
        <h2>Youve pressed button  {count} times </h2>
        </div>
    );
}

export default Onlclick;