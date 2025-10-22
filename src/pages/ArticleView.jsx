import React, { useEffect } from "react"
import {Link } from 'react-router-dom'
import { Menu } from "lucide-react"
import mainArticle from "../assets/images/main-article.png"
import backgroundImage from "../assets/images/Kuma_Article_Look_and_Feel_leraef.png"
import article1 from "../assets/images/article-1.png"
import article2 from "../assets/images/article-2.png"
import Footer from "../components/Footer"
import userImage from '../assets/images/Noxy_Image.png'

const ArticleView = () => {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      className="flex flex-col bg-[#f6f6f4] text-gray-800 min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
    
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

      <div className="flex flex-col-reverse md:flex-row flex-grow m-8">
        <aside className="md:w-1/4 w-full bg-[#ffff]/70 p-6 rounded-xl md:rounded-none md:rounded-xl text-center flex flex-col items-center">
            <h3 className="text-[#a59f0e] text-lg font-semibold mb-3 mt-9">
                Related Articles
            </h3>
            <div className="space-y-4 w-[80%] flex flex-col items-center">
                <div className="bg-[#717b61] rounded-[2rem] shadow p-3 w-full">
                <img
                    src={article1}
                    alt="related-1"
                    className="rounded-[2rem] mb-2 w-full object-cover"
                />
                <p className="text-sm font-medium text-white text-center">
                    THC-Infused Beverage Drinkers Are Consuming Less Alcohol
                </p>
                </div>
            </div>

            <h3 className="text-[#a59f0e] text-lg font-semibold mt-6 mb-3">
                Related Products
            </h3>
            <div className="space-y-2 w-[80%] flex flex-col items-center">
                <div className="bg-[#717b61] rounded-[2rem] shadow p-3 w-full">
                <img
                    src={article2}
                    alt="product-1"
                    className="rounded-[2rem] mb-2 w-full object-cover"
                />
                <p className="text-sm font-medium text-white text-center">
                    Become a Member
                </p>
                <p className="text-sm font-medium text-white text-center">
                    Kuma Private Cannabis Club
                </p>
                </div>
            </div>
        </aside>


        <main className="flex-1 p-8 bg-white/70 rounded-3xl ml-4">
          <article className="max-w-3xl mx-auto">
            <header className="mb-6">
              <h1 className="text-3xl md:text-4xl font-bold text-[#413b3b]">
                The Science Behind Ego Death
              </h1>
              <p className="text-lg text-[#a59f0e] font-medium">
                Can Cannabis Be a Tool for Self-Growth?
              </p>
              <div className="mt-2 text-sm text-[#413b3b]">
                <span className="font-medium">Noxolo Mhlongo</span>
                <p className="italic">10 October 2025</p>
              </div>
            </header>

            <img
              src={mainArticle}
              alt="article"
              className="h-80 w-full object-cover mb-6"
            />

            <section className="space-y-6 leading-relaxed text-gray-700">
              <p>
              A couple of years ago, after a ‘heated debate’ with my partner, something dawned on me. 
I turned to him and said, “Have you noticed that we resolve conflicts better after a joint?” 
He smiled and nodded. I started asking myself, 'Why is that?' I could’ve just googled it, but I chose to speak to a close friend who happens to be the co-founder of a learning institution that focuses primarily on cannabis education. After a hearty chuckle, he enthusiastically said, “Well, that’s because your ego is suppressed when you’re in a psychoactive state.” He then went on to say, “Wait until you experience an ego death.”
              </p>
              <p>
              An 'ego death' is a term that originated from the work of psychologist and author P.G. Stanwood. He used this term to describe a psychological state of a person where their sense of self-identity completely dissolves. The term was made popular by Timothy Leary, a Harvard psychologist who wrote about and advocated for psychedelics in the 60s. I started learning and reading about the Ego in grade eleven after being introduced to Eckhart Tolle on The Oprah Show. He had just launched his new book, A New Earth, and if you are a fan of Oprah, you’ll remember that A New Earth was selected that year for Oprah’s Book Club.
              </p>
              <p>
              He described the ego as the mind-made self, a false identity constructed from thoughts, emotions, and personal
history that keeps us from living in the present moment. He explained that it is a collection of mental and
emotional patterns, such as a need to be right or a constant stream of inner monologue, that creates a sense of
separation and leads to suffering. 

We live with this mind-made self every day, and it causes a lot of unnecessary havoc in our lives, especially where
our friendships, family relationships, and romantic relationships are concerned
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-semibold mb-4 text-[#000]">comments ()</h2>

              <div className="space-y-3 mb-6 max-h-60 overflow-hidden relative">
                <div className="animate-scroll-up space-y-3">
                  {[
                    {
                      name: "Thabo M.",
                      text: "Fascinating read! I never thought about cannabis this way.",
                      img: userImage,
                    },
                    {
                      name: "Lerato P.",
                      text: "Very insightful. The connection between ego and consciousness is deep.",
                      img: userImage,
                    },
                    {
                      name: "Sam K.",
                      text: "Would love to read more on this topic. Keep sharing!",
                      img: userImage,
                    },
                  ].map((comment, index) => (
                    <div
                      key={index}
                      className="flex gap-3 p-4 rounded-xl"
                    >
                      <img
                        src={comment.img}
                        alt={comment.name}
                        className="w-10 h-10 rounded-full bg-white"
                      />
                      <div className="bg-white rounded-xl">
                        <p className="font-medium text-gray-800 ml-4 mt-2">{comment.name}</p>
                        <p className="text-sm text-gray-600 ml-4 mr-4 mb-4">{comment.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <form className="bg-white p-4 rounded-xl shadow-md space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="Name"
                    className="border border-gray-300 rounded-lg p-2 flex-1"
                  />
                  <input
                    type="email"
                    placeholder="Email (optional)"
                    className="border border-gray-300 rounded-lg p-2 flex-1"
                  />
                </div>
                <textarea
                  placeholder="Write your comment..."
                  rows="4"
                  className="border border-gray-300 rounded-lg p-2 w-full"
                ></textarea>
                <button
                  type="submit"
                  className="border border-[#a59f0e] hover:bg-[#7b977f] text-[#a59f0e] px-4 py-2 rounded-lg"
                >
                  Post Comment
                </button>
              </form>
            </section>
          </article>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default ArticleView;
