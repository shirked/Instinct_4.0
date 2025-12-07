'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

interface SimulationData {
    solarGeneration: number // kW
    gridConsumption: number // kW
    batteryLevel: number // %
    isDaytime: boolean
    discomStatus: 'Pending' | 'Approved' | 'Syncing'
    weatherCondition: 'Sunny' | 'Cloudy' | 'Rainy' | 'Clear Night'
    temperature: number // Celsius
    gridStatus: 'Active' | 'Down'
}

const SimulationContext = createContext<SimulationData | undefined>(undefined)

export const SimulationProvider = ({ children }: { children: React.ReactNode }) => {
    const [data, setData] = useState<SimulationData>({
        solarGeneration: 0,
        gridConsumption: 0,
        batteryLevel: 50,
        isDaytime: true,
        discomStatus: 'Syncing',
        weatherCondition: 'Sunny',
        temperature: 28,
        gridStatus: 'Active',
    })

    useEffect(() => {
        const interval = setInterval(() => {
            setData((prev) => {
                // Cycle day/night based on time
                const tick = Date.now() / 10000; // Slower cycle
                const isDaytime = Math.sin(tick) > -0.2; // Mostly day for demo

                let solar = 0;
                let grid = prev.gridConsumption;
                let battery = prev.batteryLevel;

                let weatherCondition: 'Sunny' | 'Cloudy' | 'Rainy' | 'Clear Night' = prev.weatherCondition;
                let temperature = prev.temperature;

                if (isDaytime) {
                    // Random weather change logic (10% chance to change)
                    if (Math.random() > 0.9) {
                        const weathers: ('Sunny' | 'Cloudy' | 'Rainy')[] = ['Sunny', 'Sunny', 'Sunny', 'Cloudy', 'Rainy']; // Bias towards Sunny
                        weatherCondition = weathers[Math.floor(Math.random() * weathers.length)];
                    }
                    if (prev.weatherCondition === 'Clear Night') weatherCondition = 'Sunny'; // Force sunny start of day

                    // Solar generation depends on weather
                    if (weatherCondition === 'Sunny') {
                        solar = Math.random() * 5 + 3; // 3-8 kW
                        temperature = 28 + Math.random() * 2;
                    } else if (weatherCondition === 'Cloudy') {
                        solar = Math.random() * 2 + 1; // 1-3 kW
                        temperature = 24 + Math.random() * 2;
                    } else {
                        solar = Math.random() * 0.5; // 0-0.5 kW
                        temperature = 20 + Math.random() * 2;
                    }

                    battery = Math.min(100, battery + (solar * 0.5)); // Charge based on solar
                    grid = Math.max(0, Math.random() * 0.5); // Low grid usage
                } else {
                    weatherCondition = 'Clear Night';
                    solar = 0;
                    temperature = 18 + Math.random() * 2;
                    battery = Math.max(0, battery - Math.random() * 1.5); // Drain
                    grid = Math.random() * 4 + 1; // High grid usage
                }

                // DISCOM Status random toggle
                const statuses: ('Pending' | 'Approved' | 'Syncing')[] = ['Pending', 'Approved', 'Syncing'];
                const discomStatus = Math.random() > 0.95 ? statuses[Math.floor(Math.random() * statuses.length)] : prev.discomStatus;

                // Grid Status random toggle (Rare outage)
                let gridStatus: 'Active' | 'Down' = prev.gridStatus;
                if (Math.random() > 0.98) {
                    gridStatus = gridStatus === 'Active' ? 'Down' : 'Active';
                }

                return {
                    solarGeneration: parseFloat(solar.toFixed(2)),
                    gridConsumption: parseFloat(grid.toFixed(2)),
                    batteryLevel: parseFloat(battery.toFixed(1)),
                    isDaytime,
                    discomStatus,
                    weatherCondition,
                    temperature: Math.round(temperature),
                    gridStatus,
                }
            })
        }, 3000)

        return () => clearInterval(interval)
    }, [])

    return (
        <SimulationContext.Provider value={data}>
            {children}
        </SimulationContext.Provider>
    )
}

export const useSimulation = () => {
    const context = useContext(SimulationContext)
    if (context === undefined) {
        throw new Error('useSimulation must be used within a SimulationProvider')
    }
    return context
}
