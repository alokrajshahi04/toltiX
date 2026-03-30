"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  Headphones,
  Gamepad2,
  Clock,
  Users,
  ArrowRight,
  Sparkles,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const features = [
  {
    icon: Building2,
    title: "Virtual Office",
    description:
      "Spatial audio/video office that mimics real workspace dynamics. See who's available, join conversations organically.",
    color: "teal",
  },
  {
    icon: Headphones,
    title: "Meditation Center",
    description:
      "Dedicated wellness rooms with ambient sounds, guided breathing exercises, and mindfulness sessions.",
    color: "purple",
  },
  {
    icon: Gamepad2,
    title: "Gaming Center",
    description:
      "Team bonding through integrated games. Create game rooms, compete on leaderboards, have fun together.",
    color: "orange",
  },
  {
    icon: Clock,
    title: "Working Center",
    description:
      "Automatic time tracking with detailed reports. Monitor productivity, sync with external tools.",
    color: "teal",
  },
  {
    icon: Users,
    title: "Seminar Hall",
    description:
      "Host workshops and seminars for 100+ attendees. Stage mode, Q&A, polls, and recording capabilities.",
    color: "purple",
  },
];

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for small teams getting started",
    features: [
      "Up to 10 users",
      "5 virtual rooms",
      "Basic time tracking",
      "Community support",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "$19",
    description: "For growing teams needing more features",
    features: [
      "Up to 50 users",
      "Unlimited rooms",
      "Advanced time tracking",
      "Seminar hosting",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$49",
    description: "Custom solutions for large organizations",
    features: [
      "Unlimited users",
      "Custom integrations",
      "Analytics dashboard",
      "Dedicated support",
      "SLA guarantee",
    ],
    popular: false,
  },
];

function Particles() {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 20 + 10,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-cosmic-teal/30"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-space-600/30">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cosmic-teal to-cosmic-purple flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold font-outfit">Tolti Labs Space</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-space-300 hover:text-white transition-colors">
            Features
          </Link>
          <Link href="#pricing" className="text-space-300 hover:text-white transition-colors">
            Pricing
          </Link>
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
          </Link>
          <Link href="/signup">
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <Particles />
      
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-cosmic-purple/10 via-transparent to-transparent" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cosmic-purple/20 border border-cosmic-purple/30 mb-8"
        >
          <Star className="w-4 h-4 text-cosmic-purpleLight" />
          <span className="text-sm text-cosmic-purpleLight">The Future of Remote Work</span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold font-outfit mb-6"
        >
          Welcome to{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-teal via-cosmic-purple to-cosmic-orange">
            Tolti Labs Space
          </span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-space-300 max-w-2xl mx-auto mb-10"
        >
          Your virtual workplace for focus, connection, and wellness. Experience the next generation of remote collaboration.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/signup">
            <Button size="lg" className="group">
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link href="/login">
            <Button variant="secondary" size="lg">
              View Demo
            </Button>
          </Link>
        </motion.div>
        
        {/* Office preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 relative"
        >
          <div className="glass rounded-2xl p-2 glow-teal">
            <div className="bg-space-800 rounded-xl overflow-hidden aspect-video relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cosmic-teal/10 to-cosmic-purple/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-cosmic-teal to-cosmic-purple flex items-center justify-center">
                    <Building2 className="w-10 h-10 text-white" />
                  </div>
                  <p className="text-space-400">Interactive Office Preview</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal direction="up" className="text-center mb-16">
          <h2 className="text-4xl font-bold font-outfit mb-4">
            Everything You Need for{" "}
            <span className="text-cosmic-teal">Virtual Collaboration</span>
          </h2>
          <p className="text-space-400 text-lg max-w-2xl mx-auto">
            A complete suite of tools designed to make remote work feel natural, productive, and enjoyable.
          </p>
        </Reveal>
        
        <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <StaggerItem key={index}>
              <Card hover className="h-full">
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                    feature.color === "teal"
                      ? "bg-cosmic-teal/20 text-cosmic-teal"
                      : feature.color === "purple"
                      ? "bg-cosmic-purple/20 text-cosmic-purple"
                      : "bg-cosmic-orange/20 text-cosmic-orange"
                  }`}
                >
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold font-outfit mb-2">
                  {feature.title}
                </h3>
                <p className="text-space-400">{feature.description}</p>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cosmic-purple/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Reveal direction="up" className="text-center mb-16">
          <h2 className="text-4xl font-bold font-outfit mb-4">
            Simple, Transparent{" "}
            <span className="text-cosmic-purple">Pricing</span>
          </h2>
          <p className="text-space-400 text-lg max-w-2xl mx-auto">
            Choose the plan that fits your team. All plans include a 14-day free trial.
          </p>
        </Reveal>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Reveal key={index} direction="up" delay={index * 0.1}>
              <Card
                className={`h-full ${plan.popular ? "border-cosmic-teal glow-teal" : ""}`}
                glow={plan.popular ? "teal" : null}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full bg-cosmic-teal text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold font-outfit mb-1">{plan.name}</h3>
                  <p className="text-space-400 text-sm">{plan.description}</p>
                </div>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold font-outfit">{plan.price}</span>
                  <span className="text-space-400">/month</span>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-space-300">
                      <Sparkles className="w-4 h-4 text-cosmic-teal" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button
                  variant={plan.popular ? "primary" : "secondary"}
                  className="w-full"
                >
                  Start Free Trial
                </Button>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t border-space-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cosmic-teal to-cosmic-purple flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold font-outfit">Tolti Labs Space</span>
          </div>
          
          <div className="flex items-center gap-6 text-space-400 text-sm">
            <Link href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
          
          <p className="text-space-500 text-sm">
            © {new Date().getFullYear()} Tolti Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Footer />
    </main>
  );
}
