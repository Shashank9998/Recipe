import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowLeft, Clock, Users, ChevronRight } from "lucide-react";

const RecipeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const imageRef = useRef(null);

  useEffect(() => {
    // Fetch individual recipe details
    const fetchDetails = async () => {
      const res = await fetch(`https://api.spoonacular.com/recipes/${id}/information?apiKey=YOUR_API_KEY`);
      const data = await res.json();
      setRecipe(data);
      
      // GSAP Entrance for the main image
      gsap.from(imageRef.current, {
        scale: 1.2,
        duration: 1.5,
        ease: "power2.out",
        filter: "blur(10px)"
      });
    };
    fetchDetails();
  }, [id]);

  if (!recipe) return <div className="text-center py-20 text-emerald-400">Loading Chef's Special...</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto px-6 py-10"
    >
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft size={20} /> Back to Search
      </button>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left: Image Section */}
        <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
          <img ref={imageRef} src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
        </div>

        {/* Right: Info Section */}
        <div>
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-yellow-200 bg-clip-text text-transparent">
            {recipe.title}
          </h1>
          
          <div className="flex gap-6 mb-8">
            <div className="flex items-center gap-2 text-gray-400"><Clock size={18}/> {recipe.readyInMinutes}m</div>
            <div className="flex items-center gap-2 text-gray-400"><Users size={18}/> {recipe.servings} Servings</div>
          </div>

          <h3 className="text-xl font-semibold mb-4 text-amber-500">Ingredients</h3>
          <ul className="space-y-3">
            {recipe.extendedIngredients.map((ing, i) => (
              <motion.li 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                key={i} 
                className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5"
              >
                <ChevronRight size={16} className="text-emerald-500" />
                <span>{ing.original}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-16 p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10">
        <h3 className="text-2xl font-semibold mb-6">Instructions</h3>
        <div 
          className="prose prose-invert max-w-none text-gray-300 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: recipe.instructions }} 
        />
      </div>
    </motion.div>
  );
};

export default RecipeDetails;