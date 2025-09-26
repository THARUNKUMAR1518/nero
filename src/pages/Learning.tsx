import { useState } from "react";
import { BookOpen, Play, ExternalLink, Filter, Beaker, Droplets, ArrowLeft, CheckCircle, AlertCircle, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import waterTreatmentImage from "@/assets/water-treatment.jpg";
import labAnalysisImage from "@/assets/lab-analysis.jpg";
import BackNavigation from "@/components/BackNavigation";

interface TreatmentMethod {
  id: number;
  title: string;
  description: string;
  efficiency: string;
  applications: string[];
  pros: string[];
  cons: string[];
  detailedInfo: {
    process: string;
    components: string[];
    maintenance: string;
    cost: string;
    effectiveness: {
      bacteria: string;
      viruses: string;
      chemicals: string;
      heavyMetals: string;
    };
    bestFor: string[];
    installation: string;
  };
}

const Learning = () => {
  const { t } = useTranslation();
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentMethod | null>(null);
  
  const treatmentMethods = [
    {
      id: 1,
      title: t('learning.treatmentMethods.methods.reverseOsmosis.title'),
      description: t('learning.treatmentMethods.methods.reverseOsmosis.description'),
      efficiency: t('learning.treatmentMethods.methods.reverseOsmosis.efficiency'),
      applications: t('learning.treatmentMethods.methods.reverseOsmosis.applications', { returnObjects: true }) as string[],
      pros: t('learning.treatmentMethods.methods.reverseOsmosis.pros', { returnObjects: true }) as string[],
      cons: t('learning.treatmentMethods.methods.reverseOsmosis.cons', { returnObjects: true }) as string[],
      detailedInfo: {
        process: t('learning.treatmentMethods.methods.reverseOsmosis.process'),
        components: t('learning.treatmentMethods.methods.reverseOsmosis.components', { returnObjects: true }) as string[],
        maintenance: t('learning.treatmentMethods.methods.reverseOsmosis.maintenance'),
        cost: t('learning.treatmentMethods.methods.reverseOsmosis.cost'),
        effectiveness: {
          bacteria: "99.9%",
          viruses: "99.9%",
          chemicals: "95-99%",
          heavyMetals: "99%"
        },
        bestFor: t('learning.treatmentMethods.methods.reverseOsmosis.bestFor', { returnObjects: true }) as string[],
        installation: t('learning.treatmentMethods.methods.reverseOsmosis.installation')
      }
    },
    {
      id: 2,
      title: t('learning.treatmentMethods.methods.uvDisinfection.title'),
      description: t('learning.treatmentMethods.methods.uvDisinfection.description'),
      efficiency: t('learning.treatmentMethods.methods.uvDisinfection.efficiency'),
      applications: t('learning.treatmentMethods.methods.uvDisinfection.applications', { returnObjects: true }) as string[],
      pros: t('learning.treatmentMethods.methods.uvDisinfection.pros', { returnObjects: true }) as string[],
      cons: t('learning.treatmentMethods.methods.uvDisinfection.cons', { returnObjects: true }) as string[],
      detailedInfo: {
        process: t('learning.treatmentMethods.methods.uvDisinfection.process'),
        components: t('learning.treatmentMethods.methods.uvDisinfection.components', { returnObjects: true }) as string[],
        maintenance: t('learning.treatmentMethods.methods.uvDisinfection.maintenance'),
        cost: t('learning.treatmentMethods.methods.uvDisinfection.cost'),
        effectiveness: {
          bacteria: "99.99%",
          viruses: "99.99%",
          chemicals: "0%",
          heavyMetals: "0%"
        },
        bestFor: t('learning.treatmentMethods.methods.uvDisinfection.bestFor', { returnObjects: true }) as string[],
        installation: t('learning.treatmentMethods.methods.uvDisinfection.installation')
      }
    },
    {
      id: 3,
      title: t('learning.treatmentMethods.methods.activatedCarbon.title'),
      description: t('learning.treatmentMethods.methods.activatedCarbon.description'),
      efficiency: t('learning.treatmentMethods.methods.activatedCarbon.efficiency'),
      applications: t('learning.treatmentMethods.methods.activatedCarbon.applications', { returnObjects: true }) as string[],
      pros: t('learning.treatmentMethods.methods.activatedCarbon.pros', { returnObjects: true }) as string[],
      cons: t('learning.treatmentMethods.methods.activatedCarbon.cons', { returnObjects: true }) as string[],
      detailedInfo: {
        process: t('learning.treatmentMethods.methods.activatedCarbon.process'),
        components: t('learning.treatmentMethods.methods.activatedCarbon.components', { returnObjects: true }) as string[],
        maintenance: t('learning.treatmentMethods.methods.activatedCarbon.maintenance'),
        cost: t('learning.treatmentMethods.methods.activatedCarbon.cost'),
        effectiveness: {
          bacteria: "10%",
          viruses: "5%",
          chemicals: "90%",
          heavyMetals: "50%"
        },
        bestFor: t('learning.treatmentMethods.methods.activatedCarbon.bestFor', { returnObjects: true }) as string[],
        installation: t('learning.treatmentMethods.methods.activatedCarbon.installation')
      }
    },
    {
      id: 4,
      title: t('learning.treatmentMethods.methods.chlorination.title'),
      description: t('learning.treatmentMethods.methods.chlorination.description'),
      efficiency: t('learning.treatmentMethods.methods.chlorination.efficiency'),
      applications: t('learning.treatmentMethods.methods.chlorination.applications', { returnObjects: true }) as string[],
      pros: t('learning.treatmentMethods.methods.chlorination.pros', { returnObjects: true }) as string[],
      cons: t('learning.treatmentMethods.methods.chlorination.cons', { returnObjects: true }) as string[],
      detailedInfo: {
        process: t('learning.treatmentMethods.methods.chlorination.process'),
        components: t('learning.treatmentMethods.methods.chlorination.components', { returnObjects: true }) as string[],
        maintenance: t('learning.treatmentMethods.methods.chlorination.maintenance'),
        cost: t('learning.treatmentMethods.methods.chlorination.cost'),
        effectiveness: {
          bacteria: "99%",
          viruses: "95%",
          chemicals: "20%",
          heavyMetals: "0%"
        },
        bestFor: t('learning.treatmentMethods.methods.chlorination.bestFor', { returnObjects: true }) as string[],
        installation: t('learning.treatmentMethods.methods.chlorination.installation')
      }
    },
  ];

  const videoTutorials = [
    {
      id: 1,
      title: "Water Treatment Plant Process",
      duration: "12:45",
      views: "2.3M",
      thumbnail: "🏭",
      description: "Complete walkthrough of municipal water treatment processes",
    },
    {
      id: 2,
      title: "Home Water Filtration Systems",
      duration: "8:32",
      views: "1.8M",
      thumbnail: "🏠",
      description: "Guide to choosing and installing home water filters",
    },
    {
      id: 3,
      title: "Water Quality Testing Methods",
      duration: "15:20",
      views: "956K",
      thumbnail: "🧪",
      description: "Learn how to test water quality parameters at home",
    },
    {
      id: 4,
      title: "Rainwater Harvesting Techniques",
      duration: "10:18",
      views: "1.2M",
      thumbnail: "🌧️",
      description: "Sustainable water collection and purification methods",
    },
  ];

  const articles = [
    {
      title: "Understanding Water Quality Parameters",
      category: "Basics",
      readTime: "5 min",
      description: "Learn about pH, TDS, turbidity, and other key water quality indicators.",
    },
    {
      title: "Emerging Contaminants in Water Supply",
      category: "Research",
      readTime: "8 min",
      description: "Latest research on microplastics, pharmaceuticals, and PFAS in water.",
    },
    {
      title: "Sustainable Water Management Practices",
      category: "Environment",
      readTime: "6 min",
      description: "Eco-friendly approaches to water conservation and treatment.",
    },
  ];

  // Render detailed treatment view
  if (selectedTreatment) {
    return (
      <div className="min-h-screen bg-background">
        <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-8 space-y-4 sm:space-y-8">
          {/* Back Navigation */}
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              onClick={() => setSelectedTreatment(null)}
              className="flex items-center gap-2 text-sm sm:text-base"
            >
              <ArrowLeft className="h-4 w-4" />
              {t('learning.treatmentMethods.backToLearning')}
            </Button>
          </div>

          {/* Treatment Detail Header */}
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 text-white">
            <div className="absolute inset-0">
              <img 
                src={waterTreatmentImage} 
                alt="Water Treatment" 
                className="w-full h-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-purple-900/80 to-teal-900/80"></div>
            </div>
            <div className="relative p-4 sm:p-8 text-center">
              <div className="flex justify-center mb-4 sm:mb-6">
                <div className="p-3 sm:p-4 bg-white/20 rounded-full backdrop-blur-sm">
                  <Beaker className="h-8 w-8 sm:h-12 sm:w-12 text-white" />
                </div>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold mb-3 sm:mb-4">{selectedTreatment.title}</h1>
              <p className="text-sm sm:text-xl mb-3 sm:mb-4 max-w-2xl mx-auto opacity-90 px-2">
                {selectedTreatment.description}
              </p>
              <div className="flex justify-center">
                <Badge className="bg-white/20 text-white border-white/30 text-sm sm:text-lg px-3 py-1 sm:px-4 sm:py-2">
                  {selectedTreatment.efficiency} {t('learning.treatmentMethods.efficiency')}
                </Badge>
              </div>
            </div>
          </div>

          {/* Detailed Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
            {/* Process Overview */}
            <Card className="h-fit">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-600" />
                  {t('learning.treatmentMethods.howItWorks')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{selectedTreatment.detailedInfo.process}</p>
                
                <div>
                  <h4 className="font-semibold mb-2">{t('learning.treatmentMethods.keyComponents')}:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedTreatment.detailedInfo.components.map((component, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">{component}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                    <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">{t('learning.treatmentMethods.costRange')}</h4>
                    <p className="text-green-700 dark:text-green-300 text-sm">{selectedTreatment.detailedInfo.cost}</p>
                  </div>
                  <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">{t('learning.treatmentMethods.maintenance')}</h4>
                    <p className="text-blue-700 dark:text-blue-300 text-sm">{selectedTreatment.detailedInfo.maintenance}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Effectiveness Chart */}
            <Card className="h-fit">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  {t('learning.treatmentMethods.effectivenessAgainst')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(selectedTreatment.detailedInfo.effectiveness).map(([contaminant, effectiveness]) => (
                  <div key={contaminant} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="capitalize font-medium">{t(`learning.treatmentMethods.contaminants.${contaminant}`)}</span>
                      <span className="text-sm font-semibold">{String(effectiveness)}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: String(effectiveness) }}
                      ></div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Applications and Best Use Cases */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{t('learning.treatmentMethods.applications')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {selectedTreatment.applications.map((app, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {app}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-green-600">{t('learning.treatmentMethods.bestFor')}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {selectedTreatment.detailedInfo.bestFor.map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-orange-600">{t('learning.treatmentMethods.installation')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-orange-600 mt-0.5" />
                  <p className="text-sm">{selectedTreatment.detailedInfo.installation}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pros and Cons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-green-600 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  {t('learning.treatmentMethods.advantages')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {selectedTreatment.pros.map((pro, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">{pro}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-red-600 flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  {t('learning.treatmentMethods.limitations')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {selectedTreatment.cons.map((con, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <span className="text-sm">{con}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Back Navigation */}
        <BackNavigation />
        
        {/* Header */}
        <div className="relative overflow-hidden rounded-2xl mb-8">
          <div className="absolute inset-0">
            <img 
              src={waterTreatmentImage} 
              alt="Water Treatment Learning Center" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
          <div className="relative z-10 text-center space-y-4 py-20 px-8">
            <h1 className="text-4xl font-bold text-white">
              {t('learning.title')}
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              {t('learning.subtitle')}
            </p>
          </div>
        </div>

        {/* Treatment Methods */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Filter className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">{t('learning.treatmentMethods.title')}</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {treatmentMethods.map((method) => (
              <Card key={method.id} className="data-card">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{method.title}</CardTitle>
                    <Badge variant="secondary" className="gradient-primary text-primary-foreground">
                      {method.efficiency} Efficiency
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm">{method.description}</p>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-sm mb-2">Applications:</h4>
                      <div className="flex flex-wrap gap-1">
                        {method.applications.map((app, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {app}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <h4 className="font-medium text-sm text-success mb-1">Advantages:</h4>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {method.pros.map((pro, index) => (
                            <li key={index}>• {pro}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium text-sm text-warning mb-1">Limitations:</h4>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {method.cons.map((con, index) => (
                            <li key={index}>• {con}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => setSelectedTreatment(method)}
                  >
                    <Beaker className="h-4 w-4 mr-2" />
                    {t('learning.treatmentMethods.learnMore')}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Video Tutorials */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Play className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Video Tutorials</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {videoTutorials.map((video) => (
              <Card key={video.id} className="data-card hover:scale-105 transition-transform cursor-pointer group">
                <CardContent className="p-0">
                  <div className="relative">
                    <div className="aspect-video bg-gradient-ocean rounded-t-xl flex items-center justify-center text-4xl">
                      {video.thumbnail}
                    </div>
                    <div className="absolute inset-0 bg-black/20 rounded-t-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="h-12 w-12 text-white" />
                    </div>
                    <Badge className="absolute bottom-2 right-2 text-xs">
                      {video.duration}
                    </Badge>
                  </div>
                  
                  <div className="p-4 space-y-2">
                    <h3 className="font-semibold text-sm line-clamp-2">{video.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">{video.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{video.views} views</span>
                      <ExternalLink className="h-3 w-3" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Articles & Resources */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Research Articles</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <Card key={index} className="data-card hover:scale-105 transition-transform cursor-pointer">
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{article.category}</Badge>
                    <span className="text-xs text-muted-foreground">{article.readTime}</span>
                  </div>
                  <h3 className="font-semibold">{article.title}</h3>
                  <p className="text-sm text-muted-foreground">{article.description}</p>
                  <Button variant="ghost" className="w-full p-0 h-auto text-primary hover:text-primary-glow">
                    Read Article →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <Card className="data-card">
          <CardContent className="p-8 text-center space-y-4">
            <Droplets className="h-12 w-12 text-primary mx-auto" />
            <h3 className="text-2xl font-bold">Ready to Implement?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Put your knowledge to practice. Start analyzing your water quality data or monitor live parameters with our professional tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/analysis">
                <Button className="gradient-primary">
                  Start Water Analysis
                </Button>
              </Link>
              <Link to="/live-data">
                <Button variant="outline">
                  View Live Data Monitor
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Learning;