"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ExternalLink, Github, Search } from "lucide-react";
import Link from "next/link";

export function ProjectsSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce solution with real-time inventory management, payment integration, and admin dashboard.",
      image: "/modern-ecommerce-dashboard.png",
      tech: ["React", "Node.js", "MongoDB", "Stripe", "Socket.io"],
      category: "Full-Stack",
      demo: "#",
      github: "#",
    },
    {
      id: 2,
      title: "Real-Time Chat App",
      description:
        "Developed a scalable real-time chat application using React and Firebase, enabling instant messaging and efficient user communication.",
      image: "/chat-application-interface.png",
      tech: ["React", "Express", "Socket.io", "WebRTC", "Redis"],
      category: "Real-Time",
      demo: "#",
      github: "#",
    },
    {
      id: 3,
      title: "Property Management System",
      description:
        "Collaborative property management tool with property listing, staff management.",
      image: "/kanban-board-project-management.jpg",
      tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
      category: "Full-Stack",
      demo: "https://property-management-syst.vercel.app/auth/login",
      github: "#",
    },
    {
      id: 4,
      title: "Movie platform",
      description:
        "A movie platform where you can see the details of the movies.",
      image: "/social-media-analytics-dashboard.png",
      tech: ["React","demo apis", "Tailwind CSS","Vite"],
      category: "Frontend",
      demo: "movix-iota-nine.vercel.app",
      github: "#",
    },
    {
      id: 5,
      title: "API Gateway Service",
      description:
        "Microservices API gateway with rate limiting, authentication, and request routing capabilities.",
      image: "/api-gateway-architecture.png",
      tech: ["Node.js", "Express", "Redis", "JWT", "Docker"],
      category: "Backend",
      demo: "#",
      github: "#",
    },
    {
      id: 6,
      title: "Management System",
      description:
        "Educational platform with course management, video streaming, and progress tracking for students.",
      image: "/online-learning-platform.png",
      tech: ["React", "Node.js", "MongoDB", "AWS S3", "Stripe"],
      category: "Full-Stack",
      demo: "#",
      github: "#",
    },
  ];

  const filters = ["All", "Full-Stack", "Frontend", "Backend", "Real-Time"];

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.tech.some((tech) =>
        tech.toLowerCase().includes(searchTerm.toLowerCase())
      );
    const matchesFilter =
      selectedFilter === "All" || project.category === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Featured <span className="text-zinc-500">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Explore my latest work showcasing modern web development techniques
            and innovative solutions.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 space-y-6"
        >
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search projects or technologies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 glass-card border-border"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={selectedFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter(filter)}
                className={
                  selectedFilter === filter
                    ? "bg-secondary text-secondary-foreground"
                    : ""
                }
              >
                {filter}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="glass-card overflow-hidden hover:neon-glow transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {/* <div className="flex space-x-2">
                      <Link
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button
                          size="sm"
                          className="bg-secondary text-secondary-foreground"
                        >
                          <ExternalLink className="h-4 w-4 mr-1" />
                          Demo
                        </Button>
                      </Link>
                      <Button size="sm" variant="outline">
                        <Github className="h-4 w-4 mr-1" />
                        Code
                      </Button>
                    </div> */}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-card-foreground">
                      {project.title}
                    </h3>
                    <Badge variant="secondary" className="text-xs">
                      {project.category}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground text-lg">
              No projects found matching your search criteria.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
