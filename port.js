import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Mail, Phone, MapPin, Github, Linkedin, Twitter, Send, 
  Download, ExternalLink, Calendar 
} from 'lucide-react';

export default function Portfolio() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted');
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce application with user authentication, product catalog, shopping cart, and payment integration. Built with modern web technologies and responsive design.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe API", "Tailwind CSS"],
      githubUrl: "#",
      liveUrl: "#",
      date: "2024",
      image: "🛒"
    },
    {
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, drag-and-drop functionality, team collaboration features, and progress tracking.",
      technologies: ["Vue.js", "Express.js", "Socket.io", "PostgreSQL", "Docker"],
      githubUrl: "#",
      liveUrl: "#",
      date: "2024",
      image: "📋"
    },
    {
      title: "Weather Dashboard",
      description: "An interactive weather dashboard that displays current conditions, forecasts, and weather maps. Features location-based services and data visualization.",
      technologies: ["React", "TypeScript", "Chart.js", "Weather API", "CSS3"],
      githubUrl: "#",
      liveUrl: "#",
      date: "2023",
      image: "🌤️"
    },
    {
      title: "Recipe Finder App",
      description: "A mobile-responsive recipe application with ingredient-based search, nutritional information, meal planning, and user recipe collections.",
      technologies: ["React Native", "Firebase", "Recipe API", "Redux", "Expo"],
      githubUrl: "#",
      liveUrl: "#",
      date: "2023",
      image: "🍳"
    },
    {
      title: "Portfolio Website",
      description: "A responsive portfolio website showcasing projects, skills, and experience. Built with modern design principles and smooth animations.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
      githubUrl: "#",
      liveUrl: "#",
      date: "2024",
      image: "💼"
    }
  ];

  return (
    <div className="bg-gray-50">
      {/* HERO */}
      <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full overflow-hidden shadow-lg ring-4 ring-white">
              <img 
                src="/assets/DSC_0027.png" 
                alt="PONOU KAMGA WILLIAN AROLE" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
                PONOU KAMGA WILLIAN AROLE
              </span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl text-gray-600 mb-6 font-light">
              Software Engineering Student
            </h2>
            
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
              Passionate about creating innovative solutions through code. Currently pursuing Computer Science 
              with a focus on full-stack development and modern web technologies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button 
                onClick={() => scrollToSection('projects')}
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3"
              >
                View My Work
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
            </div>
            
            <div className="flex justify-center space-x-6">
              <Button variant="ghost" size="icon" className="hover:bg-blue-100 hover:text-blue-600">
                <Github size={24} />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-blue-100 hover:text-blue-600">
                <Linkedin size={24} />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-blue-100 hover:text-blue-600">
                <Mail size={24} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Featured Projects
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                A showcase of my recent work and personal projects that demonstrate my skills and creativity
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-4xl">{project.image}</div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        {project.date}
                      </div>
                    </div>
                    <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge 
                            key={techIndex} 
                            variant="secondary" 
                            className="text-xs bg-blue-50 text-blue-700 hover:bg-blue-100"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 hover:bg-gray-900 hover:text-white"
                        >
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </Button>
                        <Button 
                          size="sm" 
                          className="flex-1 bg-blue-600 hover:bg-blue-700"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3"
              >
                <Github className="mr-2 h-4 w-4" />
                View All Projects on GitHub
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Get In Touch
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                I'm always open to discussing new opportunities, collaborations, or just having a chat about technology
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-6">Let's Connect</h3>
                  <p className="text-gray-700 leading-relaxed mb-8">
                    Whether you have a project in mind, want to collaborate, or just want to say hello, 
                    I'd love to hear from you. Feel free to reach out through any of the channels below.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Email</h4>
                      <p className="text-gray-600">Djkamga2002@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Phone</h4>
                      <p className="text-gray-600">+237 6 58 19 60 72</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Location</h4>
                      <p className="text-gray-600">Douala, CMR</p>
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <h4 className="font-semibold text-gray-800 mb-4">Follow Me</h4>
                  <div className="flex space-x-4">
                    <Button variant="outline" size="icon" className="hover:bg-gray-900 hover:text-white">
                      <Github size={20} />
                    </Button>
                    <Button variant="outline" size="icon" className="hover:bg-blue-600 hover:text-white">
                      <Linkedin size={20} />
                    </Button>
                    <Button variant="outline" size="icon" className="hover:bg
