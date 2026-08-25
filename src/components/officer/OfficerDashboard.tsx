import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  FolderKanban, 
  MapPin, 
  FileCheck2, 
  IndianRupee, 
  AlertOctagon, 
  TrendingUp, 
  Plus, 
  ArrowRight, 
  Map as MapIcon, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  Building2,
  FileSearch,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  BarChart3,
  Layers
} from 'lucide-react';
import { OfficerAnalyticsModule } from './OfficerAnalyticsModule';

export const OfficerDashboard: React.FC = () => {
  const { 
    currentUser, 
    projects, 
    parcels, 
    documents, 
    compensations, 
    riskAlerts, 
    navigate 
  } = useApp();

  const [activeView, setActiveView] = useState<'OVERVIEW' | 'ANALYTICS'>('OVERVIEW');

  const totalProjects = 24;
  const activeProjects = 16;
  const totalAcquiredAcres = 5720;
  const totalCompensationCr = '₹142.5 Cr';
  const criticalDelayCount = riskAlerts.filter(r => r.status === 'ACTIVE' && r.severity === 'CRITICAL').length || 3;

  const priorityProject = projects[0] || {
    id: 'PRJ-001',
    name: 'Delhi–Meerut Regional Connectivity Expressway',
    department: 'National Highways Authority of India (NHAI)',
    progressPercentage: 78,
    status: 'In Progress',
    currentStage: 'Valuation & Solatium Calculation'
  };

  const recentParcels = parcels.slice(0, 4);

  if (activeView === 'ANALYTICS') {
    return (
      <div className="space-y-6">
        {/* Top View Selector Bar */}
        <div className="bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center space-x-2">
          <button
            onClick={() => setActiveView('OVERVIEW')}
            className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:text-white hover:bg-slate-50 dark:bg-slate-800"
          >
            <FolderKanban className="w-4 h-4" />
            <span>Executive Dashboard Overview</span>
          </button>

          <button
            onClick={() => setActiveView('ANALYTICS')}
            className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center space-x-2 bg-blue-900 text-white shadow-xs"
          >
            <BarChart3 className="w-4 h-4 text-amber-400" />
            <span>Dedicated Analytics & Ingestion Reports</span>
          </button>
        </div>

        <OfficerAnalyticsModule />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* Top View Selector Bar */}
      <div className="bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center space-x-2">
        <button
          onClick={() => setActiveView('OVERVIEW')}
          className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center space-x-2 bg-blue-900 text-white shadow-xs"
        >
          <FolderKanban className="w-4 h-4 text-amber-400" />
          <span>Executive Dashboard Overview</span>
        </button>

        <button
          onClick={() => setActiveView('ANALYTICS')}
          className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:text-white hover:bg-slate-50 dark:bg-slate-800"
        >
          <BarChart3 className="w-4 h-4 text-blue-700" />
          <span>Dedicated Analytics & Ingestion Reports</span>
        </button>
      </div>

      {/* Officer Welcome & Quick Actions Bar */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200/80 tracking-wider">
              {currentUser?.designation || 'Special Land Acquisition Officer (SLAO)'}
            </span>
            <span className="text-xs text-slate-300">•</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Jurisdiction: {currentUser?.district || 'North Delhi NCR'}, {currentUser?.state || 'Delhi'}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
            Project Dashboard & Control
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time RFCTLARR Act 2013 statutory milestone monitoring, parcel verification & PFMS disbursements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => navigate('/officer/projects/create')}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Project</span>
          </button>

          <button
            onClick={() => navigate('/officer/documents/ocr')}
            className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 font-semibold text-xs transition-colors cursor-pointer"
          >
            <FileSearch className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
            <span>AI Document OCR</span>
          </button>

          <button
            onClick={() => navigate('/officer/map')}
            className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 font-semibold text-xs transition-colors cursor-pointer"
          >
            <MapIcon className="w-3.5 h-3.5 text-blue-600" />
            <span>GIS Map</span>
          </button>
        </div>
      </div>

      {/* Row 1: Top 4 Professional Polish Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => navigate('/officer/projects')}
          className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-400 transition-all cursor-pointer"
        >
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">
            Total Active Projects
          </p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            {activeProjects} <span className="text-xs font-normal text-slate-400 ml-2 italic">+2 this month</span>
          </h3>
        </div>

        <div 
          onClick={() => navigate('/officer/land-parcels')}
          className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-emerald-400 transition-all cursor-pointer"
        >
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">
            Land Acquired (Acres)
          </p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            {totalAcquiredAcres.toLocaleString('en-IN')} <span className="text-xs font-normal text-green-600 ml-2">68% of Target</span>
          </h3>
        </div>

        <div 
          onClick={() => navigate('/officer/compensation')}
          className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-400 transition-all cursor-pointer"
        >
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">
            Compensation Paid
          </p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            {totalCompensationCr}
          </h3>
        </div>

        <div 
          onClick={() => navigate('/officer/risk-monitor')}
          className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-red-100 bg-red-50/30 shadow-sm hover:border-red-300 transition-all cursor-pointer"
        >
          <p className="text-[10px] uppercase font-bold text-red-600 tracking-wider mb-1">
            Critical Delays
          </p>
          <h3 className="text-2xl font-bold text-red-700">
            0{criticalDelayCount} <span className="text-xs font-normal text-red-500 ml-2 italic">Requires Action</span>
          </h3>
        </div>
      </div>

      {/* Row 2: 2/3 Main Corridor Progress + 1/3 Side Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Col 1 & 2: Active Corridor Stepper + Recent Land Parcels */}
        <div className="lg:col-span-2 space-y-6">
          {/* Priority Project Milestone Stepper Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                  {priorityProject.name}
                </h3>
                <p className="text-xs text-slate-400 uppercase font-medium mt-0.5">
                  Project ID: {priorityProject.id} | {priorityProject.department}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <span className="px-2.5 py-1 bg-amber-100 text-amber-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  In Progress
                </span>
                <p className="text-2xl font-black text-slate-800 dark:text-slate-200 mt-1 font-sans">
                  {priorityProject.progressPercentage}% <span className="text-[10px] font-medium text-slate-400 align-middle ml-1">Overall Progress</span>
                </p>
              </div>
            </div>

            {/* Horizontal 5-Step Progress Track */}
            <div className="pt-2 pb-2">
              <div className="flex items-center justify-between relative px-2">
                {/* Step 1 */}
                <div className="flex flex-col items-center space-y-2 relative group z-10">
                  <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                    ✓
                  </div>
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase">Identification</span>
                </div>

                {/* Line 1-2 */}
                <div className="flex-1 h-0.5 bg-green-500 -mt-6 mx-1"></div>

                {/* Step 2 */}
                <div className="flex flex-col items-center space-y-2 relative z-10">
                  <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                    ✓
                  </div>
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase">Survey</span>
                </div>

                {/* Line 2-3 */}
                <div className="flex-1 h-0.5 bg-green-500 -mt-6 mx-1"></div>

                {/* Step 3 */}
                <div className="flex flex-col items-center space-y-2 relative z-10">
                  <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                    ✓
                  </div>
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase">Verification</span>
                </div>

                {/* Line 3-4 */}
                <div className="flex-1 h-0.5 bg-blue-600 -mt-6 mx-1"></div>

                {/* Step 4: Active */}
                <div className="flex flex-col items-center space-y-2 relative z-10">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold shadow-xs ring-4 ring-blue-100">
                    →
                  </div>
                  <span className="text-[10px] font-bold text-blue-700 uppercase">Valuation</span>
                </div>

                {/* Line 4-5 */}
                <div className="flex-1 h-0.5 bg-slate-200 -mt-6 mx-1"></div>

                {/* Step 5 */}
                <div className="flex flex-col items-center space-y-2 relative z-10">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center text-xs font-bold border border-slate-200 dark:border-slate-800">
                    5
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Payment</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-medium">
                Current Statutory Action: <strong className="text-blue-700">{priorityProject.currentStage}</strong>
              </span>
              <button 
                onClick={() => navigate('/officer/projects/:id', { id: priorityProject.id })}
                className="text-blue-600 font-bold hover:underline flex items-center space-x-1 cursor-pointer"
              >
                <span>View Corridor Dossier</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Recent Land Parcels Table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
            <div className="px-5 py-3 border-b border-slate-100 bg-slate-50 dark:bg-slate-800/80 flex justify-between items-center">
              <h3 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider">Recent Land Parcels</h3>
              <button 
                onClick={() => navigate('/officer/land-parcels')}
                className="text-[10px] font-bold text-blue-600 hover:underline uppercase cursor-pointer"
              >
                View All Parcels
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-100">
                  <tr>
                    <th className="px-5 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Parcel ID</th>
                    <th className="px-5 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Owner Name</th>
                    <th className="px-5 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Area</th>
                    <th className="px-5 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Documents</th>
                    <th className="px-5 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {recentParcels.map(p => (
                    <tr 
                      key={p.id}
                      onClick={() => navigate('/officer/land-parcels/:id', { id: p.id })}
                      className="hover:bg-slate-50 dark:bg-slate-800/80 transition-colors cursor-pointer"
                    >
                      <td className="px-5 py-3 text-xs font-mono font-bold text-blue-700">{p.id}</td>
                      <td className="px-5 py-3 text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {p.ownerName}
                        <span className="text-[10px] text-slate-400 block font-normal font-mono">Kh: {p.khasraNumber}</span>
                      </td>
                      <td className="px-5 py-3 text-xs text-slate-600 dark:text-slate-400 font-mono">{p.areaAcres} Acres</td>
                      <td className="px-5 py-3">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          p.status === 'Acquired' || p.status === 'Compensation Pending'
                            ? 'text-green-700 bg-green-100'
                            : 'text-amber-700 bg-amber-100'
                        }`}>
                          {p.status === 'Acquired' || p.status === 'Compensation Pending' ? 'Verified' : 'Pending OCR'}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span className={`text-[10px] font-bold uppercase ${
                          p.status === 'Acquired' ? 'text-green-700' :
                          p.status === 'Disputed' ? 'text-red-600' :
                          p.status === 'Compensation Pending' ? 'text-blue-700' : 'text-slate-500 dark:text-slate-400'
                        }`}>
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Col 3: Side Widgets (GIS Map Preview + Risk Alert) */}
        <div className="space-y-6">
          {/* GIS Parcel Map Mini Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider">GIS Parcel Map</h3>
              <span className="text-[10px] text-blue-600 font-bold">Live Georeference</span>
            </div>

            <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-lg border-2 border-slate-200 dark:border-slate-800 relative overflow-hidden flex items-center justify-center">
              {/* Cadastral Grid background */}
              <div 
                className="absolute inset-0 opacity-20" 
                style={{
                  backgroundImage: 'linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }}
              ></div>

              {/* Vector Polygon mock shapes */}
              <div className="absolute top-1/4 left-1/4 w-16 h-12 bg-green-500/50 border border-green-600 rounded flex items-center justify-center text-[8px] font-bold text-green-900 shadow-xs">
                ACQ
              </div>
              <div className="absolute top-1/2 left-1/2 w-14 h-10 bg-amber-500/50 border border-amber-600 rounded flex items-center justify-center text-[8px] font-bold text-amber-900 shadow-xs">
                PEND
              </div>
              <div className="absolute top-1/3 left-1/2 w-14 h-8 bg-blue-500/50 border border-blue-600 rounded flex items-center justify-center text-[8px] font-bold text-blue-900 shadow-xs">
                VERF
              </div>

              {/* Floating Legend */}
              <div className="absolute bottom-3 right-3 bg-white dark:bg-slate-900/95 p-2 rounded text-[8px] font-bold uppercase shadow-sm border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 leading-relaxed">
                Legend: <br />
                <span className="text-green-600">■</span> Acquired <br />
                <span className="text-amber-600">■</span> Progress <br />
                <span className="text-red-600">■</span> Disputed
              </div>
            </div>

            <button
              onClick={() => navigate('/officer/map')}
              className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold uppercase py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              Full Map View
            </button>
          </div>

          {/* Intelligent Risk Alert Box */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 shadow-sm">
            <div className="flex items-start space-x-3">
              <div className="bg-red-500 p-1.5 rounded text-white shrink-0 shadow-xs">
                <AlertOctagon className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-red-900">Intelligent SLA Risk Alert</h4>
                <p className="text-[11px] text-red-800/90 mt-1 leading-relaxed">
                  <strong>PRJ-004 Industrial Corridor</strong> is currently at <span className="font-bold underline">CRITICAL</span> risk level. Delay in Valuation stage is exceeding 14 days statutory SLA baseline.
                </p>
                <button 
                  onClick={() => navigate('/officer/risk-monitor')}
                  className="mt-2.5 text-[11px] font-bold text-red-700 hover:text-red-900 underline uppercase cursor-pointer"
                >
                  Take Corrective Action →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: All Priority Strategic Acquisition Corridors */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50 dark:bg-slate-800/80">
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 font-sans">
              All Strategic Acquisition Corridors ({projects.length})
            </h3>
            <p className="text-[11px] text-slate-400">Live statutory progress, allocated budgets and parcel breakdown</p>
          </div>

          <button
            onClick={() => navigate('/officer/projects')}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center space-x-1 cursor-pointer"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-400 font-bold uppercase tracking-tighter text-[10px] border-b border-slate-100">
              <tr>
                <th className="py-2.5 px-4">Project ID & Name</th>
                <th className="py-2.5 px-4">Department</th>
                <th className="py-2.5 px-4">Location</th>
                <th className="py-2.5 px-4">Total Land (Acres)</th>
                <th className="py-2.5 px-4">Progress (%)</th>
                <th className="py-2.5 px-4">Current Stage</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {projects.map(proj => (
                <tr key={proj.id} className="hover:bg-slate-50 dark:bg-slate-800/80 transition-colors">
                  <td className="py-3 px-4">
                    <div 
                      onClick={() => navigate('/officer/projects/:id', { id: proj.id })}
                      className="font-bold text-slate-900 dark:text-white hover:text-blue-600 cursor-pointer flex items-center space-x-1.5"
                    >
                      <span className="font-mono text-blue-600">[{proj.id}]</span>
                      <span>{proj.name}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{proj.projectType}</div>
                  </td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300 font-medium">{proj.department}</td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{proj.district}</td>
                  <td className="py-3 px-4 font-mono font-medium text-slate-700 dark:text-slate-300">
                    {proj.acquiredAreaAcres} / {proj.totalAreaAcres}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-slate-200 rounded-full h-2 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            proj.progressPercentage >= 80 ? 'bg-emerald-600' :
                            proj.progressPercentage >= 50 ? 'bg-blue-600' : 'bg-amber-500'
                          }`}
                          style={{ width: `${proj.progressPercentage}%` }}
                        ></div>
                      </div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 text-[11px] font-mono">{proj.progressPercentage}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800">
                      {proj.currentStage}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                      proj.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                      proj.status === 'Near Completion' ? 'bg-teal-100 text-teal-800' :
                      proj.status === 'Delayed' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {proj.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => navigate('/officer/projects/:id', { id: proj.id })}
                      className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                    >
                      Inspect →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

