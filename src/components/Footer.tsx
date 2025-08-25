import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram, Shield, Phone, MapPin, Mail } from "lucide-react";
import metrixlinkLogo from "@/assets/metrixlink-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Banking Services",
      links: [
        { name: "Personal Banking", href: "/personal" },
        { name: "Business Banking", href: "/business" },
        { name: "Investment Services", href: "/investment" },
        { name: "Loans & Credit", href: "/loans" },
        { name: "Mobile Banking", href: "/mobile" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Help Center", href: "/help" },
        { name: "Customer Service", href: "/support" },
        { name: "Branch Locator", href: "/branches" },
        { name: "ATM Locator", href: "/atms" },
        { name: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Security Center", href: "/security" },
        { name: "Regulatory Info", href: "/regulatory" },
        { name: "Accessibility", href: "/accessibility" },
      ],
    },
  ];

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <img 
                src={metrixlinkLogo} 
                alt="MetrixLink Investment Credit" 
                className="h-8 w-8 filter brightness-0 invert"
              />
              <div>
                <span className="font-bold text-lg text-white">METRIXLINK</span>
                <div className="text-sm text-gray-300">INVESTMENT CREDIT</div>
              </div>
            </Link>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Banking that moves with you. Trusted financial services for individuals 
              and businesses across Kenya and East Africa.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-emerald" />
                <span className="text-sm">+254 (0) 700 123 456</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-emerald" />
                <span className="text-sm">info@metrixlinkbank.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-emerald mt-0.5" />
                <span className="text-sm">
                  Westlands Tower, Westlands<br />
                  P.O. Box 12345, Nairobi, Kenya
                </span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-white mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-emerald transition-banking text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Security & Compliance */}
        <div className="border-t border-primary-light mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-emerald" />
                <span>FDIC Insured</span>
              </div>
              <span>•</span>
              <span>Licensed by CBK</span>
              <span>•</span>
              <span>Member of KBA</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-emerald transition-banking"
                    aria-label={social.name}
                  >
                    <IconComponent className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400">
            <p>
              © {currentYear} MetrixLink Investment Credit. All rights reserved.
            </p>
            <p>
              Banking services provided by MetrixLink Investment Credit, licensed by the Central Bank of Kenya.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;