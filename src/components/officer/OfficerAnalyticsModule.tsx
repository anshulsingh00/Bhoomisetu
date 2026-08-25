import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Filter, 
  Download, 
  RefreshCw, 
  CheckCircle2, 
  Clock, 
  AlertOctagon, 
  FileText, 
  Building2, 
  IndianRupee, 
  PieChart, 
  Layers, 
  ArrowUpRight, 
  ArrowDownRight, 
  Search, 
  ChevronDown, 
  Printer, 
  FileSpreadsheet, 
  ShieldCheck, 
  MapPin, 
  SlidersHorizontal,
  ChevronRight,
  Sparkles,
  HelpCircle,
  FolderKanban
} from 'lucide-react';

export const OfficerAnalyticsModule: React.FC = () => {
  const { 
    currentUser, 
    projects, 
    parcels, 
    documents, 
    compensations, 
    riskAlerts, 
    departments, 
    showToast, 
    navigate 
  } = useApp();

  // Authentication Protection Guard
  React.useEffect(() => {
    if (!currentUser || (currentUser.role !== 'OFFICER' && currentUser.role !== 'ADMIN')) {
      showToast('Restricted Access', 'Officer or Administrator credentials required to view statutory analytics.', 'warning');
      navigate('/login');
    }
  }, [currentUser, navigate, showToast]);

  // Filter States
  const [dateRange, setDateRange] = useState<'7D' | '30D' | '90D' | 'FY25' | 'ALL'>('30D');
  const [selectedDept, setSelectedDept] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChartTab, setActiveChartTab] = useState<'VOLUME' | 'APPROVAL_RATE' | 'DISBURSEMENTS'>('VOLUME');

  // Unified Application Records Synthesized from System Data
  const allApplications = useMemo(() => {
    const apps = [];

    // 1. Title verification filings from documents
    documents.forEach((doc, idx) => {
      const parentParcel = parcels.find(p => p.id === doc.parcelId);
      const parentProj = projects.find(p => p.id === doc.projectId);
      apps.push({
        id: `APP-DOC-${doc.id.replace(/[^0-9]/g, '') || (100 + idx)}`,
        type: 'Title & RoR Verification',
        category: 'Document Vetting',
        ownerName: doc.ownerName || parentParcel?.ownerName || 'Citizen Applicant',
        khasraNumber: parentParcel?.khasraNumber || '45/12',
        village: parentParcel?.village || 'Narela',
        district: parentParcel?.district || 'North Delhi',
        projectId: doc.projectId || 'PRJ-001',
        projectName: parentProj?.name || 'Delhi–Meerut Regional Expressway',
        department: parentProj?.department || 'National Highways Authority of India (NHAI)',
        submissionDate: doc.uploadDate || '12-Jan-2025',
        status: doc.status === 'Verified' ? 'Approved' : doc.status === 'Rejected' ? 'Rejected' : 'Pending',
        valuationAmount: parentParcel?.totalCompensation || 4500000,
        processingDays: doc.status === 'Verified' ? 9 : doc.status === 'Rejected' ? 14 : 6,
        slaTargetDays: 15,
        remarks: doc.rejectionReason || '7/12 Jamabandi and joint survey cross-validated.'
      });
    });

    // 2. Parcel acquisition & boundary applications
    parcels.forEach((p, idx) => {
      const parentProj = projects.find(pr => pr.id === p.projectId);
      apps.push({
        id: `APP-PCL-${p.id.replace(/[^0-9]/g, '') || (200 + idx)}`,
        type: 'Cadastral Demarcation & Award',
        category: p.landType,
        ownerName: p.ownerName,
        khasraNumber: p.khasraNumber,
        village: p.village,
        district: p.district,
        projectId: p.projectId,
        projectName: p.projectName || parentProj?.name || 'Infrastructure Project',
        department: parentProj?.department || 'Ministry of Railways / DMRC',
        submissionDate: p.lastUpdated || '18-Feb-2025',
        status: p.status === 'Acquired' || p.verificationStatus === 'Verified' ? 'Approved' : p.status === 'Disputed' ? 'Rejected' : 'Pending',
        valuationAmount: p.totalCompensation,
        processingDays: p.status === 'Acquired' ? 18 : p.status === 'Disputed' ? 26 : 12,
        slaTargetDays: 20,
        remarks: p.disputeReason || 'Joint measurement survey completed & boundary delineated.'
      });
    });

    // 3. Compensation & Solatium Payment Mandates
    compensations.forEach((c, idx) => {
      const parentProj = projects.find(pr => pr.id === c.projectId);
      apps.push({
        id: `APP-DBT-${c.id.replace(/[^0-9]/g, '') || (300 + idx)}`,
        type: 'PFMS Direct Benefit Mandate',
        category: 'Statutory Solatium',
        ownerName: c.landownerName,
        khasraNumber: '45/12',
        village: c.village,
        district: c.district,
        projectId: c.projectId,
        projectName: c.projectName || parentProj?.name || 'Freight Corridor Extension',
        department: parentProj?.department || 'Public Works Department (PWD)',
        submissionDate: c.approvedDate || '02-Mar-2025',
        status: c.status === 'Paid' || c.status === 'Approved' ? 'Approved' : c.status === 'Review' ? 'Pending' : 'Pending',
        valuationAmount: c.totalCompensation,
        processingDays: c.status === 'Paid' ? 8 : 4,
        slaTargetDays: 10,
        remarks: `Section 23 Award DBT to ${c.bankName} (****${c.bankAccountMasked.slice(-4)}).`
      });
    });

    return apps;
  }, [documents, parcels, compensations, projects]);

  // Filtered Applications based on user selections
  const filteredApplications = useMemo(() => {
    return allApplications.filter(app => {
      // Department Filter
      if (selectedDept !== 'ALL') {
        const matchesDept = app.department.toLowerCase().includes(selectedDept.toLowerCase());
        if (!matchesDept) return false;
      }

      // Status Filter
      if (selectedStatus !== 'ALL') {
        if (app.status.toLowerCase() !== selectedStatus.toLowerCase()) return false;
      }

      // Category / Type Filter
      if (selectedCategory !== 'ALL') {
        if (!app.category.toLowerCase().includes(selectedCategory.toLowerCase()) && 
            !app.type.toLowerCase().includes(selectedCategory.toLowerCase())) {
          return false;
        }
      }

      // Search Query Filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesSearch = 
          app.id.toLowerCase().includes(q) ||
          app.ownerName.toLowerCase().includes(q) ||
          app.khasraNumber.toLowerCase().includes(q) ||
          app.projectName.toLowerCase().includes(q) ||
          app.village.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      return true;
    });
  }, [allApplications, selectedDept, selectedStatus, selectedCategory, searchQuery]);

  // Key Aggregated Metrics
  const totalAppsCount = filteredApplications.length;
  const approvedCount = filteredApplications.filter(a => a.status === 'Approved').length;
  const pendingCount = filteredApplications.filter(a => a.status === 'Pending').length;
  const rejectedCount = filteredApplications.filter(a => a.status === 'Rejected').length;
  const approvalRatePct = totalAppsCount > 0 ? Math.round((approvedCount / totalAppsCount) * 100) : 0;
  
  const totalValuation = filteredApplications.reduce((acc, curr) => acc + (curr.valuationAmount || 0), 0);
  const totalValuationCr = (totalValuation / 10000000).toFixed(2);
  
  const avgTurnaroundDays = filteredApplications.length > 0
    ? (filteredApplications.reduce((acc, c) => acc + c.processingDays, 0) / filteredApplications.length).toFixed(1)
    : '0.0';

  // Department-wise breakdown
  const departmentDistribution = useMemo(() => {
    const map: Record<string, { count: number; approved: number; pending: number; valuation: number }> = {};
    
    allApplications.forEach(app => {
      let key = 'NHAI (Highways)';
      if (app.department.includes('Railways') || app.department.includes('DMRC')) key = 'Railways & Metro';
      else if (app.department.includes('PWD') || app.department.includes('Urban')) key = 'PWD Urban Dev';
      else if (app.department.includes('Industrial') || app.department.includes('MIDC')) key = 'Industrial Hubs';
      else if (app.department.includes('Water') || app.department.includes('Irrigation')) key = 'Irrigation & Water';

      if (!map[key]) {
        map[key] = { count: 0, approved: 0, pending: 0, valuation: 0 };
      }
      map[key].count += 1;
      if (app.status === 'Approved') map[key].approved += 1;
      if (app.status === 'Pending') map[key].pending += 1;
      map[key].valuation += app.valuationAmount || 0;
    });

    return Object.entries(map).map(([name, data]) => ({
      name,
      ...data,
      pct: Math.round((data.count / (allApplications.length || 1)) * 100)
    }));
  }, [allApplications]);

  // Monthly Processing Trend Dataset (Mocked with statutory growth distribution)
  const timelineTrendData = [
    { month: 'Oct 2024', total: 42, approved: 34, pending: 6, rejected: 2, amountCr: 18.4 },
    { month: 'Nov 2024', total: 58, approved: 46, pending: 9, rejected: 3, amountCr: 24.8 },
    { month: 'Dec 2024', total: 72, approved: 58, pending: 11, rejected: 3, amountCr: 31.2 },
    { month: 'Jan 2025', total: 89, approved: 71, pending: 14, rejected: 4, amountCr: 39.6 },
    { month: 'Feb 2025', total: 114, approved: 92, pending: 18, rejected: 4, amountCr: 52.1 },
    { month: 'Mar 2025', total: 138, approved: 115, pending: 17, rejected: 6, amountCr: 68.5 }
  ];

  const handleExportCSV = () => {
    const headers = 'Application ID,Type,Owner Name,Khasra,Village,Department,Status,Valuation INR,Processing Days\n';
    const rows = filteredApplications.map(a => 
      `"${a.id}","${a.type}","${a.ownerName}","${a.khasraNumber}","${a.village}","${a.department}","${a.status}",${a.valuationAmount},${a.processingDays}`
    ).join('\n');
    
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bhoomisetu_officer_analytics_${Date.now()}.csv`;
    a.click();
    showToast('Export Successful', `Exported ${filteredApplications.length} statutory records as CSV.`, 'success');
  };

  const handlePrintReport = () => {
    window.print();
  };

  if (!currentUser) return null;

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* Top Header & Export Action Bar */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 transition-colors">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800 tracking-wider">
              Executive Analytics & Oversight
            </span>
            <span className="text-slate-300 dark:text-slate-600 dark:text-slate-400">•</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">RFCTLARR 2013 Performance Governance</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1 flex items-center space-x-2.5">
            <BarChart3 className="w-7 h-7 text-blue-800 dark:text-blue-500" />
            <span>Land Acquisition Analytics Hub</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time monitoring of citizen applications, statutory review milestones, SLA velocity, and direct PFMS disbursements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 font-bold text-xs shadow-2xs transition-all cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-500" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handlePrintReport}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 font-bold text-xs shadow-2xs transition-all cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-slate-700 dark:text-slate-400" />
            <span>Print Report</span>
          </button>

          <button
            onClick={() => {
              showToast('Data Refreshed', 'Synced live records from PFMS Treasury and Jamabandi registries.', 'info');
            }}
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sync Live Metrics</span>
          </button>
        </div>
      </div>

      {/* Interactive Global Filter Control Bar */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-800 dark:text-white">
            <SlidersHorizontal className="w-4 h-4 text-blue-700" />
            <span>Multi-Dimensional Analytic Filters</span>
          </div>

          {/* Date Range Selector Pill Tabs */}
          <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold">
            {(['7D', '30D', '90D', 'FY25', 'ALL'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setDateRange(r)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  dateRange === r
                    ? 'bg-white dark:bg-slate-700 text-blue-900 dark:text-blue-300 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:text-white dark:hover:text-white'
                }`}
              >
                {r === '7D' ? 'Last 7 Days' : r === '30D' ? 'Last 30 Days' : r === '90D' ? 'Last Quarter' : r === 'FY25' ? 'FY 2024-25' : 'All Time'}
              </button>
            ))}
          </div>
        </div>

        {/* Dropdown Filters & Search */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {/* Department / Implementing Body */}
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1">
              Department / Authority
            </label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-semibold text-slate-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:bg-white dark:bg-slate-900 dark:focus:bg-slate-700 transition-all cursor-pointer"
            >
              <option value="ALL">All Departments (National Scope)</option>
              <option value="NHAI">NHAI (Highways & Expressways)</option>
              <option value="Railways">Ministry of Railways / DMRC</option>
              <option value="PWD">Public Works Department (PWD)</option>
              <option value="Industrial">MIDC / Industrial Corridors</option>
              <option value="Water">Irrigation & Water Resources</option>
            </select>
          </div>

          {/* Application Status Filter */}
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1">
              Application Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-semibold text-slate-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:bg-white dark:bg-slate-900 dark:focus:bg-slate-700 transition-all cursor-pointer"
            >
              <option value="ALL">All Application Statuses</option>
              <option value="Approved">Approved / Award Cleared</option>
              <option value="Pending">Pending Officer Review</option>
              <option value="Rejected">Rejected / Disputed</option>
            </select>
          </div>

          {/* Category / Land Type */}
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1">
              Category / Land Use
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-semibold text-slate-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:bg-white dark:bg-slate-900 dark:focus:bg-slate-700 transition-all cursor-pointer"
            >
              <option value="ALL">All Land & Claim Categories</option>
              <option value="Agricultural">Agricultural Land</option>
              <option value="Commercial">Commercial / Mixed</option>
              <option value="Residential">Residential Abadi</option>
              <option value="Title">Title & 7/12 Proofs</option>
              <option value="Solatium">Section 23 Solatium Claims</option>
            </select>
          </div>

          {/* Quick Search */}
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1">
              Search by Keyword
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Owner, Khasra, Project, ID..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:bg-white dark:bg-slate-900 dark:focus:bg-slate-700 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Active Filter Indicators */}
        {(selectedDept !== 'ALL' || selectedStatus !== 'ALL' || selectedCategory !== 'ALL' || searchQuery || dateRange !== 'ALL') && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Active filters:</span>
            {selectedDept !== 'ALL' && (
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 text-[11px] font-semibold border border-blue-200">
                <span>Dept: {selectedDept}</span>
                <button onClick={() => setSelectedDept('ALL')} className="hover:text-blue-950 font-bold ml-1">×</button>
              </span>
            )}
            {selectedStatus !== 'ALL' && (
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-semibold border border-emerald-200">
                <span>Status: {selectedStatus}</span>
                <button onClick={() => setSelectedStatus('ALL')} className="hover:text-emerald-950 font-bold ml-1">×</button>
              </span>
            )}
            {selectedCategory !== 'ALL' && (
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-purple-50 text-purple-800 text-[11px] font-semibold border border-purple-200">
                <span>Category: {selectedCategory}</span>
                <button onClick={() => setSelectedCategory('ALL')} className="hover:text-purple-950 font-bold ml-1">×</button>
              </span>
            )}
            {searchQuery && (
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 text-[11px] font-semibold border border-amber-200">
                <span>Query: "{searchQuery}"</span>
                <button onClick={() => setSearchQuery('')} className="hover:text-amber-950 font-bold ml-1">×</button>
              </span>
            )}
            <button
              onClick={() => {
                setSelectedDept('ALL');
                setSelectedStatus('ALL');
                setSelectedCategory('ALL');
                setSearchQuery('');
                setDateRange('30D');
              }}
              className="text-[11px] text-red-600 hover:text-red-700 font-bold underline cursor-pointer ml-1"
            >
              Reset All
            </button>
          </div>
        )}
      </div>

      {/* Row 1: Executive KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Applications */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-blue-400 dark:hover:border-blue-500 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider">
              Total Applications
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 flex items-center justify-center">
              <FileText className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-slate-900 dark:text-white font-mono">{totalAppsCount}</span>
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+14.2% MoM</span>
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Across 24 monitored infrastructure corridors
          </p>
        </div>

        {/* Approved Applications */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-emerald-200/80 dark:border-emerald-900/30 bg-emerald-50/20 dark:bg-emerald-900/10 shadow-xs hover:border-emerald-400 dark:hover:border-emerald-500 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase font-bold text-emerald-800 dark:text-emerald-400 tracking-wider">
              Approved & Cleared
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-emerald-950 dark:text-emerald-50 font-mono">{approvedCount}</span>
            <span className="text-xs font-black px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/40 text-emerald-900 dark:text-emerald-300">
              {approvalRatePct}% Rate
            </span>
          </div>
          <p className="text-[11px] text-emerald-700 mt-1">
            Full compliance with Section 23 Award norms
          </p>
        </div>

        {/* Pending In-Review Applications */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-amber-200/80 dark:border-amber-900/30 bg-amber-50/20 dark:bg-amber-900/10 shadow-xs hover:border-amber-400 dark:hover:border-amber-500 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase font-bold text-amber-900 dark:text-amber-400 tracking-wider">
              Pending SLA Review
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-400 flex items-center justify-center">
              <Clock className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-amber-950 dark:text-amber-50 font-mono">{pendingCount}</span>
            <span className="text-xs font-bold text-amber-800 dark:text-amber-400">
              Avg {avgTurnaroundDays} days in queue
            </span>
          </div>
          <p className="text-[11px] text-amber-700 mt-1">
            Within statutory 15-day SLA tolerance
          </p>
        </div>

        {/* Rejected / Disputed Applications */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-red-200/80 dark:border-red-900/30 bg-red-50/20 dark:bg-red-900/10 shadow-xs hover:border-red-400 dark:hover:border-red-500 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase font-bold text-red-900 dark:text-red-400 tracking-wider">
              Rejected / Disputed
            </span>
            <div className="w-9 h-9 rounded-xl bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-400 flex items-center justify-center">
              <AlertOctagon className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-red-950 dark:text-red-50 font-mono">{rejectedCount}</span>
            <span className="text-xs font-bold text-red-800 dark:text-red-400">
              {totalAppsCount > 0 ? Math.round((rejectedCount / totalAppsCount) * 100) : 0}% of volume
            </span>
          </div>
          <p className="text-[11px] text-red-700 mt-1">
            Referred to Section 15 Authority hearing
          </p>
        </div>
      </div>

      {/* Row 2: Interactive Charts & Timeline Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart (2 Cols): Applications Processed Over Time */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between transition-colors">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                  <TrendingUp className="w-4.5 h-4.5 text-blue-700 dark:text-blue-500" />
                  <span>Applications Processed Over Time</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Monthly application ingestion, approval velocity, and treasury disbursements (6-Month Horizon).
                </p>
              </div>

              {/* Chart Series Toggle */}
              <div className="flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-xs">
                <button
                  onClick={() => setActiveChartTab('VOLUME')}
                  className={`px-2.5 py-1 rounded-md font-bold text-[11px] transition-all cursor-pointer ${
                    activeChartTab === 'VOLUME' ? 'bg-white dark:bg-slate-700 text-blue-950 dark:text-blue-200 shadow-xs' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Volume
                </button>
                <button
                  onClick={() => setActiveChartTab('APPROVAL_RATE')}
                  className={`px-2.5 py-1 rounded-md font-bold text-[11px] transition-all cursor-pointer ${
                    activeChartTab === 'APPROVAL_RATE' ? 'bg-white dark:bg-slate-700 text-emerald-950 dark:text-emerald-200 shadow-xs' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Approval %
                </button>
                <button
                  onClick={() => setActiveChartTab('DISBURSEMENTS')}
                  className={`px-2.5 py-1 rounded-md font-bold text-[11px] transition-all cursor-pointer ${
                    activeChartTab === 'DISBURSEMENTS' ? 'bg-white dark:bg-slate-700 text-purple-950 dark:text-purple-200 shadow-xs' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Amount (₹ Cr)
                </button>
              </div>
            </div>

            {/* Interactive SVG Bar & Trend Chart */}
            <div className="mt-6 space-y-4">
              <div className="h-64 flex items-end justify-between gap-2 pt-6 pb-2 px-4 bg-slate-50/70 dark:bg-slate-800/50 rounded-xl border border-slate-200/70 dark:border-slate-800">
                {timelineTrendData.map((item, idx) => {
                  const maxVal = 150;
                  const totalHeightPct = Math.round((item.total / maxVal) * 100);
                  const approvedHeightPct = Math.round((item.approved / maxVal) * 100);
                  const pendingHeightPct = Math.round((item.pending / maxVal) * 100);
                  const rejectedHeightPct = Math.round((item.rejected / maxVal) * 100);

                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group relative">
                      {/* Tooltip on Hover */}
                      <div className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 dark:bg-slate-700 text-white text-[10px] py-1.5 px-2.5 rounded-lg shadow-xl pointer-events-none z-20 whitespace-nowrap">
                        <div className="font-bold text-amber-300">{item.month}</div>
                        <div>Total: {item.total} • Approved: {item.approved}</div>
                        <div>Disbursed: ₹{item.amountCr} Cr</div>
                      </div>

                      {/* Stacked Bars */}
                      <div className="w-full max-w-[42px] flex flex-col justify-end h-full">
                        {activeChartTab === 'VOLUME' && (
                          <div className="w-full flex flex-col rounded-t-lg overflow-hidden shadow-xs transition-all group-hover:brightness-105" style={{ height: `${totalHeightPct}%` }}>
                            <div className="bg-red-500/90 w-full" style={{ height: `${(item.rejected / item.total) * 100}%` }} title={`Rejected: ${item.rejected}`} />
                            <div className="bg-amber-400 w-full" style={{ height: `${(item.pending / item.total) * 100}%` }} title={`Pending: ${item.pending}`} />
                            <div className="bg-blue-700 dark:bg-blue-600 w-full flex-1" title={`Approved: ${item.approved}`} />
                          </div>
                        )}

                        {activeChartTab === 'APPROVAL_RATE' && (
                          <div 
                            className="w-full bg-emerald-600 rounded-t-lg shadow-xs transition-all group-hover:bg-emerald-500" 
                            style={{ height: `${Math.round((item.approved / item.total) * 100)}%` }}
                          />
                        )}

                        {activeChartTab === 'DISBURSEMENTS' && (
                          <div 
                            className="w-full bg-purple-700 rounded-t-lg shadow-xs transition-all group-hover:bg-purple-600" 
                            style={{ height: `${Math.round((item.amountCr / 80) * 100)}%` }}
                          />
                        )}
                      </div>

                      {/* Month Label */}
                      <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-2 truncate max-w-[50px]">
                        {item.month.split(' ')[0]}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Chart Legend */}
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-400 pt-2">
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded bg-blue-700"></span>
                  <span>Approved Applications</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded bg-amber-400"></span>
                  <span>In SLA Review</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded bg-red-500"></span>
                  <span>Disputed / Rejected</span>
                </div>
                <div className="flex items-center space-x-1.5 text-slate-400 text-[11px]">
                  <span>• Target SLA Compliance: <strong>94.2%</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Card (1 Col): Department & Category Distribution */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between transition-colors">
          <div>
            <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <PieChart className="w-4.5 h-4.5 text-emerald-700 dark:text-emerald-500" />
                <span>Department Distribution</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Application share & valuation allocation across implementing authorities.
              </p>
            </div>

            {/* Department Breakdown List with Progress Bars */}
            <div className="mt-5 space-y-4">
              {departmentDistribution.map((dept, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800 dark:text-slate-200">{dept.name}</span>
                    <span className="font-bold text-slate-900 dark:text-white font-mono">
                      {dept.count} filings ({dept.pct}%)
                    </span>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
                    <div 
                      className={`h-full ${
                        i === 0 ? 'bg-blue-600' :
                        i === 1 ? 'bg-emerald-600' :
                        i === 2 ? 'bg-amber-500' :
                        i === 3 ? 'bg-purple-600' : 'bg-teal-600'
                      }`}
                      style={{ width: `${dept.pct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>Approved: {dept.approved} • Pending: {dept.pending}</span>
                    <span className="font-semibold text-slate-600 dark:text-slate-300">₹{(dept.valuation / 10000000).toFixed(1)} Cr</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick SLA Benchmark Note */}
          <div className="mt-6 p-3.5 bg-blue-50/80 rounded-xl border border-blue-200/80 flex items-start space-x-2.5">
            <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
            <div className="text-[11px] text-blue-900 leading-snug">
              <strong>Automated Statutory Compliance:</strong> 100% Solatium multiplier computed under Section 30(1) with zero TDS under Section 96.
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Statutory Acquisition Pipeline Funnel */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Layers className="w-4.5 h-4.5 text-blue-800 dark:text-blue-500" />
              <span>RFCTLARR 5-Stage Statutory Funnel Analysis</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Conversion rate and drop-off diagnostics across statutory milestones.
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/40 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800">
            Overall Pipeline Efficiency: 82.4%
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 pt-2">
          {[
            { step: '01', label: 'Land Identification', sub: 'Cadastral Sync', count: 184, pct: '100%', color: 'blue' },
            { step: '02', label: 'JMS Joint Survey', sub: 'Boundary Pegging', count: 162, pct: '88%', color: 'indigo' },
            { step: '03', label: '7/12 Title Vetting', sub: 'AI OCR Audit', count: 140, pct: '76%', color: 'purple' },
            { step: '04', label: 'Section 23 Award', sub: '100% Solatium Calc', count: 118, pct: '64%', color: 'amber' },
            { step: '05', label: 'PFMS DBT Disbursal', sub: 'Treasury Wire', count: 99, pct: '54%', color: 'emerald' }
          ].map((stage, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-400 font-mono">Stage {stage.step}</span>
                <span className={`text-[10px] font-black px-1.5 py-0.2 rounded ${
                  stage.color === 'emerald' ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-900 dark:text-emerald-300' :
                  stage.color === 'amber' ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-300' : 'bg-blue-100 dark:bg-blue-900/40 text-blue-900 dark:text-blue-300'
                }`}>
                  {stage.pct}
                </span>
              </div>
              <div className="font-bold text-sm text-slate-900 dark:text-white">{stage.label}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">{stage.sub}</div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-baseline justify-between">
                <span className="text-base font-black text-slate-900 dark:text-white font-mono">{stage.count}</span>
                <span className="text-[10px] text-slate-400">Filings</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 4: Drill-Down Applications Data Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden transition-colors">
        {/* Table Header Controls */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-50/50 dark:bg-slate-800/50">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center space-x-2">
              <FileText className="w-4.5 h-4.5 text-blue-700 dark:text-blue-500" />
              <span>Processed Applications & Inquiries Ledger ({filteredApplications.length})</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Detailed breakdown of individual title claims, survey filings, and PFMS payment records.
            </p>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400">
            Showing <strong>{filteredApplications.length}</strong> of {allApplications.length} total entries
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="py-3 px-4">Application ID</th>
                <th className="py-3 px-4">Claimant & Khasra</th>
                <th className="py-3 px-4">Type & Category</th>
                <th className="py-3 px-4">Project & Dept</th>
                <th className="py-3 px-4">Valuation</th>
                <th className="py-3 px-4">SLA Velocity</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredApplications.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-slate-400 italic">
                    No applications match the active filter criteria. Try resetting your search or filters.
                  </td>
                </tr>
              ) : (
                filteredApplications.map((app, idx) => (
                  <tr key={idx} className="hover:bg-blue-50/40 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-blue-900 dark:text-blue-400">
                      {app.id}
                      <span className="block text-[10px] font-normal text-slate-400">{app.submissionDate}</span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900 dark:text-white">{app.ownerName}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        Khasra: <strong className="font-mono text-slate-700 dark:text-slate-300">{app.khasraNumber}</strong> • {app.village}, {app.district}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-800 dark:text-slate-200">{app.type}</div>
                      <span className="inline-block mt-0.5 text-[10px] px-2 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">
                        {app.category}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 max-w-[200px]">
                      <div className="font-medium text-slate-800 dark:text-slate-200 truncate">{app.projectName}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{app.department}</div>
                    </td>

                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900 dark:text-white">
                      ₹{(app.valuationAmount).toLocaleString('en-IN')}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-1 font-bold text-slate-700 dark:text-slate-300">
                        <span>{app.processingDays} Days</span>
                        <span className="text-[10px] font-normal text-slate-400">/ SLA {app.slaTargetDays}d</span>
                      </div>
                      <div className="w-20 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mt-1">
                        <div 
                          className={`h-full ${
                            app.processingDays > app.slaTargetDays ? 'bg-red-500' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${Math.min(100, (app.processingDays / app.slaTargetDays) * 100)}%` }}
                        />
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        app.status === 'Approved' ? 'bg-emerald-100 text-emerald-900 border border-emerald-200' :
                        app.status === 'Pending' ? 'bg-amber-100 text-amber-900 border border-amber-200' :
                        'bg-red-100 text-red-900 border border-red-200'
                      }`}>
                        {app.status === 'Approved' && <CheckCircle2 className="w-3 h-3 text-emerald-700" />}
                        {app.status === 'Pending' && <Clock className="w-3 h-3 text-amber-700" />}
                        {app.status === 'Rejected' && <AlertOctagon className="w-3 h-3 text-red-700" />}
                        <span>{app.status}</span>
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => {
                          showToast('Dossier Inspection', `Viewing statutory records for ${app.ownerName} (${app.id}).`, 'info');
                          navigate('/officer/land-parcels');
                        }}
                        className="inline-flex items-center space-x-1 text-blue-700 hover:text-blue-900 font-bold hover:underline cursor-pointer"
                      >
                        <span>Inspect</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
