import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/wahibchoudry",
      label: "GitHub"
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/wahib-choudry-083a16346",
      label: "LinkedIn"
    },
    {
      icon: Mail,
      href: "mailto:wahibchoudry78@gmail.com",
      label: "Email"
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-gradient-to-t from-muted/20 to-background border-t border-border/30">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute -top-40 left-10 w-80 h-80 bg-neon-purple/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -top-40 right-10 w-80 h-80 bg-neon-cyan/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }}></div>
      </div>

      <div className="container-custom relative">
        <div className="py-12">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            
            {/* Left Section - Branding */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">
                <span className="text-gradient">Wahib</span> Ali
              </h3>
              <p className="text-muted-foreground">
                Full-Stack Web Developer
              </p>
            </div>

            {/* Center Section - Social Links */}
            <div className="flex justify-center space-x-6">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full glass border border-neon-cyan/30 hover:border-neon-cyan hover:bg-neon-cyan/10 transition-all duration-300 hover-lift group neon-glow"
                    style={{ animationDelay: `${index * 0.1}s` }}
                    aria-label={social.label}
                  >
                    <IconComponent className="w-5 h-5 text-neon-cyan group-hover:scale-110 transition-transform" />
                  </a>
                );
              })}
            </div>

            {/* Right Section - Back to Top */}
            <div className="text-center md:text-right">
              <Button
                onClick={scrollToTop}
                variant="outline"
                size="sm"
                className="border-neon-purple text-neon-purple hover:bg-neon-purple/10 hover-lift group"
              >
                <ArrowUp className="w-4 h-4 mr-2 group-hover:-translate-y-1 transition-transform" />
                Back to Top
              </Button>
            </div>
          </div>

          {/* Divider */}
          <div className="my-8">
            <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <span>© {currentYear} Wahib Ali. Made with</span>
              <Heart className="w-4 h-4 text-red-500 animate-pulse" />
              <span>using React & TypeScript</span>
            </div>
            
            <div className="flex items-center gap-4">
              <span>Available for freelance work</span>
              <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-4 left-4">
        <div className="w-2 h-2 bg-neon-cyan rounded-full animate-ping"></div>
      </div>
      <div className="absolute top-8 right-8">
        <div className="w-1 h-1 bg-neon-purple rounded-full animate-ping" style={{ animationDelay: "1s" }}></div>
      </div>
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
        <div className="w-1.5 h-1.5 bg-neon-green rounded-full animate-ping" style={{ animationDelay: "2s" }}></div>
      </div>
    </footer>
  );
};

export default Footer;