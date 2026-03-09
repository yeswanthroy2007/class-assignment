import { useState, useEffect } from 'react';
import './App.css';

/* ── Emoji list ── */
const emojis = [
    { icon: '😀', label: 'Happy' },
    { icon: '😎', label: 'Cool' },
    { icon: '😢', label: 'Sad' },
    { icon: '😡', label: 'Angry' },
    { icon: '🤩', label: 'Excited' },
    { icon: '😴', label: 'Tired' },
];

/* ── Helper: today's date string ── */
const getTodayDate = () => new Date().toISOString().split('T')[0];

/* ── LocalStorage key ── */
const STORAGE_KEY = 'vibeOfTheDay';

function App() {
    const [selectedMood, setSelectedMood] = useState(null);
    const [savedDate, setSavedDate] = useState(null);

    /* ── On mount: restore mood if it's from today ── */
    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                const { mood, date } = JSON.parse(stored);
                const today = getTodayDate();
                if (date === today) {
                    setSelectedMood(mood);
                    setSavedDate(date);
                } else {
                    // Stored date doesn't match today — ignore
                    localStorage.removeItem(STORAGE_KEY);
                }
            } catch {
                localStorage.removeItem(STORAGE_KEY);
            }
        }
    }, []);

    /* ── Select a mood ── */
    const handleSelect = (emoji) => {
        const today = getTodayDate();
        const data = { mood: emoji, date: today };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setSelectedMood(emoji);
        setSavedDate(today);
    };

    /* ── Reset vibe ── */
    const handleReset = () => {
        localStorage.removeItem(STORAGE_KEY);
        setSelectedMood(null);
        setSavedDate(null);
    };

    return (
        <>
            {/* Animated background blobs */}
            <div className="app-bg" aria-hidden="true">
                <div className="blob blob-1" />
                <div className="blob blob-2" />
                <div className="blob blob-3" />
            </div>

            <div className="app-container">
                <div className="vibe-card">
                    {/* Header */}
                    <header className="vibe-header">
                        <h1>Vibe of the Day</h1>
                        <p>Pick an emoji that matches your mood right now</p>
                    </header>

                    {/* Emoji grid */}
                    <div className="emoji-grid" role="group" aria-label="Mood selector">
                        {emojis.map(({ icon, label }) => (
                            <button
                                key={icon}
                                id={`emoji-${label.toLowerCase()}`}
                                className={`emoji-card${selectedMood === icon ? ' selected' : ''}`}
                                onClick={() => handleSelect(icon)}
                                aria-label={`Select ${label}`}
                                aria-pressed={selectedMood === icon}
                                type="button"
                            >
                                {selectedMood === icon && (
                                    <span className="selected-badge" aria-hidden="true">✓</span>
                                )}
                                <span className="emoji-icon">{icon}</span>
                                <span className="emoji-label">{label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Vibe message */}
                    <div
                        className={`vibe-message ${selectedMood ? 'has-vibe' : 'no-vibe'}`}
                        id="vibe-status"
                    >
                        {selectedMood ? (
                            <p>
                                <span className="vibe-emoji-display">{selectedMood}</span>
                                Your vibe today is {selectedMood}
                                <span className="vibe-date">(selected on {savedDate})</span>
                            </p>
                        ) : (
                            <p>No vibe selected yet for today.</p>
                        )}
                    </div>

                    {/* Reset button */}
                    <button
                        className="reset-btn"
                        id="reset-vibe"
                        onClick={handleReset}
                        type="button"
                    >
                        🔄 Reset Vibe
                    </button>
                </div>

                <p className="vibe-footer">Built with React & localStorage</p>
            </div>
        </>
    );
}

export default App;
