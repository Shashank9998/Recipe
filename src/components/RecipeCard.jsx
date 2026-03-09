// // import { motion } from "framer-motion";
// // import { Heart } from "lucide-react";

// // const RecipeCard = ({ recipe, isFavorite, toggleFavorite }) => {
// //   return (
// //     <motion.div 
// //       initial={{ opacity: 0, y: 20 }}
// //       animate={{ opacity: 1, y: 0 }}
// //       whileHover={{ scale: 1.02 }}
// //       className="relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl group"
// //     >
// //       <img 
// //         src={recipe.image} 
// //         alt={recipe.title} 
// //         className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
// //       />
// //       <div className="p-4 bg-black/40">
// //         <h3 className="text-xl font-semibold text-emerald-400 truncate">{recipe.title}</h3>
// //         <button 
// //           onClick={() => toggleFavorite(recipe)}
// //           className="mt-3 flex items-center gap-2 text-sm text-gray-200 hover:text-white"
// //         >
// //           <Heart size={18} fill={isFavorite ? "#10b981" : "transparent"} color={isFavorite ? "#10b981" : "currentColor"} />
// //           {isFavorite ? "Saved" : "Add to Favorites"}
// //         </button>
// //       </div>
// //     </motion.div>
// //   );
// // };

// // export default RecipeCard;

// // import { useRecipe } from "../context/RecipeContext";

// // const RecipeCard = ({ recipe }) => {

// //   const { toggleFavorite, favorites } = useRecipe();

// //   const isFavorite = favorites.some(
// //     (fav) => fav.idMeal === recipe.idMeal
// //   );

// //   return (

// //     <div className="bg-white rounded-xl shadow-md p-4">

// //       <img
// //         src={recipe.strMealThumb}
// //         alt={recipe.strMeal}
// //         className="rounded-lg mb-3"
// //       />

// //       <h2 className="text-xl font-semibold mb-2">
// //         {recipe.strMeal}
// //       </h2>

// //       <button
// //         onClick={() => toggleFavorite(recipe)}
// //         className="bg-red-500 text-white px-4 py-2 rounded"
// //       >
// //         {isFavorite ? "Remove Favorite" : "Add Favorite"}
// //       </button>

// //     </div>

// //   );
// // };

// // export default RecipeCard;


// // import { motion } from "framer-motion";
// // import { Heart, Clock, Utensils, ArrowUpRight } from "lucide-react";
// // import { useRecipe } from "../context/RecipeContext";

// // const RecipeCard = ({ recipe }) => {
// //   const { toggleFavorite, favorites } = useRecipe();

// //   // Support for both Spoonacular (id/image) and MealDB (idMeal/strMealThumb)
// //   const id = recipe.id || recipe.idMeal;
// //   const title = recipe.title || recipe.strMeal;
// //   const image = recipe.image || recipe.strMealThumb;
  
// //   const isFavorite = favorites?.some((fav) => (fav.id || fav.idMeal) === id);

// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, y: 20 }}
// //       animate={{ opacity: 1, y: 0 }}
// //       whileHover={{ y: -12 }}
// //       className="relative group bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl"
// //     >
// //       {/* Image Section */}
// //       <div className="relative h-72 overflow-hidden">
// //         <img
// //           src={image}
// //           alt={title}
// //           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
// //           onError={(e) => { e.target.src = "https://via.placeholder.com/400x300?text=No+Image+Found"; }}
// //         />
        
// //         {/* Dark Overlay for Text Readability */}
// //         <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90" />

// //         {/* Floating Heart Button */}
// //         <motion.button
// //           whileTap={{ scale: 0.7 }}
// //           onClick={() => toggleFavorite(recipe)}
// //           className="absolute top-5 right-5 z-20 p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-emerald-500 transition-all duration-300"
// //         >
// //           <Heart 
// //             size={20} 
// //             fill={isFavorite ? "#10b981" : "none"} 
// //             className={isFavorite ? "text-emerald-500" : "text-white"} 
// //           />
// //         </motion.button>
// //       </div>

// //       {/* Content Section */}
// //       <div className="p-8">
// //         <div className="flex items-center gap-2 mb-3">
// //           <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
// //             {recipe.dishTypes?.[0] || "Gourmet"}
// //           </span>
// //         </div>

// //         <h2 className="text-2xl font-bold text-white mb-4 line-clamp-2 leading-tight group-hover:text-amber-400 transition-colors">
// //           {title}
// //         </h2>

// //         <div className="flex items-center justify-between mt-6">
// //           <div className="flex items-center gap-4">
// //             <div className="flex items-center gap-1.5 text-gray-400 text-sm">
// //               <Clock size={16} className="text-amber-500" />
// //               <span>{recipe.readyInMinutes || "20"}m</span>
// //             </div>
// //             <div className="flex items-center gap-1.5 text-gray-400 text-sm">
// //               <Utensils size={16} className="text-emerald-500" />
// //               <span>{recipe.servings || "2"} Servings</span>
// //             </div>
// //           </div>

// //           {/* Luxury Arrow Icon */}
// //           {/* <div className="p-2 rounded-full bg-white/5 border border-white/10 text-white group-hover:bg-amber-500 group-hover:text-black transition-all">
// //             <ArrowUpRight size={20} />
// //           </div> */}
// //         </div>
// //       </div>

// //       {/* Luxury Gold Bottom Border */}
// //       <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-amber-600 to-yellow-300 group-hover:w-full transition-all duration-500" />
// //     </motion.div>
// //   );
// // };

// // export default RecipeCard;

// import { motion } from "framer-motion";
// import { Leaf, ArrowUpRight } from "lucide-react";

// const RecipeCard = ({ recipe }) => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       whileHover={{ y: -10 }}
//       viewport={{ once: true }}
//       className="relative group bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-500"
//     >
//       {/* Veg Indicator Badge */}
//       <div className="absolute top-5 left-5 z-20 flex items-center justify-center p-1 bg-white border border-green-600 rounded-sm">
//         <div className="w-2.5 h-2.5 rounded-full bg-green-600" />
//       </div>

//       {/* Image Section */}
//       <div className="relative h-64 overflow-hidden">
//         <img
//           src={recipe.strMealThumb}
//           alt={recipe.strMeal}
//           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
//       </div>

//       {/* Content Section */}
//       <div className="p-6">
//         <div className="flex items-center gap-2 mb-2 text-emerald-400">
//           <Leaf size={14} />
//           <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Plant Based</span>
//         </div>

//         <h2 className="text-xl font-bold text-white mb-6 line-clamp-1 group-hover:text-amber-400 transition-colors">
//           {recipe.strMeal}
//         </h2>

//         {/* Premium Action Button */}
//         <motion.button
//           whileTap={{ scale: 0.95 }}
//           className="w-full flex items-center justify-between px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white group-hover:bg-gradient-to-r group-hover:from-emerald-600 group-hover:to-emerald-400 group-hover:text-slate-950 transition-all duration-500"
//         >
//           <span className="text-sm font-bold tracking-widest uppercase">Explore Recipe</span>
//           <ArrowUpRight size={18} />
//         </motion.button>
//       </div>

//       {/* Animated Bottom Border */}
//       <div className="absolute bottom-0 left-0 w-full h-1 bg-emerald-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
//     </motion.div>
//   );
// };

// export default RecipeCard;


import { motion } from "framer-motion";
import { Leaf, ArrowUpRight, Heart } from "lucide-react";
import { useRecipe } from "../context/RecipeContext";

const RecipeCard = ({ recipe }) => {
  const { toggleFavorite, favorites } = useRecipe();

  // ચેક કરો કે આ રેસિપી ફેવરિટ લિસ્ટમાં છે કે નહીં
  const isFavorite = favorites?.some((fav) => fav.idMeal === recipe.idMeal);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      viewport={{ once: true }}
      className="relative group bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-500"
    >
      {/* Veg Indicator Badge */}
      <div className="absolute top-5 left-5 z-20 flex items-center justify-center p-1 bg-white border border-green-600 rounded-sm shadow-lg">
        <div className="w-2.5 h-2.5 rounded-full bg-green-600" />
      </div>

      {/* Floating Favorite Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.8 }}
        onClick={() => toggleFavorite(recipe)}
        className="absolute top-5 right-5 z-20 p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 transition-all duration-300 shadow-xl"
      >
        <Heart 
          size={20} 
          fill={isFavorite ? "#10b981" : "none"} 
          className={isFavorite ? "text-emerald-500" : "text-white"} 
        />
      </motion.button>

      {/* Image Section */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2 text-emerald-400">
          <Leaf size={14} />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Plant Based</span>
        </div>

        <h2 className="text-xl font-bold text-white mb-6 line-clamp-1 group-hover:text-amber-400 transition-colors">
          {recipe.strMeal}
        </h2>

        {/* Premium Action Button */}
        {/* <motion.button
          whileTap={{ scale: 0.95 }}
          className="w-full flex items-center justify-between px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white group-hover:bg-gradient-to-r group-hover:from-emerald-600 group-hover:to-emerald-400 group-hover:text-slate-950 transition-all duration-500 shadow-lg"
        >
          <span className="text-sm font-bold tracking-widest uppercase">Explore Recipe</span>
          <ArrowUpRight size={18} />
        </motion.button> */}
      </div>

      {/* Animated Bottom Border */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-emerald-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </motion.div>
  );
};

export default RecipeCard;