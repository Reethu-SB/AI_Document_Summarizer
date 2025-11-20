import { FileText, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-3 rounded-xl shadow-lg">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900 flex items-center gap-2">
                AI Document Summarizer
                <Sparkles className="w-5 h-5 text-purple-600" />
              </h1>
              <p className="text-sm text-gray-600">
                Intelligent document analysis powered by AI
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-6">
            <div className="text-right">
              <div className="text-sm text-gray-500">Fast & Accurate</div>
              <div className="text-xs text-gray-400">AI-Powered Analysis</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
