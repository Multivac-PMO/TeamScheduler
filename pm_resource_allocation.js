import React, { useState } from 'react';

const App = () => {
  // Data extracted from the user prompt
  const weeks = [
    { id: 'WK48', label: 'WK48', dates: 'Nov 24 - Nov 28' },
    { id: 'WK49', label: 'WK49', dates: 'Dec 1 - Dec 5' },
    { id: 'WK50', label: 'WK50', dates: 'Dec 8 - Dec 12' },
    { id: 'WK51', label: 'WK51', dates: 'Dec 15 - Dec 19' }
  ];

  const scheduleData = [
    {
      name: 'Josh McClane',
      role: 'PM',
      tasks: {
        WK48: { project: 'Kraft [CL]', type: 'site' },
        WK49: { project: 'Kraft [CL]', type: 'site' },
        WK50: { project: 'Kraft [CL]', type: 'site' },
        WK51: { project: 'Kraft / Chomplings FAT [CL]', type: 'fat' }
      }
    },
    {
      name: 'Grant McGill',
      role: 'PM',
      tasks: {
        WK48: { project: 'Office / Chomps 187931 Post-FAT', type: 'office' },
        WK49: { project: 'Hawkeye Install WK1 [CL]', type: 'install' },
        WK50: { project: 'Hawkeye Install WK2 [CL]', type: 'install' },
        WK51: { project: 'Saputo Las Cruces Install [S]', type: 'install' }
      }
    },
    {
      name: 'Cole Regier',
      role: 'PM',
      tasks: {
        WK48: { project: 'Zeeland / Tyson Humboldt [GL & SE]', type: 'site' },
        WK49: { project: 'Tyson Humboldt & Pilot Plant [SE & S]', type: 'site' },
        WK50: { project: 'Kraft [CL]', type: 'site' },
        WK51: { project: 'Sargento TX830 / GPI FAT [GL]', type: 'fat' }
      }
    },
    {
      name: 'Flo Khama',
      role: 'PM',
      tasks: {
        WK48: { project: 'Smithfield Cudahy [GL]', note: 'Covering for Tyler', type: 'site' },
        WK49: { project: 'Smithfield Cudahy [GL]', note: 'Covering for Tyler', type: 'site' },
        WK50: { project: 'Intuitive Surgical Kickoff [MCP]', type: 'kickoff' },
        WK51: { project: 'PTO', type: 'pto' }
      }
    },
    {
      name: 'Tyler Norton',
      role: 'PM',
      tasks: {
        WK48: { project: 'PTO / Holiday', type: 'pto' },
        WK49: { project: 'Chomplings Pre-FAT prep', type: 'fat' },
        WK50: { project: 'Chomps 187931 Install WK1 [CL]', type: 'install' },
        WK51: { project: 'Chomps 187931 Install WK2 [CL]', type: 'install' }
      }
    },
    {
      name: 'Marcos Waldheim',
      role: 'PM',
      tasks: {
        WK48: { project: "Rastelli's / Corza Med / Avanos Pre-FAT", type: 'fat' },
        WK49: { project: 'Avanos FAT / LOF Testing @ MUUS', type: 'fat' },
        WK50: { project: 'Avanos / LOF Post-FAT', type: 'fat' },
        WK51: { project: 'KC Office', type: 'office' }
      }
    },
    {
      name: 'Janaysha Hamilton',
      role: 'PM',
      tasks: {
        WK48: { project: 'Next Medical Kickoff', type: 'kickoff' },
        WK49: { project: 'Hormel Papillion WK1 [CL]', type: 'site' },
        WK50: { project: 'Hormel Papillion WK2 [CL]', type: 'site' },
        WK51: { project: 'Next Medical FAT', type: 'fat' }
      }
    },
    {
      name: 'Neal Kundu',
      role: 'PM',
      tasks: {
        WK48: { project: 'PTO / Holiday', type: 'pto' },
        WK49: { project: 'Alcon Install WK1 [NE]', type: 'install' },
        WK50: { project: 'Los Altos [W]', type: 'site' },
        WK51: { project: 'Paternity Leave', type: 'pto' }
      }
    },
    {
      name: 'Greg Rabil',
      role: 'Specialist',
      tasks: {
        WK48: { project: 'Medical', type: 'special' },
        WK49: { project: 'Medical', type: 'special' },
        WK50: { project: 'Medical', type: 'special' },
        WK51: { project: 'Medical', type: 'special' }
      }
    }
  ];

  // Helper to assign colors based on task type
  const getTaskStyles = (type) => {
    switch (type) {
      case 'install':
        return 'bg-orange-100 border-orange-300 text-orange-800';
      case 'fat':
        return 'bg-blue-100 border-blue-300 text-blue-800';
      case 'pto':
        // Changed PTO to a rose color for higher contrast against site visits
        return 'bg-rose-100 border-rose-300 text-rose-800 italic';
      case 'kickoff':
        return 'bg-purple-100 border-purple-300 text-purple-800';
      case 'office':
        return 'bg-emerald-50 border-emerald-200 text-emerald-700';
      case 'special':
        return 'bg-pink-50 border-pink-200 text-pink-700';
      default: // 'site' and others
        // Kept Site Visit as the default slate gray
        return 'bg-slate-50 border-slate-200 text-slate-700';
    }
  };

  // Switched to inline SVGs to prevent dependency/loading errors
  const getIcon = (type) => {
    const iconProps = { width: 14, height: 14, strokeWidth: 2, stroke: "currentColor", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };
    
    switch (type) {
      case 'install': // Briefcase
        return (
          <svg {...iconProps} viewBox="0 0 24 24">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          </svg>
        );
      case 'fat': // AlertCircle
        return (
          <svg {...iconProps} viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
        );
      case 'pto': // Plane
        return (
          <svg {...iconProps} viewBox="0 0 24 24">
            <path d="M2 12h20"></path>
            <path d="M13 2l9 10-9 10-9-10 9-10z"></path>
          </svg>
        );
      case 'kickoff': // Calendar
        return (
          <svg {...iconProps} viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
        );
      case 'office': // MapPin
        return (
          <svg {...iconProps} viewBox="0 0 24 24">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
        );
      default: // MapPin default
        return (
          <svg {...iconProps} viewBox="0 0 24 24">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
        );
    }
  };
  
  const UserIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );

  return (
    <div className="flex flex-col h-full bg-white p-6 font-sans">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">PM Resource Allocation</h1>
          <p className="text-gray-500 text-sm mt-1">Schedule for Weeks 48 - 51</p>
        </div>
        
        {/* Legend */}
        <div className="hidden md:flex gap-3 text-xs">
          <div className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-orange-200"></span> Install</div>
          <div className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-200"></span> FAT/Testing</div>
          <div className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-slate-200"></span> Site Visit</div>
          {/* Updated PTO Legend Color */}
          <div className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-rose-200"></span> PTO/Leave</div>
        </div>
      </div>

      {/* Main Scrollable Grid */}
      <div className="overflow-x-auto border rounded-lg shadow-sm border-gray-200">
        <div className="min-w-[1000px]">
          {/* Header Row */}
          <div className="grid grid-cols-[200px_1fr_1fr_1fr_1fr] bg-gray-50 border-b border-gray-200">
            <div className="p-4 font-semibold text-gray-600 flex items-center">
              <UserIcon /> Project Manager
            </div>
            {weeks.map((week) => (
              <div key={week.id} className="p-3 text-center border-l border-gray-200">
                <div className="font-bold text-gray-800">{week.label}</div>
                <div className="text-xs text-gray-500">{week.dates}</div>
              </div>
            ))}
          </div>

          {/* Resource Rows */}
          {scheduleData.map((person, index) => (
            <div 
              key={person.name} 
              className={`grid grid-cols-[200px_1fr_1fr_1fr_1fr] hover:bg-gray-50 transition-colors ${
                index !== scheduleData.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              {/* Name Column */}
              <div className="p-4 flex flex-col justify-center border-r border-gray-100 bg-white sticky left-0 z-10">
                <div className="font-medium text-gray-900">{person.name}</div>
                <div className="text-xs text-gray-400">{person.role}</div>
              </div>

              {/* Task Columns */}
              {weeks.map((week) => {
                const task = person.tasks[week.id];
                
                if (!task) {
                  return <div key={`${person.name}-${week.id}`} className="p-2 border-l border-gray-100 bg-stripes-gray opacity-10" />;
                }

                return (
                  <div key={`${person.name}-${week.id}`} className="p-2 border-l border-gray-100 relative group">
                    <div className={`h-full w-full rounded-md p-3 text-sm border flex flex-col gap-1 shadow-sm ${getTaskStyles(task.type)}`}>  
                      <div className="flex items-center gap-2 opacity-70 mb-1">
                         {getIcon(task.type)}
                         <span className="text-[10px] uppercase font-bold tracking-wider">{task.type}</span>
                      </div>
                      <span className="font-medium leading-tight">{task.project}</span>
                      {task.note && (
                         <div className="mt-2 text-xs bg-white/50 p-1 rounded text-center">
                           {task.note}
                         </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-4 text-xs text-gray-400 italic">
        * Hover over schedule blocks for focus. Scroll horizontally if viewing on mobile.
      </div>
    </div>
  );
};

export default App;