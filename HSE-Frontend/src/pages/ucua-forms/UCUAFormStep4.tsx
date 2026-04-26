import React from 'react';

interface UCUAFormStep4Props {
  formData: any;
  onFormDataChange: (data: any) => void;
}

const UCUAFormStep4: React.FC<UCUAFormStep4Props> = ({ formData, onFormDataChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-4">
          Step 4: Closure
        </h3>
      </div>

      <div className="bg-green-50 p-4 rounded-lg mb-4 border-l-4 border-green-500">
        <p className="text-sm text-gray-700"><strong>Corrective Action:</strong> {formData.correctiveAction || 'No action'}</p>
        <p className="text-sm text-gray-700"><strong>Status:</strong> {formData.actionStatus || 'Not set'}</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Closure Status *</label>
        <select
          value={formData.closureStatus || 'Pending Verification'}
          onChange={e => onFormDataChange({ ...formData, closureStatus: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        >
          <option>Pending Verification</option>
          <option>Verified</option>
          <option>Closed</option>
          <option>Re-opened</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Closure Date</label>
        <input
          type="date"
          value={formData.closureDate || ''}
          onChange={e => onFormDataChange({ ...formData, closureDate: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Closed By</label>
        <select
          value={formData.closedBy || ''}
          onChange={e => onFormDataChange({ ...formData, closedBy: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        >
          <option value="">Select person</option>
          <option>Sunita Verma</option>
          <option>Deepak Patel</option>
          <option>Amit Singh</option>
          <option>Priya Sharma</option>
          <option>Rajesh Kumar</option>
          <option>HSE Manager</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Effectiveness Verified</label>
        <select
          value={formData.effectivenessVerified || 'No'}
          onChange={e => onFormDataChange({ ...formData, effectivenessVerified: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        >
          <option>Yes</option>
          <option>No</option>
          <option>Partial</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Closure Notes</label>
        <textarea
          value={formData.closureNotes || ''}
          onChange={e => onFormDataChange({ ...formData, closureNotes: e.target.value })}
          rows={4}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Final remarks and closure summary..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Lessons Learned</label>
        <textarea
          value={formData.lessonsLearned || ''}
          onChange={e => onFormDataChange({ ...formData, lessonsLearned: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Key learnings from this observation..."
        />
      </div>
    </div>
  );
};

export default UCUAFormStep4;
