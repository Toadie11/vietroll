export default function Footer() {
  return (
    <footer className="bg-green-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Restaurant Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">VietRoll</h3>
            <p className="text-green-200 mb-2">Authentic Vietnamese Egg Rolls</p>
            <p className="text-green-200">Fresh • Crispy • Delicious</p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="text-green-200 space-y-2">
              <p>📍 123 Pho Street, Little Saigon</p>
              <p>📞 (555) 123-ROLL</p>
              <p>✉️ hello@vietroll.com</p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Hours</h3>
            <div className="text-green-200 space-y-1">
              <p>Monday - Thursday: 11am - 9pm</p>
              <p>Friday - Saturday: 11am - 10pm</p>
              <p>Sunday: 12pm - 8pm</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-green-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-green-200">© 2024 VietRoll. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-green-200 hover:text-white transition-colors">
                Facebook
              </a>
              <a href="#" className="text-green-200 hover:text-white transition-colors">
                Instagram
              </a>
              <a href="#" className="text-green-200 hover:text-white transition-colors">
                Yelp
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
