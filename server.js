const express = require('express');
const cors = require('cors');
const axios = require('axios');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Meta AI API configuration
const META_AI_API_URL = process.env.META_AI_API_URL || 'https://api.meta.ai/v1/video/generate';
const META_AI_API_KEY = process.env.META_AI_API_KEY || '';

/**
 * Generate video using Meta AI API
 * This is a mock implementation - you'll need to replace with actual Meta AI endpoint
 */
app.post('/api/generate-video', async (req, res) => {
    try {
        const { prompt, duration, resolution, style } = req.body;

        // Validate input
        if (!prompt || prompt.trim() === '') {
            return res.status(400).json({ 
                error: 'Prompt is required' 
            });
        }

        console.log('Generating video with params:', { prompt, duration, resolution, style });

        // Check if API key is configured
        if (!META_AI_API_KEY) {
            console.warn('META_AI_API_KEY not configured. Using mock response.');
            return res.json(generateMockResponse(prompt, duration, resolution, style));
        }

        // Call Meta AI API
        try {
            const response = await axios.post(
                META_AI_API_URL,
                {
                    prompt: prompt,
                    duration: duration || 5,
                    resolution: resolution || '1080p',
                    style: style || 'realistic',
                    format: 'mp4'
                },
                {
                    headers: {
                        'Authorization': `Bearer ${META_AI_API_KEY}`,
                        'Content-Type': 'application/json'
                    },
                    timeout: 60000 // 60 second timeout
                }
            );

            // Return the API response
            res.json({
                success: true,
                video_url: response.data.video_url || response.data.url,
                thumbnail_url: response.data.thumbnail_url || response.data.thumbnail,
                generation_id: response.data.id || response.data.generation_id,
                status: response.data.status || 'completed',
                prompt: prompt,
                duration: duration,
                resolution: resolution,
                style: style
            });

        } catch (apiError) {
            console.error('Meta AI API Error:', apiError.response?.data || apiError.message);
            
            // If API call fails, return mock response for demo purposes
            if (apiError.response?.status === 401) {
                return res.status(401).json({ 
                    error: 'Invalid API key. Please check your META_AI_API_KEY.' 
                });
            }
            
            // Return mock response for other errors
            return res.json(generateMockResponse(prompt, duration, resolution, style));
        }

    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({ 
            error: 'An error occurred while processing your request',
            details: error.message 
        });
    }
});

/**
 * Generate mock response for demo purposes
 */
function generateMockResponse(prompt, duration, resolution, style) {
    const generationId = `gen_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    return {
        success: true,
        message: 'Video generation started (Demo Mode)',
        generation_id: generationId,
        status: 'processing',
        prompt: prompt,
        duration: duration || 5,
        resolution: resolution || '1080p',
        style: style || 'realistic',
        // For demo, we could return a sample video URL or thumbnail
        video_url: null,
        thumbnail_url: null,
        estimated_time: '2-3 minutes',
        demo_mode: true,
        note: 'This is a demo response. To use real Meta AI video generation, please configure META_AI_API_KEY in your .env file.'
    };
}

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok',
        timestamp: new Date().toISOString(),
        api_configured: !!META_AI_API_KEY
    });
});

/**
 * Get API status
 */
app.get('/api/status', (req, res) => {
    res.json({
        server: 'running',
        meta_ai_configured: !!META_AI_API_KEY,
        meta_ai_endpoint: META_AI_API_URL,
        demo_mode: !META_AI_API_KEY
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════╗
║  Meta AI Video Generator Server                      ║
╚═══════════════════════════════════════════════════════╝

🚀 Server running on: http://localhost:${PORT}
🎬 API endpoint: http://localhost:${PORT}/api/generate-video
📊 Health check: http://localhost:${PORT}/api/health

${!META_AI_API_KEY ? `
⚠️  META_AI_API_KEY not configured
    Running in DEMO MODE
    Create a .env file with META_AI_API_KEY to enable real API
` : '✅ Meta AI API configured'}

Press Ctrl+C to stop the server
`);
});

module.exports = app;
