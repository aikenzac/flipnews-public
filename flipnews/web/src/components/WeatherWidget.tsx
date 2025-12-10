import { useEffect, useState } from "react";

export default function WeatherWidget() {
    const [weather, setWeather] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Paris coordinates by default
        const lat = 48.8566;
        const lon = 2.3522;

        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)
            .then(res => res.json())
            .then(data => {
                setWeather(data.current_weather);
                setLoading(false);
            })
            .catch(err => {
                console.error("Météo erreur:", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="widget">Chargement météo...</div>;
    if (!weather) return <div className="widget">Météo indisponible</div>;

    return (
        <div className="widget weather-widget">
            <h3>Paris</h3>
            <div className="temp">{Math.round(weather.temperature)}°C</div>
            <div className="desc">Vent: {weather.windspeed} km/h</div>
        </div>
    );
}
