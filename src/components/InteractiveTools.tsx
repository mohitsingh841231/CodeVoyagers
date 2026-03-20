import { Button } from "@/components/ui/button";
import { MessageCircle, BarChart3, HelpCircle, Zap } from "lucide-react";

const InteractiveTools = () => {
  const tools = [
    {
      icon: MessageCircle,
      title: "Live Chat & Q&A",
      description: "Real-time messaging during classes with instant teacher responses",
      color: "text-primary"
    },
    {
      icon: BarChart3,
      title: "Live Polls & Surveys",
      description: "Interactive polling to keep students engaged and gather feedback",
      color: "text-secondary"
    },
    {
      icon: HelpCircle,
      title: "MCQ Quizzes",
      description: "Instant quizzes with immediate results and explanations",
      color: "text-accent"
    },
    {
      icon: Zap,
      title: "Gamification",
      description: "Earn points, badges, and compete with classmates",
      color: "text-warning"
    }
  ];

  return (
    <section className="py-20 bg-background" id="tools">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Interactive Learning Tools
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Keep students engaged with real-time interaction tools designed for seamless participation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto mb-12">
          {tools.map((tool, index) => {
            const IconComponent = tool.icon;
            return (
              <div key={index} className="text-center p-6 rounded-xl bg-card border border-border hover:shadow-md transition-all duration-300">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4 ${tool.color}`}>
                  <IconComponent className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{tool.title}</h3>
                <p className="text-muted-foreground">{tool.description}</p>
              </div>
            );
          })}
        </div>

        {/* Demo Section */}
        <div className="bg-gradient-card rounded-2xl p-8 max-w-4xl mx-auto border border-border">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Experience Interactive Learning
            </h3>
            <p className="text-muted-foreground mb-6">
              Try our interactive tools in a live demo session
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-background rounded-lg p-6 border border-border">
              <h4 className="font-semibold text-foreground mb-3">Quick Poll</h4>
              <p className="text-sm text-muted-foreground mb-4">What's your preferred learning time?</p>
              <div className="space-y-2">
                {["Morning (6-10 AM)", "Afternoon (2-6 PM)", "Evening (7-10 PM)"].map((option, idx) => (
                  <button key={idx} className="w-full text-left p-2 rounded bg-muted hover:bg-muted/80 transition-colors">
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-background rounded-lg p-6 border border-border">
              <h4 className="font-semibold text-foreground mb-3">Live Chat</h4>
              <div className="space-y-3 text-sm">
                <div className="bg-primary/10 p-2 rounded">
                  <span className="font-medium">Teacher:</span> Today we'll learn about equations
                </div>
                <div className="bg-muted p-2 rounded">
                  <span className="font-medium">Student:</span> Can you explain the first step?
                </div>
                <div className="bg-primary/10 p-2 rounded">
                  <span className="font-medium">Teacher:</span> Of course! Let me show you...
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button variant="default" size="lg">
              Start Interactive Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveTools;