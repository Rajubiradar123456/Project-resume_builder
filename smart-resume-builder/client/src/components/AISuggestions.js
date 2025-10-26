import React, { useState } from 'react';
import { FiZap, FiRefreshCw, FiCheck, FiX } from 'react-icons/fi';
import { resumeAPI } from '../utils/api';
import { toast } from 'react-toastify';

const AISuggestions = ({ resumeId, resumeData, onApplySuggestion }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedSection, setSelectedSection] = useState('summary');

  const sections = [
    { key: 'summary', label: 'Professional Summary', content: resumeData?.personalInfo?.summary },
    { key: 'experience', label: 'Experience', content: resumeData?.experience?.map(exp => exp.description).join('\n') },
    { key: 'skills', label: 'Skills', content: resumeData?.skills?.join(', ') },
    { key: 'projects', label: 'Projects', content: resumeData?.projects?.map(proj => proj.description).join('\n') }
  ];

  const getSuggestions = async () => {
    if (!resumeId) {
      toast.error('Please save your resume first to get AI suggestions');
      return;
    }

    setLoading(true);
    try {
      const section = sections.find(s => s.key === selectedSection);
      if (!section?.content) {
        toast.error(`Please add content to the ${section?.label} section first`);
        setLoading(false);
        return;
      }

      const response = await resumeAPI.getSuggestions(resumeId, selectedSection, section.content);
      setSuggestions(response.data);
      toast.success('AI suggestions generated successfully!');
    } catch (error) {
      console.error('Error getting suggestions:', error);
      toast.error('Failed to get AI suggestions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const applySuggestion = (suggestion) => {
    onApplySuggestion(selectedSection, suggestion);
    toast.success('Suggestion applied! Review and save your changes.');
  };

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-6">
        <FiZap className="text-accent text-2xl" />
        <h2 className="text-2xl font-semibold text-gray-800">AI Suggestions</h2>
      </div>

      {/* Section Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select section to improve:
        </label>
        <select
          value={selectedSection}
          onChange={(e) => setSelectedSection(e.target.value)}
          className="input-field"
        >
          {sections.map(section => (
            <option key={section.key} value={section.key}>
              {section.label}
            </option>
          ))}
        </select>
      </div>

      {/* Get Suggestions Button */}
      <div className="mb-6">
        <button
          onClick={getSuggestions}
          disabled={loading}
          className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center"
        >
          {loading ? (
            <>
              <FiRefreshCw className="animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <FiZap />
              Get AI Suggestions
            </>
          )}
        </button>
      </div>

      {/* Suggestions List */}
      {suggestions.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Suggestions for {sections.find(s => s.key === selectedSection)?.label}:
          </h3>
          {suggestions.map((suggestion, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-accent text-white text-xs px-2 py-1 rounded-full font-medium">
                      {suggestion.type || 'Improvement'}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{suggestion.suggestion}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => applySuggestion(suggestion)}
                    className="text-green-600 hover:text-green-800 p-1"
                    title="Apply suggestion"
                  >
                    <FiCheck size={18} />
                  </button>
                  <button
                    onClick={() => setSuggestions(prev => prev.filter((_, i) => i !== index))}
                    className="text-red-600 hover:text-red-800 p-1"
                    title="Dismiss suggestion"
                  >
                    <FiX size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Help Text */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-medium text-blue-800 mb-2">How AI Suggestions Work:</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Select a section you want to improve</li>
          <li>• Click "Get AI Suggestions" to analyze your content</li>
          <li>• Review the suggestions and apply the ones you like</li>
          <li>• AI focuses on action verbs, quantifiable achievements, and keywords</li>
        </ul>
      </div>
    </div>
  );
};

export default AISuggestions;