// import { useMemo, useState } from 'react';

// function Memo() {
//   const [count, setCount] = useState(0);
//   const [otherState, setOtherState] = useState(0);

//   const expensiveCalculation = count * 10;
//   console.log("Expensive calculation running...");

//   return (
//     <div className="App">
//       <header className="App-header">
//         <div>
//           <p>Count: {count}</p>
//           <p>Other State: {otherState}</p>
//           <button onClick={() => setCount(count + 1)}>Increment</button>
//           <button onClick={() => setOtherState(otherState + 1)}>
//             Update Other State
//           </button>
//           <div>Calculation: {expensiveCalculation}</div>
//         </div>
//       </header>
//     </div>
//   );
// }

// export default Memo;


import { useMemo, useState } from 'react';

function Memo() {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState(0);

  const expensiveCalculation = useMemo(() => {
    console.log("Expensive calculation running...");
    return count * 10;
  }, [count]);

  return (
    <div className="App">
      <header className="App-header">
        <div>
          <p>Count: {count}</p>
          <p>Other State: {otherState}</p>
          <button onClick={() => setCount(count + 1)}>Increment</button>
          <button onClick={() => setOtherState(otherState + 1)}>
            Update Other State
          </button>
          <div>Calculation: {expensiveCalculation}</div>
        </div>
      </header>
    </div>
  );
}

export default Memo;