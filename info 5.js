import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
          {/* Profile Image */}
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
  );
}