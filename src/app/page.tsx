import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 bg-gray-800 shadow-md">
        <h1 className="text-2xl font-extrabold text-white">ShopEase</h1>
        <nav className="hidden md:flex space-x-6 font-medium">
          <Link href="/" className="hover:text-yellow-400">Home</Link>
          <Link href="/products" className="hover:text-yellow-400">Products</Link>
          <Link href="/about" className="hover:text-yellow-400">About</Link>
          <Link href="/contact" className="hover:text-yellow-400">Contact</Link>
        </nav>
        <button className="px-4 py-2 bg-yellow-500 text-black rounded-lg font-semibold hover:bg-yellow-400 transition">
          Cart (0)
        </button>
      </header>

      {/* Hero Section */}
      <section className="text-center px-8 py-20 bg-gradient-to-r from-yellow-500 to-orange-500 text-black rounded-b-[40px]">
        <h2 className="text-5xl font-extrabold mb-4">Mega Sale 50% OFF!</h2>
        <p className="text-lg max-w-2xl mx-auto">
          Shop the latest products with amazing discounts. Limited time only!
        </p>
        <button className="mt-6 px-6 py-3 bg-black text-yellow-400 font-bold rounded-lg hover:bg-gray-900 transition">
          Shop Now
        </button>
      </section>

      {/* Products Grid */}
      <section className="px-8 py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        
        {/* Product 1 */}
        <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">
          <img 
            src="head.jfif" 
            alt="Headphones" 
            className="w-full h-56 object-cover"
          />
          <div className="p-6 space-y-3">
            <h3 className="text-xl font-bold">Wireless Headphones</h3>
            <p className="text-yellow-400 text-lg font-semibold">$120</p>
            <button className="w-full px-4 py-2 bg-yellow-500 text-black rounded-lg font-semibold hover:bg-yellow-400 transition">
              Add to Cart
            </button>
          </div>
        </div>

        {/* Product 2 */}
        <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">
          <img 
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" 
            alt="Smartphone" 
            className="w-full h-56 object-cover"
          />
          <div className="p-6 space-y-3">
            <h3 className="text-xl font-bold">Smartphone Pro X</h3>
            <p className="text-yellow-400 text-lg font-semibold">$899</p>
            <button className="w-full px-4 py-2 bg-yellow-500 text-black rounded-lg font-semibold hover:bg-yellow-400 transition">
              Add to Cart
            </button>
          </div>
        </div>

        {/* Product 3 */}
        <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">
          <img 
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e" 
            alt="Smartwatch" 
            className="w-full h-56 object-cover"
          />
          <div className="p-6 space-y-3">
            <h3 className="text-xl font-bold">Smartwatch Series 6</h3>
            <p className="text-yellow-400 text-lg font-semibold">$299</p>
            <button className="w-full px-4 py-2 bg-yellow-500 text-black rounded-lg font-semibold hover:bg-yellow-400 transition">
              Add to Cart
            </button>
          </div>
        </div>

      </section>
    </div>
  );
}
