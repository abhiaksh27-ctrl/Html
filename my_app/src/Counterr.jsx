import { useState } from "react";

function Counterr(){
    const [count, setCount] = useState(0);

    return (
        <>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>increase</button>
        </>
    );
}

export default Counterr;