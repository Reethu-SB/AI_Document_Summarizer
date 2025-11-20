import { AlignLeft, List, Target, Network, Layers } from "lucide-react";

export default function SummaryOptions({ settings, onSettingsChange, disabled }) {
  const lengthOptions = [
    { value: "short", label: "Short", description: "~100 words" },
    { value: "medium", label: "Medium", description: "~250 words" },
    { value: "long", label: "Long", description: "~500 words" },
  ];

  const styleOptions = [
    { value: "bullet", label: "Bullet Points", icon: List, description: "Quick list format" },
    { value: "paragraph", label: "Paragraph", icon: AlignLeft, description: "Detailed prose" },
    { value: "key-points", label: "Key Points", icon: Target, description: "Structured insights" },
    { value: "mindmap", label: "Mind Map", icon: Network, description: "Visual hierarchy" },
    { value: "flashcards", label: "Flashcards", icon: Layers, description: "Study cards" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      <h2 className="text-gray-900 mb-4">Customize Summary</h2>

      <div className="space-y-6">
        {/* Length Options */}
        <div>
          <label className="block text-sm text-gray-700 mb-3">Summary Length</label>
          <div className="grid grid-cols-3 gap-3">
            {lengthOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => onSettingsChange({ ...settings, length: option.value })}
                disabled={!disabled ? false : true}
                className={`p-3 rounded-lg border-2 transition-all text-center ${
                  settings.length === option.value
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
              >
                <div className="text-gray-900 text-sm mb-1">{option.label}</div>
                <div className="text-xs text-gray-500">{option.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Style Options */}
        <div>
          <label className="block text-sm text-gray-700 mb-3">Summary Style</label>
          <div className="space-y-2">
            {styleOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  onClick={() => onSettingsChange({ ...settings, style: option.value })}
                  disabled={disabled}
                  className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                    settings.style === option.value
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                >
                  <Icon
                    className={`w-5 h-5 ${
                      settings.style === option.value ? "text-blue-600" : "text-gray-400"
                    }`}
                  />
                  <div className="flex-1 text-left">
                    <div className="text-gray-900 text-sm">{option.label}</div>
                    <div className="text-xs text-gray-500">{option.description}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
