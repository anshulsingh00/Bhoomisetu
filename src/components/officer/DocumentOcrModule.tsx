import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  FileCheck2, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Sparkles, 
  Search, 
  ShieldCheck, 
  ArrowRight, 
  Check, 
  X, 
  Building2,
  RefreshCw,
  Eye
} from 'lucide-react';
import { DocumentItem } from '../../types';

export const DocumentOcrModule: React.FC = () => {
  const { documents, parcels, verifyDocument, updateParcelStatus, showToast } = useApp();

  const [selectedDocId, setSelectedDocId] = useState<string>(documents[0]?.id || 'DOC-001');
  const [isScanning, setIsScanning] = useState(false);

  const selectedDoc = documents.find(d => d.id === selectedDocId) || documents[0];
  const associatedParcel = parcels.find(p => p.id === selectedDoc?.parcelId);

  const handleSimulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      showToast(
        'AI OCR Extraction Complete',
        'Extracted Khasra No, Khatauni No, Owner Name, and Acreage with 98.4% confidence.',
        'success'
      );
    }, 1200);
  };

  const handleVerify = () => {
    if (!selectedDoc) return;
    verifyDocument(selectedDoc.id, 'Verified', 'Verified against State Revenue Bhulekh Server (RoR)');
    if (associatedParcel) {
      updateParcelStatus(associatedParcel.id, 'Verified', 'Verified');
    }
  };

  const handleReject = () => {
    if (!selectedDoc) return;
    verifyDocument(selectedDoc.id, 'Rejected', 'Title discrepancy detected in father name spelling');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded bg-blue-100 text-blue-900 text-xs font-bold uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>AI-Powered Revenue Intelligence</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-sans">
            Document Intelligence & OCR Vetting Studio
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Automated optical parsing for 7/12 Jamabandi, Khatauni records, Sale deeds, and automated discrepancy checks.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleSimulateScan}
            disabled={isScanning}
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs shadow-xs cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
            <span>{isScanning ? 'Running AI Extraction...' : 'Re-Run OCR Extraction'}</span>
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Document Selector (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs p-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Document Verification Queue ({documents.length})
            </h3>

            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {documents.map(doc => {
                const isSelected = doc.id === selectedDocId;
                return (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDocId(doc.id)}
                    className={`p-3 rounded-lg border text-xs cursor-pointer transition-all ${
                      isSelected
                        ? 'border-blue-700 bg-blue-50/70 shadow-xs ring-1 ring-blue-700'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span className="text-slate-900 dark:text-white truncate mr-2">{doc.title}</span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded shrink-0 ${
                        doc.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' :
                        doc.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex items-center justify-between">
                      <span>Parcel: <strong className="font-mono text-blue-900">{doc.parcelId}</strong></span>
                      <span>{doc.fileSize}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Middle & Right: OCR Inspector Canvas (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          {selectedDoc && (
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
              {/* Header */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] text-blue-800 font-bold uppercase">{selectedDoc.id}</span>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{selectedDoc.title}</h3>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleVerify}
                    className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center space-x-1 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Approve & Verify</span>
                  </button>
                  <button
                    onClick={handleReject}
                    className="px-3 py-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-800 font-bold text-xs flex items-center space-x-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>

              {/* Split View: Visual Preview on Left, Structured OCR on Right */}
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
                {/* Visual Simulated Document */}
                <div className="p-5 bg-slate-100 dark:bg-slate-800/50 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-1">
                      <FileText className="w-3.5 h-3.5 text-blue-800" />
                      <span>Uploaded Scanned Instrument Preview</span>
                    </div>

                    {/* Simulated Indian Revenue Certificate */}
                    <div className="bg-amber-50/40 p-5 rounded-lg border border-amber-200/80 shadow-xs font-serif text-[11px] text-slate-800 dark:text-slate-200 space-y-2 relative overflow-hidden">
                      <div className="text-center border-b border-amber-300/60 pb-2">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                          GOVERNMENT OF NCT OF DELHI / REVENUE DEPARTMENT
                        </div>
                        <div className="font-bold text-xs text-slate-900 dark:text-white mt-0.5">
                          FORM 7/12 — RECORD OF RIGHTS (JAMABANDI)
                        </div>
                        <div className="text-[9px] text-slate-500 dark:text-slate-400">Tehsil: Alipur | Sub-Division: Narela</div>
                      </div>

                      <div className="space-y-1 font-sans text-xs">
                        <div><strong>Khasra No:</strong> {selectedDoc.ocrData?.khasraNumber || '45/12/1'}</div>
                        <div><strong>Khatauni Ref:</strong> {selectedDoc.ocrData?.khatauniNumber || '108/42'}</div>
                        <div><strong>Recorded Owner:</strong> {selectedDoc.ocrData?.ownerName || selectedDoc.ownerName}</div>
                        <div><strong>District:</strong> {selectedDoc.ocrData?.district || 'North Delhi'}</div>
                        <div><strong>Area:</strong> {selectedDoc.ocrData?.areaAcres || '2.40'} Acres</div>
                        <div><strong>Survey Ref:</strong> {selectedDoc.ocrData?.surveyNumber || '10293/A'}</div>
                      </div>

                      {/* Stamp */}
                      <div className="pt-3 flex justify-between items-end text-[9px] font-sans">
                        <div className="text-emerald-800 font-bold border border-emerald-600 px-1.5 py-0.5 rounded rotate-[-6deg]">
                          OFFICIALLY CERTIFIED
                        </div>
                        <div className="text-center text-slate-500 dark:text-slate-400">
                          <div>Sd/- Tehsildar</div>
                          <div>Date: 12-Jan-2024</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 text-[10px] text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>SHA-256 Checksum: c78a9f...e021 (Digitally signed)</span>
                  </div>
                </div>

                {/* Right: AI OCR Confidence & Mappings */}
                <div className="p-5 space-y-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 text-[11px]">
                      Extracted Metadata Attributes
                    </span>
                    <span className="text-[10px] font-bold text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">
                      {selectedDoc.ocrData?.confidenceScore || 97.5}% OCR Confidence
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] text-slate-400 block uppercase font-bold">Khasra Number</span>
                      <span className="font-mono font-bold text-blue-900 text-sm">{selectedDoc.ocrData?.khasraNumber || '45/12/1'}</span>
                      <span className="text-[10px] text-emerald-700 block mt-0.5">✓ Matched against Master Cadastre</span>
                    </div>

                    <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] text-slate-400 block uppercase font-bold">Khatauni Number</span>
                      <span className="font-mono font-bold text-blue-900">{selectedDoc.ocrData?.khatauniNumber || '108/42'}</span>
                    </div>

                    <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] text-slate-400 block uppercase font-bold">Verified Landowner Title</span>
                      <span className="font-bold text-slate-900 dark:text-white">{selectedDoc.ocrData?.ownerName || selectedDoc.ownerName}</span>
                      <span className="text-[10px] text-emerald-700 block mt-0.5">✓ Matches DigiLocker Aadhaar ID</span>
                    </div>

                    <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] text-slate-400 block uppercase font-bold">Acreage & Classification</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedDoc.ocrData?.areaAcres || '2.40'} Acres</span>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-[11px] text-blue-950">
                    <strong>Automated Validation Summary:</strong> Zero title collisions found in Jamabandi records. All encumbrances clear. Ready for Section 23 Award approval.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
