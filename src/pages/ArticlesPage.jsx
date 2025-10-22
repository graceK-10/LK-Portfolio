// import React, { useState, useEffect } from "react";
// import backgroundImage from '../assets/images/BG3.png'
// import {Link } from 'react-router-dom'
// import { Menu } from "lucide-react"
// import Footer from "../components/Footer";
// import article1 from '../assets/images/article-1.png'
// import article2 from '../assets/images/article-2.png'
// import article3 from '../assets/images/article-3.png'
// import article4 from '../assets/images/article-4.png'
// import article5 from '../assets/images/article-5.png'

// const articles = [
//   {
//     id: 1,
//     title: "Building a Beauty Brand from a Goat Farm",
//     category: "People are talking about",
//     image: article1,
//     excerpt:
//       "Meet the inspiring Limpopo farmer creating natural beauty products from her farm — redefining wellness from the ground up.",
//   },
//   {
//     id: 2,
//     title: "The Truth About Energy Drinks in South Africa",
//     category: "Contributors",
//     image: article2,
//     excerpt:
//       "Energy drinks are booming, but at what cost? We unpack the rising trends and health concerns behind this fast-paced industry.",
//   },
//   {
//     id: 3,
//     title: "The Mind Behind Modern Cannabis Use",
//     category: "General Article",
//     image: article3,
//     excerpt:
//       "How cannabis interacts with our consciousness — exploring the science, stigma, and stories shaping its evolution.",
//   },
//   {
//     id: 4,
//     title: "Entrepreneurship & Wellness: Finding Balance",
//     category: "Altered State",
//     image: article4,
//     excerpt:
//       "South African entrepreneurs are redefining balance — weaving wellness into their business journey and success stories.",
//   },
//   {
//     id: 5,
//     title: "Holistic Skincare Trends for 2025",
//     category: "People are talking about",
//     image: article5,
//     excerpt:
//       "From natural ingredients to eco-conscious packaging, we explore the future of skincare and conscious beauty choices.",
//   },
// ];

// const ArticlesPage = () => {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const categories = ["All", "People are talking about", "Altered State", "General Article", "Contributors"];

//   const filteredArticles =
//     selectedCategory === "All"
//       ? articles
//       : articles.filter((a) => a.category === selectedCategory);

//   return (
//     <section className="relative min-h-screen w-full flex flex-col items-center justify-center bg-cover bg-center">
//       <div className="absolute inset-0">
//         <img
//           src={backgroundImage}
//           className="w-full h-full object-cover"
//         />
//       </div>
      
//       <div className="absolute inset-0 bg-white/20" />
//       <nav className="py-4 px-6 flex justify-between items-center relative">
//         <div className="group">
//           <button className="text-[#fff] hover:text-[#7b977f]">
//             <Menu className="w-7 h-7" />
//           </button>

//           <ul className="hidden group-hover:block bg-white rounded-lg shadow-lg mt-2 right-0 w-48 z-50">
//             <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer"><Link to='/'>Home</Link></li>
//             <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">Shop</li>
//             <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">Cannabiz Africa</li>
//             <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">Sign Up</li>
//           </ul>
//         </div>
//       </nav>

//       <div className="relative z-10 max-w-6xl w-full mx-auto py-16 px-6">
//         <div className="text-center mb-10">
//           <h1 className="text-5xl font-serif text-[#fff] mb-2">
//             Articles & Features
//           </h1>
//           <p className="text-[#e6e55c]">
//             Explore our latest insights into wellness, science, and lifestyle.
//           </p>
//         </div>

//         <div className="flex flex-wrap justify-center gap-4 mb-12">
//           {categories.map((cat) => (
//             <button
//               key={cat}
//               onClick={() => setSelectedCategory(cat)}
//               className={`px-6 py-2 rounded-full border text-sm font-medium transition-all duration-300 
//                 ${
//                   selectedCategory === cat
//                     ? "bg-[#ada756] text-white border-[#ada756] shadow-md"
//                     : "bg-white/70 text-gray-700 border-gray-300 hover:bg-[#ada756]/80 hover:text-white"
//                 }`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>

//         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//           {filteredArticles.map((article) => (
//             <div
//               key={article.id}
//               className="bg-white/70 backdrop-blur-md shadow-md rounded-xl overflow-hidden flex flex-col hover:shadow-lg transition"
//             >
//               <img
//                 src={article.image}
//                 alt={article.title}
//                 className="w-full h-56 object-cover"
//               />

//               <div className="p-6 flex flex-col flex-grow">
//                 <p className="text-sm text-[#ada756] font-medium uppercase tracking-widest mb-2">
//                   {article.category}
//                 </p>
//                 <h2 className="text-xl font-semibold text-gray-800 mb-3">
//                   {article.title}
//                 </h2>
//                 <p className="text-gray-600 flex-grow">{article.excerpt}</p>

//                 <div className="mt-6">
//                   <a
//                     href={`/article/${article.id}`}
//                     className="border border-gray-800 px-6 py-2 rounded-full text-sm hover:bg-gray-800 hover:text-white transition"
//                   >
//                     Read More
//                   </a>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//       <div className="relative w-full">
//        <Footer/>
//       </div>
      
//     </section>
//   );
// };

// export default ArticlesPage;



import React, { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import backgroundImage from '../assets/images/BG3.png'
import article1 from '../assets/images/article-1.png'
import article2 from '../assets/images/article-2.png'
import article3 from '../assets/images/article-3.png'
import article4 from '../assets/images/article-4.png'
import article5 from '../assets/images/article-5.png'

// 📰 Sample article data
const articlesData = [
  {
    id: 1,
    title: "The Future of Wellness",
    image: article1,
    category: "People are talking about",
    description: "Exploring innovative approaches to holistic wellness.",
    author: "Brett",
    contributor: true,
  },
  {
    id: 2,
    title: "Sustainability in Africa",
    image: article2,
    category: "Altered State",
    description: "How African entrepreneurs are redefining green living.",
    author: "Johan",
    contributor: true,
  },
  {
    id: 3,
    title: "Empowering Women Through Nature",
    image: article3,
    category: "General Article",
    description: "A story of strength, healing, and community.",
    author: "Noxy",
    contributor: true,
  },
  {
    id: 4,
    title: "Holistic Healing for the Soul",
    image: article4,
    category: "Contributors",
    description: "The connection between self-care and balance.",
    author: "Mirishin",
    contributor: true,
  },
  {
    id: 5,
    title: "Mind Over Matter",
    image: article5,
    category: "Altered State",
    description: "The power of mindset in transforming health.",
    author: "Brett",
    contributor: true,
  },
  {
    id: 6,
    title: "New Herbal Breakthrough",
    image: article1,
    category: "People are talking about",
    description: "How natural remedies are taking over modern medicine.",
    author: "Editorial Team",
    contributor: false,
  },
];

const ArticlesPage = () => {
    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedContributor, setSelectedContributor] = useState(null);

  const mainFilters = [
    "All",
    "People are talking about",
    "Altered State",
    "General Article",
    "Contributors",
  ];

  const contributors = ["Brett", "Johan", "Noxy", "Mirishin"];

  let filteredArticles = articlesData;

  if (selectedFilter !== "All") {
    if (selectedFilter === "Contributors") {
      filteredArticles = articlesData.filter((a) => a.contributor);
      if (selectedContributor) {
        filteredArticles = filteredArticles.filter(
          (a) => a.author === selectedContributor
        );
      }
    } else {
      filteredArticles = articlesData.filter(
        (a) => a.category === selectedFilter
      );
    }
  }

  return (
    <section className="relative min-h-screen w-full  bg-cover bg-center">
    <div className="absolute inset-0">
        <img
          src={backgroundImage}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-white/20" />

      <nav className="py-4 px-6 flex justify-between items-center relative">
        <div className="group">
          <button className="text-[#fff] hover:text-[#7b977f]">
            <Menu className="w-7 h-7" />
          </button>

          <ul className="hidden group-hover:block bg-white rounded-lg shadow-lg mt-2 right-0 w-48 z-50">
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer"><Link to='/'>Home</Link></li>
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">Shop</li>
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">Cannabiz Africa</li>
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">Sign Up</li>
          </ul>
        </div>
      </nav>

      <div className="relative text-center mb-10">
           <h1 className="text-5xl font-serif text-[#fff] mb-2">
             Articles & Features
           </h1>
           <p className="text-[#e6e55c]">
             Explore our latest insights into wellness, science, and lifestyle.
           </p>
         </div>

      <div className="relative flex justify-center gap-3 mt-8 flex-wrap">
        {mainFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => {
              setSelectedFilter(filter);
              setSelectedContributor(null);
            }}
            className={`px-5 py-2 rounded-full border transition-all ${
              selectedFilter === filter
                ? "bg-[#7b977f] text-white border-[#7b977f]"
                : "bg-white/80 text-gray-700 border-gray-300 hover:bg-[#e6efe8]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {selectedFilter === "Contributors" && (
        <div className="relative flex justify-center gap-3 mt-5 flex-wrap">
          {contributors.map((name) => (
            <button
              key={name}
              onClick={() =>
                setSelectedContributor(
                  selectedContributor === name ? null : name
                )
              }
              className={`px-4 py-2 rounded-full border transition-all ${
                selectedContributor === name
                  ? "bg-[#7b977f] text-white border-[#7b977f]"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-[#e6efe8]"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      <div className="relative grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 p-8 max-w-6xl mx-auto">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <div
              key={article.id}
              className="bg-white/80 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all"
            >
              <img
                src={article.image}
                alt={article.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-5 flex flex-col justify-between">
                <div>
                <p className="text-sm text-[#ada756] font-medium uppercase tracking-widest mb-2">
                   {article.category}
                 </p>
                  <h2 className="text-xl font-semibold text-[#2d3e35]">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#ada756] mt-1">
                    {article.contributor ? `By ${article.author}` : "Editorial"}
                  </p>
                  <p className="mt-3 text-gray-600">{article.description}</p>
                </div>
                <div className="mt-6">
                <Link
                  to={`/article-viewed`}
                  className="border border-gray-800 px-6 py-2 rounded-full text-sm hover:bg-gray-800 hover:text-white transition"
                >
                  Read More
                </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full mt-10">
            No articles found.
          </p>
        )}
      </div>

      <div className="relative w-full">
        <Footer/>
      </div>
    </section>
  );
};

export default ArticlesPage;
