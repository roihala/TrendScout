import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import axios from 'axios'
import config from '@/config'

export function useVideoGeneration() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const { user } = useAuth()

  const generateVideo = async (options = {}) => {
    setLoading(true)
    setError(null)

    try {
      // Get user's auth token
      const token = await user?.getIdToken()

      // Call the video generation API
      const response = await axios.post(
        `${config.apiBaseUrl}/scout/generate`,
        {
          userId: user?.uid,
          preferences: options.preferences || {},
          timeframe: options.timeframe || '24h',
          length: options.length || 15,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      )

      // Poll for video completion
      const videoId = response.data.videoId
      let video = null
      let attempts = 0
      const maxAttempts = 60 // 60 seconds timeout

      while (!video && attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 1000)) // Wait 1 second
        
        const statusResponse = await axios.get(
          `${config.apiBaseUrl}/scout/status/${videoId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        if (statusResponse.data.status === 'completed') {
          video = statusResponse.data.video
          break
        } else if (statusResponse.data.status === 'failed') {
          throw new Error('Video generation failed')
        }

        attempts++
      }

      if (!video) {
        throw new Error('Video generation timeout')
      }

      return video
    } catch (err) {
      console.error('Video generation error:', err)
      setError(err.message || 'Failed to generate video')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const getVideoHistory = async () => {
    try {
      const token = await user?.getIdToken()
      
      const response = await axios.get(
        `${config.apiBaseUrl}/scout/history`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      return response.data.videos
    } catch (err) {
      console.error('Failed to fetch video history:', err)
      throw err
    }
  }

  return {
    generateVideo,
    getVideoHistory,
    loading,
    error,
  }
}