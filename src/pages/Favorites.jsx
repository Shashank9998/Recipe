import { motion, AnimatePresence } from "framer-motion";
import { useRecipe } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";
import { HeartOff } from "lucide-react";

const Favorites = () => {
  const { favorites, toggleFavorite } = useRecipe();

  return (
    <div className="px-6 py-10 max-w-7xl mx-auto min-h-screen">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <span className="text-emerald-400">Your</span> Favorites
      </h2>

      {favorites.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-gray-500"
        >
          <HeartOff size={64} className="mb-4 opacity-20" />
          <p className="text-xl">No recipes saved yet.</p>
        </motion.div>
      ) : (
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {favorites.map((recipe) => (
              <RecipeCard 
                key={recipe.id} 
                recipe={recipe} 
                isFavorite={true} 
                toggleFavorite={toggleFavorite} 
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default Favorites;