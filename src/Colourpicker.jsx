import React, { useState } from "react";


function Colourpicker(){

     const [color,setColour] = useState("#f3f3f3ff") 
     
        function Selected(event){
            setColour(event.target.value);
            
        }


     return(

        <div className="container-main">
        

            <h1 >Please select any colour</h1>

            <div className="container-selected" style={{backgroundColor:color}}>


                
               <p>selected colour:{color} </p>
            

               
               
                


                
            </div>

         <div>  
            
              <input type="color" value={color} onChange={Selected}></input>
         </div>
        </div>
    ); 
}
export default Colourpicker;
