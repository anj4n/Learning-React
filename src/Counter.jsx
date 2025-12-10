
import React , {useState} from "react";

function Counter(){

    const [count, setCount] = useState(0);

    function Increment(){
        setCount(count + 1);
    }

    function Reset(){
        setCount(0);
    }


    function Decrement(){
        setCount(count - 1);
    }



    return(
        <div className="box">

            <p className="text">Count:{count}</p>
            <button className="buttons" onClick={Decrement}>Decrement</button>
            <button className="buttons" id="reset" onClick={Reset}>Reset</button>
            <button className="buttons" onClick={Increment}>Increment</button>

    
        </div>

    );
}
export default Counter;
