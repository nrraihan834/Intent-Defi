import { useState } from "react";

export default function App(){
  const [count, setCount] = useState(0);
  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold text-purple-700">Anoma IntentBridge</h1>
      <p className="text-gray-600 mt-4">Your app is running correctly on Vercel 🎉</p>
      <button onClick={()=>setCount(count+1)} className="mt-6 px-4 py-2 rounded bg-purple-600 text-white">
        Clicked {count} times
      </button>
    </div>
  )
}
