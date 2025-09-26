import { useState, useEffect } from "react";
import { Activity, Droplets, Thermometer, Eye, RefreshCw, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "react-i18next";
import BackNavigation from "@/components/BackNavigation";

const LiveData = () => {
  const { t } = useTranslation();
  const [selectedLocation, setSelectedLocation] = useState("zone-a");
  const [selectedState, setSelectedState] = useState("assam");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [liveTemperature, setLiveTemperature] = useState(22.5);
  const [temperatureHistory, setTemperatureHistory] = useState<number[]>([21.8, 22.1, 22.3, 22.5]);
  const [livePH, setLivePH] = useState(7.2);
  const [phHistory, setPhHistory] = useState<number[]>([7.1, 7.2, 7.2, 7.2]);
  const [liveTDS, setLiveTDS] = useState(445);
  const [tdsHistory, setTdsHistory] = useState<number[]>([440, 445, 450, 445]);
  const [ecgData, setEcgData] = useState<{temp: number[], ph: number[], tds: number[]}>({
    temp: Array.from({length: 50}, (_, i) => 22 + Math.sin(i * 0.2) * 2),
    ph: Array.from({length: 50}, (_, i) => 7.2 + Math.sin(i * 0.15) * 0.3),
    tds: Array.from({length: 50}, (_, i) => 445 + Math.sin(i * 0.1) * 20)
  });

  const locations = [
    { id: "zone-a", name: "Zone A - Municipal" },
    { id: "zone-b", name: "Zone B - Industrial" },
    { id: "zone-c", name: "Zone C - Residential" },
    { id: "treatment-plant", name: "Treatment Plant" },
  ];

  const states = [
    { id: "arunachal-pradesh", name: "Arunachal Pradesh", flag: "🏔️" },
    { id: "assam", name: "Assam", flag: "🌾" },
    { id: "manipur", name: "Manipur", flag: "🏞️" },
    { id: "meghalaya", name: "Meghalaya", flag: "☁️" },
    { id: "mizoram", name: "Mizoram", flag: "🌲" },
    { id: "nagaland", name: "Nagaland", flag: "🏺" },
    { id: "tripura", name: "Tripura", flag: "🌸" },
  ];

  const liveParameters = [
    {
      id: "ph",
      name: "pH Level",
      value: 7.2,
      unit: "",
      status: "good",
      range: "6.5-8.5",
      icon: Droplets,
      trend: "+0.1",
    },
    {
      id: "tds",
      name: "Total Dissolved Solids",
      value: 445,
      unit: "mg/L",
      status: "warning",
      range: "<500",
      icon: Activity,
      trend: "+15",
    },
    {
      id: "turbidity",
      name: "Turbidity",
      value: 0.75,
      unit: "NTU",
      status: "good",
      range: "<1.0",
      icon: Eye,
      trend: "-0.05",
    },
    {
      id: "chlorine",
      name: "Free Chlorine",
      value: 1.8,
      unit: "mg/L",
      status: "good",
      range: "0.5-2.0",
      icon: Droplets,
      trend: "+0.2",
    },
    {
      id: "temperature",
      name: "Temperature",
      value: 22.5,
      unit: "°C",
      status: "good",
      range: "15-25",
      icon: Thermometer,
      trend: "+1.2",
    },
    {
      id: "dissolved-oxygen",
      name: "Dissolved Oxygen",
      value: 8.2,
      unit: "mg/L",
      status: "good",
      range: ">6.0",
      icon: Activity,
      trend: "-0.3",
    },
  ];

  // Live monitoring for all parameters
  useEffect(() => {
    const interval = setInterval(() => {
      const stateValues = getStateBaseValues(selectedState);
      
      // Simulate live temperature fluctuation based on state
      const tempFluctuation = (Math.random() - 0.5) * 2; // ±1°C
      const newTemp = Math.round((stateValues.tempBase + tempFluctuation) * 10) / 10;
      
      // Simulate pH fluctuation based on state
      const phFluctuation = (Math.random() - 0.5) * 0.6; // ±0.3
      const newPH = Math.round((stateValues.phBase + phFluctuation) * 10) / 10;
      
      // Simulate TDS fluctuation based on state
      const tdsFluctuation = (Math.random() - 0.5) * 50; // ±25
      const newTDS = Math.round(stateValues.tdsBase + tdsFluctuation);
      
      setLiveTemperature(newTemp);
      setLivePH(newPH);
      setLiveTDS(newTDS);
      
      setTemperatureHistory(prev => {
        const newHistory = [...prev, newTemp];
        return newHistory.slice(-10);
      });
      
      setPhHistory(prev => {
        const newHistory = [...prev, newPH];
        return newHistory.slice(-10);
      });
      
      setTdsHistory(prev => {
        const newHistory = [...prev, newTDS];
        return newHistory.slice(-10);
      });
      
      // Update ECG-style data
      setEcgData(prev => ({
        temp: [...prev.temp.slice(1), newTemp],
        ph: [...prev.ph.slice(1), newPH],
        tds: [...prev.tds.slice(1), newTDS]
      }));
    }, 1000); // Update every 1 second for smooth animation

    return () => clearInterval(interval);
  }, [selectedState]);

  // Get state-specific base values
  const getStateBaseValues = (stateId: string) => {
    const stateData = {
      "arunachal-pradesh": { tempBase: 18.5, phBase: 7.5, tdsBase: 380 },
      "assam": { tempBase: 22.5, phBase: 7.2, tdsBase: 445 },
      "manipur": { tempBase: 20.0, phBase: 7.0, tdsBase: 420 },
      "meghalaya": { tempBase: 19.5, phBase: 6.8, tdsBase: 350 },
      "mizoram": { tempBase: 21.0, phBase: 7.1, tdsBase: 390 },
      "nagaland": { tempBase: 20.5, phBase: 7.3, tdsBase: 410 },
      "tripura": { tempBase: 23.0, phBase: 7.4, tdsBase: 460 },
    };
    return stateData[stateId as keyof typeof stateData] || stateData.assam;
  };

  // Update all live parameters
  const updatedLiveParameters = liveParameters.map(param => {
    if (param.id === "temperature") {
      return { 
        ...param, 
        value: liveTemperature, 
        trend: temperatureHistory.length > 1 ? 
          `${liveTemperature > temperatureHistory[temperatureHistory.length - 2] ? '+' : ''}${
            (liveTemperature - temperatureHistory[temperatureHistory.length - 2]).toFixed(1)
          }` : "+0.0"
      };
    }
    if (param.id === "ph") {
      return { 
        ...param, 
        value: livePH, 
        trend: phHistory.length > 1 ? 
          `${livePH > phHistory[phHistory.length - 2] ? '+' : ''}${
            (livePH - phHistory[phHistory.length - 2]).toFixed(1)
          }` : "+0.0"
      };
    }
    if (param.id === "tds") {
      return { 
        ...param, 
        value: liveTDS, 
        trend: tdsHistory.length > 1 ? 
          `${liveTDS > tdsHistory[tdsHistory.length - 2] ? '+' : ''}${
            (liveTDS - tdsHistory[tdsHistory.length - 2]).toFixed(0)
          }` : "+0"
      };
    }
    return param;
  });

  const realtimeData = [
    { time: "14:00", ph: 7.1, tds: 440, temp: 21.8 },
    { time: "14:15", ph: 7.2, tds: 445, temp: 22.1 },
    { time: "14:30", ph: 7.2, tds: 450, temp: 22.3 },
    { time: "14:45", ph: 7.3, tds: 445, temp: 22.5 },
    { time: "15:00", ph: 7.2, tds: 445, temp: 22.5 },
  ];

  const alerts = [
    { id: 1, message: "TDS approaching upper limit in Zone B", severity: "warning", time: "2 min ago" },
    { id: 2, message: "pH stabilized within optimal range", severity: "info", time: "15 min ago" },
  ];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLastUpdated(new Date());
    setIsRefreshing(false);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "text-success";
      case "warning":
        return "text-warning";
      case "error":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "good":
        return <Badge className="bg-success/10 text-success border-success/20">Normal</Badge>;
      case "warning":
        return <Badge className="bg-warning/10 text-warning border-warning/20">Alert</Badge>;
      case "error":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Critical</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="mobile-container px-2 sm:px-4 py-4 sm:py-8 mobile-space-y">
        {/* Back Navigation */}
        <BackNavigation />
        
        {/* Header */}
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="mobile-title text-2xl sm:text-4xl font-bold gradient-primary bg-clip-text text-transparent">
              {t('liveData.title')}
            </h1>
            <p className="theme-text-secondary mobile-text text-sm sm:text-base">
              Real-time water quality parameters • Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mt-2">
              <span className="mobile-text text-xs sm:text-sm font-medium text-primary">
                {states.find(s => s.id === selectedState)?.flag} {states.find(s => s.id === selectedState)?.name}
              </span>
              <span className="text-muted-foreground hidden sm:inline">•</span>
              <span className="mobile-text text-xs sm:text-sm text-muted-foreground">
                {locations.find(l => l.id === selectedLocation)?.name}
              </span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
            {/* State Filter */}
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {states.map((state) => (
                  <SelectItem key={state.id} value={state.id}>
                    <div className="flex items-center gap-2">
                      <span>{state.flag}</span>
                      <span className="mobile-text text-sm">{state.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {/* Location Filter */}
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {locations.map((location) => (
                  <SelectItem key={location.id} value={location.id}>
                    <span className="mobile-text text-sm">{location.name}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button
              onClick={handleRefresh}
              variant="outline"
              disabled={isRefreshing}
              className="flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <RefreshCw className={`h-3 w-3 sm:h-4 sm:w-4 ${isRefreshing ? "animate-spin" : ""}`} />
              <span className="mobile-text text-sm">Refresh</span>
            </Button>
          </div>
        </div>

        {/* ECG-Style Live Monitor */}
        <Card className="mobile-card data-card bg-card border-primary/20 dark:bg-black/95 dark:border-green-500/20">
          <CardHeader className="pb-2 sm:pb-4 px-3 sm:px-6 pt-3 sm:pt-6">
            <CardTitle className="text-primary dark:text-green-400 flex items-center gap-2 mobile-text text-sm sm:text-base">
              <Activity className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="mobile-text">Live Monitor</span>
              <div className="flex items-center gap-1 sm:gap-2 ml-auto">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary dark:bg-green-500 rounded-full animate-pulse"></div>
                <span className="mobile-text text-xs sm:text-sm text-primary dark:text-green-400">LIVE</span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="mobile-space-y px-3 sm:px-6 pb-3 sm:pb-6">
            {/* Temperature Monitor */}
            <div className="space-y-1 sm:space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 sm:gap-2">
                  <Thermometer className="h-3 w-3 sm:h-4 sm:w-4 text-red-500 dark:text-red-400" />
                  <span className="text-red-500 dark:text-red-400 font-mono mobile-text text-xs sm:text-sm">TEMP</span>
                </div>
                <span className="text-red-500 dark:text-red-400 font-mono mobile-text text-base sm:text-lg">{liveTemperature}°C</span>
              </div>
              <div className="h-12 sm:h-16 bg-muted/50 dark:bg-black/50 rounded border border-red-500/20 relative overflow-hidden">
                <svg viewBox="0 0 500 64" className="w-full h-full">
                  <defs>
                    <linearGradient id="tempGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgba(211, 199, 199, 0.1)" />
                      <stop offset="100%" stopColor="rgba(211, 75, 75, 1)" />
                    </linearGradient>
                  </defs>
                  <polyline
                    points={ecgData.temp.map((val, i) => `${i * 10},${32 - (val - 20) * 3}`).join(' ')}
                    fill="none"
                    stroke="url(#tempGradient)"
                    strokeWidth="2"
                    className="animate-pulse"
                  />
                </svg>
                <div className="absolute top-0.5 sm:top-1 right-1 sm:right-2 mobile-text text-xs text-red-500/60 dark:text-red-400/60 font-mono">
                  {temperatureHistory.slice(-2).join(' → ')}
                </div>
              </div>
            </div>

            {/* pH Monitor */}
            <div className="space-y-1 sm:space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 sm:gap-2">
                  <Droplets className="h-3 w-3 sm:h-4 sm:w-4 text-blue-500 dark:text-blue-400" />
                  <span className="text-blue-500 dark:text-blue-400 font-mono mobile-text text-xs sm:text-sm">pH</span>
                </div>
                <span className="text-blue-500 dark:text-blue-400 font-mono mobile-text text-base sm:text-lg">{livePH}</span>
              </div>
              <div className="h-12 sm:h-16 bg-muted/50 dark:bg-black/50 rounded border border-blue-500/20 relative overflow-hidden">
                <svg viewBox="0 0 500 64" className="w-full h-full">
                  <defs>
                    <linearGradient id="phGradient" x1="0%" y1="0%" x2="50%" y2="0%">
                      <stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
                      <stop offset="100%" stopColor="rgba(59, 130, 246, 1)" />
                    </linearGradient>
                  </defs>
                  <polyline
                    points={ecgData.ph.map((val, i) => `${i * 10},${32 - (val - 6.5) * 20}`).join(' ')}
                    fill="none"
                    stroke="url(#phGradient)"
                    strokeWidth="2"
                    className="animate-pulse"
                  />
                </svg>
                <div className="absolute top-0.5 sm:top-1 right-1 sm:right-2 mobile-text text-xs text-blue-500/60 dark:text-blue-400/60 font-mono">
                  {phHistory.slice(-2).join(' → ')}
                </div>
              </div>
            </div>

            {/* TDS Monitor */}
            <div className="space-y-1 sm:space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 sm:gap-2">
                  <Activity className="h-3 w-3 sm:h-4 sm:w-4 text-amber-500 dark:text-yellow-400" />
                  <span className="text-amber-500 dark:text-yellow-400 font-mono mobile-text text-xs sm:text-sm">TDS</span>
                </div>
                <span className="text-amber-500 dark:text-yellow-400 font-mono mobile-text text-base sm:text-lg">{liveTDS} mg/L</span>
              </div>
              <div className="h-12 sm:h-16 bg-muted/50 dark:bg-black/50 rounded border border-amber-500/20 dark:border-yellow-500/20 relative overflow-hidden">
                <svg viewBox="0 0 500 64" className="w-full h-full">
                  <defs>
                    <linearGradient id="tdsGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgba(234, 179, 8, 0.1)" />
                      <stop offset="100%" stopColor="rgba(234, 179, 8, 1)" />
                    </linearGradient>
                  </defs>
                  <polyline
                    points={ecgData.tds.map((val, i) => `${i * 10},${32 - (val - 400) / 10}`).join(' ')}
                    fill="none"
                    stroke="url(#tdsGradient)"
                    strokeWidth="2"
                    className="animate-pulse"
                  />
                </svg>
                <div className="absolute top-0.5 sm:top-1 right-1 sm:right-2 mobile-text text-xs text-amber-500/60 dark:text-yellow-400/60 font-mono">
                  {tdsHistory.slice(-2).join(' → ')}
                </div>
              </div>
            </div>

            {/* Monitor Status */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-2 sm:pt-2 border-t border-primary/20 dark:border-green-500/20 gap-2 sm:gap-0">
              <div className="flex items-center gap-2 sm:gap-4 mobile-text text-xs font-mono">
                <span className="text-primary dark:text-green-400">HR: 60</span>
                <span className="text-primary dark:text-green-400 hidden sm:inline">25mm/s</span>
                <span className="text-primary dark:text-green-400 hidden sm:inline">10mm/mV</span>
              </div>
              <div className="mobile-text text-xs text-primary/60 dark:text-green-400/60 font-mono">
                NERO SQUARE v2.1
              </div>
            </div>
          </CardContent>
        </Card>

        {/* State Information Card */}
        <Card className="mobile-card data-card">
          <CardHeader className="pb-2 sm:pb-4">
            <CardTitle className="flex items-center gap-2 mobile-text text-base sm:text-lg">
              <span className="text-xl sm:text-2xl">{states.find(s => s.id === selectedState)?.flag}</span>
              <span className="theme-text-primary">{states.find(s => s.id === selectedState)?.name} Water Quality</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mobile-grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="text-center p-3 sm:p-4 bg-muted/20 rounded-lg">
                <div className="mobile-text text-xl sm:text-2xl font-bold text-red-500">{liveTemperature}°C</div>
                <div className="mobile-text text-xs sm:text-sm theme-text-secondary">Current Temperature</div>
                <div className="mobile-text text-xs theme-text-secondary mt-1">
                  Avg: {getStateBaseValues(selectedState).tempBase}°C
                </div>
              </div>
              <div className="text-center p-3 sm:p-4 bg-muted/20 rounded-lg">
                <div className="mobile-text text-xl sm:text-2xl font-bold text-blue-500">{livePH}</div>
                <div className="mobile-text text-xs sm:text-sm theme-text-secondary">Current pH Level</div>
                <div className="mobile-text text-xs theme-text-secondary mt-1">
                  Avg: {getStateBaseValues(selectedState).phBase}
                </div>
              </div>
              <div className="text-center p-3 sm:p-4 bg-muted/20 rounded-lg">
                <div className="mobile-text text-xl sm:text-2xl font-bold text-yellow-500">{liveTDS}</div>
                <div className="mobile-text text-xs sm:text-sm theme-text-secondary">Current TDS (mg/L)</div>
                <div className="mobile-text text-xs theme-text-secondary mt-1">
                  Avg: {getStateBaseValues(selectedState).tdsBase} mg/L
                </div>
              </div>
            </div>
            <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-primary/5 rounded-lg">
              <h4 className="font-semibold mobile-text text-xs sm:text-sm mb-2 theme-text-primary">State Information:</h4>
              <p className="mobile-text text-xs sm:text-sm theme-text-secondary">
                Monitoring water quality in <strong>{states.find(s => s.id === selectedState)?.name}</strong> - 
                {selectedState === 'assam' && ' Known for tea gardens and the Brahmaputra river system.'}
                {selectedState === 'arunachal-pradesh' && ' Himalayan state with pristine mountain water sources.'}
                {selectedState === 'manipur' && ' Land of jewels with unique lake and river ecosystems.'}
                {selectedState === 'meghalaya' && ' Abode of clouds with abundant rainfall and clean water sources.'}
                {selectedState === 'mizoram' && ' Land of the Mizos with hilly terrain and natural springs.'}
                {selectedState === 'nagaland' && ' Land of festivals with diverse water management practices.'}
                {selectedState === 'tripura' && ' Known for its royal heritage and river-fed agriculture.'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Live Parameters Grid */}
        <div className="mobile-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {updatedLiveParameters.map((param) => (
            <Card key={param.id} className="mobile-card data-card">
              <CardContent className="p-3 sm:p-6">
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className={`p-1.5 sm:p-2 rounded-lg ${param.status === 'good' ? 'bg-success/10' : param.status === 'warning' ? 'bg-warning/10' : 'bg-destructive/10'}`}>
                      <param.icon className={`h-4 w-4 sm:h-5 sm:w-5 ${getStatusColor(param.status)}`} />
                    </div>
                    <div>
                      <p className="font-medium mobile-text text-xs sm:text-sm theme-text-primary">{param.name}</p>
                      <p className="mobile-text text-xs theme-text-secondary">Range: {param.range}</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0">{getStatusBadge(param.status)}</div>
                </div>
                
                <div className="space-y-1 sm:space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className={`mobile-text text-xl sm:text-2xl font-bold ${getStatusColor(param.status)}`}>
                        {param.value}
                      </span>
                      <span className="mobile-text text-xs sm:text-sm theme-text-secondary">{param.unit}</span>
                      <span className={`mobile-text text-xs sm:text-sm ${param.trend.startsWith('+') ? 'text-warning' : 'text-success'}`}>
                        {param.trend}
                      </span>
                    </div>
                    {param.id === "temperature" && (
                      <div className="flex items-center gap-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="mobile-text text-xs text-green-600 font-medium">{t('liveData.liveIndicator')}</span>
                      </div>
                    )}
                  </div>
                  
                  <Progress 
                    value={param.status === 'good' ? 75 : param.status === 'warning' ? 90 : 95} 
                    className="h-1.5 sm:h-2"
                  />
                  
                  <div className="flex justify-between mobile-text text-xs theme-text-secondary">
                    <span>Min</span>
                    <span>Current</span>
                    <span>Max</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts and Data Table */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6">
          {/* Real-time Chart */}
          <Card className="mobile-card data-card">
            <CardHeader className="pb-2 sm:pb-6">
              <CardTitle className="flex items-center gap-2 mobile-text text-sm sm:text-base">
                <Activity className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="theme-text-primary">Real-time Trends</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48 sm:h-64 gradient-card rounded-lg flex items-center justify-center">
                <div className="text-center mobile-space-y">
                  <Activity className="h-8 w-8 sm:h-12 sm:w-12 text-primary mx-auto animate-pulse" />
                  <div className="space-y-1 sm:space-y-2">
                    <p className="font-medium mobile-text text-sm sm:text-base theme-text-primary">Live Data Stream</p>
                    <p className="mobile-text text-xs sm:text-sm theme-text-secondary">
                      Real-time visualization of pH, TDS, and Temperature
                    </p>
                  </div>
                  <div className="mobile-grid grid-cols-3 gap-2 sm:gap-4 text-center">
                    <div>
                      <div className="mobile-text text-base sm:text-lg font-bold text-primary">7.2</div>
                      <div className="mobile-text text-xs theme-text-secondary">pH</div>
                    </div>
                    <div>
                      <div className="mobile-text text-base sm:text-lg font-bold text-warning">445</div>
                      <div className="mobile-text text-xs theme-text-secondary">TDS</div>
                    </div>
                    <div>
                      <div className="mobile-text text-base sm:text-lg font-bold text-success">22.5°C</div>
                      <div className="mobile-text text-xs theme-text-secondary">Temp</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Table */}
          <Card className="mobile-card data-card">
            <CardHeader className="pb-2 sm:pb-6">
              <CardTitle className="flex items-center gap-2 mobile-text text-sm sm:text-base">
                <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="theme-text-primary">Recent Readings</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mobile-space-y">
                <div className="grid grid-cols-4 gap-2 sm:gap-4 mobile-text text-xs font-medium theme-text-secondary border-b pb-2">
                  <span>Time</span>
                  <span>pH</span>
                  <span>TDS</span>
                  <span>Temp</span>
                </div>
                
                {realtimeData.map((reading, index) => (
                  <div key={index} className="grid grid-cols-4 gap-2 sm:gap-4 mobile-text text-xs sm:text-sm py-1 sm:py-2 hover:bg-muted/20 rounded transition-colors">
                    <span className="font-medium theme-text-primary">{reading.time}</span>
                    <span className="text-success">{reading.ph}</span>
                    <span className="text-warning">{reading.tds}</span>
                    <span className="text-primary">{reading.temp}°C</span>
                  </div>
                ))}
                
                <Button variant="outline" className="w-full mt-3 sm:mt-4 mobile-text text-sm">
                  Export Data
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Alerts */}
        {alerts.length > 0 && (
          <Card className="mobile-card data-card">
            <CardHeader className="pb-2 sm:pb-6">
              <CardTitle className="flex items-center gap-2 mobile-text text-sm sm:text-base">
                <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-warning" />
                <span className="theme-text-primary">Active Alerts</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mobile-space-y">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg bg-muted/30 border-l-4 border-warning"
                  >
                    <AlertTriangle className="h-3 w-3 sm:h-4 sm:w-4 text-warning mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="mobile-text text-xs sm:text-sm font-medium theme-text-primary">{alert.message}</p>
                      <p className="mobile-text text-xs theme-text-secondary">{alert.time}</p>
                    </div>
                    <Button size="sm" variant="outline" className="mobile-text text-xs">
                      OK
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default LiveData;