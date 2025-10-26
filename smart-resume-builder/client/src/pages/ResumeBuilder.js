import React, { useState } from 'react';
import { toast } from 'react-toastify';
import ResumeForm from '../components/ResumeForm';
import ResumePreview from '../components/ResumePreview';
import AISuggestions from '../components/AISuggestions';
import { resumeAPI } from '../utils/api';
import { exportToPDF } from '../utils/pdfExport';
import { FiFileText, FiEye, FiZap } from 'react-icons/fi';

const ResumeBuilder = () => {
  const [currentView, setCurrentView] = useState('form');
  const [resumeData, setResumeData] = useState(null);
  const [resumeId, setResumeId] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSaveResume = async (data) => {
    setLoading(true);
    try {
      let response;
      if (resumeId) {
        response = await resumeAPI.update(resumeId, data);
        toast.success('Resume updated successfully!');
      } else {
        response = await resumeAPI.create(data);
        setResumeId(response.data._id);
        toast.success('Resume created successfully!');
      }
      setResumeData(response.data);
    } catch (error) {
      console.error('Error saving resume:', error);
      toast.error('Failed to save resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePreviewResume = (data) => {
    setResumeData(data);
    setCurrentView('preview');
  };

  const handleDownloadPDF = async () => {
    const success = await exportToPDF('resume-preview', `${resumeData?.personalInfo?.fullName || 'resume'}.pdf`);
    if (success) {
      toast.success('Resume downloaded successfully!');
    } else {
      toast.error('Failed to download resume. Please try again.');
    }
  };

  const handleApplySuggestion = (section, suggestion) => {
    // This is a simplified implementation
    // In a real app, you'd want more sophisticated logic to apply suggestions
    toast.info('Suggestion noted! Please manually apply the changes based on the recommendation.');
  };

  const navigationItems = [
    { key: 'form', label: 'Edit Resume', icon: FiFileText },
    { key: 'preview', label: 'Preview', icon: FiEye },
    { key: 'suggestions', label: 'AI Suggestions', icon: FiZap }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Smart Resume Builder</h1>
            <div className="flex items-center gap-2">
              {loading && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                  Saving...
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {navigationItems.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  onClick={() => setCurrentView(item.key)}
                  className={`flex items-center gap-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap ${
                    currentView === item.key
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'form' && (
          <ResumeForm
            resumeData={resumeData}
            onSave={handleSaveResume}
            onPreview={handlePreviewResume}
          />
        )}

        {currentView === 'preview' && (
          <ResumePreview
            resumeData={resumeData}
            onEdit={() => setCurrentView('form')}
            onDownload={handleDownloadPDF}
          />
        )}

        {currentView === 'suggestions' && (
          <AISuggestions
            resumeId={resumeId}
            resumeData={resumeData}
            onApplySuggestion={handleApplySuggestion}
          />
        )}

        {/* Empty State */}
        {!resumeData && currentView !== 'form' && (
          <div className="text-center py-12">
            <FiFileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No resume data</h3>
            <p className="mt-1 text-sm text-gray-500">
              Start by creating your resume in the Edit Resume tab.
            </p>
            <div className="mt-6">
              <button
                onClick={() => setCurrentView('form')}
                className="btn-primary"
              >
                Create Resume
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ResumeBuilder;