'use client'

import { CloudSun, Sun, CloudRain, Wind, Moon } from 'lucide-react'
import { useSimulation } from '@/context/SimulationContext'

export default function WeatherWidget() {
    const { weatherCondition, temperature } = useSimulation()

    const getWeatherIcon = () => {
        switch (weatherCondition) {
            case 'Sunny': return <Sun className="w-8 h-8 text-yellow-300" />
            case 'Cloudy': return <CloudSun className="w-8 h-8 text-gray-200" />
            case 'Rainy': return <CloudRain className="w-8 h-8 text-blue-300" />
            case 'Clear Night': return <Moon className="w-8 h-8 text-gray-300" />
            default: return <Sun className="w-8 h-8 text-yellow-300" />
        }
    }

    const getForecast = () => {
        switch (weatherCondition) {
            case 'Sunny': return 'High Solar Production'
            case 'Cloudy': return 'Moderate Production'
            case 'Rainy': return 'Low Production'
            case 'Clear Night': return 'Battery Discharging'
            default: return 'Normal Operation'
        }
    }

    const getBgGradient = () => {
        if (weatherCondition === 'Clear Night') return 'from-indigo-900 to-purple-900'
        if (weatherCondition === 'Rainy') return 'from-gray-700 to-gray-900'
        if (weatherCondition === 'Cloudy') return 'from-blue-400 to-gray-500'
        return 'from-blue-400 to-blue-600'
    }

    return (
        <div className={`bg-gradient-to-br ${getBgGradient()} text-white p-6 rounded-3xl shadow-lg relative overflow-hidden transition-colors duration-1000`}>
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 -mr-8 -mt-8 text-white/10">
                {weatherCondition === 'Clear Night' ? <Moon className="w-32 h-32" /> : <Sun className="w-32 h-32" />}
            </div>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="font-bold text-blue-100 mb-1">Current Weather</h3>
                        <div className="text-4xl font-bold">{temperature}°C</div>
                        <div className="text-blue-100">{weatherCondition}</div>
                    </div>
                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                        {getWeatherIcon()}
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-blue-100 bg-white/10 p-2 rounded-lg">
                        <CloudSun className="w-4 h-4" />
                        <span>Forecast: {getForecast()}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs text-blue-100">
                        <div className="flex items-center gap-1">
                            <CloudRain className="w-3 h-3" /> Humidity: {weatherCondition === 'Rainy' ? '85' : '45'}%
                        </div>
                        <div className="flex items-center gap-1">
                            <Wind className="w-3 h-3" /> Wind: {weatherCondition === 'Cloudy' ? '18' : '12'} km/h
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
