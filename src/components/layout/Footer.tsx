'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'TechFlow AI',
  tagline: 'Revolutionizing business automation with AI-powered intelligent workflow solutions',
  description:
    'Empowering businesses to streamline operations and boost productivity through cutting-edge artificial intelligence and automation technologies.',

  // Company Links
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Social Links
  socialLinks: [
    { platform: 'GitHub', href: 'https://github.com', icon: 'github' },
    { platform: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
    { platform: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  ],

  // Contact
  contactEmail: 'hello@techflow.ai',
  contactHref: 'mailto:hello@techflow.ai',

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest updates on AI automation and workflow optimization.',
  newsletterCta: 'Subscribe',

  // Copyright
  copyrightYear: '2024',
  copyrightText: 'All rights reserved.',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('http') || href.startsWith('mailto:')) {
      window.open(href, href.startsWith('mailto:') ? '_self' : '_blank');
    } else {
      navigate(href);
    }
  };

  const renderSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return <Mail className="h-5 w-5" />;
    }
  };

  return (
    <footer id="footer" className="bg-background text-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Brand Section */}
            <div className="lg:col-span-5">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">
                  <span data-editable="companyName">{config.companyName}</span>
                </h2>
                <p className="text-lg text-muted-foreground font-medium">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
                <p className="text-muted-foreground max-w-md">
                  <span data-editable="description">{config.description}</span>
                </p>

                {/* Contact */}
                <div className="pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleLinkClick(config.contactHref)}
                    data-editable-href="contactHref"
                    data-href={config.contactHref}
                    className="bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    <span data-editable="contactEmail">{config.contactEmail}</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Links Section */}
            <div className="lg:col-span-4">
              <div className="grid gap-8 sm:grid-cols-2">
                {/* Company Links */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Company</h3>
                  <ul className="space-y-3">
                    {config.companyLinks.map((link, idx) => (
                      <li key={idx}>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleLinkClick(link.href)}
                          data-editable-href={`companyLinks[${idx}].href`}
                          data-href={link.href}
                          className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start"
                        >
                          <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                          <ArrowUpRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Legal Links */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Legal</h3>
                  <ul className="space-y-3">
                    {config.legalLinks.map((link, idx) => (
                      <li key={idx}>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleLinkClick(link.href)}
                          data-editable-href={`legalLinks[${idx}].href`}
                          data-href={link.href}
                          className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start"
                        >
                          <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Newsletter Section */}
            <div className="lg:col-span-3">
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">
                  <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
                </h3>
                <p className="text-sm text-muted-foreground">
                  <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
                </p>
                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="sm"
                >
                  <span data-editable="newsletterCta">{config.newsletterCta}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Section */}
        <div className="py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-sm text-muted-foreground">
              © <span data-editable="copyrightYear">{config.copyrightYear}</span>{' '}
              <span data-editable="companyName">{config.companyName}</span>.{' '}
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {config.socialLinks.map((social, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleLinkClick(social.href)}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                  className="h-9 w-9 p-0 text-muted-foreground hover:text-foreground hover:bg-accent"
                  aria-label={`Visit our ${social.platform}`}
                >
                  {renderSocialIcon(social.icon)}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
