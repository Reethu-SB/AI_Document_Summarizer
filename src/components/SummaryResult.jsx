import { Copy, Download, CheckCircle, FileText } from "lucide-react";
import { useState } from "react";

export default function SummaryResult({ summary, fileName, summaryStyle }) {
  const [copied, setCopied] = useState(false);
  const [exportFormat, setExportFormat] = useState("txt");

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = (format) => {
    const blob = new Blob([summary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    const baseFileName = fileName.replace(/\.[^/.]+$/, "");
    a.href = url;
    a.download = `summary-${baseFileName}.${format}`;

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white">
          <CheckCircle className="w-5 h-5" />
          <h2 className="text-white">Summary Generated</h2>
        </div>

        <button
          onClick={handleCopy}
          className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
          title="Copy summary"
        >
          <Copy className="w-4 h-4 text-white" />
        </button>
      </div>

      <div className="p-6">
        <div className="mb-4 pb-4 border-b border-gray-200">
          <p className="text-sm text-gray-600">
            Document: <span className="text-gray-900">{fileName}</span>
          </p>
          <p className="text-xs text-gray-500 mt-1">Format: {summaryStyle}</p>
        </div>

        <div className="prose prose-gray max-w-none">
          <div className="text-gray-800 whitespace-pre-wrap leading-relaxed font-mono text-sm">
            {summary}
          </div>
        </div>

        {copied && (
          <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-sm text-green-800">Copied to clipboard!</span>
          </div>
        )}

        {/* Export Options */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="text-sm text-gray-700 mb-3">Export Summary</h3>

          <div className="flex flex-wrap gap-2">
            {["txt", "pdf", "docx"].map((format) => (
              <button
                key={format}
                onClick={() => handleDownload(format)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm"
              >
                <FileText className="w-4 h-4" />
                <span>Download as {format.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
