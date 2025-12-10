
import React,{useState} from "react";


function Arrayonj(){

    const [car,setCar]=useState([]);

    const [model,setModel] = useState("");

    const [brand,setBrand] = useState("");
    const [year,setYear] = useState("");




    function Setmodel (event){
        setModel(event.target.value);

    }

    function Setbrand (event){
        setBrand(event.target.value);

    }

    function Setyear (event){
        setYear(event.target.value);

    }

    function Addcar(){

        const newcar = { year: year, model:model, brand:brand}

        setCar(c=>[...c,newcar])


        
            
        

    }








    return (

        <div>

            <h1>List of Cars </h1>

            <ul>
                {car.map(( cars,index)=><li key={index} > {cars.brand} {cars.model} {cars.year}</li>)


                }

            </ul>

            <input type="text" onChange={Setmodel} value={model} placeholder="model"></input><br></br>
            <input type="text" onChange={Setbrand} value={brand} placeholder="brand"></input><br></br>
            <input type="number" onChange={Setyear} value={year} placeholder="year"></input><br></br>
            <button type="button" onClick={Addcar}>Add car</button>

            



        </div>





    );

}
export default Arrayonj;
