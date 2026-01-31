const Landing = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-3xl text-center">
        
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Study smarter, <br className="hidden md:block" />
          not longer.
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          An adaptive study guidance system that helps you decide
          <span className="font-medium text-gray-800"> what to study, when, and for how long </span>
          — based on your confidence, deadlines, and real progress.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition">
            Get Started
          </button>

          <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition">
            View Demo Plan
          </button>
        </div>

        <div className="mt-12 text-sm text-gray-500">
          No content. No overload. Just clear daily study decisions.
        </div>

      </div>
    </div>
  );
};

export default Landing;
