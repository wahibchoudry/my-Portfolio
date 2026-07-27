import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Linkedin, Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "wahibchoudry78@gmail.com",
      href: "mailto:wahibchoudry78@gmail.com",
      color: "neon-cyan"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+92 316 0186989",
      href: "tel:+923160186989",
      color: "neon-purple"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Lahore, Pakistan",
      href: "#",
      color: "neon-green"
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/wahibchoudry",
      color: "neon-cyan"
    },
    {
      icon: Linkedin,
      label: "LinkedIn", 
      href: "https://www.linkedin.com/in/wahib-choudry-083a16346",
      color: "neon-purple"
    }
  ];

  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-background via-muted/10 to-background">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to collaborate on exciting projects? Let's discuss how we can work together to create something amazing.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="glass neon-glow hover-lift">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-neon-cyan">Let's Connect</h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  I'm always interested in discussing new opportunities, innovative projects, 
                  and potential collaborations. Whether you have a project in mind or just 
                  want to connect, feel free to reach out!
                </p>

                {/* Contact Methods */}
                <div className="space-y-6 mb-8">
                  {contactMethods.map((contact, index) => {
                    const IconComponent = contact.icon;
                    return (
                      <div 
                        key={contact.label}
                        className="flex items-center gap-4 p-4 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors hover-lift"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className={`p-3 rounded-lg bg-${contact.color}/20 border border-${contact.color}/30`}>
                          <IconComponent className={`w-5 h-5 text-${contact.color}`} />
                        </div>
                        <div>
                          <p className="font-medium">{contact.label}</p>
                          <a 
                            href={contact.href}
                            className={`text-${contact.color} hover:underline transition-colors`}
                          >
                            {contact.value}
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Social Links */}
                <div>
                  <h4 className="font-semibold mb-4 text-neon-purple">Follow Me</h4>
                  <div className="flex gap-4">
                    {socialLinks.map((social, index) => {
                      const IconComponent = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`p-3 rounded-lg bg-${social.color}/20 border border-${social.color}/30 hover:bg-${social.color}/30 transition-colors hover-lift group`}
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <IconComponent className={`w-6 h-6 text-${social.color} group-hover:scale-110 transition-transform`} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="glass neon-glow-green hover-lift">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-neon-green">Send Message</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Name</label>
                      <Input 
                        placeholder="Your Name"
                        className="glass border-neon-green/30 focus:border-neon-green focus:ring-neon-green/20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <Input 
                        type="email"
                        placeholder="your.email@example.com"
                        className="glass border-neon-green/30 focus:border-neon-green focus:ring-neon-green/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Subject</label>
                    <Input 
                      placeholder="Project Discussion / Collaboration Opportunity"
                      className="glass border-neon-green/30 focus:border-neon-green focus:ring-neon-green/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <Textarea 
                      placeholder="Tell me about your project or how we can collaborate..."
                      rows={6}
                      className="glass border-neon-green/30 focus:border-neon-green focus:ring-neon-green/20 resize-none"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full neon-glow-green hover-lift group"
                  >
                    <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Quick Response Promise */}
            <div className="mt-6 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-cyan/10 border border-neon-cyan/30">
                <div className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse"></div>
                <span className="text-sm text-neon-cyan">Usually responds within 24 hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;