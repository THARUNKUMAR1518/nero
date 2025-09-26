import { Activity, Droplets, AlertTriangle, TrendingUp, Eye, BookOpen, BarChart3, Settings, Bell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import heroImage from "@/assets/hero-dashboard.jpg";

const Dashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const metrics = [
    {
      title: t('dashboard.metrics.waterQualityScore'),
      value: "85%",
      change: "+5%",
      icon: Droplets,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: t('dashboard.metrics.totalSamples'),
      value: "1,247",
      change: "+12%",
      icon: Activity,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: t('dashboard.metrics.alertsThisWeek'),
      value: "3",
      change: "-2",
      icon: AlertTriangle,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: t('dashboard.metrics.analysisReports'),
      value: "156",
      change: "+8%",
      icon: TrendingUp,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
  ];

  const quickActions = [
    {
      title: t('dashboard.quickActions.uploadWaterData.title'),
      description: t('dashboard.quickActions.uploadWaterData.description'),
      href: "/analysis",
      icon: BarChart3,
      color: "gradient-primary",
    },
    {
      title: t('dashboard.quickActions.viewLiveData.title'),
      description: t('dashboard.quickActions.viewLiveData.description'),
      href: "/live-data",
      icon: Eye,
      color: "gradient-ocean",
    },
    {
      title: t('dashboard.quickActions.learningCenter.title'),
      description: t('dashboard.quickActions.learningCenter.description'),
      href: "/learning",
      icon: BookOpen,
      color: "bg-success",
    },
  ];

  const recentAlerts = [
    { id: 1, message: "High TDS detected in Sample #1247", severity: "warning", time: "2 hours ago" },
    { id: 2, message: "pH level optimal in all regions", severity: "success", time: "4 hours ago" },
    { id: 3, message: "Turbidity spike in Zone A", severity: "error", time: "6 hours ago" },
  ];

  // Enhanced alert data for the alerts page
  const allAlerts = [
    { id: 1, message: "High TDS detected in Sample #1247", severity: "warning", time: "2 hours ago", location: "Zone B", parameter: "TDS", value: "520 mg/L" },
    { id: 2, message: "pH level optimal in all regions", severity: "success", time: "4 hours ago", location: "All Zones", parameter: "pH", value: "7.2" },
    { id: 3, message: "Turbidity spike in Zone A", severity: "error", time: "6 hours ago", location: "Zone A", parameter: "Turbidity", value: "4.2 NTU" },
    { id: 4, message: "Chlorine levels below threshold", severity: "warning", time: "8 hours ago", location: "Zone C", parameter: "Chlorine", value: "0.15 mg/L" },
    { id: 5, message: "Temperature within normal range", severity: "success", time: "12 hours ago", location: "All Zones", parameter: "Temperature", value: "22°C" },
    { id: 6, message: "Bacterial count elevated", severity: "error", time: "1 day ago", location: "Zone D", parameter: "E.coli", value: "15 CFU/100mL" },
  ];

  // System health data
  const systemMetrics = [
    { name: "Sensor Network", value: 98, status: "Excellent", color: "success" },
    { name: "Data Processing", value: 95, status: "Very Good", color: "success" },
    { name: "Storage Capacity", value: 78, status: "Good", color: "warning" },
    { name: "Network Connectivity", value: 92, status: "Very Good", color: "success" },
    { name: "Power Supply", value: 100, status: "Optimal", color: "success" },
    { name: "Backup Systems", value: 85, status: "Good", color: "success" },
  ];

  const handleViewAllAlerts = () => {
    // Create alerts page content and navigate
    const alertsPageData = {
      alerts: allAlerts,
      totalAlerts: allAlerts.length,
      criticalAlerts: allAlerts.filter(alert => alert.severity === "error").length,
      warningAlerts: allAlerts.filter(alert => alert.severity === "warning").length,
    };
    
    // Store in sessionStorage for the alerts page
    sessionStorage.setItem('alertsData', JSON.stringify(alertsPageData));
    
    // Navigate to analysis page with alerts tab
    navigate('/analysis', { state: { activeTab: 'alerts' } });
  };

  const handleSystemDetails = () => {
    // Create system details data and navigate
    const systemData = {
      metrics: systemMetrics,
      lastUpdated: new Date().toISOString(),
      overallHealth: 91,
      uptime: "99.9%",
      maintenanceScheduled: "Next maintenance: March 15, 2025",
    };
    
    // Store in sessionStorage for the system page
    sessionStorage.setItem('systemData', JSON.stringify(systemData));
    
    // Navigate to settings page with system tab
    navigate('/settings', { state: { activeTab: 'system' } });
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl">
          <div className="absolute inset-0">
            <img 
              src={heroImage} 
              alt="Water Quality Monitoring" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
          <div className="relative z-10 text-center space-y-4 py-24 px-8">
            <h1 className="text-4xl md:text-6xl font-bold text-white animate-fade-in">
              {t('dashboard.title')}
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto animate-slide-up">
              {t('dashboard.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link to="/analysis">
                <Button size="lg" className="bg-white text-black dark:text-primary hover:bg-white/90 w-full sm:w-auto">
                  {t('dashboard.getStarted')}
                </Button>
              </Link>
              <Link to="/live-data">
                <Button size="lg" variant="outline" className="text-black dark:text-white border-white hover:bg-white/10 w-full sm:w-auto">
                  {t('dashboard.viewAll')}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up">
          {metrics.map((metric, index) => (
            <Card key={index} className="data-card hover:scale-105 transition-transform">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-2xl font-bold">{metric.value}</p>
                      <span className={`text-sm ${metric.color}`}>{metric.change}</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-full ${metric.bgColor}`}>
                    <metric.icon className={`h-6 w-6 ${metric.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
          {quickActions.map((action, index) => (
            <Link key={index} to={action.href}>
              <Card className="data-card hover:scale-105 transition-all group cursor-pointer">
                <CardContent className="p-6 text-center space-y-4">
                  <div className={`w-16 h-16 ${action.color} rounded-full mx-auto flex items-center justify-center group-hover:animate-glow`}>
                    <action.icon className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{action.title}</h3>
                    <p className="text-muted-foreground text-sm">{action.description}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Recent Activity & System Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-up">
          {/* Recent Alerts */}
          <Card className="data-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
                Recent Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  <div
                    className={`w-2 h-2 rounded-full mt-2 ${
                      alert.severity === "error"
                        ? "bg-destructive"
                        : alert.severity === "warning"
                        ? "bg-warning"
                        : "bg-success"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">{alert.time}</p>
                  </div>
                </div>
              ))}
              <Button 
                variant="outline" 
                className="w-full hover:bg-warning/10 hover:border-warning/50 transition-colors"
                onClick={handleViewAllAlerts}
              >
                <Bell className="h-4 w-4 mr-2" />
                View All Alerts
              </Button>
            </CardContent>
          </Card>

          {/* System Health */}
          <Card className="data-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-success" />
                System Health
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Sensor Network</span>
                  <span className="text-success">98% Online</span>
                </div>
                <Progress value={98} className="h-2" />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Data Processing</span>
                  <span className="text-success">95% Efficiency</span>
                </div>
                <Progress value={95} className="h-2" />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Storage Capacity</span>
                  <span className="text-warning">78% Used</span>
                </div>
                <Progress value={78} className="h-2" />
              </div>
              <Button 
                variant="outline" 
                className="w-full hover:bg-success/10 hover:border-success/50 transition-colors"
                onClick={handleSystemDetails}
              >
                <Settings className="h-4 w-4 mr-2" />
                System Details
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;