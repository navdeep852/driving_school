import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, Upload, CheckCircle2, AlertCircle, ShieldCheck, File, Sparkles } from 'lucide-react';
import { Badge } from '../common/Badge';

export const DocumentHub = () => {
  const { studentProfile, handleDocumentUpload } = useApp();
  const [selectedDocType, setSelectedDocType] = useState('Medical');

  const onFileDrop = (docName) => {
    handleDocumentUpload(docName, 'sample_doc.pdf');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="green font-bold">RTO Automated Verification</Badge>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Student Document Center</h2>
          <p className="text-xs text-slate-500 mt-1">Upload required government KYC & medical forms for your driving license.</p>
        </div>

        <div className="flex items-center gap-2 bg-brand-50 px-4 py-2.5 rounded-2xl border border-brand-200 text-xs font-bold text-brand-700">
          <Sparkles className="w-4 h-4 text-brand-600" />
          <span>Instant AI OCR Verification Active</span>
        </div>
      </div>

      {/* Upload Dropzone Widget */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="text-lg font-bold text-white">Upload New Document File</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {['Aadhaar ID', 'PAN Card', 'Medical Form 1A'].map(type => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedDocType(type)}
              className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                selectedDocType === type ? 'border-brand-500 bg-brand-600 text-white' : 'border-slate-700 bg-slate-800 text-slate-300'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div
          onClick={() => onFileDrop(selectedDocType)}
          className="border-2 border-dashed border-slate-700 hover:border-brand-500 bg-slate-800/50 rounded-2xl p-8 text-center cursor-pointer transition-colors space-y-3"
        >
          <div className="w-12 h-12 rounded-2xl bg-brand-600/20 border border-brand-500/30 text-brand-400 flex items-center justify-center mx-auto">
            <Upload className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">Click to Upload or Drag & Drop {selectedDocType}</p>
            <p className="text-xs text-slate-400 mt-0.5">Supports PDF, JPG, PNG up to 10MB</p>
          </div>
        </div>
      </div>

      {/* Documents Status Checklist */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Document Status Checklist</h3>

        <div className="space-y-3">
          {studentProfile.documents.map((doc, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{doc.name}</h4>
                  <p className="text-xs text-slate-400">Uploaded {doc.uploadDate} {doc.licenseNo && `• ${doc.licenseNo}`}</p>
                </div>
              </div>

              <Badge variant={doc.status.includes('Verified') || doc.status.includes('Approved') ? 'green' : 'amber'}>
                {doc.status}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
