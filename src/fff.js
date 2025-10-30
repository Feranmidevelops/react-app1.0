import { useState } from "react";
import React from "react";

function Cowries () {
    const [count, setCount] = useState(1);


    return <div>
        <h1>{count}</h1>
        <button onClick={() => setCount(count + 1)}>add cowries</button>
        
        </div>
}

export default Cowries;