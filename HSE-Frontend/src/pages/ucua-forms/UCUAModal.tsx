import React, { useState } from 'react';
import UCUAFormStep1 from './UCUAFormStep1';
import UCUAFormStep2 from './UCUAFormStep2';
import UCUAFormStep3 from './UCUAFormStep3';
import UCUAFormStep4 from './UCUAFormStep4';

interface UCUAModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data: any) => Promise<void>;
}

const UCUAModal: React.FC<UCUAModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const steps = ['Reported', 'Assigned', 'Corrective Action', 'Closed'];

  const [formData, setFormData] = useState({
    type: 'Unsafe Condition',
    date: new Date().toISOString().split('T')[0],
    site: '',
    location: '',
    hazardCategory: '',
    priority: 'Medium',
    description: '',
    reportedBy: '',
    assignedTo: '',
    dueDate: '',
    stage: 'Open',
    correctiveAction: '',
    assignmentNotes: '',
    actionCompletionDate: '',
    actionStatus: 'In Progress',
    effectivenessCheck: 'No',
    remarks: '',
    closureStatus: 'Pending Verification',
    closureDate: '',
    closedBy: '',
    effectivenessVerified: 'No',
    closureNotes: '',
    lessonsLearned: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description || !formData.reportedBy) {
      alert('Please fill all required fields');
      return;
    }

    try {
      setLoading(true);
      if (onSubmit) {
        await onSubmit(formData);
      }
      // Reset form
      setCurrentStep(1);
      setFormData({
        type: 'Unsafe Condition',
        date: new Date().toISOString().split('T')[0],
        site: '',
        location: '',
        hazardCategory: '',
        priority: 'Medium',
        description: '',
        reportedBy: '',
        assignedTo: '',
        dueDate: '',
        stage: 'Open',
        correctiveAction: '',
        assignmentNotes: '',
        actionCompletionDate: '',
        actionStatus: 'In Progress',
        effectivenessCheck: 'No',
        remarks: '',
        closureStatus: 'Pending Verification',
        closureDate: '',
        closedBy: '',
        effectivenessVerified: 'No',
        closureNotes: '',
        lessonsLearned: '',
      });
      onClose();
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-xl font-semibold text-gray-900">Report Observation</h2>
          <button
            onClick={() => {
              onClose();
              setCurrentStep(1);
            }}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Stepper with Arrows */}
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between mb-3">
            {steps.map((_step, index) => (
              <div key={index} className="flex items-center flex-1">
                {/* Step Circle */}
                <button
                  onClick={() => setCurrentStep(index + 1)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-200 transform hover:scale-110 flex-shrink-0 ${
                    index + 1 < currentStep
                      ? 'bg-green-100 text-green-600'
                      : index + 1 === currentStep
                      ? 'bg-purple-100 text-purple-600 ring-2 ring-purple-600'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {index + 1 < currentStep ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </button>

                {/* Arrow */}
                {index < steps.length - 1 && (
                  <div className="flex-1 flex items-center px-2">
                    <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Step Labels */}
          <div className="flex justify-between text-xs mt-2">
            {steps.map((step, index) => (
              <span
                key={index}
                className={`font-medium transition-colors text-center flex-1 ${
                  index + 1 <= currentStep ? 'text-purple-600' : 'text-gray-500'
                }`}
              >
                {step}
              </span>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <form className="p-6 min-h-[350px]">
          <div className="transition-opacity duration-300">
            {currentStep === 1 && <UCUAFormStep1 formData={formData} onFormDataChange={setFormData} />}
            {currentStep === 2 && <UCUAFormStep2 formData={formData} onFormDataChange={setFormData} />}
            {currentStep === 3 && <UCUAFormStep3 formData={formData} onFormDataChange={setFormData} />}
            {currentStep === 4 && <UCUAFormStep4 formData={formData} onFormDataChange={setFormData} />}
          </div>
        </form>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex justify-between gap-3 bg-gray-50 sticky bottom-0">
          <div className="flex gap-2">
            <button
              onClick={() => currentStep > 1 && setCurrentStep(currentStep - 1)}
              disabled={currentStep === 1}
              className={`px-4 py-2 border border-gray-300 rounded-lg transition-colors ${
                currentStep === 1
                  ? 'text-gray-400 cursor-not-allowed bg-gray-100'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              ← Previous
            </button>
            <button
              onClick={() => currentStep < steps.length && setCurrentStep(currentStep + 1)}
              disabled={currentStep === steps.length}
              className={`px-4 py-2 border border-gray-300 rounded-lg transition-colors ${
                currentStep === steps.length
                  ? 'text-gray-400 cursor-not-allowed bg-gray-100'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Next →
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                onClose();
                setCurrentStep(1);
              }}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 font-medium"
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UCUAModal;
