import React ,{useState} from "react";

function Arrayobj(){

    const   [phone , setPhone]=useState([])

    const   [model , setModel]= useState("")
    const   [brand , setBrand]= useState("")
    const   [year , setYear]= useState("")


    function Handelmodel(event){
        setModel(event.target.value)
    }

    function Handelbrand(event){
        setBrand(event.target.value)
    }

    function Handelyear(event){
        setYear(event.target.value)
    }

    function Handeladd(){
        if (!model || !brand || !year) {
     alert("Please fill all fields!");
     return;
      }
      
        
        const newphone = { model:model,brand:brand,year:year

        }


        setPhone(p => [...p,newphone])
        setModel("")
        setBrand("")
        setYear("")
    }

    function Handeldelete(index){

        const updatedphones = phone.filter((_,i)=>i!==index)
        setPhone(updatedphones)

    };
    
 


    return(

        <div>
            <h2>List of Mobile phones</h2>
            <ul>
                { phone.map((p,index) => (<li key={index}> {p.model}-{p.brand}-{p.year}
                <button onClick={()=>Handeldelete(index)}>delete</button>
                </li>))}
               
                
 
            </ul>

            <input type="text" value={model} onChange={Handelmodel} placeholder="Model" /> <br></br>
            <input type="text" value={brand}  onChange={Handelbrand} placeholder="Brand"/><br></br>
            <input type="number"  value={year} onChange={Handelyear} placeholder="Year"/><br></br>

            <button onClick={Handeladd}>Submit</button>




        </div>
    );



    








}export default Arrayobj;