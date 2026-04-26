import React from 'react';

interface InvestigationFormProps {
  formData: any;
  onFormDataChange: (data: any) => void;
}

const InvestigationForm: React.FC<InvestigationFormProps> = ({ formData, onFormDataChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-4">
          Step 2: Investigation
        </h3>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Investigation Status</label>
        <select
          value={formData.investigationStatus || 'In Progress'}
          onChange={e => onFormDataChange({ ...formData, investigationStatus: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        >
          <option>In Progress</option>
          <option>Pending</option>
          <option>Completed</option>
          <option>On Hold</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Investigator Name</label>
        <input
          type="text"
          value={formData.investigatorName || ''}
          onChange={e => onFormDataChange({ ...formData, investigatorName: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Enter investigator name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Investigation Findings</label>
        <textarea
          value={formData.investigationFindings || ''}
          onChange={e => onFormDataChange({ ...formData, investigationFindings: e.target.value })}
          rows={5}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Describe findings from investigation..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Root Cause Identified</label>
          <select
            value={formData.rootCauseIdentified || 'No'}
            onChange={e => onFormDataChange({ ...formData, rootCauseIdentified: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          >
            <option>Yes</option>
            <option>No</option>
            <option>Partial</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Investigation Date</label>
          <input
            type="date"
            value={formData.investigationDate || ''}
            onChange={e => onFormDataChange({ ...formData, investigationDate: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>
      </div>
    </div>
  );
};

export default InvestigationForm;
