// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App



import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

// Context
import { RecipeProvider } from "./context/RecipeContext";

// Components
import Navbar from "./components/Navbar";
// import SearchBar from "./components/SearchBar";

// Pages
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import RecipeDetails from "./pages/RecipeDetails";

function App() {
  return (
    <RecipeProvider>
      <Router>
        <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30 font-sans">
          {/* Fixed Glassmorphism Navbar */}
          <Navbar />

          <main className="container mx-auto px-4 py-8">
            {/* AnimatePresence allows components to animate 
                out when the route changes 
            */}
            <AnimatePresence mode="wait">
              <Routes>
                <Route 
                  path="/" 
                  element={
                    <>
                      {/* <SearchBar /> */}
                      <Home />
                    </>
                  } 
                />
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/recipe/:id" element={<RecipeDetails />} />
              </Routes>
            </AnimatePresence>
          </main>

          {/* Optional Footer with SP Branding */}
          <footer className="py-10 border-t border-white/5 text-center text-gray-500 text-sm">
            <p>© 2026 <span className="text-amber-500 font-semibold">SP</span> Kitchen Industries. All Rights Reserved.</p>
          </footer>
        </div>
      </Router>
    </RecipeProvider>
  );
}

export default App;