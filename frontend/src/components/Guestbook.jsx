import React, { useState, useEffect } from 'react';
import api from '../api';

const Guestbook = ({ roomOwner }) => {
    const [entries, setEntries] = useState([]);
    const [content, setContent] = useState('');
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (roomOwner && isOpen) {
            fetchEntries();
        }
    }, [roomOwner, isOpen]);

    const fetchEntries = async () => {
        try {
            const response = await api.get(`/guestbook/${roomOwner}`);
            setEntries(response.data);
        } catch (error) {
            console.error('Failed to fetch guestbook:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/guestbook', {
                content,
                room_owner_username: roomOwner
            });
            setContent('');
            fetchEntries(); // Refresh list
        } catch (error) {
            console.error('Failed to sign guestbook:', error);
            alert('Failed to sign guestbook');
        }
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    padding: '10px 20px',
                    background: '#646cff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                }}
            >
                📖 Guestbook
            </button>
        );
    }

    return (
        <div style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '300px',
            height: '400px',
            background: 'rgba(255, 255, 255, 0.9)',
            color: 'black',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 100
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h3 style={{ margin: 0 }}>📖 Guestbook</h3>
                <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', color: 'black', border: 'none', fontSize: '20px', cursor: 'pointer' }}>×</button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', marginBottom: '10px', border: '1px solid #ccc', padding: '5px', borderRadius: '5px' }}>
                {entries.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#888' }}>No entries yet. Be the first!</p>
                ) : (
                    entries.map((entry) => (
                        <div key={entry.id} style={{ marginBottom: '10px', paddingBottom: '5px', borderBottom: '1px solid #eee' }}>
                            <div style={{ fontWeight: 'bold', fontSize: '0.9em' }}>{entry.author_username} <span style={{ fontWeight: 'normal', fontSize: '0.8em', color: '#888' }}>{entry.created_at}</span></div>
                            <div style={{ fontSize: '0.95em' }}>{entry.content}</div>
                        </div>
                    ))
                )}
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '5px' }}>
                <input
                    type="text"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Leave a message..."
                    style={{ flex: 1, padding: '5px', width: 'auto', margin: 0 }}
                    required
                />
                <button type="submit" style={{ padding: '5px 10px', margin: 0 }}>Sign</button>
            </form>
        </div>
    );
};

export default Guestbook;
