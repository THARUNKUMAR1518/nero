import { Activity, Droplets, AlertTriangle, TrendingUp, Eye, BookOpen, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import heroImage from "@/assets/hero-dashboard.jpg";

const Dashboard = () => {
  const { t } = useTranslation();
  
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

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl">
          <div className="absolute inset-0">
            <img 
              src={heroImage} 
              alt="Water Quality Monitoring Dashboard" 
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
              <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                {t('dashboard.getStarted')}
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                {t('dashboard.viewAll')}
              </Button>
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
              <Button variant="outline" className="w-full">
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
              <Button variant="outline" className="w-full">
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