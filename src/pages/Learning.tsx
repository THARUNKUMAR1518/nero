import { BookOpen, Play, ExternalLink, Filter, Beaker, Droplets } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import waterTreatmentImage from "@/assets/water-treatment.jpg";
import labAnalysisImage from "@/assets/lab-analysis.jpg";

const Learning = () => {
  const treatmentMethods = [
    {
      id: 1,
      title: "Reverse Osmosis (RO)",
      description: "Removes dissolved salts, minerals, and contaminants through semi-permeable membrane filtration.",
      efficiency: "99%",
      applications: ["Desalination", "Industrial", "Residential"],
      pros: ["Removes most contaminants", "Consistent quality"],
      cons: ["Wastes water", "Removes beneficial minerals"],
    },
    {
      id: 2,
      title: "UV Disinfection",
      description: "Uses ultraviolet light to destroy bacteria, viruses, and other microorganisms.",
      efficiency: "99.9%",
      applications: ["Municipal", "Healthcare", "Food Industry"],
      pros: ["No chemicals needed", "Fast treatment", "Environmentally safe"],
      cons: ["No residual protection", "Requires pre-filtration"],
    },
    {
      id: 3,
      title: "Activated Carbon Filtration",
      description: "Adsorbs organic compounds, chlorine, and improves taste and odor.",
      efficiency: "85%",
      applications: ["Household", "Industrial", "Aquarium"],
      pros: ["Improves taste/odor", "Cost effective", "Easy maintenance"],
      cons: ["Doesn't remove bacteria", "Requires replacement"],
    },
    {
      id: 4,
      title: "Chlorination",
      description: "Chemical disinfection using chlorine to eliminate pathogens and provide residual protection.",
      efficiency: "95%",
      applications: ["Municipal", "Swimming pools", "Emergency"],
      pros: ["Residual protection", "Cost effective", "Proven technology"],
      cons: ["Chemical taste", "Byproduct formation", "Not effective against all pathogens"],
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

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 space-y-8">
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
              Water Treatment Learning Center
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Master water treatment technologies, learn from expert tutorials, and stay updated with the latest in water quality science
            </p>
          </div>
        </div>

        {/* Treatment Methods */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Filter className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Water Treatment Methods</h2>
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
                  
                  <Button variant="outline" className="w-full">
                    <Beaker className="h-4 w-4 mr-2" />
                    Learn More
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
              <Button className="gradient-primary">
                Start Water Analysis
              </Button>
              <Button variant="outline">
                View Live Data Monitor
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Learning;