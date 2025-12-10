import React,{useState} from "react";




function Updateobj(){


    const [car,setCar]=useState({year:2025,brand:"ford", model:"mustang"})



    function Updyear(event){

        setCar(c=>({...c, year:event.target.value}))  

    }
    
    
    function Updbrand(event){

        setCar({...car, brand:event.target.value})

    }
    
    function Updmodel(event){

        setCar({...car, model:event.target.value})

    }



    return (

        <div>  
            
            <h1>Your Favourite model of car is :{car.year} {car.brand} {car.model} </h1>



            <input type="number" onChange={Updyear}></input><br></br>
            <input type="text" onChange={Updbrand} ></input><br></br>
            <input type="text"  onChange={Updmodel}></input><br></br>
        
        
        
        </div>
      
       


       
    );
}
export default Updateobj;