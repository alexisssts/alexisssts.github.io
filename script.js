// Configuration
const API_URL = 'http://localhost:3000/api/generate-video';

// DOM Elements
const videoForm = document.getElementById('videoForm');
const generateBtn = document.getElementById('generateBtn');
const btnText = generateBtn.querySelector('.btn-text');
const btnLoading = generateBtn.querySelector('.btn-loading');
const resultSection = document.getElementById('resultSection');
const videoContainer = document.getElementById('videoContainer');
const videoInfo = document.getElementById('videoInfo');
const downloadBtn = document.getElementById('downloadBtn');
const errorMessage = document.getElementById('errorMessage');

// Event Listeners
videoForm.addEventListener('submit', handleSubmit);
downloadBtn.addEventListener('click', handleDownload);

let currentVideoUrl = null;

async function handleSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        prompt: document.getElementById('prompt').value,
        duration: parseInt(document.getElementById('duration').value),
        resolution: document.getElementById('resolution').value,
        style: document.getElementById('style').value
    };

    // Validate
    if (!formData.prompt.trim()) {
        showError('Please enter a video description');
        return;
    }

    // Show loading state
    setLoadingState(true);
    hideError();
    hideResult();

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to generate video');
        }

        // Display result
        displayVideo(data, formData);
        
    } catch (error) {
        console.error('Error:', error);
        showError(error.message || 'An error occurred while generating the video. Please try again.');
    } finally {
        setLoadingState(false);
    }
}

function displayVideo(data, formData) {
    // Clear previous content
    videoContainer.innerHTML = '';
    videoInfo.innerHTML = '';

    // Display video
    if (data.video_url) {
        currentVideoUrl = data.video_url;
        
        const video = document.createElement('video');
        video.src = data.video_url;
        video.controls = true;
        video.autoplay = false;
        video.style.width = '100%';
        videoContainer.appendChild(video);
        
        downloadBtn.style.display = 'block';
    } else if (data.thumbnail_url) {
        // If only thumbnail is available
        const img = document.createElement('img');
        img.src = data.thumbnail_url;
        img.alt = 'Video thumbnail';
        videoContainer.appendChild(img);
    } else {
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.style.textAlign = 'center';
        successMsg.innerHTML = `
            <div style="font-size: 3em; margin-bottom: 10px;">✅</div>
            <h3>Video generation started!</h3>
            <p style="color: var(--text-secondary); margin-top: 10px;">Your video is being generated. This may take a few minutes.</p>
        `;
        videoContainer.appendChild(successMsg);
    }

    // Display video info
    videoInfo.innerHTML = `
        <p><strong>Prompt:</strong> ${formData.prompt}</p>
        <p><strong>Duration:</strong> ${formData.duration} seconds</p>
        <p><strong>Resolution:</strong> ${formData.resolution}</p>
        <p><strong>Style:</strong> ${formData.style}</p>
        ${data.generation_id ? `<p><strong>Generation ID:</strong> ${data.generation_id}</p>` : ''}
        ${data.status ? `<p><strong>Status:</strong> ${data.status}</p>` : ''}
    `;

    // Show result section
    resultSection.style.display = 'block';
    
    // Scroll to result
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function handleDownload() {
    if (currentVideoUrl) {
        const a = document.createElement('a');
        a.href = currentVideoUrl;
        a.download = `meta-ai-video-${Date.now()}.mp4`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }
}

function setLoadingState(isLoading) {
    if (isLoading) {
        generateBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'flex';
    } else {
        generateBtn.disabled = false;
        btnText.style.display = 'block';
        btnLoading.style.display = 'none';
    }
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function hideError() {
    errorMessage.style.display = 'none';
}

function hideResult() {
    resultSection.style.display = 'none';
}

// Add example prompts functionality
const examplePrompts = [
    "A serene sunset over a calm ocean with gentle waves",
    "A bustling city street at night with neon lights reflecting on wet pavement",
    "A majestic eagle soaring through mountain peaks at golden hour",
    "An underwater scene with colorful coral reefs and tropical fish",
    "A time-lapse of flowers blooming in a spring garden"
];

// Add a button to insert example prompts (optional feature)
function addExamplePromptsButton() {
    const promptTextarea = document.getElementById('prompt');
    const formGroup = promptTextarea.parentElement;
    
    const exampleBtn = document.createElement('button');
    exampleBtn.type = 'button';
    exampleBtn.textContent = '💡 Try an example';
    exampleBtn.className = 'btn-example';
    exampleBtn.style.cssText = `
        margin-top: 8px;
        padding: 8px 16px;
        background: var(--surface-light);
        color: var(--text-secondary);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.9em;
        transition: all 0.3s ease;
    `;
    
    exampleBtn.addEventListener('click', () => {
        const randomPrompt = examplePrompts[Math.floor(Math.random() * examplePrompts.length)];
        promptTextarea.value = randomPrompt;
    });
    
    exampleBtn.addEventListener('mouseenter', () => {
        exampleBtn.style.background = 'var(--primary-color)';
        exampleBtn.style.color = 'white';
    });
    
    exampleBtn.addEventListener('mouseleave', () => {
        exampleBtn.style.background = 'var(--surface-light)';
        exampleBtn.style.color = 'var(--text-secondary)';
    });
    
    formGroup.appendChild(exampleBtn);
}

// Initialize example prompts button on page load
document.addEventListener('DOMContentLoaded', addExamplePromptsButton);
