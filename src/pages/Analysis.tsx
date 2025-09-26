import { useState, useEffect } from "react";
import { BarChart3, Calendar, TrendingUp, Beaker, Droplets, Activity, Download, AlertTriangle, Bell, Clock, Filter, Search, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import BackNavigation from "@/components/BackNavigation";
import labAnalysisImage from "@/assets/lab-analysis.jpg";

const Analysis = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [selectedYear, setSelectedYear] = useState("2024");
  const [currentDataPoint, setCurrentDataPoint] = useState(0);
  const [activeTab, setActiveTab] = useState("analysis");
  const [alertsData, setAlertsData] = useState<any>(null);
  
  // Filter states
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchFilter, setSearchFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  
  // Animation states
  const [isLoaded, setIsLoaded] = useState(false);
  const [animationDelay, setAnimationDelay] = useState(0);

  // Check if we're coming from dashboard with alerts data
  useEffect(() => {
    if (location.state?.activeTab === 'alerts') {
      setActiveTab('alerts');
      const storedAlertsData = sessionStorage.getItem('alertsData');
      if (storedAlertsData) {
        setAlertsData(JSON.parse(storedAlertsData));
      }
    }
  }, [location.state]);

  // Animation effect on component mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Enhanced sample data with more realistic values
  const sampleData = {
    "2024": { ph: 7.2, tds: 450, turbidity: 0.8, chlorine: 1.5, temperature: 22.5, dissolvedOxygen: 8.2 },
    "2023": { ph: 7.1, tds: 480, turbidity: 1.2, chlorine: 1.3, temperature: 21.8, dissolvedOxygen: 7.9 },
    "2022": { ph: 6.9, tds: 520, turbidity: 1.5, chlorine: 1.1, temperature: 23.1, dissolvedOxygen: 7.5 },
  };

  // Historical data for the last 12 months
  const chartData = [
    { month: "Jan", ph: 7.1, tds: 420, turbidity: 0.9, temperature: 18.5, dissolvedOxygen: 8.5 },
    { month: "Feb", ph: 7.3, tds: 450, turbidity: 0.7, temperature: 19.2, dissolvedOxygen: 8.3 },
    { month: "Mar", ph: 7.2, tds: 440, turbidity: 0.8, temperature: 20.1, dissolvedOxygen: 8.1 },
    { month: "Apr", ph: 7.0, tds: 480, turbidity: 1.1, temperature: 21.5, dissolvedOxygen: 7.8 },
    { month: "May", ph: 7.4, tds: 430, turbidity: 0.6, temperature: 23.2, dissolvedOxygen: 7.6 },
    { month: "Jun", ph: 7.2, tds: 450, turbidity: 0.8, temperature: 24.8, dissolvedOxygen: 7.4 },
    { month: "Jul", ph: 7.1, tds: 465, turbidity: 0.9, temperature: 25.1, dissolvedOxygen: 7.2 },
    { month: "Aug", ph: 7.3, tds: 445, turbidity: 0.7, temperature: 24.5, dissolvedOxygen: 7.5 },
    { month: "Sep", ph: 7.2, tds: 455, turbidity: 0.8, temperature: 23.8, dissolvedOxygen: 7.8 },
    { month: "Oct", ph: 7.0, tds: 470, turbidity: 1.0, temperature: 22.1, dissolvedOxygen: 8.0 },
    { month: "Nov", ph: 7.1, tds: 448, turbidity: 0.9, temperature: 20.5, dissolvedOxygen: 8.2 },
    { month: "Dec", ph: 7.2, tds: 452, turbidity: 0.8, temperature: 19.8, dissolvedOxygen: 8.4 },
  ];

  // Animate the chart data points
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDataPoint((prev) => (prev + 1) % chartData.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Define parameters data structure for filtering
  const parametersData = [
    { id: 'ph', name: 'pH Level', value: 7.2, status: 'Excellent', range: '6.5-8.5', type: 'Primary' },
    { id: 'tds', name: 'TDS', value: 450, status: 'Good', range: '0-500 ppm', type: 'Primary' },
    { id: 'turbidity', name: 'Turbidity', value: 0.8, status: 'Excellent', range: '0-1 NTU', type: 'Primary' },
    { id: 'chlorine', name: 'Chlorine', value: 1.5, status: 'Good', range: '0.5-2.0 ppm', type: 'Primary' },
    { id: 'temperature', name: 'Temperature', value: 22.5, status: 'Good', range: '15-25°C', type: 'Secondary' },
    { id: 'dissolvedOxygen', name: 'Dissolved Oxygen', value: 8.2, status: 'Excellent', range: '6-10 mg/L', type: 'Secondary' },
    { id: 'qualityScore', name: 'Quality Score', value: 94, status: 'Excellent', range: '0-100', type: 'Secondary' }
  ];

  // Filter parameters based on status and search
  const getFilteredParameters = () => {
    return parametersData.filter(param => {
      const matchesStatus = statusFilter === "All" || param.status === statusFilter;
      const matchesSearch = searchFilter === "" || 
        param.name.toLowerCase().includes(searchFilter.toLowerCase()) || 
        param.type.toLowerCase().includes(searchFilter.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  };

  // Get filtered parameters count
  const getFilteredParametersCount = () => {
    return getFilteredParameters().length;
  };

  // Check if parameter should be visible
  const isParameterVisible = (paramId: string) => {
    const param = parametersData.find(p => p.id === paramId);
    if (!param) return true;
    
    const filtered = getFilteredParameters();
    return filtered.some(p => p.id === paramId);
  };

  // Chart rendering function (matplotlib style)
  const renderChart = (data: any[], parameter: string, color: string, maxValue: number) => {
    const width = 600;
    const height = 200;
    const padding = 40;
    
    const points = data.map((item, index) => {
      const x = (index / (data.length - 1)) * (width - 2 * padding) + padding;
      const y = height - padding - ((item[parameter] / maxValue) * (height - 2 * padding));
      return `${x},${y}`;
    }).join(' ');

    return (
      <div className="relative bg-white dark:bg-gray-800 p-4 rounded-lg border">
        <svg width={width} height={height} className="w-full h-auto">
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
            <g key={ratio}>
              <line
                x1={padding}
                y1={height - padding - ratio * (height - 2 * padding)}
                x2={width - padding}
                y2={height - padding - ratio * (height - 2 * padding)}
                stroke="#e5e7eb"
                strokeWidth="1"
                strokeDasharray="2,2"
              />
              <text
                x={padding - 10}
                y={height - padding - ratio * (height - 2 * padding) + 5}
                fill="#6b7280"
                fontSize="12"
                textAnchor="end"
              >
                {(maxValue * ratio).toFixed(1)}
              </text>
            </g>
          ))}
          
          {/* X-axis labels */}
          {data.map((item, index) => (
            <text
              key={index}
              x={(index / (data.length - 1)) * (width - 2 * padding) + padding}
              y={height - 10}
              fill="#6b7280"
              fontSize="12"
              textAnchor="middle"
            >
              {item.month}
            </text>
          ))}
          
          {/* Chart line */}
          <polyline
            points={points}
            fill="none"
            stroke={color}
            strokeWidth="3"
            className="animate-[draw_2s_ease-in-out]"
          />
          
          {/* Data points */}
          {data.map((item, index) => {
            const x = (index / (data.length - 1)) * (width - 2 * padding) + padding;
            const y = height - padding - ((item[parameter] / maxValue) * (height - 2 * padding));
            const isActive = index === currentDataPoint;
            
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r={isActive ? "6" : "4"}
                fill={color}
                className={isActive ? "animate-pulse" : ""}
              />
            );
          })}
        </svg>
        
        {/* Chart title */}
        <div className="absolute top-2 left-4 font-semibold text-gray-700 dark:text-gray-300 capitalize">
          {parameter} Trend
        </div>
      </div>
    );
  };



  return (
    <div className={`min-h-screen bg-background transition-all duration-700 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <main className="container mx-auto mobile-container mobile-space-y">
        {/* Back Navigation */}
        <div className={`transition-all duration-500 ease-out delay-100 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
          <BackNavigation />
        </div>
        
        {/* Hero Section with Image - Mobile Optimized */}
        <div className={`relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 text-white transition-all duration-700 ease-out delay-200 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="absolute inset-0">
            <img 
              src={labAnalysisImage} 
              alt="Water Analysis" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
          <div className="relative mobile-hero text-center">
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="p-3 sm:p-4 bg-white/20 rounded-full backdrop-blur-sm">
                <Beaker className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-white" />
              </div>
            </div>
            <h1 className="mobile-title font-bold mb-3 sm:mb-4 theme-text-primary text-white dark:text-white">
              {t('analysis.title')}
            </h1>
            <p className="mobile-subtitle mb-6 sm:mb-8 max-w-2xl mx-auto opacity-90 px-2 text-white dark:text-white">
              Advanced Water Quality Analysis with Real-time Data Visualization and Historical Trends
            </p>
          </div>
        </div>

        <div className={`transition-all duration-600 ease-out delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mobile-space-y">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto gap-1 sm:gap-0 p-1">
            <TabsTrigger value="analysis" className="mobile-text py-2.5 px-1 sm:px-2 text-xs sm:text-sm">
              <span className="hidden sm:inline">Current </span>Analysis
            </TabsTrigger>
            <TabsTrigger value="trends" className="mobile-text py-2.5 px-1 sm:px-2 text-xs sm:text-sm">
              <span className="hidden sm:inline">Historical </span>Trends
            </TabsTrigger>
            <TabsTrigger value="comparison" className="mobile-text py-2.5 px-1 sm:px-2 text-xs sm:text-sm">
              <span className="hidden sm:inline">Year </span>Compare
            </TabsTrigger>
            <TabsTrigger value="alerts" className="mobile-text py-2.5 px-1 sm:px-2 relative text-xs sm:text-sm">
              <Bell className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
              Alerts
              {alertsData?.criticalAlerts > 0 && (
                <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center text-[10px] sm:text-xs">
                  {alertsData.criticalAlerts}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Current Analysis Tab */}
          <TabsContent value="analysis" className="space-y-4 sm:space-y-6 lg:space-y-8">
            {/* Live Filter Bar - Mobile Optimized */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-3 sm:p-4 shadow-sm mobile-container">
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 items-start sm:items-center justify-between">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Filter className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  <span className="font-medium text-sm mobile-text">{t('filters')}</span>
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="text-sm mobile-text text-blue-600 dark:text-blue-400 hover:underline ml-auto sm:ml-2"
                  >
                    {showFilters ? t('hide') : t('show')}
                  </button>
                </div>
                
                {(statusFilter !== "All" || searchFilter) && (
                  <button
                    onClick={() => {
                      setStatusFilter("All");
                      setSearchFilter("");
                    }}
                    className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  >
                    <X className="h-4 w-4" />
                    {t('clearFilters')}
                  </button>
                )}
              </div>
              
              {showFilters && (
                <div className="mt-3 sm:mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  {/* Status Filter - Mobile Optimized */}
                  <div className="space-y-2">
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t('status')}
                    </label>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="w-full p-2.5 sm:p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-sm mobile-text touch-manipulation"
                    >
                      <option value="All">{t('all')}</option>
                      <option value="Excellent">{t('excellent')}</option>
                      <option value="Good">{t('good')}</option>
                      <option value="Warning">{t('warning')}</option>
                      <option value="Critical">{t('critical')}</option>
                    </select>
                  </div>
                  
                  {/* Search Filter - Mobile Optimized */}
                  <div className="space-y-2">
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t('search')}
                    </label>
                    <div className="relative">
                      <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={searchFilter}
                        onChange={(e) => setSearchFilter(e.target.value)}
                        placeholder={t('searchParameters')}
                        className="w-full pl-10 pr-4 py-2.5 sm:py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-sm mobile-text touch-manipulation"
                      />
                    </div>
                  </div>
                  
                  {/* Active Filters Count - Mobile Optimized */}
                  <div className="flex items-end justify-center sm:justify-start">
                    <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 text-center sm:text-left">
                      {t('showing')} <span className="font-medium text-blue-600 dark:text-blue-400">{getFilteredParametersCount()}</span> {t('parameters')}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Key Metrics Overview - Mobile Optimized Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mobile-grid">
              {/* pH Level Card - Mobile Optimized */}
              {isParameterVisible('ph') && (
                <Card className="relative overflow-hidden border-0 shadow-md sm:shadow-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 hover:shadow-xl transition-all duration-300 mobile-card">
                <div className="absolute top-0 right-0 w-16 h-16 sm:w-24 sm:h-24 bg-blue-500/10 dark:bg-blue-400/10 rounded-full transform translate-x-6 sm:translate-x-8 -translate-y-6 sm:-translate-y-8"></div>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="p-2 sm:p-3 bg-blue-500/10 dark:bg-blue-400/10 rounded-lg sm:rounded-xl">
                      <Droplets className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="text-right">
                      <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400 mobile-text">7.2</div>
                      <div className="text-xs text-blue-500/70 dark:text-blue-400/70">pH Level</div>
                    </div>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs sm:text-sm text-muted-foreground">Status</span>
                      <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs px-2 py-1 rounded-full font-medium">Excellent</span>
                    </div>
                    <div className="w-full bg-blue-100 dark:bg-blue-900 rounded-full h-2">
                      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-1000" style={{ width: "85%" }}></div>
                    </div>
                    <div className="text-xs text-muted-foreground">Range: 6.5-8.5</div>
                  </div>
                </CardContent>
              </Card>
              )}

              {/* TDS Level Card - Mobile Optimized */}
              {isParameterVisible('tds') && (
                <Card className="relative overflow-hidden border-0 shadow-md sm:shadow-lg bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950 dark:to-orange-950 hover:shadow-xl transition-all duration-300 mobile-card">
                <div className="absolute top-0 right-0 w-16 h-16 sm:w-24 sm:h-24 bg-amber-500/10 dark:bg-amber-400/10 rounded-full transform translate-x-6 sm:translate-x-8 -translate-y-6 sm:-translate-y-8"></div>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="p-2 sm:p-3 bg-amber-500/10 dark:bg-amber-400/10 rounded-lg sm:rounded-xl">
                      <Activity className="h-5 w-5 sm:h-6 sm:w-6 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div className="text-right">
                      <div className="text-xl sm:text-2xl font-bold text-amber-600 dark:text-amber-400 mobile-text">450</div>
                      <div className="text-xs text-amber-500/70 dark:text-amber-400/70">mg/L</div>
                    </div>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs sm:text-sm text-muted-foreground">Status</span>
                      <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs px-2 py-1 rounded-full font-medium">Good</span>
                    </div>
                    <div className="w-full bg-amber-100 dark:bg-amber-900 rounded-full h-2">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 h-2 rounded-full transition-all duration-1000" style={{ width: "75%" }}></div>
                    </div>
                    <div className="text-xs text-muted-foreground">Target: &lt;500 mg/L</div>
                  </div>
                </CardContent>
              </Card>
              )}

              {/* Turbidity Card - Mobile Optimized */}
              {isParameterVisible('turbidity') && (
                <Card className="relative overflow-hidden border-0 shadow-md sm:shadow-lg bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950 dark:to-teal-950 hover:shadow-xl transition-all duration-300 mobile-card">
                <div className="absolute top-0 right-0 w-16 h-16 sm:w-24 sm:h-24 bg-emerald-500/10 dark:bg-emerald-400/10 rounded-full transform translate-x-6 sm:translate-x-8 -translate-y-6 sm:-translate-y-8"></div>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="p-2 sm:p-3 bg-emerald-500/10 dark:bg-emerald-400/10 rounded-lg sm:rounded-xl">
                      <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="text-right">
                      <div className="text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400 mobile-text">0.8</div>
                      <div className="text-xs text-emerald-500/70 dark:text-emerald-400/70">NTU</div>
                    </div>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs sm:text-sm text-muted-foreground">Status</span>
                      <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs px-2 py-1 rounded-full font-medium">Excellent</span>
                    </div>
                    <div className="w-full bg-emerald-100 dark:bg-emerald-900 rounded-full h-2">
                      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full transition-all duration-1000" style={{ width: "90%" }}></div>
                    </div>
                    <div className="text-xs text-muted-foreground">Target: &lt;1.0 NTU</div>
                  </div>
                </CardContent>
              </Card>
              )}

              {/* Chlorine Card - Mobile Optimized */}  
              {isParameterVisible('chlorine') && (
                <Card className="relative overflow-hidden border-0 shadow-md sm:shadow-lg bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950 dark:to-indigo-950 hover:shadow-xl transition-all duration-300 mobile-card">
                <div className="absolute top-0 right-0 w-16 h-16 sm:w-24 sm:h-24 bg-purple-500/10 dark:bg-purple-400/10 rounded-full transform translate-x-6 sm:translate-x-8 -translate-y-6 sm:-translate-y-8"></div>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="p-2 sm:p-3 bg-purple-500/10 dark:bg-purple-400/10 rounded-lg sm:rounded-xl">
                      <Beaker className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="text-right">
                      <div className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400 mobile-text">1.5</div>
                      <div className="text-xs text-purple-500/70 dark:text-purple-400/70">mg/L</div>
                    </div>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs sm:text-sm text-muted-foreground">Status</span>
                      <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs px-2 py-1 rounded-full font-medium">Safe</span>
                    </div>
                    <div className="w-full bg-purple-100 dark:bg-purple-900 rounded-full h-2">
                      <div className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2 rounded-full transition-all duration-1000" style={{ width: "88%" }}></div>
                    </div>
                    <div className="text-xs text-muted-foreground">Range: 0.2-4.0 mg/L</div>
                  </div>
                </CardContent>
              </Card>
              )}

              {/* TDS Level Card - Mobile Optimized */}
              <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900">
                <div className="absolute top-0 right-0 w-20 h-20 sm:w-32 sm:h-32 transform translate-x-10 sm:translate-x-16 -translate-y-10 sm:-translate-y-16">
                  <div className="w-full h-full bg-amber-200 dark:bg-amber-800 rounded-full opacity-20"></div>
                </div>
                <CardHeader className="relative mobile-card pb-2 sm:pb-6">
                  <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-300 mobile-text font-semibold">
                    <Activity className="h-4 w-4 sm:h-5 sm:w-5" />
                    TDS Level
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative mobile-card pt-0">
                  <div className="space-y-2 sm:space-y-4">
                    <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-600 dark:text-amber-400">450</div>
                    <div className="mobile-text text-amber-600/70 dark:text-amber-400/70">mg/L (Target: &lt;500)</div>
                    <div className="relative">
                      <div className="w-full bg-amber-200 dark:bg-amber-800 rounded-full h-2 sm:h-3">
                        <div className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 sm:h-3 rounded-full transition-all duration-1000" style={{ width: "90%" }}></div>
                      </div>
                      <div className="absolute -top-6 sm:-top-8 left-[85%] transform -translate-x-1/2">
                        <div className="bg-amber-600 text-white text-xs px-1.5 py-0.5 sm:px-2 sm:py-1 rounded">Good</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Turbidity Card - Mobile Optimized */}
              <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
                <div className="absolute top-0 right-0 w-20 h-20 sm:w-32 sm:h-32 transform translate-x-10 sm:translate-x-16 -translate-y-10 sm:-translate-y-16">
                  <div className="w-full h-full bg-green-200 dark:bg-green-800 rounded-full opacity-20"></div>
                </div>
                <CardHeader className="relative mobile-card pb-2 sm:pb-6">
                  <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-300 mobile-text font-semibold">
                    <Beaker className="h-4 w-4 sm:h-5 sm:w-5" />
                    Turbidity
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative mobile-card pt-0">
                  <div className="space-y-2 sm:space-y-4">
                    <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-600 dark:text-green-400">0.8</div>
                    <div className="mobile-text text-green-600/70 dark:text-green-400/70">NTU (Target: &lt;1.0)</div>
                    <div className="relative">
                      <div className="w-full bg-green-200 dark:bg-green-800 rounded-full h-3">
                        <div className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-1000" style={{ width: "75%" }}></div>
                      </div>
                      <div className="absolute -top-8 left-[70%] transform -translate-x-1/2">
                        <div className="bg-green-600 text-white text-xs px-2 py-1 rounded">Excellent</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Additional Parameters - Mobile Optimized */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mobile-grid">
              {/* Temperature Card - Mobile Optimized */}
              {isParameterVisible('temperature') && (
                <Card className="data-card mobile-card shadow-md hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground">Temperature</p>
                      <p className="text-xl sm:text-2xl font-bold mobile-text">22.5°C</p>
                    </div>
                    <div className="p-2 sm:p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
                      <Activity className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              )}

              {/* Dissolved Oxygen Card - Mobile Optimized */}
              {isParameterVisible('dissolvedOxygen') && (
                <Card className="data-card mobile-card shadow-md hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground">Dissolved Oxygen</p>
                      <p className="text-xl sm:text-2xl font-bold mobile-text">8.2 mg/L</p>
                    </div>
                    <div className="p-2 sm:p-3 bg-cyan-100 dark:bg-cyan-900 rounded-full">
                      <Droplets className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-600 dark:text-cyan-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              )}

              {/* Additional Parameter Card */}
              <Card className="data-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Chlorine</p>
                      <p className="text-2xl font-bold">1.5 mg/L</p>
                    </div>
                    <div className="p-3 bg-indigo-100 dark:bg-indigo-900 rounded-full">
                      <Beaker className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Secondary Parameters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Temperature Card */}
              <Card className="data-card hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-red-100 dark:bg-red-900 rounded-lg">
                      <Activity className="h-5 w-5 text-red-600 dark:text-red-400" />
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold">22.5°C</div>
                      <div className="text-sm text-muted-foreground">Temperature</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Status</span>
                      <span className="text-green-600 dark:text-green-400 font-medium">Normal</span>
                    </div>
                    <div className="w-full bg-red-100 dark:bg-red-900 rounded-full h-1.5">
                      <div className="bg-red-500 h-1.5 rounded-full" style={{ width: "75%" }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Dissolved Oxygen Card */}
              <Card className="data-card hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-cyan-100 dark:bg-cyan-900 rounded-lg">
                      <Droplets className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold">8.2</div>
                      <div className="text-sm text-muted-foreground">mg/L DO</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Status</span>
                      <span className="text-green-600 dark:text-green-400 font-medium">Excellent</span>
                    </div>
                    <div className="w-full bg-cyan-100 dark:bg-cyan-900 rounded-full h-1.5">
                      <div className="bg-cyan-500 h-1.5 rounded-full" style={{ width: "92%" }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Water Quality Score */}
              <Card className="data-card hover:shadow-lg transition-all duration-300 md:col-span-2 lg:col-span-1">
                <CardContent className="p-6">
                  <div className="text-center space-y-4">
                    <div className="p-4 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900 dark:to-emerald-900 rounded-full w-20 h-20 mx-auto flex items-center justify-center">
                      <BarChart3 className="h-8 w-8 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-green-600 dark:text-green-400">85%</div>
                      <div className="text-sm text-muted-foreground">Overall Quality Score</div>
                    </div>
                    <div className="w-full bg-green-100 dark:bg-green-900 rounded-full h-2">
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{ width: "85%" }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Laboratory Image Section - Enhanced */}
            <Card className="overflow-hidden border-0 shadow-xl bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-80">
                  <img 
                    src={labAnalysisImage} 
                    alt="Water Treatment Process" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-white/20"></div>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                        <Beaker className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <h3 className="text-2xl font-bold">Advanced Testing Facility</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Our state-of-the-art laboratory equipment ensures precise water quality analysis with real-time monitoring capabilities. We utilize cutting-edge technology to provide accurate, reliable results for comprehensive water assessment.
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">99.9%</div>
                        <div className="text-xs text-muted-foreground">Accuracy Rate</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">24/7</div>
                        <div className="text-xs text-muted-foreground">Monitoring</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Historical Trends Tab */}
          <TabsContent value="trends" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* pH Trend Chart */}
              <Card className="data-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    pH Trend Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {renderChart(chartData, 'ph', '#3b82f6', 8)}
                </CardContent>
              </Card>

              {/* TDS Trend Chart */}
              <Card className="data-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    TDS Trend Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {renderChart(chartData, 'tds', '#f59e0b', 600)}
                </CardContent>
              </Card>

              {/* Temperature Trend Chart */}
              <Card className="data-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Temperature Trend
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {renderChart(chartData, 'temperature', '#10b981', 30)}
                </CardContent>
              </Card>

              {/* Dissolved Oxygen Trend Chart */}
              <Card className="data-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Droplets className="h-5 w-5" />
                    Dissolved Oxygen Trend
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {renderChart(chartData, 'dissolvedOxygen', '#8b5cf6', 10)}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Year Comparison Tab */}
          <TabsContent value="comparison" className="space-y-6">
            <Card className="data-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Year-over-Year Comparison Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="flex gap-4">
                  <div className="space-y-2">
                    <Label>Select Year for Comparison</Label>
                    <Select value={selectedYear} onValueChange={setSelectedYear}>
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2024">2024 (Current)</SelectItem>
                        <SelectItem value="2023">2023</SelectItem>
                        <SelectItem value="2022">2022</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Enhanced Parameter Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Object.entries(sampleData[selectedYear as keyof typeof sampleData]).map(([param, value], index) => {
                    const paramIcons = {
                      ph: Droplets,
                      tds: Activity,
                      turbidity: Beaker,
                      chlorine: Beaker,
                      temperature: Activity,
                      dissolvedOxygen: Droplets
                    };
                    const Icon = paramIcons[param as keyof typeof paramIcons] || Activity;
                    
                    // Use different card styles for each parameter
                    const cardStyles = {
                      ph: "bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900",
                      tds: "bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900", 
                      turbidity: "bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900",
                      chlorine: "bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900",
                      temperature: "bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900",
                      dissolvedOxygen: "bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-950 dark:to-cyan-900"
                    };
                    
                    const iconStyles = {
                      ph: "text-blue-600 dark:text-blue-400",
                      tds: "text-amber-600 dark:text-amber-400", 
                      turbidity: "text-green-600 dark:text-green-400",
                      chlorine: "text-purple-600 dark:text-purple-400",
                      temperature: "text-red-600 dark:text-red-400",
                      dissolvedOxygen: "text-cyan-600 dark:text-cyan-400"
                    };
                    
                    const valueStyles = {
                      ph: "text-blue-600 dark:text-blue-400",
                      tds: "text-amber-600 dark:text-amber-400", 
                      turbidity: "text-green-600 dark:text-green-400",
                      chlorine: "text-purple-600 dark:text-purple-400",
                      temperature: "text-red-600 dark:text-red-400",
                      dissolvedOxygen: "text-cyan-600 dark:text-cyan-400"
                    };
                    
                    const bgStyles = {
                      ph: "bg-blue-200 dark:bg-blue-800",
                      tds: "bg-amber-200 dark:bg-amber-800", 
                      turbidity: "bg-green-200 dark:bg-green-800",
                      chlorine: "bg-purple-200 dark:bg-purple-800",
                      temperature: "bg-red-200 dark:bg-red-800",
                      dissolvedOxygen: "bg-cyan-200 dark:bg-cyan-800"
                    };
                    
                    const badgeStyles = {
                      ph: "bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-300",
                      tds: "bg-amber-100 dark:bg-amber-800 text-amber-700 dark:text-amber-300", 
                      turbidity: "bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300",
                      chlorine: "bg-purple-100 dark:bg-purple-800 text-purple-700 dark:text-purple-300",
                      temperature: "bg-red-100 dark:bg-red-800 text-red-700 dark:text-red-300",
                      dissolvedOxygen: "bg-cyan-100 dark:bg-cyan-800 text-cyan-700 dark:text-cyan-300"
                    };
                    
                    const labelStyles = {
                      ph: "text-blue-700 dark:text-blue-300",
                      tds: "text-amber-700 dark:text-amber-300", 
                      turbidity: "text-green-700 dark:text-green-300",
                      chlorine: "text-purple-700 dark:text-purple-300",
                      temperature: "text-red-700 dark:text-red-300",
                      dissolvedOxygen: "text-cyan-700 dark:text-cyan-300"
                    };
                    
                    return (
                      <Card 
                        key={param} 
                        className={`relative overflow-hidden border-0 shadow-lg transition-all duration-500 ease-out transform hover:scale-105 hover:shadow-xl ${
                          cardStyles[param as keyof typeof cardStyles]
                        } ${
                          isLoaded 
                            ? 'opacity-100 translate-y-0' 
                            : 'opacity-0 translate-y-8'
                        }`}
                        style={{ 
                          transitionDelay: `${400 + index * 100}ms`,
                          animationDelay: `${400 + index * 100}ms`
                        }}
                      >
                        <div className={`absolute top-0 right-0 w-24 h-24 transform translate-x-8 -translate-y-8 ${bgStyles[param as keyof typeof bgStyles]} rounded-full opacity-20`}></div>
                        <CardContent className="p-6 relative">
                          <div className="flex items-center justify-between mb-4">
                            <Icon className={`h-8 w-8 transition-all duration-300 hover:scale-110 animate-pulse ${iconStyles[param as keyof typeof iconStyles]}`} />
                            <span className={`text-xs px-2 py-1 ${badgeStyles[param as keyof typeof badgeStyles]} rounded-full font-medium`}>
                              {selectedYear}
                            </span>
                          </div>
                          <div className="space-y-2">
                            <div className={`text-3xl font-bold ${valueStyles[param as keyof typeof valueStyles]}`}>
                              {typeof value === 'number' ? value.toFixed(1) : value}
                              {param === 'temperature' && '°C'}
                              {(param === 'tds' || param === 'chlorine' || param === 'dissolvedOxygen') && ' mg/L'}
                              {param === 'turbidity' && ' NTU'}
                            </div>
                            <div className={`text-sm font-medium uppercase tracking-wide ${labelStyles[param as keyof typeof labelStyles]}`}>
                              {param.replace(/([A-Z])/g, ' $1').toLowerCase()}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Annual Average
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>

                {/* Year Comparison Visualization */}
                <Card className="data-card">
                  <CardHeader>
                    <CardTitle>Multi-Year Trend Comparison</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* pH Comparison */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">pH Level Comparison</span>
                          <span className="text-sm text-muted-foreground">Across Years</span>
                        </div>
                        <div className="space-y-2">
                          {Object.entries(sampleData).map(([year, data]) => (
                            <div key={year} className="flex items-center gap-4">
                              <span className="w-12 text-sm font-medium">{year}</span>
                              <div className="flex-1 bg-muted rounded-full h-3 relative">
                                <div 
                                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000"
                                  style={{ width: `${(data.ph / 8) * 100}%` }}
                                ></div>
                                <span className="absolute right-2 top-0 text-xs font-medium text-blue-600 dark:text-blue-400">
                                  {data.ph}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* TDS Comparison */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">TDS Level Comparison</span>
                          <span className="text-sm text-muted-foreground">mg/L</span>
                        </div>
                        <div className="space-y-2">
                          {Object.entries(sampleData).map(([year, data]) => (
                            <div key={year} className="flex items-center gap-4">
                              <span className="w-12 text-sm font-medium">{year}</span>
                              <div className="flex-1 bg-muted rounded-full h-3 relative">
                                <div 
                                  className="bg-gradient-to-r from-amber-500 to-amber-600 h-3 rounded-full transition-all duration-1000"
                                  style={{ width: `${(data.tds / 600) * 100}%` }}
                                ></div>
                                <span className="absolute right-2 top-0 text-xs font-medium text-amber-600 dark:text-amber-400">
                                  {data.tds}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Temperature Comparison */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Temperature Comparison</span>
                          <span className="text-sm text-muted-foreground">°C</span>
                        </div>
                        <div className="space-y-2">
                          {Object.entries(sampleData).map(([year, data]) => (
                            <div key={year} className="flex items-center gap-4">
                              <span className="w-12 text-sm font-medium">{year}</span>
                              <div className="flex-1 bg-muted rounded-full h-3 relative">
                                <div 
                                  className="bg-gradient-to-r from-red-500 to-red-600 h-3 rounded-full transition-all duration-1000"
                                  style={{ width: `${(data.temperature / 30) * 100}%` }}
                                ></div>
                                <span className="absolute right-2 top-0 text-xs font-medium text-red-600 dark:text-red-400">
                                  {data.temperature}°C
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts" className="space-y-6">
            {alertsData ? (
              <>
                {/* Alerts Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="border-l-4 border-l-destructive">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <AlertTriangle className="h-8 w-8 text-destructive" />
                        <div>
                          <p className="text-2xl font-bold text-destructive">{alertsData.criticalAlerts}</p>
                          <p className="text-sm text-muted-foreground">Critical Alerts</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="border-l-4 border-l-warning">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Bell className="h-8 w-8 text-warning" />
                        <div>
                          <p className="text-2xl font-bold text-warning">{alertsData.warningAlerts}</p>
                          <p className="text-sm text-muted-foreground">Warning Alerts</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="border-l-4 border-l-primary">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Activity className="h-8 w-8 text-primary" />
                        <div>
                          <p className="text-2xl font-bold">{alertsData.totalAlerts}</p>
                          <p className="text-sm text-muted-foreground">Total Alerts</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Alerts List */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Recent System Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {alertsData.alerts.map((alert: any) => (
                        <div key={alert.id} className="flex items-start gap-4 p-4 rounded-lg border">
                          <div className={`w-3 h-3 rounded-full mt-2 ${
                            alert.severity === "error" ? "bg-destructive" :
                            alert.severity === "warning" ? "bg-warning" : "bg-success"
                          }`} />
                          <div className="flex-1 space-y-2">
                            <div className="flex items-start justify-between">
                              <h4 className="font-medium">{alert.message}</h4>
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {alert.time}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-muted-foreground">
                              <span><strong>Location:</strong> {alert.location}</span>
                              <span><strong>Parameter:</strong> {alert.parameter}</span>
                              <span><strong>Value:</strong> {alert.value}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Alerts Data</h3>
                  <p className="text-muted-foreground">
                    Navigate from the dashboard to view detailed alerts information.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
        </div>

        {/* Interactive Data Upload Section */}
        <Card className={`overflow-hidden border-0 shadow-xl bg-gradient-to-r from-violet-50 via-purple-50 to-fuchsia-50 dark:from-violet-950 dark:via-purple-950 dark:to-fuchsia-950 transition-all duration-700 ease-out ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`} style={{ transitionDelay: '800ms' }}>
          <CardHeader className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white">
            <CardTitle className="flex items-center gap-3 text-2xl">
              <div className="p-2 bg-white/20 rounded-full">
                <Beaker className="h-6 w-6" />
              </div>
              Upload Your Water Sample Data
            </CardTitle>
            <p className="text-white/90 mt-2">
              Upload your own water quality data files (CSV, Excel, JSON) for instant analysis and visualization
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Upload Area */}
              <div className="space-y-6">
                <div className="border-2 border-dashed border-purple-300 dark:border-purple-700 rounded-xl p-8 text-center hover:border-purple-400 dark:hover:border-purple-600 transition-all duration-300 cursor-pointer group">
                  <div className="space-y-4">
                    <div className="mx-auto w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center group-hover:bg-purple-200 dark:group-hover:bg-purple-800 transition-colors">
                      <Beaker className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-purple-900 dark:text-purple-100">
                        Drag & Drop Your Files Here
                      </p>
                      <p className="text-sm text-purple-600 dark:text-purple-400 mt-2">
                        or click to browse files from your computer
                      </p>
                    </div>
                    <div className="flex justify-center">
                      <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                        <Download className="h-4 w-4 mr-2" />
                        Choose Files
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="text-sm text-muted-foreground space-y-2">
                  <p className="font-medium">Supported Formats:</p>
                  <div className="flex flex-wrap gap-2">
                    {['CSV', 'Excel (.xlsx)', 'JSON', 'Text (.txt)'].map((format) => (
                      <span key={format} className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-xs font-medium">
                        {format}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Preview/Instructions */}
              <div className="space-y-6">
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                  <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <Activity className="h-5 w-5 text-purple-600" />
                    Sample Data Format
                  </h3>
                  <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                    <pre className="text-gray-800 dark:text-gray-200">
{`Date,pH,TDS,Temperature,Turbidity
2024-01-01,7.2,450,22.5,0.8
2024-01-02,7.1,460,23.1,0.9
2024-01-03,7.3,440,21.8,0.7`}
                    </pre>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="font-medium text-green-800 dark:text-green-200">Instant Analysis</span>
                    </div>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Get immediate insights and quality scores
                    </p>
                  </div>
                  
                  <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="font-medium text-blue-800 dark:text-blue-200">Visual Charts</span>
                    </div>
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      Beautiful matplotlib-style visualizations
                    </p>
                  </div>
                </div>

                <Button className="w-full bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700 text-white py-3">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Analyze Sample Data (Demo)
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Advanced Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="data-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Water Quality Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                  <div>
                    <p className="font-medium text-green-800 dark:text-green-200">Overall Quality</p>
                    <p className="text-sm text-green-600 dark:text-green-400">Excellent</p>
                  </div>
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400">A+</div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Safety Score</span>
                    <span className="text-sm">92/100</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "92%" }}></div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Purity Index</span>
                    <span className="text-sm">88/100</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: "88%" }}></div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Treatment Needed</span>
                    <span className="text-sm">15%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "15%" }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="data-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Droplets className="h-5 w-5" />
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border-l-4 border-blue-500">
                  <p className="font-medium text-blue-800 dark:text-blue-200 mb-1">pH Optimization</p>
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    Current pH level is optimal. Continue regular monitoring.
                  </p>
                </div>
                
                <div className="p-4 bg-yellow-50 dark:bg-yellow-950 rounded-lg border-l-4 border-yellow-500">
                  <p className="font-medium text-yellow-800 dark:text-yellow-200 mb-1">TDS Levels</p>
                  <p className="text-sm text-yellow-600 dark:text-yellow-400">
                    Consider filtration to reduce TDS for enhanced taste and quality.
                  </p>
                </div>
                
                <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border-l-4 border-green-500">
                  <p className="font-medium text-green-800 dark:text-green-200 mb-1">Temperature Control</p>
                  <p className="text-sm text-green-600 dark:text-green-400">
                    Temperature within optimal range for consumption and storage.
                  </p>
                </div>

                <Button variant="outline" className="w-full mt-4">
                  <Download className="h-4 w-4 mr-2" />
                  Download Full Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Analysis;