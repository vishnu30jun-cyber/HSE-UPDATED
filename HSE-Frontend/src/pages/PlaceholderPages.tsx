import React from 'react';

interface PlaceholderProps {
  title: string;
  description: string;
}

const PlaceholderPage: React.FC<PlaceholderProps> = ({ title, description }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] bg-white rounded-xl border border-gray-200 p-8">
      <div className="bg-blue-100 rounded-full p-4 mb-4">
        <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
      <p className="text-gray-600 text-center max-w-md">{description}</p>
    </div>
  );
};

export const InductionsPage: React.FC = () => (
  <PlaceholderPage 
    title="Inductions Management" 
    description="Manage employee inductions and onboarding processes"
  />
);

export const SafeHoursPage: React.FC = () => (
  <PlaceholderPage 
    title="Safe Hours Tracker" 
    description="Monitor and track safe working hours"
  />
);

export const AnalyticsPage: React.FC = () => (
  <PlaceholderPage 
    title="Analytics & KPIs" 
    description="View safety performance analytics and key performance indicators"
  />
);

export const DocumentsPage: React.FC = () => (
  <PlaceholderPage 
    title="Document Repository" 
    description="Access and manage HSE documents and files"
  />
);

export const AdminPage: React.FC = () => (
  <PlaceholderPage 
    title="Admin Master" 
    description="System administration and configuration settings"
  />
);
