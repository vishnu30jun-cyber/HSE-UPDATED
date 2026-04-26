import React from 'react';

interface UCUAFormStep2Props {
  formData: any;
  onFormDataChange: (data: any) => void;
}

const UCUAFormStep2: React.FC<UCUAFormStep2Props> = ({ formData, onFormDataChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-4">
          Step 2: Assignment
        </h3>
      </div>

      <div className="bg-purple-50 p-4 rounded-lg mb-4">
        <p className="text-sm text-gray-700"><strong>Observation:</strong> {formData.description || 'No description'}</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To *</label>
        <select
          value={formData.assignedTo || ''}
          onChange={e => onFormDataChange({ ...formData, assignedTo: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        >
          <option value="">Select responsible person</option>
          <option>Sunita Verma</option>
          <option>Deepak Patel</option>
          <option>Amit Singh</option>
          <option>Priya Sharma</option>
          <option>Rajesh Kumar</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Due Date *</label>
        <input
          type="date"
          value={formData.dueDate || ''}
          onChange={e => onFormDataChange({ ...formData, dueDate: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Notes</label>
        <textarea
          value={formData.assignmentNotes || ''}
          onChange={e => onFormDataChange({ ...formData, assignmentNotes: e.target.value })}
          rows={4}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Any special instructions for the assignee..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Priority *</label>
        <select
          value={formData.priority || 'Medium'}
          onChange={e => onFormDataChange({ ...formData, priority: e.target.value })}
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

export default UCUAFormStep2;
