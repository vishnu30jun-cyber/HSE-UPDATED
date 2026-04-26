import React from 'react';

interface CorrectiveFormProps {
  formData: any;
  onFormDataChange: (data: any) => void;
}

const CorrectiveForm: React.FC<CorrectiveFormProps> = ({ formData, onFormDataChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-4">
          Step 3: Corrective Action
        </h3>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Corrective Action Required</label>
        <select
          value={formData.correctiveActionRequired || 'Yes'}
          onChange={e => onFormDataChange({ ...formData, correctiveActionRequired: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        >
          <option>Yes</option>
          <option>No</option>
          <option>Pending Review</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Corrective Action Description</label>
        <textarea
          value={formData.correctiveActionDescription || ''}
          onChange={e => onFormDataChange({ ...formData, correctiveActionDescription: e.target.value })}
          rows={5}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Describe the corrective actions to be taken..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To</label>
          <input
            type="text"
            value={formData.assignedTo || ''}
            onChange={e => onFormDataChange({ ...formData, assignedTo: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            placeholder="Name of responsible person"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Target Completion Date</label>
          <input
            type="date"
            value={formData.targetCompletionDate || ''}
            onChange={e => onFormDataChange({ ...formData, targetCompletionDate: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Priority Level</label>
        <select
          value={formData.priorityLevel || 'Medium'}
          onChange={e => onFormDataChange({ ...formData, priorityLevel: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>
      </div>
    </div>
  );
};

export default CorrectiveForm;
