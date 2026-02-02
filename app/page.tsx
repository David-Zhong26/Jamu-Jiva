"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Placeholder submit handler - no backend yet
    console.log("Email submitted:", email);
    setIsSubmitted(true);
    setEmail("");
    // Reset after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Navigation */}
      <nav className="w-full px-6 py-8 md:px-12 md:py-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-2xl md:text-3xl font-display font-bold text-sage-800">
            Jamu Jiva
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#about"
              className="text-sage-700 hover:text-sage-900 transition-colors text-sm md:text-base font-body"
            >
              About
            </a>
            <a
              href="#story"
              className="text-sage-700 hover:text-sage-900 transition-colors text-sm md:text-base font-body"
            >
              Our Story
            </a>
            <a
              href="#ingredients"
              className="text-sage-700 hover:text-sage-900 transition-colors text-sm md:text-base font-body"
            >
              Ingredients
            </a>
            <a
              href="#contact"
              className="text-sage-700 hover:text-sage-900 transition-colors text-sm md:text-base font-body"
            >
              Contact
            </a>
          </div>
          {/* Mobile menu button - placeholder for future mobile menu */}
          <div className="md:hidden text-sage-700">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="w-full px-6 md:px-12 pb-20">
        <div className="max-w-4xl mx-auto text-center pt-12 md:pt-20 lg:pt-32">
          {/* Decorative accent - very subtle */}
          <div className="relative mb-12 md:mb-16">
            <div className="absolute -top-8 -left-8 w-24 h-24 opacity-[0.03]">
              <svg viewBox="0 0 100 100" className="w-full h-full text-sage-500">
                <path
                  d="M20,50 Q50,20 80,50 T20,50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 opacity-[0.03]">
              <svg viewBox="0 0 100 100" className="w-full h-full text-mustard-400">
                <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {/* Headline - using retro editorial font */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-sage-900 mb-6 md:mb-8 leading-tight tracking-tight">
            Drink the Life You Deserve
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-sage-700 mb-12 md:mb-16 max-w-2xl mx-auto leading-relaxed font-body font-light">
            A modern ready-to-drink wellness beverage inspired by traditional
            Indonesian Jamu, reimagined for everyday life.
          </p>

          {/* Email Waitlist Form */}
          <form onSubmit={handleSubmit} className="mb-6">
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-5 py-4 rounded-full border border-sage-200 bg-white focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-transparent text-sage-900 placeholder-sage-400 text-base font-body"
              />
              <button
                type="submit"
                className="px-8 py-4 rounded-full bg-sage-600 hover:bg-sage-700 text-white font-medium transition-colors duration-200 text-base whitespace-nowrap font-body"
              >
                Join the Waitlist
              </button>
            </div>
          </form>

          {/* Success message */}
          {isSubmitted && (
            <div className="mb-6 text-sage-600 text-sm font-body">
              Thank you! We&apos;ll be in touch soon.
            </div>
          )}

          {/* Social proof */}
          <p className="text-sage-600 text-sm md:text-base font-body font-light">
            Join others exploring a new daily ritual.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-6 md:px-12 py-12 md:py-16 border-t border-sage-100 mt-20 md:mt-32 bg-cream-100/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-xl font-display font-bold text-sage-800">
              Jamu Jiva
            </div>
            <div className="flex items-center space-x-6 text-sage-600">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sage-800 transition-colors text-sm md:text-base font-body"
              >
                Instagram
              </a>
              <a
                href="mailto:hello@jamujiva.com"
                className="hover:text-sage-800 transition-colors text-sm md:text-base font-body"
              >
                hello@jamujiva.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
