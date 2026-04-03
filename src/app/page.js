'use client';

import { useCounterStore } from "@/store/useCounterStore";

export default function Home() {

  const count = useCounterStore((state) => state.count)
  const increment = useCounterStore((state) => state.increment)
  const decrement = useCounterStore((state) => state.decrement)
  const reset = useCounterStore((state) => state.reset)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-24">
      <div className="bg-white p-8 rounded-xl shadow-md text-center">
        <h1 className="text-2xl font-bold mb-4 text-black"> Zustand Hello World</h1>

        <p className="text-6xl font-black text-blue-600 mb-8">{count}</p>

        <div className="flex justify-center items-center gap-5">
          <button
          onClick={useCounterStore((state) => state.increment)}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
          >
            Decrease
          </button>

          <button
          onClick={reset}
          className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
          >Reset</button>

          <button
          onClick={increment}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
          >Increase</button>
        </div>
      </div>
    </main>
  )
}
