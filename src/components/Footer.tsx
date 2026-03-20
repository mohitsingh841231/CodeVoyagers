import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">EduConnect</h3>
            <p className="text-background/80 mb-6 leading-relaxed">
              Bridging the education gap in rural areas with innovative technology 
              and accessible learning solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-background/80 hover:text-background transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/80 hover:text-background transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/80 hover:text-background transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/80 hover:text-background transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#classes" className="text-background/80 hover:text-background transition-colors">Live Classes</a></li>
              <li><a href="#lectures" className="text-background/80 hover:text-background transition-colors">Recorded Lectures</a></li>
              <li><a href="#notes" className="text-background/80 hover:text-background transition-colors">Digital Notes</a></li>
              <li><a href="#tools" className="text-background/80 hover:text-background transition-colors">Interactive Tools</a></li>
              <li><a href="#solutions" className="text-background/80 hover:text-background transition-colors">Tech Solutions</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">Help Center</a></li>
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">Technical Support</a></li>
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">System Requirements</a></li>
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">Download App</a></li>
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">Offline Centers</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-background/80" />
                <span className="text-background/80">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-background/80" />
                <span className="text-background/80">support@educonnect.in</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-background/80 mt-1" />
                <span className="text-background/80">
                  Rural Education Hub<br />
                  New Delhi, India
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-background/80 text-sm mb-4 md:mb-0">
              © 2024 EduConnect. All rights reserved. Made with ❤️ for rural education.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-background/80 hover:text-background transition-colors">Privacy Policy</a>
              <a href="#" className="text-background/80 hover:text-background transition-colors">Terms of Service</a>
              <a href="#" className="text-background/80 hover:text-background transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;