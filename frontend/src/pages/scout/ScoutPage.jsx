import { useState } from 'react'
import { Play, Loader2, Calendar, TrendingUp, Clock, Sparkles } from 'lucide-react'
import { VideoPlayer } from '@/components/video/VideoPlayer'
import { useVideoGeneration } from '@/hooks/useVideoGeneration'

export function ScoutPage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [currentVideo, setCurrentVideo] = useState(null)
  const { generateVideo, loading, error } = useVideoGeneration()

  const handleGenerateVideo = async () => {
    setIsGenerating(true)
    try {
      const video = await generateVideo()
      setCurrentVideo(video)
    } catch (err) {
      console.error('Failed to generate video:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-charcoal mb-4">
          Your Daily Scout Report
        </h1>
        <p className="text-lg text-gray-600">
          Scout has analyzed your Twitter feed and is ready to deliver today's curated content
        </p>
      </div>

      {/* Video Generation Section */}
      {!currentVideo ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="text-center space-y-6">
            {/* Scout Avatar Placeholder */}
            <div className="w-32 h-32 bg-gradient-to-br from-denim to-aqua rounded-full mx-auto flex items-center justify-center">
              <Sparkles className="w-16 h-16 text-white" />
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-charcoal">
                Ready to Scout?
              </h2>
              <p className="text-gray-600 max-w-md mx-auto">
                Generate your personalized video report with the latest tweets from your feed, 
                curated and narrated by Scout.
              </p>
            </div>

            {/* Stats Preview */}
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
              <div className="bg-ivory rounded-lg p-4">
                <TrendingUp className="w-6 h-6 text-denim mx-auto mb-2" />
                <p className="text-sm font-medium text-charcoal">247 Tweets</p>
                <p className="text-xs text-gray-600">Analyzed</p>
              </div>
              <div className="bg-ivory rounded-lg p-4">
                <Clock className="w-6 h-6 text-denim mx-auto mb-2" />
                <p className="text-sm font-medium text-charcoal">15 min</p>
                <p className="text-xs text-gray-600">Video Length</p>
              </div>
              <div className="bg-ivory rounded-lg p-4">
                <Calendar className="w-6 h-6 text-denim mx-auto mb-2" />
                <p className="text-sm font-medium text-charcoal">Today</p>
                <p className="text-xs text-gray-600">Fresh Content</p>
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerateVideo}
              disabled={isGenerating}
              className="bg-denim hover:bg-denim-dark text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Generating Scout Video...</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  <span>Generate Today's Video</span>
                </>
              )}
            </button>

            {isGenerating && (
              <div className="space-y-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-denim h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                </div>
                <p className="text-sm text-gray-600">
                  Scout is curating your content... This usually takes 30-60 seconds
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <VideoPlayer video={currentVideo} />
      )}

      {/* Recent Videos Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-charcoal">Recent Scout Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 rounded-md mb-3"></div>
              <h3 className="font-medium text-charcoal mb-1">Scout Report - {new Date(Date.now() - i * 86400000).toLocaleDateString()}</h3>
              <p className="text-sm text-gray-600">15 min • 132 tweets analyzed</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}