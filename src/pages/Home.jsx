import React from "react";
import { Link } from "react-router-dom";
import { FileText, Sparkles, Zap, Shield, Clock, Brain } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <span className="text-gray-900">AI Summarizer</span>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-6">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm">Powered by Advanced AI</span>
        </div>

        <h1 className="text-gray-900 mb-6 max-w-4xl mx-auto">
          Transform Long Documents Into Clear Summaries in Seconds
        </h1>

        <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-lg">
          Upload any document and let our AI instantly extract the key insights.
          Save time, boost productivity, and never miss important information
          again.
        </p>

        <div className="flex items-center justify-center gap-4 mb-12">
          <Link
            to="/signup"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
          >
            Get Started Free
          </Link>
          <Link
            to="/login"
            className="px-8 py-4 bg-white text-gray-700 rounded-xl border-2 border-gray-300 hover:border-gray-400 transition-all"
          >
            Watch Demo
          </Link>
        </div>

        {/* Demo Image Placeholder */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
            <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <FileText className="w-24 h-24 text-blue-600 mx-auto mb-4 opacity-50" />
                <p className="text-gray-600">
                  Document Summarizer Dashboard Preview
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-gray-900 text-center mb-12">
          Why Choose Our AI Summarizer?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Zap,
              title: "Lightning Fast",
              description:
                "Get comprehensive summaries in seconds, not hours. Our AI processes documents instantly.",
            },
            {
              icon: Brain,
              title: "Smart Analysis",
              description:
                "Advanced AI understands context and extracts the most important insights from your documents.",
            },
            {
              icon: Shield,
              title: "Secure & Private",
              description:
                "Your documents are processed securely. We never store or share your sensitive information.",
            },
            {
              icon: Clock,
              title: "Save Time",
              description:
                "Reduce reading time by 80%. Focus on what matters most while AI handles the rest.",
            },
            {
              icon: FileText,
              title: "Multiple Formats",
              description:
                "Support for PDF, DOCX, TXT and more. Works with any document type you need.",
            },
            {
              icon: Sparkles,
              title: "Customizable Output",
              description:
                "Choose summary length and style. Get exactly the format you need for your workflow.",
            },
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-white mb-4">Ready to Get Started?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
            Join thousands of professionals who are already saving time with
            AI-powered document summaries.
          </p>
          <Link
            to="/signup"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-100 transition-all shadow-lg"
          >
            Start Summarizing Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2025 AI Document Summarizer. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
