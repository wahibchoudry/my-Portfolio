import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Github, Linkedin, Mail, MapPin, Phone, FileText } from "lucide-react";

const ROLES = [
  "AI Automation Engineer",
  "n8n & GoHighLevel Workflows",
  "Lead Capture & Follow-up Systems",
  "Full-Stack & QA Background",
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentRole = ROLES[currentRoleIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (isTyping) {
      if (displayText.length < currentRole.length) {
        timeoutId = setTimeout(() => {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        }, 90);
      } else {
        timeoutId = setTimeout(() => setIsTyping(false), 1800);
      }
    } else {
      if (displayText.length > 0) {
        timeoutId = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 40);
      } else {
        setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
        setIsTyping(true);
      }
    }

    return () => clearTimeout(timeoutId);
  }, [displayText, currentRoleIndex, isTyping]);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-neon-cyan/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-neon-green/5 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      {/* Animated grid */}
      <div className="absolute inset-0 grid-fade animate-grid-drift opacity-40" aria-hidden="true" />

      {/* Matrix Rain Effect */}
      <div className="absolute inset-0 overflow-hidden opacity-5" aria-hidden="true">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-neon-cyan text-xs font-mono animate-matrix-rain"
            style={{
              left: `${i * 5}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + (i % 4)}s`
            }}
          >
            {[...Array(20)].map((_, j) => (
              <div key={j} className="block">
                {(i + j) % 2 === 0 ? "1" : "0"}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="container-custom text-center z-10">
        <div className="max-w-4xl mx-auto">
          {/* Availability pill */}
          <div className="mb-6 animate-slide-up flex justify-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-neon-green border border-accent/30">
              <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
              Open to AI automation work — n8n &amp; GoHighLevel
            </span>
          </div>

          {/* Main Heading */}
          <div className="mb-6 animate-slide-up">
            <h1 className="text-6xl md:text-8xl font-bold mb-4 tracking-tight">
              <span className="text-gradient animate-gradient-pan">WAHIB</span>
              <br />
              <span className="text-foreground">ALI</span>
            </h1>
          </div>

          {/* Typing Animation */}
          <div className="mb-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="h-16 flex items-center justify-center">
              <h2 className="text-2xl md:text-3xl font-semibold text-neon-cyan">
                {displayText}
                <span className="animate-pulse">|</span>
              </h2>
            </div>
          </div>

          {/* Description */}
          <div className="mb-12 animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              I build <span className="text-neon-cyan font-semibold">lead capture</span>,{" "}
              <span className="text-neon-green font-semibold">follow-up</span> and{" "}
              <span className="text-neon-purple font-semibold">chatbot</span> workflows in n8n and
              GoHighLevel — on top of a software engineering background in React.js, Node.js and QA
              automation. The demos below use sample data and each one says what it doesn't do.
            </p>
          </div>

          {/* Contact Info */}
          <div className="mb-12 animate-slide-up" style={{ animationDelay: "0.6s" }}>
            <div className="flex flex-wrap justify-center gap-6 text-sm md:text-base">
              <div className="flex items-center gap-2 glass rounded-full px-4 py-2 neon-glow hover-lift">
                <MapPin className="w-4 h-4 text-neon-cyan" />
                <span>Lahore, Pakistan</span>
              </div>
              <a href="tel:+923160186989" className="flex items-center gap-2 glass rounded-full px-4 py-2 neon-glow-purple hover-lift">
                <Phone className="w-4 h-4 text-neon-purple" />
                <span>+92 316 0186989</span>
              </a>
              <a href="mailto:wahibchoudry78@gmail.com" className="flex items-center gap-2 glass rounded-full px-4 py-2 neon-glow-green hover-lift">
                <Mail className="w-4 h-4 text-neon-green" />
                <span>wahibchoudry78@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up" style={{ animationDelay: "0.8s" }}>
            <Button variant="default" size="lg" className="neon-glow hover-lift group" onClick={() => scrollTo("automation")}>
              <FileText className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
              See Automation Demos
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="hover-lift group border-secondary text-neon-purple hover:bg-secondary/10"
              asChild
            >
              <a href="https://www.linkedin.com/in/wahib-choudry-083a16346" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Connect With Me
              </a>
            </Button>
            <Button variant="ghost" size="lg" className="hover-lift group" asChild>
              <a href="https://github.com/wahibchoudry" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                GitHub
              </a>
            </Button>
          </div>

          {/* Scroll Indicator */}
          <button onClick={() => scrollTo("about")} className="animate-bounce block mx-auto" aria-label="Scroll to about section">
            <ChevronDown className="w-8 h-8 mx-auto text-neon-cyan animate-glow" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
