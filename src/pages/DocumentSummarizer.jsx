import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../components/FileUpload';
import SummaryOptions from '../components/SummaryOptions';
import SummaryResult from '../components/SummaryResult';
import ProcessingAnimation from '../components/ProcessingAnimation';
import FeedbackForm from '../components/FeedbackForm';
import { FileText, Sparkles, LogOut, User, MessageSquare } from 'lucide-react';

export default function DocumentSummarizer({ onLogout }) {
  const navigate = useNavigate();
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [summaries, setSummaries] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);

  const [settings, setSettings] = useState({
    length: 'medium',
    style: 'paragraph',
  });

  const handleFileUpload = (files) => {
    setUploadedFiles(files);
    setSummaries([]);
  };

  const handleSummarize = () => {
    if (uploadedFiles.length === 0) return;

    setIsProcessing(true);
    setSummaries([]);

    setTimeout(() => {
      const newSummaries = uploadedFiles.map((file) => ({
        fileName: file.name,
        summary: generateMockSummary(settings),
      }));

      setSummaries(newSummaries);
      setIsProcessing(false);
    }, 2500);
  };

  const handleReset = () => {
    setUploadedFiles([]);
    setSummaries([]);
    setIsProcessing(false);
  };

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const generateMockSummary = (settings) => {
    const summaries = {
      bullet: {
        short:
          '• AI and machine learning are transforming industries\n• Key applications include automation and data analysis\n• Organizations need to adapt to stay competitive',
        medium:
          '• AI and machine learning technologies are rapidly transforming industries worldwide\n• Key applications include process automation, predictive analytics, and natural language processing\n• Organizations must invest in AI infrastructure and talent development\n• Ethical considerations and data privacy remain important challenges\n• Future growth expected across healthcare, finance, and manufacturing sectors',
        long:
          '• Artificial intelligence and machine learning technologies are fundamentally transforming business operations across all major industries\n• Primary applications include intelligent process automation, advanced predictive analytics, computer vision, and natural language processing\n• Healthcare sector shows promising AI applications in diagnosis, treatment planning, and drug discovery\n• Financial services leverage AI for fraud detection, risk assessment, and algorithmic trading\n• Organizations must make strategic investments in AI infrastructure, data management, and specialized talent\n• Ethical frameworks and responsible AI practices are essential for sustainable deployment\n• Data privacy, algorithmic bias, and transparency remain critical challenges requiring ongoing attention\n• Manufacturing and supply chain optimization benefit from AI-driven predictive maintenance and demand forecasting\n• Future market growth projected to exceed $500 billion by 2030 across all sectors',
      },
      paragraph: {
        short:
          'This document explores how artificial intelligence and machine learning are revolutionizing modern business practices. The analysis highlights key areas of transformation including automation, data-driven decision making, and predictive analytics, emphasizing the critical need for organizations to embrace these technologies to maintain competitive advantage.',
        medium:
          'This comprehensive analysis examines the transformative impact of artificial intelligence and machine learning on contemporary business environments. The document details how AI technologies are being deployed across various sectors, from healthcare diagnostics to financial risk management. Key findings indicate that successful AI adoption requires not only technological investment but also organizational change management, workforce development, and robust ethical frameworks. The report emphasizes that while AI offers tremendous opportunities for efficiency gains and innovation, companies must carefully navigate challenges related to data privacy, algorithmic transparency, and potential workforce disruption.',
        long:
          'This extensive research document provides a thorough examination of artificial intelligence and machine learning technologies and their profound impact on modern business ecosystems. The analysis spans multiple industries including healthcare, finance, manufacturing, and retail, demonstrating how AI-driven solutions are fundamentally reshaping operational paradigms. The document presents compelling evidence that organizations implementing AI technologies experience significant improvements in efficiency, decision-making accuracy, and customer engagement. However, the research also underscores critical challenges that must be addressed for sustainable AI adoption. These include the need for substantial infrastructure investments, development of specialized talent pools, and establishment of comprehensive ethical guidelines. The report highlights particular concerns around data privacy, algorithmic bias, and the societal implications of automation. Furthermore, it examines emerging trends in explainable AI, edge computing, and federated learning as key areas for future development. The conclusion emphasizes that while the AI revolution presents unprecedented opportunities, success will depend on balanced approaches that consider technological capability, organizational readiness, and broader societal impact.',
      },
    };

    return summaries[settings.style][settings.length];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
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

            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFeedback(true)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span className="hidden sm:inline">Feedback</span>
              </button>

              <div className="hidden sm:flex items-center gap-3 px-4 py-2 bg-gray-100 rounded-lg">
                <User className="w-5 h-5 text-gray-600" />
                <span className="text-sm text-gray-700">John Doe</span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-red-600 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT SIDE */}
          <div className="space-y-6">
            <FileUpload
              onFileUpload={handleFileUpload}
              uploadedFiles={uploadedFiles}
              onReset={handleReset}
            />

            <SummaryOptions
              settings={settings}
              onSettingsChange={setSettings}
              disabled={uploadedFiles.length === 0 || isProcessing}
            />

            <button
              onClick={handleSummarize}
              disabled={uploadedFiles.length === 0 || isProcessing}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isProcessing
                ? 'Processing...'
                : uploadedFiles.length > 1
                ? `Generate ${uploadedFiles.length} Summaries`
                : 'Generate Summary'}
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">
            {isProcessing && (
              <ProcessingAnimation filesCount={uploadedFiles.length} />
            )}

            {summaries.length > 0 &&
              !isProcessing &&
              summaries.map((item, index) => (
                <SummaryResult
                  key={index}
                  summary={item.summary}
                  fileName={item.fileName}
                  summaryStyle={settings.style}
                />
              ))}

            {uploadedFiles.length === 0 && !isProcessing && (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
                <div className="text-gray-400 mb-4">
                  <svg
                    className="w-24 h-24 mx-auto"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-gray-600 mb-2">
                  Your summary will appear here
                </h3>
                <p className="text-gray-400 text-sm">
                  Upload document(s) to get started
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {showFeedback && <FeedbackForm onClose={() => setShowFeedback(false)} />}
    </div>
  );
}
