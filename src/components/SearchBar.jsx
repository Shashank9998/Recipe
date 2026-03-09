import { Search } from "lucide-react";
import { useState } from "react";
import { useRecipe } from "../context/RecipeContext";

const SearchBar = () => {
  const [input, setInput] = useState("");
  const { fetchRecipes } = useRecipe();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) fetchRecipes(input);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto px-4 mb-12">
      <div className="relative group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search recipes (e.g. Pasta, Keto)..."
          className="w-full py-4 pl-12 pr-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all shadow-2xl"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400 group-focus-within:text-emerald-300" size={22} />
      </div>
    </form>
  );
};

export default SearchBar;