import React from 'react';

interface PreventiveFormProps {
  formData: any;
  onFormDataChange: (data: any) => void;
}

const PreventiveForm: React.FC<PreventiveFormProps> = ({ formData, onFormDataChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-4">
          Step 5: Preventive Action
        </h3>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Preventive Measures Required</label>
        <select
          value={formData.preventiveRequired || 'Yes'}
          onChange={e => onFormDataChange({ ...formData, preventiveRequired: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        >
          <option>Yes</option>
          <option>No</option>
          <option>Under Review</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Preventive Action Description</label>
        <textarea
          value={formData.preventiveActionDescription || ''}
          onChange={e => onFormDataChange({ ...formData, preventiveActionDescription: e.target.value })}
          rows={5}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Describe preventive measures to avoid recurrence..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Training Required</label>
          <select
            value={formData.trainingRequired || 'No'}
            onChange={e => onFormDataChange({ ...formData, trainingRequired: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          >
            <option>Yes</option>
            <option>No</option>
            <option>Partial</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Implementation Timeline</label>
          <input
            type="date"
            value={formData.implementationTimeline || ''}
            onChange={e => onFormDataChange({ ...formData, implementationTimeline: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Responsible Department</label>
        <input
          type="text"
          value={formData.responsibleDepartment || ''}
          onChange={e => onFormDataChange({ ...formData, responsibleDepartment: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Department responsible for implementation"
        />
      </div>
    </div>
  );
};

export default PreventiveForm;
