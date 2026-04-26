import React from 'react';

interface RCAFormProps {
  formData: any;
  onFormDataChange: (data: any) => void;
}

const RCAForm: React.FC<RCAFormProps> = ({ formData, onFormDataChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-4">
          Step 4: Root Cause Analysis (RCA)
        </h3>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">RCA Method</label>
        <select
          value={formData.rcaMethod || 'Five Why'}
          onChange={e => onFormDataChange({ ...formData, rcaMethod: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        >
          <option>Five Why</option>
          <option>Fishbone Diagram</option>
          <option>Fault Tree Analysis</option>
          <option>FMEA</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Root Cause Analysis Details</label>
        <textarea
          value={formData.rcaDetails || ''}
          onChange={e => onFormDataChange({ ...formData, rcaDetails: e.target.value })}
          rows={5}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Detailed root cause analysis..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Primary Root Cause</label>
          <input
            type="text"
            value={formData.primaryRootCause || ''}
            onChange={e => onFormDataChange({ ...formData, primaryRootCause: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            placeholder="Main root cause identified"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">RCA Completion Date</label>
          <input
            type="date"
            value={formData.rcaCompletionDate || ''}
            onChange={e => onFormDataChange({ ...formData, rcaCompletionDate: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Contributing Factors</label>
        <textarea
          value={formData.contributingFactors || ''}
          onChange={e => onFormDataChange({ ...formData, contributingFactors: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="List any contributing factors..."
        />
      </div>
    </div>
  );
};

export default RCAForm;
