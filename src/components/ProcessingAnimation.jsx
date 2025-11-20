import { Loader2, FileText, Sparkles, Brain } from "lucide-react";

export default function ProcessingAnimation({ filesCount }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-12 border border-gray-100">
      <div className="text-center">
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-xl opacity-50 animate-pulse" />
          <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-full">
            <Loader2 className="w-12 h-12 text-white animate-spin" />
          </div>
        </div>

        <h3 className="text-gray-900 mb-2">
          {filesCount > 1
            ? `Analyzing ${filesCount} Documents`
            : "Analyzing Your Document"}
        </h3>

        <p className="text-gray-600 mb-8">
          Our AI is processing your content...
        </p>

        <div className="space-y-4 max-w-md mx-auto">
          {[
            { icon: FileText, text: "Reading document content", delay: "0s" },
            { icon: Brain, text: "Extracting key insights", delay: "0.7s" },
            { icon: Sparkles, text: "Generating summary", delay: "1.4s" },
          ].map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg animate-pulse"
                style={{ animationDelay: step.delay }}
              >
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-gray-700">{step.text}</span>
              </div>
            );
          })}
        </div>

        {filesCount > 1 && (
          <div className="mt-6 bg-purple-50 border border-purple-200 rounded-lg p-4">
            <p className="text-sm text-purple-700">
              📦 Batch processing {filesCount} files simultaneously
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
