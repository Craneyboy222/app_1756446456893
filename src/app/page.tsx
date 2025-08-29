export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Enterprise Application
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Neighborhood-focused social platform for local events and services
          </p>
          <div className="flex justify-center gap-4">
            <a href="/dashboard" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Get Started
            </a>
            <a href="/auth/signin" className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50">
              Sign In
            </a>
          </div>
        </div>
        
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          
        </div>
      </div>
    </main>
  );
}