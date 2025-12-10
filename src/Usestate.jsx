import React,{useState} from "react";
function Usestate (){

    const [name , setName]= useState("guest");
    const [age , setAge] = useState(0);
    const [student , setStudent] = useState(true);

    const Updatename =  () => {
        setName("anjan");
    }

    function updateAge(){

        setAge(age+1)
      
    }

    function updateStatues(){

        setStudent(!student);
    }


    return(
        <div>
            <p>Name : {name}</p>
            <button onClick={Updatename}>update name</button>


            <p>Age : {age}</p>
            <button onClick={updateAge}>update</button>

             <p>student : {student ? "yes": "no"} </p>
            <button onClick={updateStatues}>updateStatues</button>




        </div>
    );





    
}
export default Usestate;