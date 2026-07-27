import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { GraduationCap, Code, Cpu, Database, Bug, GitBranch, Languages } from "lucide-react";
import Reveal from "@/components/Reveal";

const About = () => {
  const skills = [
    { name: "React.js", level: 90 },
    { name: "Node.js / Express", level: 85 },
    { name: "JavaScript", level: 88 },
    { name: "Java", level: 78 },
    { name: "Manual & Automated Testing", level: 82 },
    { name: "CI/CD (GitHub Actions)", level: 75 },
    { name: "MongoDB / Oracle DB", level: 80 },
    { name: "C++", level: 75 },
  ];

  const skillGroups = [
    {
      icon: Bug,
      title: "Quality Assurance",
      accent: "text-neon-cyan",
      items: ["Manual & automated testing", "Test case design", "Defect tracking", "Requirements analysis"],
    },
    {
      icon: GitBranch,
      title: "SDLC & CI/CD",
      accent: "text-neon-purple",
      items: ["Agile / Scrum", "GitHub Actions", "Build & test automation", "Docker test environments"],
    },
    {
      icon: Code,
      title: "Development",
      accent: "text-neon-green",
      items: ["React.js, Node.js, MongoDB", "Java, JavaScript, C++", "HTML / CSS / EJS", "Responsive design"],
    },
  ];

  const tools = ["Jira", "Confluence", "GitHub", "Postman", "GitHub Actions", "Docker", "MongoDB", "Oracle Database"];

  const certifications = [
    "JavaScript Essentials",
    "Oracle Database",
    "Networking Basics",
    "Operating System Basics",
  ];

  const coursework = [
    "Software Quality Assurance",
    "Software Project Management",
    "Software Re-Engineering",
    "Software Engineering",
  ];

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-background to-muted/20">
      <div className="container-custom">
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient animate-gradient-pan">About</span> Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Building software with a developer's hands and a tester's eye
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column */}
          <div className="space-y-8">
            <Reveal direction="left">
              <Card className="glass neon-glow hover-lift">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-neon-cyan">Profile</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Software Engineering student with hands-on exposure across the full software
                    development lifecycle and a growing focus on Quality Assurance. Coursework in
                    Software Quality Assurance, Software Project Management and Software
                    Re-Engineering has built a solid grounding in test planning, defect management
                    and process improvement. Practical experience implementing CI/CD pipelines with
                    GitHub Actions and automated unit testing, combined with a full-stack background
                    in React.js, Node.js and Java, gives a developer's perspective on writing
                    testable, maintainable software.
                  </p>

                  <div className="flex items-start gap-3 mb-6">
                    <GraduationCap className="w-5 h-5 text-neon-purple mt-1" />
                    <div>
                      <p className="font-semibold">Bachelor of Science in Software Engineering</p>
                      <p className="text-sm text-muted-foreground">Riphah International University, Lahore</p>
                      <p className="text-sm text-muted-foreground">2022 - 2026</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold mb-3 text-neon-green">Relevant coursework</p>
                    <div className="flex flex-wrap gap-2">
                      {coursework.map((course) => (
                        <Badge key={course} variant="secondary" className="text-xs">
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal direction="left" delay={120}>
              <Card className="glass neon-glow-purple hover-lift">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-neon-purple">Certifications</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {certifications.map((cert) => (
                      <div
                        key={cert}
                        className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                      >
                        <div className="w-2 h-2 bg-neon-purple rounded-full animate-pulse"></div>
                        <span className="font-medium">{cert}</span>
                        <Badge variant="secondary" className="ml-auto">Coursera</Badge>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">3/2024 – Present</p>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal direction="left" delay={200}>
              <Card className="glass hover-lift">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Languages className="w-5 h-5 text-neon-cyan" />
                    <h3 className="text-xl font-bold text-neon-cyan">Languages</h3>
                  </div>
                  <div className="flex gap-3">
                    <Badge variant="outline" className="px-4 py-2">English</Badge>
                    <Badge variant="outline" className="px-4 py-2">Urdu</Badge>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <Reveal direction="right">
              <Card className="glass neon-glow-green hover-lift">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-neon-green">Technical Skills</h3>
                  <div className="space-y-5">
                    {skills.map((skill, index) => (
                      <div key={skill.name} style={{ animationDelay: `${index * 0.08}s` }}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-semibold">{skill.name}</span>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-3" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Reveal>

            <div className="grid gap-4">
              {skillGroups.map((group, i) => {
                const Icon = group.icon;
                return (
                  <Reveal key={group.title} direction="right" delay={i * 100}>
                    <Card className="glass hover-lift">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <Icon className={`w-5 h-5 ${group.accent}`} />
                          <h4 className={`text-lg font-bold ${group.accent}`}>{group.title}</h4>
                        </div>
                        <ul className="grid sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                          {group.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </Reveal>
                );
              })}
            </div>

            <Reveal direction="right" delay={120}>
              <Card className="glass neon-glow hover-lift">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Code className="w-6 h-6 text-neon-cyan" />
                    <h3 className="text-2xl font-bold text-neon-cyan">Tools &amp; Platforms</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {tools.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="text-sm px-4 py-2 border-primary/30 hover:border-primary hover:bg-primary/10 transition-colors hover-scale"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal direction="right" delay={180}>
              <div className="grid grid-cols-2 gap-4">
                <Card className="glass text-center p-6 neon-glow hover-lift">
                  <div className="flex items-center justify-center mb-3">
                    <Cpu className="w-8 h-8 text-neon-purple" />
                  </div>
                  <div className="text-2xl font-bold text-neon-purple">5+</div>
                  <div className="text-sm text-muted-foreground">Projects Built</div>
                </Card>
                <Card className="glass text-center p-6 neon-glow hover-lift">
                  <div className="flex items-center justify-center mb-3">
                    <Database className="w-8 h-8 text-neon-green" />
                  </div>
                  <div className="text-2xl font-bold text-neon-green">4+</div>
                  <div className="text-sm text-muted-foreground">Years Learning</div>
                </Card>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
