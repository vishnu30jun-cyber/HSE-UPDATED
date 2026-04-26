import React from 'react';

interface UCUAFormStep1Props {
  formData: any;
  onFormDataChange: (data: any) => void;
}

const UCUAFormStep1: React.FC<UCUAFormStep1Props> = ({ formData, onFormDataChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-4">
          Step 1: Report Observation
        </h3>
      </div>

      {/* Row 1: Type & Date */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Type *</label>
          <select
            value={formData.type || 'Unsafe Condition'}
            onChange={e => onFormDataChange({ ...formData, type: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          >
            <option>Unsafe Condition</option>
            <option>Unsafe Act</option>
            <option>Near Miss</option>
            <option>Hazard</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
          <input
            type="date"
            value={formData.date || new Date().toISOString().split('T')[0]}
            onChange={e => onFormDataChange({ ...formData, date: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>
      </div>

      {/* Row 2: Site & Location */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Site *</label>
          <select
            value={formData.site || ''}
            onChange={e => onFormDataChange({ ...formData, site: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          >
            <option value="">Select site</option>
            <option>Madhya Pradesh Wind</option>
            <option>Karnataka Solar</option>
            <option>Tamil Nadu Hybrid</option>
            <option>Gujarat Wind Farm</option>
            <option>Rajasthan Solar Park</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
          <input
            type="text"
            placeholder="Zone / Area"
            value={formData.location || ''}
            onChange={e => onFormDataChange({ ...formData, location: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>
      </div>

      {/* Row 3: Hazard Category & Priority */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Hazard Category *</label>
          <select
            value={formData.hazardCategory || ''}
            onChange={e => onFormDataChange({ ...formData, hazardCategory: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          >
            <option value="">Select category</option>
            <option>Electrical</option>
            <option>Chemical</option>
            <option>Mechanical</option>
            <option>Ergonomic</option>
            <option>Environmental</option>
            <option>Fire/Explosion</option>
            <option>Fall</option>
            <option>Other</option>
          </select>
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

      {/* Row 4: Description (Full Width) */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
        <textarea
          value={formData.description || ''}
          onChange={e => onFormDataChange({ ...formData, description: e.target.value })}
          rows={4}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Describe the observation in detail..."
        />
      </div>

      {/* Row 5: Reported By & Assigned To */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Reported By *</label>
          <input
            type="text"
            value={formData.reportedBy || ''}
            onChange={e => onFormDataChange({ ...formData, reportedBy: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To</label>
          <select
            value={formData.assignedTo || ''}
            onChange={e => onFormDataChange({ ...formData, assignedTo: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          >
            <option value="">Select person</option>
            <option>Sunita Verma</option>
            <option>Deepak Patel</option>
            <option>Amit Singh</option>
            <option>Priya Sharma</option>
            <option>Rajesh Kumar</option>
          </select>
        </div>
      </div>

      {/* Row 6: Due Date & Stage */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
          <input
            type="date"
            value={formData.dueDate || ''}
            onChange={e => onFormDataChange({ ...formData, dueDate: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Stage</label>
          <select
            value={formData.stage || 'Open'}
            onChange={e => onFormDataChange({ ...formData, stage: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          >
            <option>Open</option>
            <option>In Review</option>
            <option>Assigned</option>
            <option>Closed</option>
          </select>
        </div>
      </div>

      {/* Row 7: Corrective Action */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Corrective Action</label>
        <textarea
          value={formData.correctiveAction || ''}
          onChange={e => onFormDataChange({ ...formData, correctiveAction: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Describe corrective actions..."
        />
      </div>
    </div>
  );
};

export default UCUAFormStep1;
