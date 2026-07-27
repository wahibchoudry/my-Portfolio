import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, Car, Monitor, Building, Gamepad2, GitBranch } from "lucide-react";
import Reveal from "@/components/Reveal";

const GITHUB = "https://github.com/wahibchoudry";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "CI/CD Pipeline & Automated Testing (OSPROJECTs)",
      description:
        "A GitHub Actions workflow — \"Java Maven CI with Unit Tests\" — that builds the project and runs the unit test suite on every push and pull request.",
      features: [
        "PR validation so changes are tested before merging",
        "Automated unit test suite on every push",
        "Dependency caching for faster builds",
        "Dockerised app for consistent test environments",
      ],
      technologies: ["GitHub Actions", "Java", "Maven", "JUnit", "Docker"],
      icon: GitBranch,
      gradient: "from-primary/20 to-accent/20",
    },
    {
      id: 2,
      title: "MERN Stack Automobile Selling Platform",
      description:
        "A full-featured site for buying and browsing automobiles with admin-only creation and editing controls.",
      features: [
        "Admin-only product creation and editing",
        "Cars, bikes and spare parts marketplace",
        "Responsive UI with real-time content sharing",
        "Manual testing of auth, cart and admin CRUD flows",
      ],
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js"],
      icon: Car,
      gradient: "from-primary/20 to-secondary/20",
    },
    {
      id: 3,
      title: "Operating Systems Simulator",
      description:
        "Interactive simulator showcasing process scheduling algorithms and core OS concepts with dynamic visualisations.",
      features: [
        "FCFS, SJF and Round Robin scheduling",
        "Memory allocation and paging simulation",
        "Semaphores and I/O management visualisation",
        "Outputs validated with structured test cases",
      ],
      technologies: ["JavaScript", "HTML", "CSS", "Canvas API"],
      icon: Monitor,
      gradient: "from-accent/20 to-primary/20",
    },
    {
      id: 4,
      title: "Hotel Management System",
      description:
        "C++ application using core data structures for efficient hotel operations, with tests for edge cases.",
      features: [
        "Linked lists, arrays, stacks and queues",
        "Booking and cancellation workflows",
        "Edge-case test coverage",
        "Memory-optimised data handling",
      ],
      technologies: ["C++", "Data Structures", "Algorithms", "STL"],
      icon: Building,
      gradient: "from-secondary/20 to-primary/20",
    },
    {
      id: 5,
      title: "Object-Oriented Hangman Game",
      description:
        "C++ implementation of the classic Hangman game demonstrating core OOP principles.",
      features: [
        "Encapsulation of game logic",
        "Inheritance across game modes",
        "Polymorphism in scoring systems",
        "Clean, modular architecture",
      ],
      technologies: ["C++", "OOP", "Design Patterns"],
      icon: Gamepad2,
      gradient: "from-accent/20 to-secondary/20",
    },
  ];

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Academic &amp; <span className="text-gradient animate-gradient-pan">Testing Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Work spanning full-stack development, automation pipelines and systems programming
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <Reveal key={project.id} delay={index * 90} direction="scale">
                <Card className="glass hover-lift group relative overflow-hidden h-full">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-50 group-hover:opacity-70 transition-opacity`}
                  />
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-primary/10 to-transparent pointer-events-none" />

                  <CardHeader className="relative">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-primary/20 border border-primary/30 group-hover:scale-110 transition-transform">
                        <IconComponent className="w-8 h-8 text-neon-cyan" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2 group-hover:text-neon-cyan transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="relative space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-neon-purple">Highlights</h4>
                      <ul className="space-y-2">
                        {project.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3 text-sm">
                            <div className="w-1.5 h-1.5 bg-neon-cyan rounded-full mt-2 animate-pulse" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3 text-neon-green">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="text-xs border-accent/30 hover:border-accent hover:bg-accent/10 transition-colors"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <Button size="sm" className="neon-glow hover-lift group/btn" asChild>
                        <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                          View Code
                        </a>
                      </Button>
                    </div>
                  </CardContent>

                  <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-primary/30 transition-colors pointer-events-none" />
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="text-center mt-16" delay={100}>
          <Button size="lg" variant="outline" className="hover-lift border-primary text-neon-cyan hover:bg-primary/10" asChild>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5 mr-2" />
              View All Projects on GitHub
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
