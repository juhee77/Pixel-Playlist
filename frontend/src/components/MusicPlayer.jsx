import React, { useState } from 'react';
import YouTube from 'react-youtube';

const MusicPlayer = () => {
    const [videoId, setVideoId] = useState('jfKfPfyJRdk'); // Default: Lofi Girl
    const [inputUrl, setInputUrl] = useState('');
    const [isPlaying, setIsPlaying] = useState(false);

    const opts = {
        height: '200',
        width: '300',
        playerVars: {
            autoplay: 0,
        },
    };

    const onReady = (event) => {
        // access to player in all event handlers via event.target
        event.target.pauseVideo();
    };

    const handleUrlChange = (e) => {
        setInputUrl(e.target.value);
    };

    const loadVideo = () => {
        // Extract video ID from URL (simple version)
        // Supports: https://www.youtube.com/watch?v=VIDEO_ID
        try {
            const url = new URL(inputUrl);
            const id = url.searchParams.get('v');
            if (id) {
                setVideoId(id);
                setIsPlaying(true);
            } else {
                alert('Invalid YouTube URL');
            }
        } catch (e) {
            alert('Invalid URL');
        }
    };

    return (
        <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '20px',
            background: '#333',
            padding: '10px',
            borderRadius: '10px',
            color: 'white',
            boxShadow: '0 0 10px rgba(0,0,0,0.5)'
        }}>
            <h3>🎵 Music Player</h3>
            <div style={{ marginBottom: '10px' }}>
                <input
                    type="text"
                    placeholder="Paste YouTube URL"
                    value={inputUrl}
                    onChange={handleUrlChange}
                    style={{ width: '200px', marginRight: '5px', color: 'black' }}
                />
                <button onClick={loadVideo} style={{ padding: '5px 10px', fontSize: '12px' }}>Play</button>
            </div>
            <YouTube videoId={videoId} opts={opts} onReady={onReady} />
        </div>
    );
};

export default MusicPlayer;
