import { Smartphone, Wifi, Download, MessageSquare } from "lucide-react";

const TechSolutions = () => {
  const solutions = [
    {
      icon: Wifi,
      title: "Low Bandwidth Optimization",
      description: "Adaptive streaming technology that automatically adjusts video quality based on your internet speed",
      features: ["Auto quality adjustment", "Progressive loading", "Bandwidth monitoring"]
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Optimized specifically for smartphones since most rural students access education via mobile",
      features: ["Touch-optimized interface", "Vertical video support", "One-hand navigation"]
    },
    {
      icon: Download,
      title: "Offline Access",
      description: "Download content when connected and access it offline. Perfect for limited connectivity areas",
      features: ["Background downloads", "Compressed files", "Sync when online"]
    },
    {
      icon: MessageSquare,
      title: "WhatsApp Integration",
      description: "Receive class reminders, updates, and important announcements directly on WhatsApp",
      features: ["Automated reminders", "Assignment notifications", "Quick links to classes"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-card" id="solutions">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Built for Rural Challenges
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our technology solutions address the unique challenges faced in rural areas, 
            ensuring education reaches every student regardless of their circumstances.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {solutions.map((solution, index) => {
            const IconComponent = solution.icon;
            return (
              <div key={index} className="bg-background rounded-xl p-8 border border-border hover:shadow-lg transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-3">{solution.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{solution.description}</p>
                    <ul className="space-y-2">
                      {solution.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-primary/5 rounded-2xl p-8 max-w-2xl mx-auto border border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Experience the Future of Rural Education?
            </h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of students already learning with our platform optimized for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-medium transition-colors">
                Start Free Trial
              </button>
              <button className="border border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6 py-3 rounded-lg font-medium transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechSolutions;