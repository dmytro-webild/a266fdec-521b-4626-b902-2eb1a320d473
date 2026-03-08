"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroBillboardGallery from "@/components/sections/hero/HeroBillboardGallery";
import FeatureCardTwentyFour from "@/components/sections/feature/FeatureCardTwentyFour";
import SplitAbout from "@/components/sections/about/SplitAbout";
import MetricCardFourteen from "@/components/sections/metrics/MetricCardFourteen";
import TestimonialCardThirteen from "@/components/sections/testimonial/TestimonialCardThirteen";
import FaqDouble from "@/components/sections/faq/FaqDouble";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Zap, Sparkles, AlertCircle, TrendingDown, Clock, Users, Frown, Lightbulb, CheckCircle, Code, Brain, Star, HelpCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="smallMedium"
      sizing="medium"
      background="circleGradient"
      cardStyle="glass-depth"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="glass"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="Bizgrow Media"
          navItems={[
            { name: "How It Works", id: "how-it-works" },
            { name: "Benefits", id: "benefits" },
            { name: "Pricing", id: "pricing" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
          bottomLeftText="AI-Powered Automation"
          bottomRightText="hello@bizgrowmedia.com"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Never Miss a Customer Enquiry Again"
          description="Install an AI agent on your website that answers customer questions instantly and captures leads 24/7. Convert more visitors into qualified leads while you sleep."
          tag="AI-Powered Automation"
          tagIcon={Zap}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/website-interface-showing-an-ai-chatbot--1772968245810-720361ad.png",              imageAlt: "Website interface showing an AI chatbot responding to customer questions in real-time"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/mobile-phone-screen-showing-an-ai-powere-1772968245897-e676fed1.png",              imageAlt: "Mobile phone screen showing an AI-powered customer inquiry form"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/desktop-computer-screen-displaying-a-bus-1772968245883-d5c0759d.png",              imageAlt: "Desktop computer screen displaying a business dashboard with AI automation metrics"
            }
          ]}
          mediaAnimation="slide-up"
          buttons={[
            { text: "Book Demo", href: "contact" },
            { text: "Learn More", href: "how-it-works" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="how-it-works" data-section="how-it-works">
        <FeatureCardTwentyFour
          title="How It Works"
          description="Our AI automation process is simple but powerful, handling customer enquiries 24/7 without human intervention."
          tag="The Process"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          features={[
            {
              id: "1",              title: "Visitor Asks a Question",              author: "Step 1",              description: "A potential customer visits your website and asks a question through our AI chat widget. The AI understands their inquiry instantly.",              tags: ["Real-time", "24/7"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/simple-clean-icon-representing-a-custome-1772968244640-d0bdf822.png",              imageAlt: "Simple, clean icon representing a customer/visitor asking a question"
            },
            {
              id: "2",              title: "AI Agent Responds Instantly",              author: "Step 2",              description: "Our advanced AI agent processes the question and provides an immediate, intelligent response. No waiting for business hours.",              tags: ["Instant", "Intelligent"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/simple-clean-icon-representing-an-ai-res-1772968244475-574920ab.png",              imageAlt: "Simple, clean icon representing an AI response or automation"
            },
            {
              id: "3",              title: "AI Collects Details & Sends Lead",              author: "Step 3",              description: "The AI engages in natural conversation to collect customer contact information and sends qualified leads directly to your inbox or CRM.",              tags: ["Automated", "Qualified"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/simple-clean-icon-representing-data-coll-1772968244461-48f8cf32.png",              imageAlt: "Simple, clean icon representing data collection and lead capture"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            { text: "See Demo", href: "contact" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="problem" data-section="problem">
        <SplitAbout
          title="The Problem: Losing Customers to Delayed Responses"
          description="Most businesses miss customer enquiries because they can't respond instantly. When potential customers don't get immediate answers, they move to competitors who do."
          tag="The Challenge"
          tagIcon={AlertCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          imagePosition="right"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/a-modern-ai-automation-dashboard-interfa-1772968245831-897b5f33.png?_wi=1"
          imageAlt="A modern AI automation dashboard interface"
          mediaAnimation="slide-up"
          bulletPoints={[
            {
              title: "Lost Opportunities",              description: "Every unanswered enquiry is a lost sales opportunity. Studies show 50% of customers won't wait for a response.",              icon: TrendingDown
            },
            {
              title: "Limited Business Hours",              description: "Your team can't work 24/7, but your competitors' AI can. You lose leads while sleeping or during weekends.",              icon: Clock
            },
            {
              title: "Manual Lead Capture",              description: "Manually tracking and following up with leads is time-consuming, error-prone, and reduces conversion rates.",              icon: Users
            },
            {
              title: "Poor Customer Experience",              description: "Customers expect instant answers. Slow responses damage your brand reputation and customer satisfaction scores.",              icon: Frown
            }
          ]}
          buttons={[
            { text: "See Solution", href: "solution" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="solution" data-section="solution">
        <SplitAbout
          title="The Solution: AI-Powered Customer Enquiry System"
          description="Bizgrow Media's AI agents transform how you capture customer enquiries. Our system works 24/7 on your website, instantly answering questions and qualifying leads."
          tag="Our Solution"
          tagIcon={Lightbulb}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          imagePosition="left"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/illustration-of-an-ai-agent-system-on-a--1772968245470-39dbcde3.png"
          imageAlt="Illustration of an AI agent system on a website"
          mediaAnimation="slide-up"
          bulletPoints={[
            {
              title: "Instant AI Responses",              description: "Answer customer questions instantly, 24/7, without human intervention. Your customers never wait.",              icon: Zap
            },
            {
              title: "Automatic Lead Capture",              description: "The AI naturally collects customer contact information through intelligent conversation, then sends qualified leads to you.",              icon: CheckCircle
            },
            {
              title: "Works on Your Website",              description: "Simple plug-and-play installation. The AI widget integrates seamlessly into your existing website in minutes.",              icon: Code
            },
            {
              title: "Always Learning",              description: "Our AI continuously learns from interactions to provide better responses and higher quality leads over time.",              icon: Brain
            }
          ]}
          buttons={[
            { text: "Book Demo", href: "contact" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="benefits" data-section="benefits">
        <MetricCardFourteen
          title="Experience the transformative impact of AI-powered customer engagement that drives business growth and customer satisfaction."
          tag="Key Benefits"
          tagAnimation="slide-up"
          metrics={[
            {
              id: "1",              value: "Instant",              description: "Respond to all customer enquiries instantly, 24/7. No more missed opportunities due to delayed responses."
            },
            {
              id: "2",              value: "100%",              description: "24/7 availability means your AI never sleeps. Capture leads anytime, anywhere, from any timezone."
            },
            {
              id: "3",              value: "+300%",              description: "Capture significantly more leads by responding instantly. Studies show instant responses increase conversion by up to 300%."
            },
            {
              id: "4",              value: "Better",              description: "Provide superior customer experience with instant, intelligent responses. Customers love companies that care enough to respond."
            }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="What Our Clients Say"
          description="Hear from businesses that have transformed their customer engagement with Bizgrow Media's AI automation."
          tag="Social Proof"
          tagIcon={Star}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              name: "Sarah Mitchell",              handle: "@sarah_mitchell",              testimonial: "Bizgrow Media's AI agent has been a game-changer for our business. We're now capturing 3x more leads because we respond instantly to every enquiry. Our customers love the instant support.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/professional-headshot-of-a-business-prof-1772968246103-0e5011a7.png",              imageAlt: "Professional headshot of Sarah Mitchell"
            },
            {
              id: "2",              name: "Michael Chen",              handle: "@mchen_tech",              testimonial: "The implementation was seamless and the results were immediate. Within the first month, our conversion rate increased by 45%. Best investment we've made for customer service.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/professional-headshot-of-a-different-bus-1772968244763-ee693009.png",              imageAlt: "Professional headshot of Michael Chen"
            },
            {
              id: "3",              name: "Emily Rodriguez",              handle: "@emily_biz",              testimonial: "Finally, a solution that works while I sleep! The AI is incredibly smart at qualifying leads. I'm spending less time on admin and more time closing deals.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/professional-headshot-of-a-business-prof-1772968245057-22033048.png",              imageAlt: "Professional headshot of Emily Rodriguez"
            },
            {
              id: "4",              name: "David Kim",              handle: "@david_startup",              testimonial: "As a startup, we don't have the budget for a full support team. Bizgrow's AI agent gives us enterprise-level customer service at a fraction of the cost.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/professional-headshot-of-a-business-prof-1772968244702-0559748f.png",              imageAlt: "Professional headshot of David Kim"
            },
            {
              id: "5",              name: "Jessica Thompson",              handle: "@jthompson",              testimonial: "Professional, efficient, and effective. The AI understands our business perfectly. Customer satisfaction scores are up 40% since implementation.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/professional-headshot-of-a-business-prof-1772968244520-47d5cfbe.png",              imageAlt: "Professional headshot of Jessica Thompson"
            },
            {
              id: "6",              name: "Robert Adams",              handle: "@radams_co",              testimonial: "We were skeptical about AI, but Bizgrow convinced us. The ROI in the first quarter alone paid for the entire year's subscription.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/professional-headshot-of-a-business-prof-1772968245120-efd7fe62.png",              imageAlt: "Professional headshot of Robert Adams"
            }
          ]}
          showRating={true}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            { text: "Join These Companies", href: "contact" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Everything you need to know about Bizgrow Media's AI automation platform."
          tag="Questions?"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqs={[
            {
              id: "1",              title: "How does the AI agent learn about my business?",              content: "During setup, you provide information about your business, products, services, and common customer questions. The AI studies this information and trains itself to represent your brand accurately. You can update this information anytime, and the AI continuously learns from customer interactions."
            },
            {
              id: "2",              title: "What happens if the AI doesn't know the answer?",              content: "The AI is designed to escalate complex questions to your team. It can collect the customer's contact information and query, then send it to your email or integrate with your CRM for human follow-up. This ensures no customer falls through the cracks."
            },
            {
              id: "3",              title: "How quickly can I get started?",              content: "You can be up and running in under 30 minutes. We provide a simple installation code snippet to add to your website. No coding knowledge required. Our team is available to help with setup if you need guidance."
            },
            {
              id: "4",              title: "Is the AI limited to English?",              content: "Our AI supports multiple languages. You can enable any language your customers speak. The AI automatically detects the customer's language and responds appropriately."
            },
            {
              id: "5",              title: "Can the AI handle complex sales conversations?",              content: "Yes! Our AI is trained to engage in sophisticated multi-turn conversations. It can answer product questions, address objections, explore customer needs, and qualify leads. For very complex deals, it can arrange a call with your sales team."
            },
            {
              id: "6",              title: "How does pricing work?",              content: "We offer flexible plans based on conversation volume and features you need. There's no setup fee, and you can cancel anytime. We also offer a free 14-day trial so you can test the platform risk-free."
            },
            {
              id: "7",              title: "Is my customer data secure?",              content: "Security is our top priority. All data is encrypted in transit and at rest. We're GDPR compliant and undergo regular security audits. Customer data is never used to train other businesses' AI agents."
            },
            {
              id: "8",              title: "What integrations are available?",              content: "We integrate with major CRM platforms (HubSpot, Salesforce, Pipedrive), email services, Slack, and Zapier for custom integrations. If you need a specific integration, let us know!"
            }
          ]}
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Book Your Free Demo"
          description="See how Bizgrow Media's AI automation can transform your customer enquiries into qualified leads. Our team will customize a demo for your business."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "your@email.com", required: true },
            { name: "company", type: "text", placeholder: "Company Name", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: true }
          ]}
          textarea={{
            name: "message",            placeholder: "Tell us about your business and what you hope to achieve with AI automation...",            rows: 5,
            required: false
          }}
          useInvertedBackground={false}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Af00WU922c95oEM6v4qO70tmXL/a-modern-ai-automation-dashboard-interfa-1772968245831-897b5f33.png?_wi=2"
          imageAlt="AI automation dashboard"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Book Demo"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          copyrightText="© 2025 Bizgrow Media. All rights reserved."
          columns={[
            {
              title: "Product",              items: [
                { label: "How It Works", href: "#how-it-works" },
                { label: "Pricing", href: "#pricing" },
                { label: "Features", href: "#benefits" },
                { label: "FAQ", href: "#faq" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "/about" },
                { label: "Blog", href: "/blog" },
                { label: "Careers", href: "/careers" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Cookie Policy", href: "/cookies" },
                { label: "Security", href: "/security" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
