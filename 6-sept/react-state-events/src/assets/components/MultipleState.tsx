 import { useState } from 'react';

 export function MultipleState() {

   const [name, setName] = useState("Nitesh");
    const [age, setAge] = useState(20);
    const [isOnline, setIsOnline] = useState (false);

    return(
        <div>
            <h1> name: {name}</h1>
            <p>age : {age} </p>
            <p> Status : {isOnline ? "Online" : "Offline"} </p>

            <button onClick={() => setAge((currentAge) => currentAge + 1)}>
                 Increase age 
                 </button>

                 <button onClick={() => setIsOnline(currentStatus => !currentStatus)}>
                    Toggle Status
                    </button>
        </div>
    )

}