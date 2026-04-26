import React from 'react';

interface FinalReportFormProps {
  formData: any;
  onFormDataChange: (data: any) => void;
}

const FinalReportForm: React.FC<FinalReportFormProps> = ({ formData, onFormDataChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-4">
          Step 6: Final Report
        </h3>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Overall Status</label>
        <select
          value={formData.finalStatus || 'Pending Closure'}
          onChange={e => onFormDataChange({ ...formData, finalStatus: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        >
          <option>Pending Closure</option>
          <option>Ready for Closure</option>
          <option>Closed</option>
          <option>Re-opened</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Executive Summary</label>
        <textarea
          value={formData.executiveSummary || ''}
          onChange={e => onFormDataChange({ ...formData, executiveSummary: e.target.value })}
          rows={5}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Provide a comprehensive summary of the entire incident lifecycle..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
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
          <input
            type="text"
            value={formData.closedBy || ''}
            onChange={e => onFormDataChange({ ...formData, closedBy: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            placeholder="Name of person closing"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Lessons Learned</label>
        <textarea
          value={formData.lessonsLearned || ''}
          onChange={e => onFormDataChange({ ...formData, lessonsLearned: e.target.value })}
          rows={4}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Key lessons and improvements for future..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Approval Status</label>
        <select
          value={formData.approvalStatus || 'Pending'}
          onChange={e => onFormDataChange({ ...formData, approvalStatus: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        >
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
          <option>Under Review</option>
        </select>
      </div>
    </div>
  );
};

export default FinalReportForm;
