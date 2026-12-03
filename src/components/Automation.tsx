import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Workflow, Bot, Clock, ExternalLink, Linkedin, Github } from "lucide-react";
import Reveal from "@/components/Reveal";

const FIVERR_FOLLOWUP = "https://www.fiverr.com/s/ZodBb7a";
const FIVERR_CHATBOT = "https://www.fiverr.com/s/0DK944r";
const FIVERR_CAPTURE = "https://www.fiverr.com/s/kX2xqPy";
const LINKEDIN = "https://www.linkedin.com/in/wahib-choudry-083a16346";
const GITHUB = "https://github.com/wahibchoudry";
const CONTRA = "https://contra.com/wahib_ali_44mbpy94/about";

const demos = [
  {
    id: 1,
    title: "Lead capture with scoring and a review list",
    description:
      "A form submission is validated and scored, then routed hot or warm into Google Sheets. Leads with no usable contact go to a needs-review list instead of the follow-up list.",
    note: "Demo with sample data. No CRM sync, no paid enrichment.",
    video: "/demos/demo-1-lead-capture.mp4",
    poster: "/demos/poster-demo-1.png",
    tools: ["n8n", "Webhooks", "Google Sheets"],
    icon: Workflow,
    gig: FIVERR_CAPTURE,
  },
  {
    id: 2,
    title: "AI chatbot with human handoff",
    description:
      "Answers routine questions and collects name, contact and need. The moment someone asks for a person or mentions a refund, it stops and raises a timestamped alert for the team.",
    note: "Demo with sample data. Reply step is rule-based; the LLM slot is marked on the canvas.",
    video: "/demos/demo-2-chatbot-handoff.mp4",
    poster: "/demos/poster-demo-2.png",
    tools: ["n8n", "LLM API", "Webhooks"],
    icon: Bot,
    gig: FIVERR_CHATBOT,
  },
  {
    id: 3,
    title: "Follow-up that stops on reply",
    description:
      "New lead, wait, check for a reply, follow-up one, wait, check again, follow-up two, then dormant with a reason. The moment a reply is logged the sequence stops.",
    note: "Demo with sample data. Test waits are 30 seconds; sends are placeholders, no inbox connected.",
    video: "/demos/demo-3-followup.mp4",
    poster: "/demos/poster-demo-3.png",
    tools: ["n8n", "Google Sheets", "Webhooks"],
    icon: Clock,
    gig: FIVERR_FOLLOWUP,
  },
];

const Automation = () => {
  return (
    <section id="automation" className="section-padding bg-gradient-to-br from-muted/20 to-background">
      <div className="container-custom">
        <Reveal className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-neon-green border border-accent/30 mb-6">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            Available for AI automation work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            AI Automation Engineer |{" "}
            <span className="text-gradient animate-gradient-pan">n8n &amp; GoHighLevel</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Lead capture, follow-up and chatbot workflows for small businesses and agencies.
            Every project below is a working demo built with sample data, and each one states what it does not do.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {demos.map((demo, index) => {
            const Icon = demo.icon;
            return (
              <Reveal key={demo.id} delay={index * 90} direction="scale">
                <Card className="glass hover-lift group relative overflow-hidden h-full flex flex-col">
                  <div className="relative">
                    <video
                      className="w-full aspect-[4/3] object-contain bg-black"
                      controls
                      preload="metadata"
                      poster={demo.poster}
                      aria-label={`${demo.title} - demo with sample data`}
                    >
                      <source src={demo.video} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-background/85 text-[11px] font-medium text-neon-green border border-accent/30">
                      Demo with sample data
                    </span>
                  </div>

                  <CardHeader className="relative">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-primary/20 border border-primary/30">
                        <Icon className="w-6 h-6 text-neon-cyan" />
                      </div>
                      <h3 className="text-lg font-bold leading-snug group-hover:text-neon-cyan transition-colors">
                        {demo.title}
                      </h3>
                    </div>
                  </CardHeader>

                  <CardContent className="relative flex flex-col flex-1 gap-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">{demo.description}</p>
                    <p className="text-xs text-muted-foreground/80 italic">{demo.note}</p>

                    <div className="flex flex-wrap gap-2">
                      {demo.tools.map((tool) => (
                        <Badge
                          key={tool}
                          variant="outline"
                          className="text-xs border-accent/30"
                        >
                          {tool}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-auto pt-2">
                      <Button size="sm" variant="outline" className="hover-lift group/btn" asChild>
                        <a href={demo.gig} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                          See it on Fiverr
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="text-center mt-16" delay={100}>
          <p className="text-muted-foreground mb-6">
            Need a process automated? Tell me what it is and I'll tell you honestly whether it's worth automating.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="neon-glow hover-lift" asChild>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5 mr-2" />
                Message me on LinkedIn
              </a>
            </Button>
            <Button size="lg" variant="outline" className="hover-lift border-primary text-neon-cyan hover:bg-primary/10" asChild>
              <a href={CONTRA} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-5 h-5 mr-2" />
                Contra profile
              </a>
            </Button>
            <Button size="lg" variant="ghost" className="hover-lift" asChild>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2" />
                GitHub
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Automation;
