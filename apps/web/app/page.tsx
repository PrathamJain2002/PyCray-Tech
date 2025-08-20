'use client';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Event Manager
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Welcome to your event management application
          </p>
          <div className="flex justify-center">
            <a
              href="/events"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              Go to Events Page
            </a>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">What you can do:</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2">📝</div>
              <h3 className="font-semibold text-gray-900 mb-2">Add Events</h3>
              <p className="text-gray-600">Create new events with names and dates</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">📋</div>
              <h3 className="font-semibold text-gray-900 mb-2">View Events</h3>
              <p className="text-gray-600">See all your events in a clean list</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🗑️</div>
              <h3 className="font-semibold text-gray-900 mb-2">Delete Events</h3>
              <p className="text-gray-600">Remove events you no longer need</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
