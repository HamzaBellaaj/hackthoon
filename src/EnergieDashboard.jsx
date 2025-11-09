import React, { useState, useEffect } from 'react';
import { Battery, Zap, Sun, TrendingUp, Sparkles } from 'lucide-react';

const EnergyDashboard = () => {
  const [batteryLevel, setBatteryLevel] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
 
  // Tom & Jerry color scheme
  const tomBlue = '#4A90E2';
  const jerryBrown = '#D4A574';
  const cheeseYellow = '#FFD700';
  const energyGreen = '#4CAF50';
  const consumptionRed = '#FF6B6B';

  // Generate realistic daily energy data
  const generateEnergyData = () => {
    const hours = 24;
    const data = [];
   
    for (let i = 0; i < hours; i++) {
      // Solar production (peaks at noon)
      const solarBase = Math.max(0, Math.sin((i - 6) * Math.PI / 12) * 8);
      const solarNoise = (Math.random() - 0.5) * 1;
      const production = Math.max(0, solarBase + solarNoise);
     
      // Consumption (peaks morning and evening)
      const morningPeak = Math.exp(-Math.pow(i - 7, 2) / 8) * 6;
      const eveningPeak = Math.exp(-Math.pow(i - 19, 2) / 8) * 8;
      const baseLoad = 2;
      const consumptionNoise = (Math.random() - 0.5) * 0.8;
      const consumption = morningPeak + eveningPeak + baseLoad + consumptionNoise;
     
      data.push({
        hour: i,
        production: parseFloat(production.toFixed(2)),
        consumption: parseFloat(consumption.toFixed(2))
      });
    }
   
    return data;
  };

  const [energyData] = useState(generateEnergyData());
  const targetBattery = 73; // Final battery percentage

  // Animation effects
  useEffect(() => {
    if (isAnimating) {
      const batteryInterval = setInterval(() => {
        setBatteryLevel(prev => {
          if (prev >= targetBattery) {
            return targetBattery;
          }
          return prev + 1;
        });
      }, 30);

      const timeInterval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= 23) {
            setIsAnimating(false);
            return 23;
          }
          return prev + 1;
        });
      }, 100);

      return () => {
        clearInterval(batteryInterval);
        clearInterval(timeInterval);
      };
    }
  }, [isAnimating, targetBattery]);

  // Circular gauge component
  const CircularGauge = ({ percentage, color, icon: Icon, label, maxValue }) => {
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
      <div className="flex flex-col items-center">
        <div className="relative" style={{ width: 200, height: 200 }}>
          <svg className="transform -rotate-90" width="200" height="200">
            {/* Background circle */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="#2D3748"
              strokeWidth="12"
              opacity="0.3"
            />
            {/* Animated progress circle */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              style={{
                transition: 'stroke-dashoffset 0.5s ease-out',
                filter: `drop-shadow(0 0 8px ${color})`
              }}
            />
          </svg>
         
          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Icon size={32} color={color} className="mb-2" />
            <div className="text-4xl font-bold" style={{ color }}>
              {Math.round(percentage)}%
            </div>
            <div className="text-sm text-gray-400 mt-1">{maxValue}</div>
          </div>
        </div>
        <div className="mt-4 text-lg font-semibold text-gray-300">{label}</div>
      </div>
    );
  };

  // Calculate current values
  const currentProduction = currentTime < energyData.length ? energyData[currentTime].production : 0;
  const currentConsumption = currentTime < energyData.length ? energyData[currentTime].consumption : 0;
  const productionPercentage = (currentProduction / 8) * 100;
  const consumptionPercentage = (currentConsumption / 10) * 100;

  const visibleData = energyData.slice(0, currentTime + 1);
  const maxY = Math.max(...energyData.map(d => Math.max(d.production, d.consumption)));

  return (
    <div className="min-h-screen app-background p-8 relative overflow-hidden">
      {/* Animated background elements - Tom & Jerry theme */}
      <div className="absolute top-10 right-10 opacity-20 animate-bounce">
        <div className="text-8xl">🧀</div>
      </div>
      <div className="absolute bottom-20 left-20 opacity-10 animate-pulse">
        <div className="text-9xl">🐱</div>
      </div>
      <div className="absolute top-1/2 left-10 opacity-10 animate-bounce delay-300">
        <div className="text-7xl">🐭</div>
      </div>
     
      {/* Sparkle effects */}
      <Sparkles className="absolute top-20 left-1/4 text-yellow-400 animate-pulse" size={24} />
      <Sparkles className="absolute bottom-40 right-1/3 text-blue-400 animate-pulse delay-500" size={20} />
      <Sparkles className="absolute top-1/3 right-20 text-purple-400 animate-pulse delay-700" size={28} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <Zap size={48} className="text-yellow-400 animate-pulse" />
            <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
              Energy Chase Dashboard
            </h1>
            <Sun size={48} className="text-orange-400 animate-spin-slow" style={{ animationDuration: '8s' }} />
          </div>
          <p className="text-xl text-gray-300">Powered by Temporal Fusion Transformer AI</p>
          <div className="mt-4 text-2xl font-mono text-green-400">
            🕐 {String(currentTime).padStart(2, '0')}:00
          </div>
        </div>

        {/* Circular Gauges */}
        <div className="grid grid-cols-3 gap-8 mb-12">
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border-2 border-blue-500 transform hover:scale-105 transition-all">
            <CircularGauge
              percentage={batteryLevel}
              color={cheeseYellow}
              icon={Battery}
              label="Battery Level"
              maxValue="13.5 kWh"
            />
          </div>
         
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border-2 border-green-500 transform hover:scale-105 transition-all">
            <CircularGauge
              percentage={productionPercentage}
              color={energyGreen}
              icon={Sun}
              label="Solar Production"
              maxValue={`${currentProduction.toFixed(1)} kW`}
            />
          </div>
         
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border-2 border-red-500 transform hover:scale-105 transition-all">
            <CircularGauge
              percentage={consumptionPercentage}
              color={consumptionRed}
              icon={Zap}
              label="Consumption"
              maxValue={`${currentConsumption.toFixed(1)} kW`}
            />
          </div>
        </div>

        {/* Energy Graph */}
        <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border-2 border-purple-500">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-100 flex items-center">
              <TrendingUp className="mr-3 text-purple-400" size={32} />
              24-Hour Energy Profile
            </h2>
            <div className="flex space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: energyGreen }}></div>
                <span className="text-gray-300">Production</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: consumptionRed }}></div>
                <span className="text-gray-300">Consumption</span>
              </div>
            </div>
          </div>
         
          <div className="relative" style={{ height: 400 }}>
            <svg width="100%" height="100%" className="overflow-visible">
              {/* Grid lines */}
              {[0, 1, 2, 3, 4, 5].map(i => (
                <line
                  key={i}
                  x1="60"
                  y1={80 + i * 60}
                  x2="100%"
                  y2={80 + i * 60}
                  stroke="#4A5568"
                  strokeWidth="1"
                  strokeDasharray="4"
                  opacity="0.3"
                />
              ))}
             
              {/* Y-axis labels */}
              {[0, 2, 4, 6, 8, 10].map((val, i) => (
                <text
                  key={val}
                  x="45"
                  y={380 - i * 60}
                  fill="#A0AEC0"
                  fontSize="12"
                  textAnchor="end"
                >
                  {val}
                </text>
              ))}
             
              {/* Production area (green) */}
              <defs>
                <linearGradient id="productionGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={energyGreen} stopOpacity="0.6" />
                  <stop offset="100%" stopColor={energyGreen} stopOpacity="0.1" />
                </linearGradient>
              </defs>
             
              {visibleData.length > 1 && (
                <>
                  <path
                    d={`M 60 380 ${visibleData.map((d, i) => {
                      const x = 60 + (i / 23) * (window.innerWidth * 0.8 - 80);
                      const y = 380 - (d.production / maxY) * 300;
                      return `L ${x} ${y}`;
                    }).join(' ')} L ${60 + ((visibleData.length - 1) / 23) * (window.innerWidth * 0.8 - 80)} 380 Z`}
                    fill="url(#productionGradient)"
                  />
                 
                  <path
                    d={`M ${visibleData.map((d, i) => {
                      const x = 60 + (i / 23) * (window.innerWidth * 0.8 - 80);
                      const y = 380 - (d.production / maxY) * 300;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}`}
                    fill="none"
                    stroke={energyGreen}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ filter: `drop-shadow(0 0 6px ${energyGreen})` }}
                  />
                </>
              )}
             
              {/* Consumption area (red) */}
              <defs>
                <linearGradient id="consumptionGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={consumptionRed} stopOpacity="0.6" />
                  <stop offset="100%" stopColor={consumptionRed} stopOpacity="0.1" />
                </linearGradient>
              </defs>
             
              {visibleData.length > 1 && (
                <>
                  <path
                    d={`M 60 380 ${visibleData.map((d, i) => {
                      const x = 60 + (i / 23) * (window.innerWidth * 0.8 - 80);
                      const y = 380 - (d.consumption / maxY) * 300;
                      return `L ${x} ${y}`;
                    }).join(' ')} L ${60 + ((visibleData.length - 1) / 23) * (window.innerWidth * 0.8 - 80)} 380 Z`}
                    fill="url(#consumptionGradient)"
                  />
                 
                  <path
                    d={`M ${visibleData.map((d, i) => {
                      const x = 60 + (i / 23) * (window.innerWidth * 0.8 - 80);
                      const y = 380 - (d.consumption / maxY) * 300;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}`}
                    fill="none"
                    stroke={consumptionRed}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ filter: `drop-shadow(0 0 6px ${consumptionRed})` }}
                  />
                </>
              )}
             
              {/* X-axis labels */}
              {[0, 4, 8, 12, 16, 20, 23].map(hour => {
                const x = 60 + (hour / 23) * (window.innerWidth * 0.8 - 80);
                return (
                  <text
                    key={hour}
                    x={x}
                    y="395"
                    fill="#A0AEC0"
                    fontSize="12"
                    textAnchor="middle"
                  >
                    {String(hour).padStart(2, '0')}:00
                  </text>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Stats Footer */}
        <div className="grid grid-cols-4 gap-6 mt-8">
          <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-2xl p-6 shadow-xl transform hover:scale-105 transition-all">
            <div className="text-sm text-green-100 mb-2">Total Production</div>
            <div className="text-3xl font-bold text-white">
              {visibleData.reduce((sum, d) => sum + d.production, 0).toFixed(1)} kWh
            </div>
          </div>
         
          <div className="bg-gradient-to-br from-red-500 to-red-700 rounded-2xl p-6 shadow-xl transform hover:scale-105 transition-all">
            <div className="text-sm text-red-100 mb-2">Total Consumption</div>
            <div className="text-3xl font-bold text-white">
              {visibleData.reduce((sum, d) => sum + d.consumption, 0).toFixed(1)} kWh
            </div>
          </div>
         
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-6 shadow-xl transform hover:scale-105 transition-all">
            <div className="text-sm text-blue-100 mb-2">Grid Import</div>
            <div className="text-3xl font-bold text-white">2.3 kWh</div>
          </div>
         
          <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl p-6 shadow-xl transform hover:scale-105 transition-all">
            <div className="text-sm text-purple-100 mb-2">CO₂ Saved</div>
            <div className="text-3xl font-bold text-white">4.8 kg</div>
          </div>
        </div>
      </div>
     
      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        .delay-300 {
          animation-delay: 300ms;
        }
        .delay-500 {
          animation-delay: 500ms;
        }
        .delay-700 {
          animation-delay: 700ms;
        }
      `}</style>
    </div>
  );
};

export default EnergyDashboard;