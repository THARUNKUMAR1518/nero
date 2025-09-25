import { useState } from "react";
import { BarChart3, Calendar, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslation } from "react-i18next";

const Analysis = () => {
  const { t } = useTranslation();
  const [selectedYear, setSelectedYear] = useState("2024");

  const sampleData = {
    "2024": { ph: 7.2, tds: 450, turbidity: 0.8, chlorine: 1.5 },
    "2023": { ph: 7.1, tds: 480, turbidity: 1.2, chlorine: 1.3 },
    "2022": { ph: 6.9, tds: 520, turbidity: 1.5, chlorine: 1.1 },
  };

  const chartData = [
    { month: "Jan", ph: 7.1, tds: 420, turbidity: 0.9 },
    { month: "Feb", ph: 7.3, tds: 450, turbidity: 0.7 },
    { month: "Mar", ph: 7.2, tds: 440, turbidity: 0.8 },
    { month: "Apr", ph: 7.0, tds: 480, turbidity: 1.1 },
    { month: "May", ph: 7.4, tds: 430, turbidity: 0.6 },
    { month: "Jun", ph: 7.2, tds: 450, turbidity: 0.8 },
  ];



  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent">
            {t('analysis.title')}
          </h1>
          <p className="text-xl text-muted-foreground">
            {t('analysis.subtitle')}
          </p>
        </div>

        <Tabs defaultValue="analysis" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="analysis">Analysis Results</TabsTrigger>
            <TabsTrigger value="comparison">Year Comparison</TabsTrigger>
          </TabsList>

          {/* Analysis Results Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Parameter Cards */}
              <Card className="data-card">
                <CardHeader>
                  <CardTitle className="text-lg">pH Level</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold text-success">7.2</div>
                    <div className="text-sm text-muted-foreground">Optimal Range: 6.5-8.5</div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-success h-2 rounded-full" style={{ width: "80%" }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="data-card">
                <CardHeader>
                  <CardTitle className="text-lg">TDS Level</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold text-warning">450</div>
                    <div className="text-sm text-muted-foreground">mg/L (Target: &lt;500)</div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-warning h-2 rounded-full" style={{ width: "90%" }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="data-card">
                <CardHeader>
                  <CardTitle className="text-lg">Turbidity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold text-success">0.8</div>
                    <div className="text-sm text-muted-foreground">NTU (Target: &lt;1.0)</div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-success h-2 rounded-full" style={{ width: "75%" }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Chart Visualization */}
            <Card className="data-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Monthly Trend Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80 flex items-center justify-center gradient-card rounded-lg">
                  <div className="text-center space-y-4">
                    <BarChart3 className="h-16 w-16 text-primary mx-auto" />
                    <p className="text-muted-foreground">
                      Interactive chart showing pH, TDS, and Turbidity trends over the past 6 months
                    </p>
                    <Button variant="outline">
                      Generate Detailed Report
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Comparison Tab */}
          <TabsContent value="comparison" className="space-y-6">
            <Card className="data-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Year-over-Year Comparison
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-4">
                  <div className="space-y-2">
                    <Label>Select Year</Label>
                    <Select value={selectedYear} onValueChange={setSelectedYear}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2023">2023</SelectItem>
                        <SelectItem value="2022">2022</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {Object.entries(sampleData[selectedYear as keyof typeof sampleData]).map(([param, value]) => (
                    <div key={param} className="metric-card">
                      <div className="text-2xl font-bold text-primary">{value}</div>
                      <div className="text-sm font-medium uppercase">{param}</div>
                      <div className="text-xs text-muted-foreground">
                        {selectedYear} Average
                      </div>
                    </div>
                  ))}
                </div>

                <div className="h-64 gradient-card rounded-lg flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <TrendingUp className="h-12 w-12 text-primary mx-auto" />
                    <p className="text-muted-foreground">
                      Comparison chart for {selectedYear} vs previous years
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Analysis;