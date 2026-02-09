import { useState } from 'react'

export function Game1(){
    const [cnt, setCnt] = useState(0);

    return (
        <>
        <div className="grid grid-cols-3 margin-[auto] space-around bg-gray-400 gap-3">
            <button onClick={() => setCnt(cnt+1)} className="bg-blue-200 px-2 py-1 text-center hover:translate-x-1 rounded-full w-[15vw] h-[5vh]">Plus One</button>
                <button onClick={() => setCnt(cnt + 5)} className="bg-red-300 hover:translate-x-1 rounded-full w-[15vw] h-[5vh]">Plus Five</button>
                <button onClick={() => setCnt(cnt + 10)} className="bg-red-400 hover:translate-x-1 rounded-full w-[15vw] h-[5vh]">Plus Ten</button>
                <button onClick={() => setCnt(cnt - 1)} className="bg-red-100 hover:translate-x-1 rounded-full w-[15vw] h-[5vh]">Minus One</button>
                <button onClick={() => setCnt(cnt - 10)} className="bg-pink-300 hover:translate-x-1 rounded-full w-[15vw] h-[5vh]">Minus Ten</button>
        </div>
        <div className="mt-5 text-5xl w-[90vw] text-center" >{cnt}</div>
        </>
    )
}

export default Game1;