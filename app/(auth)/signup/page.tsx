"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Lock, User, Github, Chrome, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Demo signup - in production, this would use Appwrite
    setTimeout(() => {
      if (name && email && password) {
        router.push("/dashboard");
      } else {
        setError("Please fill in all fields");
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-cosmic-teal/10 via-transparent to-cosmic-purple/10" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cosmic-teal/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-cosmic-purple/20 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cosmic-teal to-cosmic-purple flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-2xl font-bold font-outfit">Tolti Labs</span>
          </Link>
        </div>

        <Card className="glass-dark">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold font-outfit mb-2">Create Your Space</h1>
            <p className="text-space-400">Join thousands of teams working together</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 rounded-lg bg-rose-500/20 border border-rose-500/30 text-rose-400 text-sm">
                {error}
              </div>
            )}

            <Input
              type="text"
              label="Full Name"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={<User className="w-5 h-5" />}
              required
            />

            <Input
              type="email"
              label="Email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail className="w-5 h-5" />}
              required
            />

            <Input
              type="password"
              label="Password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock className="w-5 h-5" />}
              required
            />

            <div className="text-sm text-space-400">
              <p className="mb-2">Password must contain:</p>
              <ul className="space-y-1">
                {[
                  { text: "At least 8 characters", met: password.length >= 8 },
                  { text: "One uppercase letter", met: /[A-Z]/.test(password) },
                  { text: "One number", met: /[0-9]/.test(password) },
                ].map((req, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center ${req.met ? "bg-cosmic-teal" : "bg-space-600"}`}>
                      {req.met && <Check className="w-3 h-3" />}
                    </div>
                    <span className={req.met ? "text-cosmic-teal" : ""}>{req.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="mt-1 w-4 h-4 rounded bg-space-700 border-space-600 text-cosmic-teal focus:ring-cosmic-teal/20"
                required
              />
              <span className="text-sm text-space-300">
                I agree to the{" "}
                <Link href="/terms" className="text-cosmic-teal hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-cosmic-teal hover:underline">
                  Privacy Policy
                </Link>
              </span>
            </label>

            <Button type="submit" className="w-full" isLoading={isLoading}>
              Create Account
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-space-600" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-space-800 text-space-400">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="secondary" type="button">
              <Chrome className="w-5 h-5 mr-2" />
              Google
            </Button>
            <Button variant="secondary" type="button">
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </Button>
          </div>

          <p className="text-center text-space-400 text-sm mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-cosmic-teal hover:text-cosmic-tealLight font-medium">
              Sign in
            </Link>
          </p>
        </Card>
      </motion.div>
    </main>
  );
}
