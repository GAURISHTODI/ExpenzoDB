"use client";

import Player from "lottie-react";
import animationData from "../../Animation.json";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center space-y-6">
          {/* Main Heading */}
          <div className="space-y-3">
            <h1 className="text-6xl md:text-7xl font-extrabold text-black tracking-tight">
              Expenzo 💸
            </h1>
            <p className="text-xl md:text-2xl text-black/70 font-medium max-w-2xl mx-auto">
              Track your expenses, categorize them, and see insights.
            </p>
            <p className="text-black/60">
              Take control of your finances with smart expense tracking
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <a
              href="/signup"
              className="group relative rounded-xl px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold shadow-lg shadow-emerald-600/30 transition-all duration-200 hover:shadow-xl hover:shadow-emerald-600/40 hover:-translate-y-0.5"
            >
              Get Started Free
              <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a 
              href="/login" 
              className="rounded-xl px-8 py-4 border-2 border-black/20 text-black font-semibold hover:border-emerald-600 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-200"
            >
              Login
            </a>
          </div>

          {/* Animation */}
          <div className="flex justify-center py-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <Player
                autoplay
                loop
                animationData={animationData}
                style={{ width: 350, height: 350 }}
              />
            </div>
          </div>

          {/* Features Section */}
          <div className="grid md:grid-cols-3 gap-6 pt-12">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Visual Insights</h3>
              <p className="text-black/60">See your spending patterns with beautiful charts and analytics</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Smart Categories</h3>
              <p className="text-black/60">Organize expenses into custom categories for better tracking</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Real-time Tracking</h3>
              <p className="text-black/60">Monitor your expenses as they happen, anytime, anywhere</p>
            </div>
          </div>

          {/* Footer Credits */}
          <div className="pt-16 pb-8">
            <div className="inline-block bg-white rounded-full px-6 py-3 shadow-md border border-slate-200">
              <p className="text-sm text-black font-medium">
                Made with <span className="text-red-500">❤️</span> by <span className="font-bold text-emerald-600">Gaurish Todi</span>, 23BCI0262
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}