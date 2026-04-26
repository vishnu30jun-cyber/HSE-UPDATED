import React from 'react';

interface IncidentFormProps {
  formData: any;
  onFormDataChange: (data: any) => void;
}

const IncidentForm: React.FC<IncidentFormProps> = ({ formData, onFormDataChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-4">
          Step 1: Incident Report
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Incident Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Incident Type *</label>
          <select
            value={formData.category}
            onChange={e => onFormDataChange({ ...formData, category: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          >
            <option>First Aid</option>
            <option>MTC</option>
            <option>LTI</option>
            <option>Environmental</option>
            <option>Property Damage</option>
          </select>
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
          <input
            type="date"
            value={formData.date}
            onChange={e => onFormDataChange({ ...formData, date: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>

        {/* Site */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Site *</label>
          <select
            value={formData.site}
            onChange={e => onFormDataChange({ ...formData, site: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          >
            <option>Select site</option>
            <option>Madhya Pradesh Wind</option>
            <option>Karnataka Solar</option>
            <option>Tamil Nadu Hybrid</option>
            <option>Gujarat Wind Farm</option>
            <option>Rajasthan Solar Park</option>
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
          <input
            type="text"
            placeholder="Zone / Area"
            value={formData.location}
            onChange={e => onFormDataChange({ ...formData, location: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>

        {/* Severity */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Severity *</label>
          <select
            value={formData.severity}
            onChange={e => onFormDataChange({ ...formData, severity: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>
        </div>

        {/* Reported By */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Reported By *</label>
          <input
            type="text"
            value={formData.reportedBy}
            onChange={e => onFormDataChange({ ...formData, reportedBy: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>
      </div>

      {/* Description - Full Width */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
        <textarea
          value={formData.description}
          onChange={e => onFormDataChange({ ...formData, description: e.target.value })}
          rows={4}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Describe the incident..."
        />
      </div>

      {/* Witnesses and Lost Days */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Witnesses</label>
          <input
            type="text"
            value={formData.witnesses}
            onChange={e => onFormDataChange({ ...formData, witnesses: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Lost Days</label>
          <input
            type="number"
            value={formData.lostDays}
            onChange={e => onFormDataChange({ ...formData, lostDays: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>
      </div>
    </div>
  );
};

export default IncidentForm;
