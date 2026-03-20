import FeatureCard from "./FeatureCard";
import liveClassesIcon from "@/assets/live-classes-icon.jpg";
import recordedLecturesIcon from "@/assets/recorded-lectures-icon.jpg";
import digitalNotesIcon from "@/assets/digital-notes-icon.jpg";

const Features = () => {
  const features = [
    {
      title: "Live Classes",
      description: "Join interactive live sessions with adaptive streaming that works even on slow connections.",
      icon: liveClassesIcon,
      features: [
        "HD video with auto-quality adjustment",
        "Audio-only mode for low bandwidth",
        "Real-time chat and Q&A",
        "Screen sharing and whiteboard",
        "Class recordings automatically saved"
      ],
      buttonText: "Join Live Session",
      variant: "primary" as const
    },
    {
      title: "Recorded Lectures",
      description: "Access comprehensive library of video lessons optimized for mobile viewing and offline access.",
      icon: recordedLecturesIcon,
      features: [
        "Compressed videos for faster loading",
        "Multiple quality options (480p to 1080p)",
        "Downloadable for offline viewing",
        "Subtitles in multiple languages",
        "Progress tracking and bookmarks"
      ],
      buttonText: "Browse Library",
      variant: "secondary" as const
    },
    {
      title: "Digital Notes & Assignments",
      description: "Complete digital learning ecosystem with notes, assignments, and progress tracking.",
      icon: digitalNotesIcon,
      features: [
        "Interactive PDF notes and materials",
        "Assignment submission via mobile",
        "Automatic grading for MCQs",
        "Progress reports for students",
        "Offline sync when internet returns"
      ],
      buttonText: "Access Materials",
      variant: "accent" as const
    }
  ];

  return (
    <section className="py-20 bg-muted/30" id="features">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Everything You Need to Learn
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our platform is designed specifically for rural areas, ensuring quality education 
            reaches every student regardless of their internet connection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;