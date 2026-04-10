import { Link } from "react-router-dom";
import { Leaf, Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card/50 backdrop-blur-xl border-t border-border/50 py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-xl text-foreground">FarmBroker</span>
          </Link>
          <p className="text-muted-foreground leading-relaxed">
            Revolutionizing the agricultural supply chain through AI-powered direct connections. 
            Empowering farmers, serving retailers.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-heading font-bold text-lg mb-6">Quick Links</h3>
          <ul className="space-y-4">
            <li><Link to="/marketplace" className="text-muted-foreground hover:text-primary transition-colors">Marketplace</Link></li>
            <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            <li><Link to="/login" className="text-muted-foreground hover:text-primary transition-colors">Login / Register</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-bold text-lg mb-6">Services</h3>
          <ul className="space-y-4">
            <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">AI Quality Check</a></li>
            <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Direct Sourcing</a></li>
            <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Logistics Support</a></li>
            <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Agri-Voice™ Assistant</a></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h3 className="font-heading font-bold text-lg mb-6">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-muted-foreground">
              <MapPin className="w-5 h-5 text-primary" />
              <span>123 Agri-Tech Lane, Green Valley, IN 45678</span>
            </li>
            <li className="flex items-center gap-3 text-muted-foreground">
              <Phone className="w-5 h-5 text-primary" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3 text-muted-foreground">
              <Mail className="w-5 h-5 text-primary" />
              <span>support@farmbroker.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-border/30 text-center text-muted-foreground text-sm">
        <p>© {new Date().getFullYear()} FarmBroker. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
