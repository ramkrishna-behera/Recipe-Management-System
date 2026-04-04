const Home = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-4xl font-bold mb-4">
                Welcome to Recipe Hub 🍽️
            </h1>

            <p className="text-gray-600 max-w-xl mb-6">
                Discover personalized recipes based on your taste, dietary
                preferences, and ingredients you have at home. Save time, eat
                better, and explore new dishes every day.
            </p>

            <div className="flex gap-4">
                <a
                    href="/recipes"
                    className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
                >
                    Explore Recipes
                </a>

                <a
                    href="/about"
                    className="border px-6 py-2 rounded hover:bg-gray-100"
                >
                    Learn More
                </a>
            </div>

            {/* Features */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
                <div className="border p-4 rounded shadow-sm">
                    <h3 className="font-semibold mb-2">🔍 Smart Search</h3>
                    <p className="text-sm text-gray-600">
                        Find recipes instantly with advanced filters and keyword
                        search.
                    </p>
                </div>

                <div className="border p-4 rounded shadow-sm">
                    <h3 className="font-semibold mb-2">🥗 Personalized</h3>
                    <p className="text-sm text-gray-600">
                        Get recommendations tailored to your dietary
                        preferences.
                    </p>
                </div>

                <div className="border p-4 rounded shadow-sm">
                    <h3 className="font-semibold mb-2">📝 Reviews</h3>
                    <p className="text-sm text-gray-600">
                        Read and write reviews to share your cooking experience.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Home;
