import { useState } from 'react'
import { Calendar, Play, Clock, TrendingUp, Search, Filter, Download } from 'lucide-react'

export function DiaryPage() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [filterTopic, setFilterTopic] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Mock data for demonstration
  const videos = [
    {
      id: 1,
      date: '2025-01-10',
      title: 'Morning Scout Report',
      duration: '15:23',
      tweetCount: 142,
      topics: ['Technology', 'AI', 'Startups'],
      thumbnail: null,
      watched: true,
    },
    {
      id: 2,
      date: '2025-01-09',
      title: 'Evening Scout Digest',
      duration: '12:45',
      tweetCount: 98,
      topics: ['Business', 'Marketing'],
      thumbnail: null,
      watched: true,
    },
    {
      id: 3,
      date: '2025-01-08',
      title: 'Daily Scout Update',
      duration: '18:10',
      tweetCount: 176,
      topics: ['Technology', 'Design', 'Product'],
      thumbnail: null,
      watched: false,
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-charcoal">Scout Diary</h1>
          <p className="text-gray-600 mt-1">Browse and replay your Scout video history</p>
        </div>
        
        {/* Stats Summary */}
        <div className="flex gap-4">
          <div className="bg-white rounded-lg px-4 py-2 border border-gray-200">
            <p className="text-2xl font-bold text-denim">47</p>
            <p className="text-xs text-gray-600">Total Videos</p>
          </div>
          <div className="bg-white rounded-lg px-4 py-2 border border-gray-200">
            <p className="text-2xl font-bold text-denim">12.5h</p>
            <p className="text-xs text-gray-600">Total Watch Time</p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search videos by topic or content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-denim focus:border-transparent"
              />
            </div>
          </div>

          {/* Topic Filter */}
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-ivory rounded-lg flex items-center gap-2 hover:bg-cream transition-colors">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
            <button className="px-4 py-2 bg-ivory rounded-lg flex items-center gap-2 hover:bg-cream transition-colors">
              <Calendar className="w-4 h-4" />
              <span>Date Range</span>
            </button>
          </div>
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <div
            key={video.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
          >
            {/* Thumbnail */}
            <div className="aspect-video bg-gradient-to-br from-denim to-aqua relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                  <Play className="w-8 h-8 text-white" />
                </div>
              </div>
              {video.watched && (
                <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                  Watched
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4 space-y-3">
              <div>
                <h3 className="font-semibold text-charcoal">{video.title}</h3>
                <p className="text-sm text-gray-600">{video.date}</p>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{video.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>{video.tweetCount} tweets</span>
                </div>
              </div>

              {/* Topics */}
              <div className="flex flex-wrap gap-2">
                {video.topics.map((topic) => (
                  <span
                    key={topic}
                    className="text-xs px-2 py-1 bg-aqua-light text-charcoal rounded-full"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2 border-t border-gray-100">
                <button className="flex-1 py-2 bg-denim text-white rounded-md hover:bg-denim-dark transition-colors text-sm font-medium">
                  Play Video
                </button>
                <button className="p-2 bg-ivory rounded-md hover:bg-cream transition-colors">
                  <Download className="w-4 h-4 text-charcoal" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="px-6 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-600 font-medium">
          Load More Videos
        </button>
      </div>
    </div>
  )
}