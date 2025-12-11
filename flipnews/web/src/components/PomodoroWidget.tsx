import { useState, useEffect } from "react";

export default function PomodoroWidget() {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState<'work' | 'break'>('work');

    useEffect(() => {
        let interval: any = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(t => t - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            if (mode === 'work') {
                alert("Temps de pause !");
                setMode('break');
                setTimeLeft(5 * 60);
            } else {
                alert("Au travail !");
                setMode('work');
                setTimeLeft(25 * 60);
            }
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft, mode]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const toggle = () => setIsActive(!isActive);
    const reset = () => {
        setIsActive(false);
        setMode('work');
        setTimeLeft(25 * 60);
    };

    return (
        <div className="widget pomodoro-widget" style={{ minWidth: '160px' }}>
            <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>Pomodoro ({mode === 'work' ? 'Travail' : 'Pause'})</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', fontFamily: 'monospace', margin: '0.5rem 0' }}>
                {formatTime(timeLeft)}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={toggle} style={{ fontSize: '0.8rem', padding: '0.2rem 0.5rem' }}>
                    {isActive ? 'Pause' : 'Start'}
                </button>
                <button onClick={reset} className="secondary" style={{ fontSize: '0.8rem', padding: '0.2rem 0.5rem' }}>
                    Reset
                </button>
            </div>
        </div>
    );
}
