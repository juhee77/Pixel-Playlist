import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import config from '../game/config';
import api from '../api';
import MusicPlayer from './MusicPlayer';
import Guestbook from './Guestbook';

const Room = () => {
    const gameRef = useRef(null);
    const [pixelImage, setPixelImage] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        // Fetch current user to know whose room it is (MVP: My Room)
        const fetchUser = async () => {
            try {
                const response = await api.get('/users/me');
                setCurrentUser(response.data);
            } catch (error) {
                console.error("Failed to fetch user", error);
            }
        };
        fetchUser();

        if (gameRef.current === null) {
            gameRef.current = new Phaser.Game(config);
        }

        return () => {
            if (gameRef.current) {
                gameRef.current.destroy(true);
                gameRef.current = null;
            }
        };
    }, []);

    const handleImageUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await api.post('/ai/pixelate', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
                responseType: 'blob', // Important for image response
            });

            const imageUrl = URL.createObjectURL(response.data);
            setPixelImage(imageUrl);

            // Add to Phaser scene
            const scene = gameRef.current.scene.getScene('MainScene');
            if (scene) {
                scene.addPixelArt(imageUrl);
            }

        } catch (error) {
            console.error('Error pixelating image:', error);
            alert('Failed to convert image.');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column' }}>
            <h1>My Pixel Room</h1>
            <div style={{ marginBottom: '10px' }}>
                <input type="file" accept="image/*" onChange={handleImageUpload} />
                <span>Upload an album cover to pixelate!</span>
            </div>

            <div style={{ marginBottom: '10px' }}>
                <h3>Decorate your room:</h3>
                <button onClick={() => gameRef.current.scene.getScene('MainScene').addFurniture('bed')}>Add Bed</button>
                <button onClick={() => gameRef.current.scene.getScene('MainScene').addFurniture('desk')}>Add Desk</button>
                <button onClick={() => gameRef.current.scene.getScene('MainScene').addFurniture('plant')}>Add Plant</button>
            </div>
            <div id="phaser-container" />

            {/* Pixel art is now in the game, no need for overlay */}

            <MusicPlayer />
            {currentUser && <Guestbook roomOwner={currentUser.username} />}

            <p>Use Arrow Keys to move</p>
        </div>
    );
};

export default Room;
