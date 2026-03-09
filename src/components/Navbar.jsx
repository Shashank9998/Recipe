// // // import { motion } from "framer-motion";
// // // import { UtensilsCrossed, Heart, Home } from "lucide-react";
// // // import { useRecipe } from "../context/RecipeContext";

// // // const Navbar = () => {
// // //   const { favorites } = useRecipe();

// // //   return (
// // //     <nav className="sticky top-0 z-50 w-full px-6 py-4 backdrop-blur-xl bg-slate-950/60 border-b border-white/5">
// // //       <div className="max-w-7xl mx-auto flex items-center justify-between">
        
// // //         {/* Logo - Luxury Gold Theme */}
// // //         <motion.div 
// // //           initial={{ opacity: 0, x: -20 }}
// // //           animate={{ opacity: 1, x: 0 }}
// // //           className="flex items-center gap-2 group cursor-pointer"
// // //         >
// // //           <div className="p-2 rounded-lg bg-gradient-to-tr from-amber-600 to-yellow-300 shadow-[0_0_15px_rgba(217,119,6,0.3)]">
// // //             <UtensilsCrossed size={24} className="text-slate-950" />
// // //           </div>
// // //           <span className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent group-hover:from-amber-400 group-hover:to-yellow-200 transition-all duration-300">
// // //             SP <span className="font-light text-amber-500">KITCHEN</span>
// // //           </span>
// // //         </motion.div>

// // //         {/* Navigation Links */}
// // //         <div className="flex items-center gap-8">
// // //           <NavLink icon={<Home size={18} />} label="Home" active />
          
// // //           <motion.button 
// // //             whileHover={{ scale: 1.05 }}
// // //             whileTap={{ scale: 0.95 }}
// // //             className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
// // //           >
// // //             <Heart size={18} className="text-emerald-400" />
// // //             <span className="text-sm font-medium">Favorites</span>
            
// // //             {/* Favorites Badge */}
// // //             {favorites.length > 0 && (
// // //               <motion.span 
// // //                 initial={{ scale: 0 }}
// // //                 animate={{ scale: 1 }}
// // //                 className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-emerald-500 text-slate-950 text-[10px] font-bold rounded-full shadow-lg shadow-emerald-500/40"
// // //               >
// // //                 {favorites.length}
// // //               </motion.span>
// // //             )}
// // //           </motion.button>
// // //         </div>
// // //       </div>
// // //     </nav>
// // //   );
// // // };

// // // // Sub-component for clean mapping
// // // const NavLink = ({ icon, label, active }) => (
// // //   <button className={`flex items-center gap-2 text-sm font-medium transition-colors ${active ? 'text-emerald-400' : 'text-gray-400 hover:text-white'}`}>
// // //     {icon}
// // //     <span className="hidden sm:block">{label}</span>
// // //   </button>
// // // );

// // // export default Navbar;


// // // import { Link } from "react-router-dom";
// // // import { useRecipe } from "../context/RecipeContext";

// // // const Navbar = () => {

// // //   const { favorites } = useRecipe();

// // //   return (

// // //     <nav className="flex justify-between items-center p-4 bg-gray-900 text-white">

// // //       <Link to="/" className="text-2xl font-bold">
// // //         Recipe App
// // //       </Link>

// // //       <div className="flex gap-4">

// // //         <Link to="/">Home</Link>

// // //         <Link to="/favorites">
// // //           Favorites ({favorites?.length || 0})
// // //         </Link>

// // //       </div>

// // //     </nav>

// // //   );

// // // };

// // // export default Navbar;

// // import { motion } from "framer-motion";
// // import { Link, useLocation } from "react-router-dom";
// // import { UtensilsCrossed, Heart, Home as HomeIcon } from "lucide-react";
// // import { useRecipe } from "../context/RecipeContext";

// // const Navbar = () => {
// //   const { favorites } = useRecipe();
// //   const location = useLocation();

// //   // Helper to check active state
// //   const isActive = (path) => location.pathname === path;

// //   return (
// //     <nav className="sticky top-0 z-50 w-full px-6 py-4 backdrop-blur-xl bg-slate-950/60 border-b border-white/5">
// //       <div className="max-w-7xl mx-auto flex items-center justify-between">
        
// //         {/* Logo - Linked to Home */}
// //         <Link to="/">
// //           <motion.div 
// //             initial={{ opacity: 0, x: -20 }}
// //             animate={{ opacity: 1, x: 0 }}
// //             className="flex items-center gap-2 group cursor-pointer"
// //           >
// //             <div className="p-2 rounded-lg bg-gradient-to-tr from-amber-600 to-yellow-300 shadow-[0_0_15px_rgba(217,119,6,0.3)] group-hover:rotate-12 transition-transform">
// //               <UtensilsCrossed size={24} className="text-slate-950" />
// //             </div>
// //             <span className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent group-hover:from-amber-400 group-hover:to-yellow-200 transition-all duration-300">
// //               SP <span className="font-light text-amber-500">KITCHEN</span>
// //             </span>
// //           </motion.div>
// //         </Link>

// //         {/* Navigation Links */}
// //         <div className="flex items-center gap-6 md:gap-8">
          
// //           {/* Home Link */}
// //           <Link to="/">
// //             <div className={`flex items-center gap-2 text-sm font-medium transition-all duration-300 ${
// //               isActive("/") ? "text-emerald-400" : "text-gray-400 hover:text-white"
// //             }`}>
// //               <HomeIcon size={18} />
// //               <span className="hidden sm:block uppercase tracking-widest">Home</span>
// //               {isActive("/") && (
// //                 <motion.div layoutId="nav-underline" className="absolute bottom-[-20px] left-0 right-0 h-[2px] bg-emerald-500" />
// //               )}
// //             </div>
// //           </Link>

// //           {/* Favorites Link */}
// //           <Link to="/favorites">
// //             <motion.div 
// //               whileHover={{ scale: 1.05 }}
// //               whileTap={{ scale: 0.95 }}
// //               className={`relative flex items-center gap-2 px-5 py-2 rounded-full border transition-all duration-300 ${
// //                 isActive("/favorites") 
// //                 ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.1)]" 
// //                 : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white"
// //               }`}
// //             >
// //               <Heart size={18} fill={isActive("/favorites") ? "currentColor" : "none"} />
// //               <span className="text-sm font-bold uppercase tracking-widest">Favorites</span>
              
// //               {/* Animated Badge */}
// //               {favorites?.length > 0 && (
// //                 <motion.span 
// //                   key={favorites.length} // Triggers animation on count change
// //                   initial={{ scale: 0, rotate: -45 }}
// //                   animate={{ scale: 1, rotate: 0 }}
// //                   className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-amber-500 text-slate-950 text-[10px] font-black rounded-full shadow-lg"
// //                 >
// //                   {favorites.length}
// //                 </motion.span>
// //               )}
// //             </motion.div>
// //           </Link>

// //         </div>
// //       </div>
// //     </nav>
// //   );
// // };

// // export default Navbar;
// import { motion } from "framer-motion";
// import { Link, useLocation } from "react-router-dom";
// import { UtensilsCrossed, Heart, Home as HomeIcon } from "lucide-react";
// import { useRecipe } from "../context/RecipeContext"; // Correct Named Import

// const Navbar = () => {
//   const { favorites } = useRecipe();
//   const location = useLocation();

//   return (
//     <nav className="fixed top-0 z-[100] w-full px-6 py-4 backdrop-blur-xl bg-slate-950/60 border-b border-white/5">
//       <div className="max-w-7xl mx-auto flex items-center justify-between">
        
//         <Link to="/">
//           <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-2 group cursor-pointer">
//             <div className="p-2 rounded-lg bg-gradient-to-tr from-amber-600 to-yellow-300 shadow-lg shadow-amber-600/20">
//               <UtensilsCrossed size={22} className="text-slate-950" />
//             </div>
//             <span className="text-xl font-black tracking-tighter text-white uppercase">
//               SP <span className="text-emerald-500">Kitchen</span>
//             </span>
//           </motion.div>
//         </Link>

       
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { UtensilsCrossed, Heart, Search, Home as HomeIcon } from "lucide-react";
import { useRecipe } from "../context/RecipeContext";

const Navbar = () => {
  const { favorites, fetchRecipes } = useRecipe();
  const [searchTerm, setSearchTerm] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      fetchRecipes(searchTerm);
      // જો યુઝર ફેવરિટ પેજ પર હોય, તો સર્ચ કરતી વખતે તેને હોમ પેજ પર લઈ જશે
      if (location.pathname !== "/") navigate("/");
    }
  };

  return (
    <nav className="fixed top-0 z-[100] w-full px-4 md:px-8 py-4 backdrop-blur-2xl bg-slate-950/70 border-b border-white/5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 group">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-400 shadow-lg shadow-emerald-500/20">
              <UtensilsCrossed size={20} className="text-slate-950" />
            </div>
            <span className="hidden md:block text-xl font-black tracking-tighter text-white uppercase">
              SP <span className="text-emerald-500">KITCHEN</span>
            </span>
          </motion.div>
        </Link>

        {/* 🔍 Luxury Search Bar (Navbar Center) */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md relative group">
          <input
            type="text"
            placeholder="Search recipes..."
            className="w-full py-2.5 pl-5 pr-12 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-emerald-500/50 focus:bg-white/10 transition-all text-sm text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-emerald-400 transition-colors">
            <Search size={18} />
          </button>
        </form>

        {/* Action Links */}
        <div className="flex items-center gap-3 md:gap-6 shrink-0">
          <Link to="/" className={`p-2 transition-colors ${location.pathname === '/' ? 'text-emerald-400' : 'text-gray-400 hover:text-white'}`}>
            <HomeIcon size={22} />
          </Link>

          <Link to="/favorites">
            <motion.div whileTap={{ scale: 0.9 }} className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <Heart size={22} className={favorites.length > 0 ? "text-emerald-500 fill-emerald-500" : ""} />
              {favorites.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 flex items-center justify-center bg-amber-500 text-slate-950 text-[9px] font-black rounded-full shadow-lg">
                  {favorites.length}
                </span>
              )}
            </motion.div>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;