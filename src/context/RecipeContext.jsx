// // // // // import React, { createContext, useState, useContext, useEffect } from "react";
// // // // // import { useLocalStorage } from "../hooks/useLocalStorage";

// // // // // const RecipeContext = createContext();

// // // // // export const RecipeProvider = ({ children }) => {
// // // // //   const [recipes, setRecipes] = useState([]);
// // // // //   const [favorites, setFavorites] = useLocalStorage("fav-recipes", []);
// // // // //   const [loading, setLoading] = useState(false);

// // // // //   const API_KEY = "fccd1ad6d8eb4b739290952a32bce696"; // Get one for free at spoonacular.com

// // // // //   const fetchRecipes = async (query = "popular") => {
// // // // //     setLoading(true);
// // // // //     try {
// // // // //       const res = await fetch(
// // // // //         `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${query}&number=9`
// // // // //       );
// // // // //       const data = await res.json();
// // // // //       setRecipes(data.results || []);
// // // // //     } catch (error) {
// // // // //       console.error("Error fetching recipes:", error);
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   const toggleFavorite = (recipe) => {
// // // // //     const isExist = favorites.find((fav) => fav.id === recipe.id);
// // // // //     if (isExist) {
// // // // //       setFavorites(favorites.filter((fav) => fav.id !== recipe.id));
// // // // //     } else {
// // // // //       setFavorites([...favorites, recipe]);
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <RecipeContext.Provider value={{ recipes, favorites, loading, fetchRecipes, toggleFavorite }}>
// // // // //       {children}
// // // // //     </RecipeContext.Provider>
// // // // //   );
// // // // // };

// // // // // export const useRecipe = () => useContext(RecipeContext);


// // // // import React, { createContext, useState, useContext, useEffect } from "react";
// // // // import { useLocalStorage } from "../hooks/useLocalStorage";

// // // // const RecipeContext = createContext();

// // // // export const RecipeProvider = ({ children }) => {

// // // //   const [recipes, setRecipes] = useState([]);
// // // //   const [favorites, setFavorites] = useLocalStorage("fav-recipes", []);
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [error, setError] = useState(null);

// // // //   // API KEY from .env
// // // //   const API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY;

// // // //   const fetchRecipes = async (query = "popular") => {
// // // //     setLoading(true);
// // // //     setError(null);

// // // //     try {

// // // //       const res = await fetch(
// // // //         `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${query}&number=9&addRecipeInformation=true`
// // // //       );

// // // //       if (!res.ok) {
// // // //         throw new Error("Failed to fetch recipes");
// // // //       }

// // // //       const data = await res.json();

// // // //       setRecipes(data.results || []);

// // // //     } catch (err) {
// // // //       console.error("Recipe Fetch Error:", err);
// // // //       setError("Unable to fetch recipes. Try again later.");
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   // load default recipes when app starts
// // // //   useEffect(() => {
// // // //     fetchRecipes();
// // // //   }, []);

// // // //   const toggleFavorite = (recipe) => {

// // // //     const exists = favorites.some((fav) => fav.id === recipe.id);

// // // //     if (exists) {
// // // //       setFavorites(favorites.filter((fav) => fav.id !== recipe.id));
// // // //     } else {
// // // //       setFavorites([...favorites, recipe]);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <RecipeContext.Provider
// // // //       value={{
// // // //         recipes,
// // // //         favorites,
// // // //         loading,
// // // //         error,
// // // //         fetchRecipes,
// // // //         toggleFavorite,
// // // //       }}
// // // //     >
// // // //       {children}
// // // //     </RecipeContext.Provider>
// // // //   );
// // // // };

// // // // export const useRecipe = () => useContext(RecipeContext);


// // // // import React, { createContext, useState, useContext } from "react";

// // // // const RecipeContext = createContext();

// // // // export const RecipeProvider = ({ children }) => {

// // // //   const [recipes, setRecipes] = useState([]);
// // // //   const [favorites, setFavorites] = useState([]);
// // // //   const [loading, setLoading] = useState(false);

// // // //   const fetchRecipes = async (query = "chicken") => {

// // // //     setLoading(true);

// // // //     try {

// // // //       const res = await fetch(
// // // //         `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
// // // //       );

// // // //       const data = await res.json();

// // // //       setRecipes(data.meals || []);

// // // //     } catch (error) {

// // // //       console.error("Error fetching recipes:", error);

// // // //     } finally {

// // // //       setLoading(false);

// // // //     }

// // // //   };

// // // //   const toggleFavorite = (recipe) => {

// // // //     const exists = favorites.some((fav) => fav.idMeal === recipe.idMeal);

// // // //     if (exists) {

// // // //       setFavorites(
// // // //         favorites.filter((fav) => fav.idMeal !== recipe.idMeal)
// // // //       );

// // // //     } else {

// // // //       setFavorites([...favorites, recipe]);

// // // //     }

// // // //   };

// // // //   return (
// // // //     <RecipeContext.Provider
// // // //       value={{
// // // //         recipes,
// // // //         favorites,
// // // //         loading,
// // // //         fetchRecipes,
// // // //         toggleFavorite
// // // //       }}
// // // //     >
// // // //       {children}
// // // //     </RecipeContext.Provider>
// // // //   );
// // // // };

// // // // export const useRecipe = () => useContext(RecipeContext);




// // // import React, { createContext, useState, useContext, useEffect } from "react";

// // // const RecipeContext = createContext();

// // // export const RecipeProvider = ({ children }) => {
// // //   const [recipes, setRecipes] = useState([]);
// // //   const [loading, setLoading] = useState(false);

// // //   const fetchRecipes = async (query = "Vegetarian") => {
// // //     setLoading(true);
// // //     try {
// // //       // For TheMealDB, we use the Category filter for 'Vegetarian'
// // //       const response = await fetch(
// // //         `https://www.themealdb.com/api/json/v1/1/filter.php?c=${query}`
// // //       );
// // //       const data = await response.json();
// // //       setRecipes(data.meals || []);
// // //     } catch (error) {
// // //       console.error("Error fetching from MealDB:", error);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <RecipeContext.Provider value={{ recipes, loading, fetchRecipes }}>
// // //       {children}
// // //     </RecipeContext.Provider>
// // //   );
// // // };

// // // export const useRecipe = () => useContext(RecipeContext);


// // import React, { createContext, useState, useContext, useEffect } from "react";

// // const RecipeContext = createContext();

// // export const RecipeProvider = ({ children }) => {
// //   const [recipes, setRecipes] = useState([]);
// //   const [loading, setLoading] = useState(false);
// //   const [favorites, setFavorites] = useState(() => {
// //     const saved = localStorage.getItem("sp-favorites");
// //     return saved ? JSON.parse(saved) : [];
// //   });

// //   // Persist favorites
// //   useEffect(() => {
// //     localStorage.setItem("sp-favorites", JSON.stringify(favorites));
// //   }, [favorites]);

// //   const fetchRecipes = async (query = "Vegetarian") => {
// //     setLoading(true);
// //     try {
// //       const categories = ["Vegetarian", "Vegan", "Dessert", "Pasta", "Seafood"];
// //       let url;

// //       // TheMealDB uses different endpoints for category vs search
// //       if (categories.includes(query)) {
// //         url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${query}`;
// //       } else {
// //         url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
// //       }

// //       const response = await fetch(url);
// //       const data = await response.json();
// //       setRecipes(data.meals || []);
// //     } catch (error) {
// //       console.error("Fetch Error:", error);
// //       setRecipes([]);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const toggleFavorite = (recipe) => {
// //     setFavorites((prev) => {
// //       const isFav = prev.some((fav) => fav.idMeal === recipe.idMeal);
// //       if (isFav) return prev.filter((fav) => fav.idMeal !== recipe.idMeal);
// //       return [...prev, recipe];
// //     });
// //   };

// //   return (
// //     <RecipeContext.Provider value={{ recipes, loading, fetchRecipes, favorites, toggleFavorite }}>
// //       {children}
// //     </RecipeContext.Provider>
// //   );
// // };

// // export const useRecipe = () => useContext(RecipeContext);


// import { motion } from "framer-motion";
// import { Heart, ArrowUpRight, Leaf } from "lucide-react";

// const RecipeCard = ({ recipe, toggleFavorite, isFavorite }) => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       whileHover={{ y: -10 }}
//       className="group relative bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] overflow-hidden"
//     >
//       <div className="relative h-64 overflow-hidden">
//         <img 
//           src={recipe.strMealThumb} 
//           alt={recipe.strMeal}
//           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
        
//         <button 
//           onClick={() => toggleFavorite(recipe)}
//           className="absolute top-5 right-5 p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white"
//         >
//           <Heart size={18} fill={isFavorite ? "#10b981" : "none"} className={isFavorite ? "text-emerald-500" : ""} />
//         </button>
//       </div>

//       <div className="p-8">
//         <div className="flex items-center gap-2 mb-3 text-emerald-500 font-bold text-[10px] tracking-widest uppercase">
//           <Leaf size={12} /> Pure Veg
//         </div>
//         <h2 className="text-xl font-bold text-white mb-6 line-clamp-1 group-hover:text-amber-400 transition-colors">
//           {recipe.strMeal}
//         </h2>
        
//         <button className="w-full flex items-center justify-between px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white group-hover:bg-emerald-500 group-hover:text-black transition-all">
//           <span className="text-xs font-black uppercase tracking-widest">Explore</span>
//           <ArrowUpRight size={18} />
//         </button>
//       </div>
      
//       <div className="absolute bottom-0 left-0 h-1 w-0 bg-emerald-500 group-hover:w-full transition-all duration-500" />
//     </motion.div>
//   );
// };

// export default RecipeCard;

import React, { createContext, useState, useContext, useEffect } from "react";

const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("sp-kitchen-favs");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("sp-kitchen-favs", JSON.stringify(favorites));
  }, [favorites]);

  const fetchRecipes = async (query = "Vegetarian") => {
    setLoading(true);
    try {
      const categories = ["Vegetarian", "Vegan", "Dessert", "Pasta", "Seafood"];
      let url;

      // Logic to switch between Category Filter and Keyword Search
      if (categories.includes(query)) {
        url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${query}`;
      } else {
        url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
      }

      const response = await fetch(url);
      const data = await response.json();
      setRecipes(data.meals || []);
    } catch (error) {
      console.error("API Error:", error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (recipe) => {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.idMeal === recipe.idMeal);
      if (exists) return prev.filter((fav) => fav.idMeal !== recipe.idMeal);
      return [...prev, recipe];
    });
  };

  return (
    <RecipeContext.Provider value={{ recipes, loading, fetchRecipes, favorites, toggleFavorite }}>
      {children}
    </RecipeContext.Provider>
  );
};

// THIS IS THE LINE THAT WAS MISSING OR BROKEN:
export const useRecipe = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error("useRecipe must be used within a RecipeProvider");
  }
  return context;
};