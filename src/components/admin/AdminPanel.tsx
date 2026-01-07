import { useState } from 'react';
import VideoUpload from './VideoUpload';
import BookingsList from './BookingsList';
import { Video, MessageSquare, Home } from 'lucide-react';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<'bookings' | 'videos'>('bookings');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-bold text-gray-900">Admin Panel</h1>
              <nav className="flex space-x-4">
                <button
                  onClick={() => setActiveTab('bookings')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'bookings'
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <MessageSquare size={18} />
                  Bokningar
                </button>
                <button
                  onClick={() => setActiveTab('videos')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'videos'
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Video size={18} />
                  Videor
                </button>
              </nav>
            </div>
            <a
              href="#"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Home size={18} />
              Tillbaka till hemsidan
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {activeTab === 'bookings' ? <BookingsList /> : <VideoUpload />}
      </div>
    </div>
  );
}
