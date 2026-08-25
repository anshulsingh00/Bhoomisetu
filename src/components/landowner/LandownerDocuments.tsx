import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  FileCheck2, 
  Upload, 
  CheckCircle2, 
  Clock, 
  X, 
  ShieldCheck, 
  FileText, 
  IndianRupee, 
  ArrowLeft,
  Bot
} from 'lucide-react';
import { DocumentItem } from '../../types';

export const LandownerDocuments: React.FC = () => {
  const { documents, uploadDocument, currentUser, showToast, navigate } = useApp();

  // Authentication Protection Guard
  React.useEffect(() => {
    if (!currentUser) {
      showToast('Authentication Required', 'Please sign in to access your digital revenue vault and 7/12 records.', 'warning');
      navigate('/login');
    }
  }, [currentUser, navigate, showToast]);

  if (!currentUser) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 text-center space-y-4 max-w-md w-full">
          <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white font-sans">Document Vault Locked</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Revenue records, Jamabandi proofs, and Aadhaar e-KYC documents are encrypted and accessible only by verified title owners.
          </p>
          <button
            onClick={() => navigate('/login')}
            className="w-full py-3 px-4 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
          >
            Sign In to Unlock Vault
          </button>
        </div>
      </div>
    );
  }

  const [dragActive, setDragActive] = useState(false);
  const [docType, setDocType] = useState<any>('Ownership Proof (7/12 & Khatauni)');
  const [docTitle, setDocTitle] = useState('Updated Jamabandi Copy 2026');

  // Filter docs for Raj Kumar (DL-10293)
  const myDocs = documents.filter(d => d.parcelId === 'DL-10293');

  const handleUploadSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    uploadDocument({
      parcelId: 'DL-10293',
      projectId: 'PRJ-001',
      ownerName: 'Raj Kumar',
      title: docTitle,
      documentType: docType,
      fileName: `${docTitle.toLowerCase().replace(/\s+/g, '_')}.pdf`,
      status: 'Under Review',
      fileSize: '1.8 MB',
      ocrData: {
        ownerName: 'Raj Kumar',
        surveyNumber: '10293/A',
        khasraNumber: '45/12/1',
        khatauniNumber: '108/42',
        village: 'Narela',
        district: 'North Delhi',
        state: 'Delhi',
        areaAcres: 2.40,
        circleRate: 1800000,
        confidenceScore: 97.5,
        rawExtractedText: 'Extracted 7/12 Record of Rights Jamabandi...'
      }
    });

    showToast(
      'Document Submitted',
      `${docTitle} successfully uploaded and queued for Land Acquisition Officer verification.`,
      'success'
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate('/landowner/dashboard')}
            className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-sans">
              Land Title & Identity Documents
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Submit digital copies of your revenue records, Aadhaar e-KYC, and bank mandates.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/landowner/assistant')}
          className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
        >
          <Bot className="w-4 h-4 text-amber-300" />
          <span>Ask AI About Required Docs</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Form */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs p-6 space-y-4">
          <h2 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2 pb-2 border-b border-slate-100">
            <Upload className="w-4 h-4 text-emerald-700" />
            <span>Upload New Revenue Record</span>
          </h2>

          <form onSubmit={handleUploadSimulate} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Document Type *
              </label>
              <select
                value={docType}
                onChange={e => setDocType(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900"
              >
                <option value="Ownership Proof (7/12 & Khatauni)">7/12 Jamabandi Record of Rights (RoR)</option>
                <option value="Identity Proof (Aadhaar/PAN)">Aadhaar Card / PAN Identity Proof</option>
                <option value="Compensation Form & Bank Mandate">Bank Passbook / Cancelled Cheque</option>
                <option value="No Objection Certificate (NOC)">NOC / Legal Heir Certificate</option>
                <option value="Survey & Demarcation Report">Survey & Demarcation Report</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Document Description *
              </label>
              <input
                type="text"
                required
                value={docTitle}
                onChange={e => setDocTitle(e.target.value)}
                placeholder="e.g. Certified 7/12 Copy issued by Tehsildar"
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg"
              />
            </div>

            {/* Drag and Drop Zone */}
            <div
              onDragOver={e => { e.preventDefault(); setDragActive(true); }}
              onDragLeave={() => setDragActive(false)}
              onDrop={e => { e.preventDefault(); setDragActive(false); }}
              className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer ${
                dragActive ? 'border-emerald-600 bg-emerald-50' : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 bg-slate-50 dark:bg-slate-800'
              }`}
            >
              <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <div className="font-bold text-slate-800 dark:text-slate-200">
                Drag and drop PDF or scanned image
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Supports PDF, JPG, PNG up to 15MB
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
            >
              Upload & Trigger AI Verification
            </button>
          </form>
        </div>

        {/* Uploaded Documents List */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs p-6 space-y-4">
          <h2 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2 pb-2 border-b border-slate-100">
            <FileCheck2 className="w-4 h-4 text-blue-800" />
            <span>My Submitted Documents ({myDocs.length})</span>
          </h2>

          <div className="space-y-3">
            {myDocs.map(doc => (
              <div
                key={doc.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 rounded bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold shrink-0 mt-0.5">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                      <span>{doc.title}</span>
                      <span className="text-[10px] text-slate-400 font-mono">({doc.fileSize})</span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Submitted on: {doc.uploadDate} • Category: {doc.documentType}
                    </div>
                    {doc.rejectionReason && (
                      <div className="text-[11px] text-red-700 mt-1 bg-red-50 p-1.5 rounded border border-red-200">
                        {doc.rejectionReason}
                      </div>
                    )}
                  </div>
                </div>

                <div className="shrink-0 self-end sm:self-auto">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider ${
                    doc.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' :
                    doc.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {doc.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
