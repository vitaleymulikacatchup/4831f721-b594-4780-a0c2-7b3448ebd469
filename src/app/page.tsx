"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import SocialProofTwo from '@/components/sections/socialProof/SocialProofTwo';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, Clock, MessageSquare, Stars, TrendingUp, Twitter, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          navItems={[
            { name: "Features", id: "features" },
            { name: "Pricing", id: "pricing" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="AI Flow"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Transform Your Business with AI"
          description="Automate workflows, analyze data, and make smarter decisions with our powerful AI platform. Built for teams that want to scale efficiently."
          tag="AI-Powered"
          tagIcon={Zap}
          buttons={[
            { text: "Start Free Trial", href: "https://signup.aiflow.com" },
            { text: "View Demo", href: "demo" }
          ]}
          imageSrc="https://images.pexels.com/photos/257904/pexels-photo-257904.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="AI dashboard interface"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Built for the Future"
          description={[
            "We're revolutionizing how businesses leverage artificial intelligence. Our platform combines cutting-edge machine learning with intuitive design.",
            "Trusted by over 10,000 companies worldwide, we help teams automate complex workflows and unlock insights from their data."
          ]}
          buttons={[{ text: "Learn More", href: "about" }]}
          showBorder={true}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardThree
          title="Powerful AI Features"
          description="Everything you need to harness the power of artificial intelligence"
          tag="Features"
          tagIcon={Stars}
          features={[
            {
              id: "01",
              title: "Smart Automation",
              description: "Automate repetitive tasks and workflows with intelligent decision-making capabilities",
              imageSrc: "https://images.pexels.com/photos/8294566/pexels-photo-8294566.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "AI automation interface"
            },
            {
              id: "02",
              title: "Advanced Analytics",
              description: "Get deep insights from your data with predictive analytics and machine learning models",
              imageSrc: "https://images.pexels.com/photos/7567591/pexels-photo-7567591.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Data analytics dashboard"
            },
            {
              id: "03",
              title: "Machine Learning",
              description: "Build and deploy custom ML models without requiring extensive technical expertise",
              imageSrc: "https://images.pexels.com/photos/17483867/pexels-photo-17483867.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Machine learning neural network"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="See how AI Flow is transforming businesses across industries"
          tag="Success Stories"
          tagIcon={MessageSquare}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "CEO",
              company: "TechCorp",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/6894103/pexels-photo-6894103.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "CTO",
              company: "InnovateLab",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/5716037/pexels-photo-5716037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Marketing Director",
              company: "GrowthCo",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/5990046/pexels-photo-5990046.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "4",
              name: "David Kim",
              role: "Product Manager",
              company: "StartupXYZ",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/7414011/pexels-photo-7414011.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Proven Results"
          description="Numbers that showcase our impact on businesses worldwide"
          tag="Impact"
          tagIcon={TrendingUp}
          metrics={[
            {
              id: "1",
              icon: Users,
              title: "Active Users",
              value: "50,000+"
            },
            {
              id: "2",
              icon: Zap,
              title: "Tasks Automated",
              value: "2.5M+"
            },
            {
              id: "3",
              icon: Clock,
              title: "Hours Saved",
              value: "1M+"
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardTwo
          title="Meet Our Team"
          description="The brilliant minds behind AI Flow's innovation"
          tag="Team"
          tagIcon={Users}
          members={[
            {
              id: "1",
              name: "Alex Rivera",
              role: "Founder & CEO",
              description: "Former AI researcher at Google. PhD in Machine Learning from Stanford. Passionate about democratizing AI.",
              imageSrc: "https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              socialLinks: [
                { icon: "Twitter", url: "https://twitter.com/alexrivera" },
                { icon: "Linkedin", url: "https://linkedin.com/in/alexrivera" }
              ]
            },
            {
              id: "2",
              name: "Sarah Kim",
              role: "CTO",
              description: "Engineering leader with 10+ years building scalable AI systems. Previously at Facebook and OpenAI.",
              imageSrc: "https://images.pexels.com/photos/5716037/pexels-photo-5716037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              socialLinks: [
                { icon: "Github", url: "https://github.com/sarahkim" },
                { icon: "Linkedin", url: "https://linkedin.com/in/sarahkim" }
              ]
            },
            {
              id: "3",
              name: "Maya Patel",
              role: "Head of Design",
              description: "Award-winning designer focused on making complex AI tools intuitive and accessible for everyone.",
              imageSrc: "https://images.pexels.com/photos/9492917/pexels-photo-9492917.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              socialLinks: [
                { icon: "Instagram", url: "https://instagram.com/mayapatel" },
                { icon: "Globe", url: "https://mayapatel.design" }
              ]
            }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofTwo
          title="Trusted by Industry Leaders"
          description="Join thousands of companies that rely on AI Flow"
          tag="Partners"
          tagIcon={Award}
          logos={[
            "https://images.pexels.com/photos/10142683/pexels-photo-10142683.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Get Started with AI Flow"
          description="Ready to transform your business with AI? Let's discuss how we can help you automate workflows and unlock insights from your data."
          inputs={[
            { name: "name", type: "text", placeholder: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "Work Email", required: true },
            { name: "company", type: "text", placeholder: "Company Name", required: true }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your AI needs...",
            rows: 4,
            required: true
          }}
          buttonText="Start Free Trial"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Product",
              items: [
                { label: "Features", href: "features" },
                { label: "Pricing", href: "pricing" },
                { label: "Documentation", href: "https://docs.aiflow.com" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About", href: "about" },
                { label: "Blog", href: "https://blog.aiflow.com" },
                { label: "Careers", href: "https://careers.aiflow.com" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "Help Center", href: "https://help.aiflow.com" },
                { label: "Contact", href: "contact" },
                { label: "Status", href: "https://status.aiflow.com" }
              ]
            }
          ]}
          copyrightText="© 2025 | AI Flow"
        />
      </div>
    </ThemeProvider>
  );
}