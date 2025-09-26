import { useState, useEffect } from "react";
import { Settings as SettingsIcon, Bell, User, Shield, Download, Upload, Activity, Server, HardDrive, Wifi } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import BackNavigation from "@/components/BackNavigation";

const Settings = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("settings");
  const [systemData, setSystemData] = useState<any>(null);
  const [notifications, setNotifications] = useState({
    qualityAlerts: true,
    systemUpdates: true,
    weeklyReports: false,
    maintenanceReminders: true,
  });

  // Check if we're coming from dashboard with system data
  useEffect(() => {
    if (location.state?.activeTab === 'system') {
      setActiveTab('system');
      const storedSystemData = sessionStorage.getItem('systemData');
      if (storedSystemData) {
        setSystemData(JSON.parse(storedSystemData));
      }
    }
  }, [location.state]);

  const handleNotificationChange = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Back Navigation */}
        <BackNavigation />
        
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent">
            {t('settings.title')}
          </h1>
          <p className="text-xl text-muted-foreground">
            {t('settings.subtitle')}
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 h-auto">
            <TabsTrigger value="settings" className="py-3 px-4">
              <SettingsIcon className="h-4 w-4 mr-2" />
              Application Settings
            </TabsTrigger>
            <TabsTrigger value="system" className="py-3 px-4">
              <Server className="h-4 w-4 mr-2" />
              System Details
            </TabsTrigger>
          </TabsList>

          <TabsContent value="settings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Notification Settings */}
          <Card className="data-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="quality-alerts">Water Quality Alerts</Label>
                    <p className="text-xs text-muted-foreground">
                      Get notified when parameters exceed safe limits
                    </p>
                  </div>
                  <Switch
                    id="quality-alerts"
                    checked={notifications.qualityAlerts}
                    onCheckedChange={() => handleNotificationChange('qualityAlerts')}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="system-updates">System Updates</Label>
                    <p className="text-xs text-muted-foreground">
                      Stay informed about system maintenance
                    </p>
                  </div>
                  <Switch
                    id="system-updates"
                    checked={notifications.systemUpdates}
                    onCheckedChange={() => handleNotificationChange('systemUpdates')}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="weekly-reports">Weekly Reports</Label>
                    <p className="text-xs text-muted-foreground">
                      Receive weekly water quality summaries
                    </p>
                  </div>
                  <Switch
                    id="weekly-reports"
                    checked={notifications.weeklyReports}
                    onCheckedChange={() => handleNotificationChange('weeklyReports')}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="maintenance">Maintenance Reminders</Label>
                    <p className="text-xs text-muted-foreground">
                      Filter replacement and system checks
                    </p>
                  </div>
                  <Switch
                    id="maintenance"
                    checked={notifications.maintenanceReminders}
                    onCheckedChange={() => handleNotificationChange('maintenanceReminders')}
                  />
                </div>
              </div>

              <Button variant="outline" className="w-full">
                Save Preferences
              </Button>
            </CardContent>
          </Card>

          {/* Account & Security */}
          <Card className="data-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Account & Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Account Status</Label>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-success"></div>
                    <span className="text-sm">Active - Professional Plan</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Data Retention</Label>
                  <p className="text-xs text-muted-foreground">
                    Historical data stored for 5 years
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Two-Factor Authentication</Label>
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-success" />
                    <span className="text-sm text-success">Enabled</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Button variant="outline" className="w-full">
                  Change Password
                </Button>
                <Button variant="outline" className="w-full">
                  Privacy Settings
                </Button>
                <Button variant="outline" className="w-full text-destructive hover:text-destructive">
                  Delete Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Data Management */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="data-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Export Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-sm">
                Download your water quality data in various formats for external analysis or backup purposes.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export as CSV
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export as Excel
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export as PDF
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Full Backup
                </Button>
              </div>

              <div className="text-xs text-muted-foreground">
                <p>Last export: March 15, 2024</p>
                <p>Available data: 2019 - Present</p>
              </div>
            </CardContent>
          </Card>

          <Card className="data-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Import Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-sm">
                Import historical water quality data from external sources or previous monitoring systems.
              </p>
              
              <div className="space-y-3">
                <Button variant="outline" className="w-full flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  Import CSV File
                </Button>
                <Button variant="outline" className="w-full flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  Import Excel File
                </Button>
                <Button variant="outline" className="w-full">
                  Connect External API
                </Button>
              </div>

              <div className="text-xs text-muted-foreground">
                <p>Supported formats: CSV, XLSX, XLS</p>
                <p>Maximum file size: 10MB</p>
              </div>
            </CardContent>
          </Card>

              {/* System Information */}
              <Card className="data-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <SettingsIcon className="h-5 w-5" />
                    System Information
                  </CardTitle>
                </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center space-y-2">
                <h4 className="font-medium">Version</h4>
                <p className="text-2xl font-bold text-primary">v2.1.4</p>
                <p className="text-xs text-muted-foreground">Latest</p>
              </div>
              
              <div className="text-center space-y-2">
                <h4 className="font-medium">Uptime</h4>
                <p className="text-2xl font-bold text-success">99.8%</p>
                <p className="text-xs text-muted-foreground">Last 30 days</p>
              </div>
              
              <div className="text-center space-y-2">
                <h4 className="font-medium">Data Points</h4>
                <p className="text-2xl font-bold text-accent">2.4M</p>
                <p className="text-xs text-muted-foreground">Total collected</p>
              </div>
              
              <div className="text-center space-y-2">
                <h4 className="font-medium">Storage Used</h4>
                <p className="text-2xl font-bold text-warning">1.2GB</p>
                <p className="text-xs text-muted-foreground">of 10GB limit</p>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-sm text-muted-foreground">
                <p>© 2024 AquaInsight. All rights reserved.</p>
                <p>Contact support: support@aquainsight.com</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Help & Support
                </Button>
                <Button variant="outline" size="sm">
                  Terms of Service
                </Button>
              </div>
            </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* System Details Tab */}
          <TabsContent value="system" className="space-y-6">
            {systemData ? (
              <>
                {/* System Health Overview */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-success" />
                      System Health Overview
                    </CardTitle>
                    <p className="text-muted-foreground">
                      Overall system health: <span className="font-semibold text-success">{systemData.overallHealth}%</span>
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {systemData.metrics.map((metric: any, index: number) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-medium">{metric.name}</span>
                            <div className="flex items-center gap-2">
                              <span className={`text-sm font-medium ${
                                metric.color === 'success' ? 'text-success' :
                                metric.color === 'warning' ? 'text-warning' : 'text-destructive'
                              }`}>
                                {metric.status}
                              </span>
                              <span className="text-sm text-muted-foreground">{metric.value}%</span>
                            </div>
                          </div>
                          <Progress value={metric.value} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* System Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Server className="h-5 w-5" />
                        System Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">System Uptime</span>
                          <span className="font-medium">{systemData.uptime}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Last Updated</span>
                          <span className="font-medium">
                            {new Date(systemData.lastUpdated).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Maintenance</span>
                          <span className="font-medium text-warning">
                            {systemData.maintenanceScheduled}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <HardDrive className="h-5 w-5" />
                        Performance Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="space-y-1">
                          <p className="text-2xl font-bold text-success">98%</p>
                          <p className="text-xs text-muted-foreground">Sensor Network</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-2xl font-bold text-primary">2.4M</p>
                          <p className="text-xs text-muted-foreground">Data Points</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-2xl font-bold text-warning">78%</p>
                          <p className="text-xs text-muted-foreground">Storage Used</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-2xl font-bold text-success">99.9%</p>
                          <p className="text-xs text-muted-foreground">Uptime</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Server className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No System Data</h3>
                  <p className="text-muted-foreground">
                    Navigate from the dashboard to view detailed system information.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Settings;