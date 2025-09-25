import { useState, useEffect } from "react";
import { Activity, Droplets, Thermometer, Eye, RefreshCw, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const LiveData = () => {
  const [selectedLocation, setSelectedLocation] = useState("zone-a");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const locations = [
    { id: "zone-a", name: "Zone A - Municipal" },
    { id: "zone-b", name: "Zone B - Industrial" },
    { id: "zone-c", name: "Zone C - Residential" },
    { id: "treatment-plant", name: "Treatment Plant" },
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
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent">
              Live Data Monitor
            </h1>
            <p className="text-muted-foreground">
              Real-time water quality parameters • Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {locations.map((location) => (
                  <SelectItem key={location.id} value={location.id}>
                    {location.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button
              onClick={handleRefresh}
              variant="outline"
              disabled={isRefreshing}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </div>

        {/* Live Parameters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveParameters.map((param) => (
            <Card key={param.id} className="data-card">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${param.status === 'good' ? 'bg-success/10' : param.status === 'warning' ? 'bg-warning/10' : 'bg-destructive/10'}`}>
                      <param.icon className={`h-5 w-5 ${getStatusColor(param.status)}`} />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{param.name}</p>
                      <p className="text-xs text-muted-foreground">Range: {param.range}</p>
                    </div>
                  </div>
                  {getStatusBadge(param.status)}
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className={`text-2xl font-bold ${getStatusColor(param.status)}`}>
                      {param.value}
                    </span>
                    <span className="text-sm text-muted-foreground">{param.unit}</span>
                    <span className={`text-sm ${param.trend.startsWith('+') ? 'text-warning' : 'text-success'}`}>
                      {param.trend}
                    </span>
                  </div>
                  
                  <Progress 
                    value={param.status === 'good' ? 75 : param.status === 'warning' ? 90 : 95} 
                    className="h-2"
                  />
                  
                  <div className="flex justify-between text-xs text-muted-foreground">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Real-time Chart */}
          <Card className="data-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Real-time Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 gradient-card rounded-lg flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Activity className="h-12 w-12 text-primary mx-auto animate-pulse" />
                  <div className="space-y-2">
                    <p className="font-medium">Live Data Stream</p>
                    <p className="text-sm text-muted-foreground">
                      Real-time visualization of pH, TDS, and Temperature
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-primary">7.2</div>
                      <div className="text-xs text-muted-foreground">pH</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-warning">445</div>
                      <div className="text-xs text-muted-foreground">TDS</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-success">22.5°C</div>
                      <div className="text-xs text-muted-foreground">Temp</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Table */}
          <Card className="data-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Recent Readings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="grid grid-cols-4 gap-4 text-xs font-medium text-muted-foreground border-b pb-2">
                  <span>Time</span>
                  <span>pH</span>
                  <span>TDS</span>
                  <span>Temp</span>
                </div>
                
                {realtimeData.map((reading, index) => (
                  <div key={index} className="grid grid-cols-4 gap-4 text-sm py-2 hover:bg-muted/20 rounded transition-colors">
                    <span className="font-medium">{reading.time}</span>
                    <span className="text-success">{reading.ph}</span>
                    <span className="text-warning">{reading.tds}</span>
                    <span className="text-primary">{reading.temp}°C</span>
                  </div>
                ))}
                
                <Button variant="outline" className="w-full mt-4">
                  Export Data
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Alerts */}
        {alerts.length > 0 && (
          <Card className="data-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
                Active Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 border-l-4 border-warning"
                  >
                    <AlertTriangle className="h-4 w-4 text-warning mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{alert.message}</p>
                      <p className="text-xs text-muted-foreground">{alert.time}</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Acknowledge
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