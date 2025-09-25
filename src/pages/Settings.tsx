import { useState } from "react";
import { Settings as SettingsIcon, Globe, Bell, User, Shield, Download, Upload } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

const Settings = () => {
  const [language, setLanguage] = useState("english");
  const [notifications, setNotifications] = useState({
    qualityAlerts: true,
    systemUpdates: true,
    weeklyReports: false,
    maintenanceReminders: true,
  });

  const languages = [
    { code: "english", name: "English", flag: "🇺🇸" },
    { code: "assamese", name: "অসমীয়া (Assamese)", flag: "🇮🇳" },
    { code: "bengali", name: "বাংলা (Bengali)", flag: "🇧🇩" },
    { code: "hindi", name: "हिन्दी (Hindi)", flag: "🇮🇳" },
  ];

  const handleNotificationChange = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent">
            Settings & Preferences
          </h1>
          <p className="text-xl text-muted-foreground">
            Customize your water quality monitoring experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Language Preferences */}
          <Card className="data-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Language Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="language-select">Interface Language</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger id="language-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        <div className="flex items-center gap-2">
                          <span>{lang.flag}</span>
                          <span>{lang.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">Regional Settings</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• Date format: DD/MM/YYYY</p>
                  <p>• Time format: 24-hour</p>
                  <p>• Temperature: Celsius (°C)</p>
                  <p>• Number format: Indian</p>
                </div>
              </div>

              <Button className="w-full gradient-primary">
                Apply Language Settings
              </Button>
            </CardContent>
          </Card>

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
        </div>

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
      </main>
    </div>
  );
};

export default Settings;