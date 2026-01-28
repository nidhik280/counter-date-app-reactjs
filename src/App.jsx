import React, { useState } from 'react'

const App = () => {

  const [Count, setCount] = useState(0)
  const [Step, setStep] = useState(1)

  const date = new Date();  
  date.setDate(date.getDate() + Count);

  return (
    <div className="flex flex-col items-center">
      <p className="text-2xl font-bold m-5 mb-5">Counter App</p>
      <div className='mb-5 flex items-center gap-4'>
        <button onClick={() => setStep(Step - 5)} className="text-2xl font-bold w-10 h-10 bg-amber-600 rounded" >-</button>
        <p>Steps : {Step}</p>
        <button onClick={() => setStep(Step + 5)} className="text-2xl font-bold w-10 h-10 bg-amber-600 rounded" >+</button>
      </div>
      <div className='mb-5 flex items-center gap-4'>
        <button onClick={() => setCount(Count - Step)} className="text-2xl font-bold w-10 h-10 bg-amber-600 rounded" >-</button>
        <p>Count : {Count} </p>
        <button onClick={() => setCount(Count + Step)} className="text-2xl font-bold w-10 h-10 bg-amber-600 rounded" >+</button>
      </div>
      <p>
        {Count===0 ? 'Today is :' : Count>0 ? `${Count} days from Today` : `${Math.abs(Count)} days ago `  }
      </p>
      <p className="text-2xl font-bold m-5 mb-5">
         {date.toDateString()}
      </p>
    </div>
  )
};

export default App
