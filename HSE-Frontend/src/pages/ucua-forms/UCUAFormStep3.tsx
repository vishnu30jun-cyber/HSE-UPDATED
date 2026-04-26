import React from 'react';

interface UCUAFormStep3Props {
  formData: any;
  onFormDataChange: (data: any) => void;
}

const UCUAFormStep3: React.FC<UCUAFormStep3Props> = ({ formData, onFormDataChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-4">
          Step 3: Corrective Action
        </h3>
      </div>

      <div className="bg-purple-50 p-4 rounded-lg mb-4">
        <p className="text-sm text-gray-700"><strong>Assigned To:</strong> {formData.assignedTo || 'Not assigned'}</p>
        <p className="text-sm text-gray-700"><strong>Due Date:</strong> {formData.dueDate || 'Not set'}</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Corrective Action *</label>
        <textarea
          value={formData.correctiveAction || ''}
          onChange={e => onFormDataChange({ ...formData, correctiveAction: e.target.value })}
          rows={5}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Describe the corrective action taken..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Action Completion Date</label>
          <input
            type="date"
            value={formData.actionCompletionDate || ''}
            onChange={e => onFormDataChange({ ...formData, actionCompletionDate: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Action Status</label>
          <select
            value={formData.actionStatus || 'In Progress'}
            onChange={e => onFormDataChange({ ...formData, actionStatus: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          >
            <option>Not Started</option>
            <option>In Progress</option>
            <option>Completed</option>
            <option>Delayed</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Effectiveness Check Required</label>
        <select
          value={formData.effectivenessCheck || 'No'}
          onChange={e => onFormDataChange({ ...formData, effectivenessCheck: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        >
          <option>Yes</option>
          <option>No</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Remarks</label>
        <textarea
          value={formData.remarks || ''}
          onChange={e => onFormDataChange({ ...formData, remarks: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Any additional remarks..."
        />
      </div>
    </div>
  );
};

export default UCUAFormStep3;
