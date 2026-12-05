import React from 'react'

const App = () => {
  return (
    <div>
       <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-lg">
        <h1 className="text-4xl font-bold text-blue-600">
          Hello Tailwind CSS!
        </h1>

        <p className="text-gray-600 mt-3">
          React + Vite + Tailwind CSS
        </p>

        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg mt-5 hover:bg-blue-700">
          Get Started
        </button>
      </div>
    </div>
    </div>
  )
}

export default App
