import Link from "next/link";
import { eggRolls } from "@/data/menuData";

export default function Home() {
  const featuredRolls = eggRolls.filter(roll => roll.popular);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to VietRoll
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100">
              Authentic Vietnamese Egg Rolls Made Fresh Daily
            </p>
            <p className="text-lg mb-10 text-orange-100 max-w-2xl mx-auto">
              Experience the perfect blend of crispy texture and savory flavors in every bite. 
              Our traditional recipes have been passed down through generations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/menu" 
                className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors"
              >
                View Our Menu
              </Link>
              <Link 
                href="/contact" 
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors"
              >
                Visit Us Today
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Egg Rolls */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Customer Favorites
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Try our most popular egg rolls, loved by customers for their authentic taste and perfect crispiness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRolls.map((roll) => (
              <div key={roll.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gradient-to-br from-orange-200 to-orange-300 flex items-center justify-center">
                  <div className="text-6xl">🥟</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{roll.name}</h3>
                    <span className="text-lg font-bold text-orange-600">${roll.price.toFixed(2)}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{roll.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {roll.ingredients.slice(0, 3).map((ingredient, index) => (
                      <span key={index} className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                        {ingredient}
                      </span>
                    ))}
                    {roll.ingredients.length > 3 && (
                      <span className="text-gray-500 text-xs">+{roll.ingredients.length - 3} more</span>
                    )}
                  </div>
                  {roll.spicy && (
                    <span className="inline-flex items-center text-red-600 text-sm">
                      🌶️ Spicy
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/menu" 
              className="bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
            >
              See Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                VietRoll was founded with a simple mission: to bring authentic Vietnamese flavors to your table. 
                Our family recipes have been perfected over generations, ensuring every egg roll delivers 
                the perfect balance of taste and texture.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We use only the freshest ingredients and traditional cooking methods to create egg rolls 
                that transport you straight to the streets of Vietnam.
              </p>
              <Link 
                href="/about" 
                className="text-orange-600 font-semibold hover:text-orange-700 transition-colors"
              >
                Learn More About Us →
              </Link>
            </div>
            <div className="bg-gradient-to-br from-green-200 to-green-300 rounded-lg h-96 flex items-center justify-center">
              <div className="text-8xl">🏪</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
