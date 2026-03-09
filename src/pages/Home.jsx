// // // // // import { useEffect, useRef } from "react";
// // // // // import { motion, AnimatePresence } from "framer-motion";
// // // // // import gsap from "gsap";
// // // // // import { useRecipe } from "../context/RecipeContext";
// // // // // import RecipeCard from "../components/RecipeCard";
// // // // // import Loader from "../components/Loader"; // Optional: simple spinner component
// // // // // import { Sparkles } from "lucide-react";

// // // // // const Home = () => {
// // // // //   const { recipes, loading, fetchRecipes, toggleFavorite, favorites } = useRecipe();
// // // // //   const headerRef = useRef(null);
// // // // //   const subtitleRef = useRef(null);

// // // // //   useEffect(() => {
// // // // //     // Initial fetch if empty
// // // // //     if (recipes.length === 0) fetchRecipes("popular");

// // // // //     // GSAP Entrance Sequence
// // // // //     const tl = gsap.timeline();
// // // // //     tl.fromTo(headerRef.current, 
// // // // //       { opacity: 0, y: -30, filter: "blur(10px)" }, 
// // // // //       { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power4.out" }
// // // // //     )
// // // // //     .fromTo(subtitleRef.current,
// // // // //       { opacity: 0, x: -20 },
// // // // //       { opacity: 1, x: 0, duration: 0.8, ease: "back.out(1.7)" },
// // // // //       "-=0.5" // Start slightly before header finishes
// // // // //     );
// // // // //   }, []);

// // // // //   const categories = ["Italian", "Mexican", "Vegan", "Dessert", "Keto"];

// // // // //   return (
// // // // //     <div className="min-h-screen">
// // // // //       {/* Hero Section */}
// // // // //       <header className="text-center mb-16 px-4">
// // // // //         <h1 ref={headerRef} className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter">
// // // // //           Master the <span className="text-emerald-500">Art</span> of <br />
// // // // //           <span className="bg-gradient-to-r from-amber-400 to-yellow-200 bg-clip-text text-transparent">
// // // // //             Fine Dining
// // // // //           </span>
// // // // //         </h1>
        
// // // // //         <p ref={subtitleRef} className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8">
// // // // //           Discover world-class recipes curated for the modern kitchen. 
// // // // //           Powered by <span className="text-white font-medium italic">SP Kitchen</span>.
// // // // //         </p>

// // // // //         {/* Quick Suggestion Chips */}
// // // // //         <div className="flex flex-wrap justify-center gap-3 mb-4">
// // // // //           {categories.map((cat) => (
// // // // //             <button
// // // // //               key={cat}
// // // // //               onClick={() => fetchRecipes(cat)}
// // // // //               className="px-5 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-500 transition-all duration-300 text-sm font-medium"
// // // // //             >
// // // // //               {cat}
// // // // //             </button>
// // // // //           ))}
// // // // //         </div>
// // // // //       </header>

// // // // //       {/* Main Content Area */}
// // // // //       {loading ? (
// // // // //         <div className="flex flex-col items-center justify-center py-20">
// // // // //           <motion.div 
// // // // //             animate={{ rotate: 360 }}
// // // // //             transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
// // // // //             className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full mb-4"
// // // // //           />
// // // // //           <p className="text-gray-400 animate-pulse">Curating your menu...</p>
// // // // //         </div>
// // // // //       ) : (
// // // // //         <motion.div 
// // // // //           layout
// // // // //           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4"
// // // // //         >
// // // // //           <AnimatePresence mode="popLayout">
// // // // //             {recipes.map((recipe, index) => (
// // // // //               <motion.div
// // // // //                 key={recipe.id}
// // // // //                 initial={{ opacity: 0, y: 30 }}
// // // // //                 animate={{ opacity: 1, y: 0 }}
// // // // //                 exit={{ opacity: 0, scale: 0.9 }}
// // // // //                 transition={{ duration: 0.4, delay: index * 0.1 }}
// // // // //               >
// // // // //                 <RecipeCard 
// // // // //                   recipe={recipe} 
// // // // //                   toggleFavorite={toggleFavorite}
// // // // //                   isFavorite={favorites.some(fav => fav.id === recipe.id)}
// // // // //                 />
// // // // //               </motion.div>
// // // // //             ))}
// // // // //           </AnimatePresence>
// // // // //         </motion.div>
// // // // //       )}

// // // // //       {/* Empty State */}
// // // // //       {!loading && recipes.length === 0 && (
// // // // //         <div className="text-center py-20 text-gray-500">
// // // // //           <Sparkles className="mx-auto mb-4 opacity-20" size={48} />
// // // // //           <p>No recipes found. Try searching for something else!</p>
// // // // //         </div>
// // // // //       )}
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default Home; // Don't forget the default export!




// // // // import { useEffect, useRef } from "react";
// // // // import { motion, AnimatePresence } from "framer-motion";
// // // // import gsap from "gsap";
// // // // import { Sparkles } from "lucide-react";

// // // // import { useRecipe } from "../context/RecipeContext";
// // // // import RecipeCard from "../components/RecipeCard";
// // // // import Loader from "../components/Loader";

// // // // const Home = () => {

// // // //   const { recipes, loading, error, fetchRecipes, toggleFavorite, favorites } = useRecipe();

// // // //   const headerRef = useRef(null);
// // // //   const subtitleRef = useRef(null);

// // // //   const categories = ["Italian", "Mexican", "Vegan", "Dessert", "Keto"];

// // // //   useEffect(() => {

// // // //     if (recipes.length === 0) {
// // // //       fetchRecipes("popular");
// // // //     }

// // // //     if (headerRef.current && subtitleRef.current) {

// // // //       const tl = gsap.timeline();

// // // //       tl.fromTo(
// // // //         headerRef.current,
// // // //         { opacity: 0, y: -30, filter: "blur(10px)" },
// // // //         { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power4.out" }
// // // //       )
// // // //       .fromTo(
// // // //         subtitleRef.current,
// // // //         { opacity: 0, x: -20 },
// // // //         { opacity: 1, x: 0, duration: 0.8, ease: "back.out(1.7)" },
// // // //         "-=0.5"
// // // //       );
// // // //     }

// // // //   }, [recipes, fetchRecipes]);

// // // //   return (
// // // //     <div className="min-h-screen">

// // // //       {/* HERO */}
// // // //       <header className="text-center mb-16 px-4">

// // // //         <h1
// // // //           ref={headerRef}
// // // //           className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter"
// // // //         >
// // // //           Master the <span className="text-emerald-500">Art</span> of <br />

// // // //           <span className="bg-gradient-to-r from-amber-400 to-yellow-200 bg-clip-text text-transparent">
// // // //             Fine Dining
// // // //           </span>
// // // //         </h1>

// // // //         <p
// // // //           ref={subtitleRef}
// // // //           className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8"
// // // //         >
// // // //           Discover world-class recipes curated for the modern kitchen.
// // // //           Powered by{" "}
// // // //           <span className="text-white font-medium italic">
// // // //             SP Kitchen
// // // //           </span>.
// // // //         </p>

// // // //         {/* CATEGORY BUTTONS */}
// // // //         <div className="flex flex-wrap justify-center gap-3 mb-4">

// // // //           {categories.map((cat) => (
// // // //             <button
// // // //               key={cat}
// // // //               onClick={() => fetchRecipes(cat)}
// // // //               className="px-5 py-2 rounded-full border border-white/10 bg-white/5 
// // // //               hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-500 
// // // //               transition-all duration-300 text-sm font-medium"
// // // //             >
// // // //               {cat}
// // // //             </button>
// // // //           ))}

// // // //         </div>

// // // //       </header>

// // // //       {/* LOADING */}
// // // //       {loading && (
// // // //         <div className="flex justify-center py-20">
// // // //           <Loader />
// // // //         </div>
// // // //       )}

// // // //       {/* ERROR */}
// // // //       {error && (
// // // //         <div className="text-center text-red-400 py-10">
// // // //           {error}
// // // //         </div>
// // // //       )}

// // // //       {/* RECIPES GRID */}
// // // //       {!loading && !error && recipes.length > 0 && (

// // // //         <motion.div
// // // //           layout
// // // //           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4"
// // // //         >

// // // //           <AnimatePresence mode="popLayout">

// // // //             {recipes.map((recipe, index) => {

// // // //               const isFavorite = favorites.some(
// // // //                 (fav) => fav.id === recipe.id
// // // //               );

// // // //               return (
// // // //                 <motion.div
// // // //                   key={recipe.id}
// // // //                   initial={{ opacity: 0, y: 30 }}
// // // //                   animate={{ opacity: 1, y: 0 }}
// // // //                   exit={{ opacity: 0, scale: 0.9 }}
// // // //                   transition={{
// // // //                     duration: 0.4,
// // // //                     delay: index * 0.08,
// // // //                   }}
// // // //                 >
// // // //                   <RecipeCard
// // // //                     recipe={recipe}
// // // //                     toggleFavorite={toggleFavorite}
// // // //                     isFavorite={isFavorite}
// // // //                   />
// // // //                 </motion.div>
// // // //               );
// // // //             })}

// // // //           </AnimatePresence>

// // // //         </motion.div>

// // // //       )}

// // // //       {/* EMPTY STATE */}
// // // //       {!loading && recipes.length === 0 && !error && (

// // // //         <div className="text-center py-20 text-gray-500">

// // // //           <Sparkles
// // // //             className="mx-auto mb-4 opacity-20"
// // // //             size={48}
// // // //           />

// // // //           <p>No recipes found. Try searching something else!</p>

// // // //         </div>

// // // //       )}

// // // //     </div>
// // // //   );
// // // // };

// // // // export default Home;


// // // // import { useEffect } from "react";
// // // // import { useRecipe } from "../context/RecipeContext";
// // // // import RecipeCard from "../components/RecipeCard";

// // // // const Home = () => {

// // // //   const { recipes, loading, fetchRecipes } = useRecipe();

// // // //   useEffect(() => {

// // // //     fetchRecipes("chicken");

// // // //   }, []);

// // // //   return (

// // // //     <div className="container mx-auto p-6">

// // // //       <h1 className="text-4xl font-bold text-center mb-10">
// // // //         Recipe Finder
// // // //       </h1>

// // // //       {loading ? (
// // // //         <p className="text-center">Loading...</p>
// // // //       ) : (

// // // //         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

// // // //           {recipes.map((recipe) => (

// // // //             <RecipeCard key={recipe.idMeal} recipe={recipe} />

// // // //           ))}

// // // //         </div>

// // // //       )}

// // // //     </div>

// // // //   );
// // // // };

// // // // export default Home;


// // // // import { useEffect, useRef } from "react";
// // // // import { motion, AnimatePresence } from "framer-motion";
// // // // import gsap from "gsap";
// // // // import { useRecipe } from "../context/RecipeContext";
// // // // import RecipeCard from "../components/RecipeCard";
// // // // import Loader from "../components/Loader";
// // // // import { Sparkles, Utensils } from "lucide-react";

// // // // const Home = () => {
// // // //   const { recipes, loading, fetchRecipes, favorites, toggleFavorite } = useRecipe();
// // // //   const headerRef = useRef(null);
// // // //   const subtitleRef = useRef(null);

// // // //   useEffect(() => {
// // // //     // Initial fetch
// // // //     fetchRecipes("chicken");

// // // //     // GSAP Timeline for a cinematic entrance
// // // //     const tl = gsap.timeline();
// // // //     tl.fromTo(headerRef.current, 
// // // //       { opacity: 0, y: -40, filter: "blur(12px)" }, 
// // // //       { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "power4.out" }
// // // //     ).fromTo(subtitleRef.current,
// // // //       { opacity: 0, y: 20 },
// // // //       { opacity: 1, y: 0, duration: 0.8 },
// // // //       "-=0.6"
// // // //     );
// // // //   }, []);

// // // //   const categories = ["Italian", "Mexican", "Vegan", "Dessert", "Japanese"];

// // // //   return (
// // // //     <div className="min-h-screen px-4 py-12">
// // // //       {/* Hero Header */}
// // // //       <header className="text-center mb-20">
// // // //         <motion.div 
// // // //           initial={{ scale: 0.8, opacity: 0 }}
// // // //           animate={{ scale: 1, opacity: 1 }}
// // // //           className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6"
// // // //         >
// // // //           <Utensils size={14} />
// // // //           <span>Premium Culinary Experience</span>
// // // //         </motion.div>
        
// // // //         <h1 ref={headerRef} className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter leading-tight">
// // // //           Master the <span className="text-emerald-500">Art</span> of <br />
// // // //           <span className="bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 bg-clip-text text-transparent">
// // // //             Fine Dining
// // // //           </span>
// // // //         </h1>

// // // //         <p ref={subtitleRef} className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
// // // //           Discover world-class recipes curated for the modern kitchen. 
// // // //           Powered by <span className="text-white font-semibold italic">SP Kitchen</span>.
// // // //         </p>

// // // //         {/* Quick Category Filters */}
// // // //         <div className="flex flex-wrap justify-center gap-4">
// // // //           {categories.map((cat) => (
// // // //             <motion.button
// // // //               key={cat}
// // // //               whileHover={{ scale: 1.05, translateY: -2 }}
// // // //               whileTap={{ scale: 0.95 }}
// // // //               onClick={() => fetchRecipes(cat)}
// // // //               className="px-8 py-3 rounded-xl border border-white/5 bg-white/5 backdrop-blur-md hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-500 transition-all duration-300 text-sm font-bold uppercase tracking-widest shadow-lg"
// // // //             >
// // // //               {cat}
// // // //             </motion.button>
// // // //           ))}
// // // //         </div>
// // // //       </header>

// // // //       {/* Results Section */}
// // // //       {loading ? (
// // // //         <Loader />
// // // //       ) : (
// // // //         <div className="max-w-7xl mx-auto">
// // // //           <motion.div 
// // // //             layout
// // // //             className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
// // // //           >
// // // //             <AnimatePresence mode="popLayout">
// // // //               {recipes.map((recipe, index) => (
// // // //                 <motion.div
// // // //                   key={recipe.id}
// // // //                   initial={{ opacity: 0, y: 50 }}
// // // //                   animate={{ opacity: 1, y: 0 }}
// // // //                   exit={{ opacity: 0, scale: 0.9 }}
// // // //                   transition={{ 
// // // //                     duration: 0.6, 
// // // //                     delay: index * 0.1,
// // // //                     ease: [0.215, 0.61, 0.355, 1] 
// // // //                   }}
// // // //                 >
// // // //                   <RecipeCard 
// // // //                     recipe={recipe} 
// // // //                     toggleFavorite={toggleFavorite}
// // // //                     isFavorite={favorites?.some(fav => fav.id === recipe.id)}
// // // //                   />
// // // //                 </motion.div>
// // // //               ))}
// // // //             </AnimatePresence>
// // // //           </motion.div>
// // // //         </div>
// // // //       )}

// // // //       {/* Empty State */}
// // // //       {!loading && recipes.length === 0 && (
// // // //         <motion.div 
// // // //           initial={{ opacity: 0 }}
// // // //           animate={{ opacity: 1 }}
// // // //           className="text-center py-32"
// // // //         >
// // // //           <Sparkles className="mx-auto mb-6 text-emerald-500/20" size={80} />
// // // //           <h3 className="text-2xl font-light text-gray-400">No masterpieces found for this selection.</h3>
// // // //           <button 
// // // //             onClick={() => fetchRecipes("popular")}
// // // //             className="mt-6 text-emerald-400 underline underline-offset-8 hover:text-emerald-300"
// // // //           >
// // // //             Try popular dishes instead
// // // //           </button>
// // // //         </motion.div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Home;

// // // // import { useEffect, useRef } from "react";
// // // // import { motion, AnimatePresence } from "framer-motion";
// // // // import gsap from "gsap";
// // // // import { useRecipe } from "../context/RecipeContext";
// // // // import RecipeCard from "../components/RecipeCard";
// // // // import Loader from "../components/Loader";

// // // // const Home = () => {
// // // //   const { recipes, loading, fetchRecipes, favorites, toggleFavorite } = useRecipe();
// // // //   const headerRef = useRef(null);

// // // //   useEffect(() => {
// // // //     fetchRecipes("chicken");
    
// // // //     // GSAP for the background text glow effect
// // // //     gsap.to(".bg-glow", {
// // // //       opacity: 0.4,
// // // //       duration: 2,
// // // //       repeat: -1,
// // // //       yoyo: true,
// // // //       ease: "sine.inOut"
// // // //     });
// // // //   }, []);

// // // //   // Framer Motion Variants
// // // //   const containerVariants = {
// // // //     hidden: { opacity: 0 },
// // // //     show: {
// // // //       opacity: 1,
// // // //       transition: {
// // // //         staggerChildren: 0.15, // Creates the sequential pop-in effect
// // // //       }
// // // //     }
// // // //   };

// // // //   const itemVariants = {
// // // //     hidden: { opacity: 0, y: 30, scale: 0.95 },
// // // //     show: { 
// // // //       opacity: 1, 
// // // //       y: 0, 
// // // //       scale: 1,
// // // //       transition: { type: "spring", stiffness: 100 } 
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="relative min-h-screen overflow-hidden">
// // // //       {/* Background Glow Decor */}
// // // //       <div className="bg-glow absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/20 blur-[120px] rounded-full pointer-events-none" />
// // // //       <div className="bg-glow absolute top-1/2 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

// // // //       <header className="relative z-10 text-center py-16">
// // // //         <motion.h1 
// // // //           initial={{ opacity: 0, y: -20 }}
// // // //           animate={{ opacity: 1, y: 0 }}
// // // //           transition={{ duration: 0.8, ease: "easeOut" }}
// // // //           className="text-6xl md:text-8xl font-black tracking-tighter"
// // // //         >
// // // //           <span className="text-white">SP</span>
// // // //           <span className="text-emerald-500">.</span>
// // // //           <span className="bg-gradient-to-r from-amber-400 to-yellow-200 bg-clip-text text-transparent">KITCHEN</span>
// // // //         </motion.h1>
        
// // // //         <motion.p 
// // // //           initial={{ opacity: 0 }}
// // // //           animate={{ opacity: 1 }}
// // // //           transition={{ delay: 0.5 }}
// // // //           className="text-gray-400 mt-4 text-lg font-light tracking-widest uppercase"
// // // //         >
// // // //           Curation of Industrial Grade Excellence
// // // //         </motion.p>
// // // //       </header>

// // // //       {loading ? (
// // // //         <Loader />
// // // //       ) : (
// // // //         <motion.div 
// // // //           variants={containerVariants}
// // // //           initial="hidden"
// // // //           animate="show"
// // // //           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto px-6 pb-20"
// // // //         >
// // // //           <AnimatePresence>
// // // //             {recipes.map((recipe) => (
// // // //               <motion.div key={recipe.id} variants={itemVariants}>
// // // //                 <RecipeCard 
// // // //                   recipe={recipe} 
// // // //                   toggleFavorite={toggleFavorite}
// // // //                   isFavorite={favorites?.some(fav => fav.id === recipe.id)}
// // // //                 />
// // // //               </motion.div>
// // // //             ))}
// // // //           </AnimatePresence>
// // // //         </motion.div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Home;



// // // // import { useEffect, useRef } from "react";
// // // // import { motion, AnimatePresence } from "framer-motion";
// // // // import gsap from "gsap";
// // // // import { useRecipe } from "../context/RecipeContext";
// // // // import RecipeCard from "../components/RecipeCard";
// // // // import Loader from "../components/Loader";

// // // // const Home = () => {
// // // //   // Added fetchRecipes to the destructuring
// // // //   const { recipes, loading, fetchRecipes, favorites, toggleFavorite } = useRecipe();
// // // //   const headerRef = useRef(null);

// // // //   useEffect(() => {
// // // //     // UPDATED: Fetching "Vegetarian" category for TheMealDB
// // // //     fetchRecipes("Vegetarian");
    
// // // //     // GSAP for background glow pulse
// // // //     gsap.to(".bg-glow", {
// // // //       opacity: 0.5,
// // // //       scale: 1.1,
// // // //       duration: 3,
// // // //       repeat: -1,
// // // //       yoyo: true,
// // // //       ease: "sine.inOut"
// // // //     });
// // // //   }, []);

// // // //   const containerVariants = {
// // // //     hidden: { opacity: 0 },
// // // //     show: {
// // // //       opacity: 1,
// // // //       transition: { staggerChildren: 0.1 }
// // // //     }
// // // //   };

// // // //   const itemVariants = {
// // // //     hidden: { opacity: 0, y: 30 },
// // // //     show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } }
// // // //   };

// // // //   return (
// // // //     <div className="relative min-h-screen bg-slate-950 overflow-hidden">
// // // //       {/* Background Decor */}
// // // //       <div className="bg-glow absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
// // // //       <div className="bg-glow absolute bottom-0 -right-24 w-80 h-80 bg-amber-500/5 blur-[100px] rounded-full pointer-events-none" />

// // // //       <header className="relative z-10 text-center py-20">
// // // //         <motion.div
// // // //           initial={{ opacity: 0, scale: 0.9 }}
// // // //           animate={{ opacity: 1, scale: 1 }}
// // // //           transition={{ duration: 1 }}
// // // //         >
// // // //           <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-none">
// // // //             <span className="text-white">SP</span>
// // // //             <span className="text-emerald-500">.</span>
// // // //             <span className="bg-gradient-to-b from-amber-400 to-amber-700 bg-clip-text text-transparent">
// // // //               VEG
// // // //             </span>
// // // //           </h1>
// // // //           <p className="text-emerald-500/60 mt-4 text-sm font-bold tracking-[0.4em] uppercase">
// // // //             Pure Plant-Based Excellence
// // // //           </p>
// // // //         </motion.div>
// // // //       </header>

// // // //       {loading ? (
// // // //         <Loader />
// // // //       ) : (
// // // //         <motion.div 
// // // //           variants={containerVariants}
// // // //           initial="hidden"
// // // //           animate="show"
// // // //           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto px-8 pb-32"
// // // //         >
// // // //           <AnimatePresence mode="popLayout">
// // // //             {recipes.map((recipe) => (
// // // //               <motion.div 
// // // //                 key={recipe.idMeal} // TheMealDB uses idMeal
// // // //                 variants={itemVariants}
// // // //                 layout
// // // //               >
// // // //                 <RecipeCard 
// // // //                   recipe={recipe} 
// // // //                   toggleFavorite={toggleFavorite}
// // // //                   // Mapping favorites check for TheMealDB IDs
// // // //                   isFavorite={favorites?.some(fav => fav.idMeal === recipe.idMeal)}
// // // //                 />
// // // //               </motion.div>
// // // //             ))}
// // // //           </AnimatePresence>
// // // //         </motion.div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Home;

// // // import { useEffect, useRef } from "react";
// // // import { motion, AnimatePresence } from "framer-motion";
// // // import gsap from "gsap";
// // // import { useRecipe } from "../context/RecipeContext";
// // // import RecipeCard from "../components/RecipeCard";
// // // import Loader from "../components/Loader";
// // // import { Sparkles, Utensils, Zap } from "lucide-react";

// // // const Home = () => {
// // //   const { recipes, loading, fetchRecipes, favorites, toggleFavorite } = useRecipe();
// // //   const headerRef = useRef(null);
// // //   const subtitleRef = useRef(null);
// // //   const categoryRef = useRef(null);

// // //   useEffect(() => {
// // //     // Default load: Vegetarian for the SP.VEG experience
// // //     fetchRecipes("Vegetarian");

// // //     // Cinematic GSAP Entrance sequence
// // //     const tl = gsap.timeline();
// // //     tl.fromTo(headerRef.current, 
// // //       { opacity: 0, y: -50, filter: "blur(15px)" }, 
// // //       { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "expo.out" }
// // //     )
// // //     .fromTo(subtitleRef.current,
// // //       { opacity: 0, scale: 0.9 },
// // //       { opacity: 1, scale: 1, duration: 0.8 },
// // //       "-=0.6"
// // //     )
// // //     .fromTo(".category-chip",
// // //       { opacity: 0, x: -20 },
// // //       { opacity: 1, x: 0, stagger: 0.1, duration: 0.5, ease: "power2.out" },
// // //       "-=0.4"
// // //     );

// // //     // Background Glow Animation
// // //     gsap.to(".bg-glow", {
// // //       opacity: 0.6,
// // //       scale: 1.2,
// // //       duration: 4,
// // //       repeat: -1,
// // //       yoyo: true,
// // //       ease: "sine.inOut"
// // //     });
// // //   }, []);

// // // //   const categories = ["Vegetarian", "Vegan", "Pasta", "Dessert", "Salad"];

// // //   // Framer Motion Variants
// // //   const containerVariants = {
// // //     hidden: { opacity: 0 },
// // //     show: {
// // //       opacity: 1,
// // //       transition: { staggerChildren: 0.12 }
// // //     }
// // //   };

// // //   const itemVariants = {
// // //     hidden: { opacity: 0, y: 40, scale: 0.9 },
// // //     show: { 
// // //       opacity: 1, 
// // //       y: 0, 
// // //       scale: 1,
// // //       transition: { type: "spring", stiffness: 90, damping: 12 } 
// // //     }
// // //   };

// // //   return (
// // //     <div className="relative min-h-screen bg-slate-950 overflow-hidden px-4 py-12">
// // //       {/* Dynamic Background Decor */}
// // //       <div className="bg-glow absolute -top-40 -left-40 w-[500px] h-[500px] bg-emerald-500/10 blur-[150px] rounded-full pointer-events-none" />
// // //       <div className="bg-glow absolute top-1/2 -right-40 w-[400px] h-[400px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

// // //       <header className="relative z-10 text-center mb-24">
// // //         {/* Floating Badge */}
// // //         <motion.div 
// // //           initial={{ y: -20, opacity: 0 }}
// // //           animate={{ y: 0, opacity: 1 }}
// // //           className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-xs font-bold tracking-[0.3em] uppercase mb-8"
// // //         >
// // //           <Zap size={14} className="fill-current" />
// // //           <span>Industrial Grade Culinary Art</span>
// // //         </motion.div>
        
// // //         {/* Main Brand Heading */}
// // //         <h1 ref={headerRef} className="text-7xl md:text-9xl font-black tracking-tighter leading-tight mb-6">
// // //           <span className="text-white">SP</span>
// // //           <span className="text-emerald-500">.</span>
// // //           <span className="bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-600 bg-clip-text text-transparent">
// // //             KITCHEN
// // //           </span>
// // //         </h1>

// // //         <p ref={subtitleRef} className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light">
// // //           Experience a curation of world-class <span className="text-white font-medium">vegetarian masterpieces</span> designed for the modern developer's kitchen.
// // //         </p>

// // //         {/* Quick Filters */}
// // //         <div ref={categoryRef} className="flex flex-wrap justify-center gap-4">
// // //           {categories.map((cat) => (
// // //             <motion.button
// // //               key={cat}
// // //               whileHover={{ scale: 1.05, y: -2 }}
// // //               whileTap={{ scale: 0.95 }}
// // //               onClick={() => fetchRecipes(cat)}
// // //               className="category-chip px-8 py-3 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-500 transition-all duration-500 text-xs font-black uppercase tracking-widest shadow-2xl"
// // //             >
// // //               {cat}
// // //             </motion.button>
// // //           ))}
// // //         </div>
// // //       </header>

// // //       {/* Results Section */}
// // //       {loading ? (
// // //         <Loader />
// // //       ) : (
// // //         <div className="max-w-7xl mx-auto">
// // //           <motion.div 
// // //             variants={containerVariants}
// // //             initial="hidden"
// // //             animate="show"
// // //             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
// // //           >
// // //             <AnimatePresence mode="popLayout">
// // //               {recipes.map((recipe) => (
// // //                 <motion.div
// // //                   key={recipe.idMeal || recipe.id}
// // //                   variants={itemVariants}
// // //                   layout
// // //                   exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.3 } }}
// // //                 >
// // //                   <RecipeCard 
// // //                     recipe={recipe} 
// // //                     toggleFavorite={toggleFavorite}
// // //                     isFavorite={favorites?.some(fav => (fav.idMeal || fav.id) === (recipe.idMeal || recipe.id))}
// // //                   />
// // //                 </motion.div>
// // //               ))}
// // //             </AnimatePresence>
// // //           </motion.div>
// // //         </div>
// // //       )}

// // //       {/* Empty State */}
// // //       {!loading && recipes.length === 0 && (
// // //         <motion.div 
// // //           initial={{ opacity: 0 }}
// // //           animate={{ opacity: 1 }}
// // //           className="text-center py-40"
// // //         >
// // //           <Sparkles className="mx-auto mb-8 text-emerald-500/10" size={100} />
// // //           <h3 className="text-3xl font-light text-gray-500 tracking-tight">No masterpieces found in this category.</h3>
// // //           <button 
// // //             onClick={() => fetchRecipes("Vegetarian")}
// // //             className="mt-8 px-10 py-4 bg-emerald-500 text-slate-950 font-bold rounded-full hover:bg-white transition-all shadow-xl shadow-emerald-500/20"
// // //           >
// // //             Reset to Vegetarian
// // //           </button>
// // //         </motion.div>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default Home;


// // import { useEffect, useState, useRef } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import gsap from "gsap";
// // import { useRecipe } from "../context/RecipeContext";
// // import RecipeCard from "../components/RecipeCard";
// // import Loader from "../components/Loader";
// // import { Search, Sparkles, Zap } from "lucide-react";

// // const Home = () => {
// //   const { recipes, loading, fetchRecipes, favorites, toggleFavorite } = useRecipe();
// //   const [searchTerm, setSearchTerm] = useState("");
// //   const headerRef = useRef(null);

// //   useEffect(() => {
// //     fetchRecipes("Vegetarian");
    
// //     // Luxury GSAP Intro
// //     gsap.fromTo(headerRef.current, 
// //       { opacity: 0, y: 30, filter: "blur(10px)" },
// //       { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power3.out" }
// //     );
// //   }, []);

// //   const handleSearch = (e) => {
// //     e.preventDefault();
// //     if (searchTerm.trim()) fetchRecipes(searchTerm);
// //   };

// //   return (
// //     <div className="relative min-h-screen bg-slate-950 text-white pb-20 overflow-hidden">
// //       {/* Background Glows */}
// //       <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full" />
// //       <div className="absolute top-1/2 -right-24 w-80 h-80 bg-amber-500/5 blur-[100px] rounded-full" />

// //       <header className="relative z-10 pt-20 pb-12 text-center px-6">
// //         <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
// //           <Zap size={12} fill="currentColor" />
// //           <span>Industrial Culinary Engine</span>
// //         </motion.div>

// //         <h1 ref={headerRef} className="text-6xl md:text-8xl font-black tracking-tighter mb-8">
// //           SP<span className="text-emerald-500">.</span>KITCHEN
// //         </h1>

// //         {/* Search Bar */}
// //         <form onSubmit={handleSearch} className="max-w-xl mx-auto relative group">
// //           <input
// //             type="text"
// //             placeholder="Search premium recipes..."
// //             value={searchTerm}
// //             onChange={(e) => setSearchTerm(e.target.value)}
// //             className="w-full px-8 py-5 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl outline-none focus:border-emerald-500/50 transition-all text-lg"
// //           />
// //           <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-emerald-500 text-slate-950 rounded-xl hover:bg-amber-400 transition-colors">
// //             <Search size={20} />
// //           </button>
// //         </form>
// //       </header>

// //       {/* Grid Section */}
// //       <div className="max-w-7xl mx-auto px-6">
// //         {loading ? <Loader /> : (
// //           <motion.div 
// //             initial={{ opacity: 0 }} animate={{ opacity: 1 }}
// //             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
// //           >
// //             <AnimatePresence mode="popLayout">
// //               {recipes.map((recipe) => (
// //                 <RecipeCard 
// //                   key={recipe.idMeal} 
// //                   recipe={recipe} 
// //                   toggleFavorite={toggleFavorite}
// //                   isFavorite={favorites.some(fav => fav.idMeal === recipe.idMeal)}
// //                 />
// //               ))}
// //             </AnimatePresence>
// //           </motion.div>
// //         )}

// //         {!loading && recipes.length === 0 && (
// //           <div className="text-center py-20 opacity-20">
// //             <Sparkles size={80} className="mx-auto mb-4" />
// //             <p className="text-2xl font-light">No recipes found for "{searchTerm}"</p>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Home;

// import { useEffect, useState, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import gsap from "gsap";
// import { useRecipe } from "../context/RecipeContext";
// import RecipeCard from "../components/RecipeCard";
// import Loader from "../components/Loader";
// import { Search, Zap } from "lucide-react";

// const Home = () => {
//   const { recipes, loading, fetchRecipes, favorites, toggleFavorite } = useRecipe();
//   const [searchTerm, setSearchTerm] = useState("");
//   const headerRef = useRef(null);

//   useEffect(() => {
//     fetchRecipes("Vegetarian");
//     gsap.fromTo(headerRef.current, 
//       { opacity: 0, y: -20, filter: "blur(10px)" },
//       { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "power4.out" }
//     );
//   }, []);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (searchTerm.trim()) fetchRecipes(searchTerm);
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-white selection:bg-emerald-500 selection:text-black">
//       <header className="pt-24 pb-12 text-center px-6 relative z-10">
//         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.4em] mb-8">
//           <Zap size={12} fill="currentColor" /> Premium Kitchen
//         </motion.div>

//         <h1 ref={headerRef} className="text-6xl md:text-9xl font-black tracking-tighter mb-10">
//           SP<span className="text-emerald-500">.</span>VEG
//         </h1>

//         <form onSubmit={handleSearch} className="max-w-xl mx-auto relative mb-12">
//           <input
//             type="text"
//             placeholder="Search dish or ingredient..."
//             className="w-full px-8 py-5 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl outline-none focus:border-emerald-500/50 transition-all text-lg"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//           <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-emerald-500 text-slate-950 rounded-xl hover:bg-amber-400 transition-all">
//             <Search size={22} />
//           </button>
//         </form>
//       </header>

//       <main className="max-w-7xl mx-auto px-6 pb-24">
//         {loading ? <Loader /> : (
//           <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
//             <AnimatePresence mode="popLayout">
//               {recipes.map((recipe) => (
//                 <RecipeCard 
//                   key={recipe.idMeal} 
//                   recipe={recipe} 
//                   toggleFavorite={toggleFavorite}
//                   isFavorite={favorites.some(fav => fav.idMeal === recipe.idMeal)}
//                 />
//               ))}
//             </AnimatePresence>
//           </motion.div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default Home;

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { useRecipe } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";
import Loader from "../components/Loader";
import { Zap } from "lucide-react";

const Home = () => {
  const { recipes, loading, fetchRecipes, favorites, toggleFavorite } = useRecipe();
  const headerRef = useRef(null);

  useEffect(() => {
    // જો પહેલેથી રેસિપી હોય તો ફરી લોડ ના થાય (સર્ચ કરેલી રેસિપી જળવાઈ રહે)
    if (recipes.length === 0) fetchRecipes("Vegetarian");

    gsap.fromTo(headerRef.current, 
      { opacity: 0, scale: 0.9, filter: "blur(10px)" },
      { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1, ease: "power3.out" }
    );
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-32 pb-20">
      <header ref={headerRef} className="text-center px-6 mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
          <Zap size={12} fill="currentColor" /> Premium Selections
        </div>
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-none">
          SP<span className="text-emerald-500">.</span>VEG
        </h1>
      </header>

      <main className="max-w-7xl mx-auto px-6">
        {loading ? <Loader /> : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence mode="popLayout">
              {recipes.map((recipe) => (
                <RecipeCard 
                  key={recipe.idMeal} 
                  recipe={recipe} 
                  toggleFavorite={toggleFavorite}
                  isFavorite={favorites.some(fav => fav.idMeal === recipe.idMeal)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Home;