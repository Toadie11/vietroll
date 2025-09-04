export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About VietRoll</h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              A family tradition of authentic Vietnamese flavors, served fresh daily
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                VietRoll began as a dream in the heart of Little Saigon, where our founder, Mrs. Nguyen, 
                brought her grandmother&apos;s cherished egg roll recipes from Vietnam to America in 1985. 
                What started as a small family kitchen has grown into a beloved local institution.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                For nearly four decades, we&apos;ve been committed to preserving the authentic taste of 
                Vietnamese cuisine while adapting to our community&apos;s diverse palate. Every egg roll 
                is still made by hand, using the same traditional techniques passed down through generations.
              </p>
              <p className="text-lg text-gray-600">
                Today, VietRoll continues to be family-owned and operated, with Mrs. Nguyen&apos;s children 
                and grandchildren carrying on the tradition of excellence in Vietnamese cooking.
              </p>
            </div>
            <div className="bg-gradient-to-br from-orange-200 to-orange-300 rounded-lg h-96 flex items-center justify-center">
              <div className="text-8xl">👵</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at VietRoll
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🌿</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Fresh Ingredients</h3>
              <p className="text-gray-600">
                We source the freshest vegetables, herbs, and proteins daily from local markets, 
                ensuring every bite is crisp and flavorful.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">👨‍🍳</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Traditional Methods</h3>
              <p className="text-gray-600">
                Our egg rolls are hand-wrapped and prepared using time-honored Vietnamese techniques, 
                preserving the authentic taste and texture.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">❤️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Family Love</h3>
              <p className="text-gray-600">
                Every dish is prepared with the same care and attention we&apos;d give to our own family, 
                because our customers are part of our extended family.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The passionate people behind VietRoll&apos;s delicious egg rolls
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-orange-200 to-orange-300 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">👵</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Mrs. Linh Nguyen</h3>
              <p className="text-orange-600 font-medium mb-3">Founder & Head Chef</p>
              <p className="text-gray-600 text-sm">
                The heart and soul of VietRoll, Mrs. Nguyen brings over 40 years of culinary expertise 
                and ensures every recipe meets her exacting standards.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-green-200 to-green-300 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">👨‍🍳</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">David Nguyen</h3>
              <p className="text-orange-600 font-medium mb-3">Kitchen Manager</p>
              <p className="text-gray-600 text-sm">
                Mrs. Nguyen&apos;s son, David oversees daily operations and maintains the quality standards 
                that have made VietRoll a local favorite.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-orange-200 to-orange-300 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">👩‍💼</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sarah Nguyen</h3>
              <p className="text-orange-600 font-medium mb-3">Customer Relations</p>
              <p className="text-gray-600 text-sm">
                The friendly face you&apos;ll often see at the front, Sarah ensures every customer 
                feels welcomed and leaves with a smile.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Experience Our Story</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Come taste the tradition and become part of the VietRoll family story
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/menu" 
              className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors"
            >
              View Our Menu
            </a>
            <a 
              href="/contact" 
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors"
            >
              Visit Us Today
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
