
import React, {useState} from "react";


function Onchange(){

    const [name , SetName ] = useState("");
    const [payment , setPayment]= useState("");
    const [gender , SetGender ] = useState("male");


    function Addname(event){

        SetName(event.target.value);
    }


    function Pay(event){
        setPayment(event.target.value)

    }

    function Setgender(event){
        SetGender(event.target.value)

    }

    return(
        <div>
            <input type="text" value={name} onChange={Addname}></input>
            <label>{name}</label><br></br>


            <select value={gender} onChange={Pay}>
                <option value="">Select your payment </option>
                <option value="cash">option 1</option>
                <option value="card">option 2</option>
            </select>
            <label>you select {payment}</label><br></br>



            <input
            type="radio" value="male" onChange={Setgender} name="payment"  >

            </input>

            <input
            type="radio" value="female" onChange={Setgender} name="payment" >
                
            </input>
            <p>you selected {gender}</p>

        
          
        </div>


    );


}

export default Onchange;