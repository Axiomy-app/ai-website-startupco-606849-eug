'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, BarChart3, Workflow, Clock, Users } from 'lucide-react';

const DEFAULT_FEATURES = {
  sectionTitle: 'Powerful Features Built for Scale',
  sectionSubtitle:
    'Everything you need to automate, optimize, and accelerate your business processes',
  features: [
    {
      id: 'ai-automation',
      icon: 'Zap',
      title: 'AI-Powered Automation',
      description:
        'Intelligent workflows that learn and adapt to your business processes, reducing manual work by up to 90%',
      badge: 'Core Feature',
    },
    {
      id: 'enterprise-security',
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-grade encryption and compliance with SOC 2, GDPR, and HIPAA standards to keep your data safe',
      badge: 'Security',
    },
    {
      id: 'real-time-analytics',
      icon: 'BarChart3',
      title: 'Real-time Analytics',
      description:
        'Advanced dashboards and insights that help you make data-driven decisions with confidence',
      badge: 'Analytics',
    },
    {
      id: 'workflow-builder',
      icon: 'Workflow',
      title: 'Visual Workflow Builder',
      description:
        'Drag-and-drop interface to create complex automation workflows without writing a single line of code',
      badge: 'No-Code',
    },
    {
      id: 'instant-deployment',
      icon: 'Clock',
      title: 'Instant Deployment',
      description:
        'Deploy your automations in minutes, not months. Get up and running with zero infrastructure setup',
      badge: 'Speed',
    },
    {
      id: 'team-collaboration',
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Built-in collaboration tools that keep your entire team aligned and productive across all projects',
      badge: 'Teamwork',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  Zap,
  Shield,
  BarChart3,
  Workflow,
  Clock,
  Users,
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  return (
    <section id="features" className="bg-background text-foreground py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];

            return (
              <Card
                key={feature.id}
                className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
              >
                <CardContent className="p-8">
                  {/* Icon and Badge */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold">
                      <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`features[${idx}].description`}>
                        {feature.description}
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16 p-8 bg-muted/30 rounded-2xl border border-border">
          <h3 className="text-2xl font-semibold mb-4">Ready to transform your business?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join thousands of companies already using our platform to automate their workflows and
            boost productivity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4" />
              <span>Enterprise-grade security</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>5-minute setup</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>24/7 support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
