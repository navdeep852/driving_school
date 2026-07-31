import React from 'react';
import { useApp } from '../../context/AppContext';
import { CreditCard, Download, CheckCircle2, Clock, FileText, ArrowRight } from 'lucide-react';
import { Badge } from '../common/Badge';

export const PaymentsHub = () => {
  const { studentProfile, addToast } = useApp();

  const handleDownloadInvoice = () => {
    addToast('Downloading PDF Tax Receipt INV-2026-90412...', 'info');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="blue">Secure Financial Desk</Badge>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Payments & Invoices</h2>
          <p className="text-xs text-slate-500 mt-1">Manage course installments, download receipts, and apply discounts.</p>
        </div>

        <button
          onClick={handleDownloadInvoice}
          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Download GST Tax Invoice (PDF)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-400 uppercase">Total Course Fee</p>
          <h3 className="text-3xl font-extrabold text-slate-900 mt-1">₹{studentProfile.payments.totalFee.toLocaleString('en-IN')}</h3>
          <p className="text-xs text-slate-500 mt-1">Beginner Mastery (21 Hours)</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-400 uppercase">Paid Amount</p>
          <h3 className="text-3xl font-extrabold text-emerald-600 mt-1">₹{studentProfile.payments.paidAmount.toLocaleString('en-IN')}</h3>
          <p className="text-xs text-emerald-600 font-semibold mt-1">Installment 1 Received</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-400 uppercase">Due Balance</p>
          <h3 className="text-3xl font-extrabold text-amber-600 mt-1">₹{studentProfile.payments.dueAmount.toLocaleString('en-IN')}</h3>
          <p className="text-xs text-amber-600 font-semibold mt-1">Due Aug 10, 2026</p>
        </div>
      </div>

      {/* Transaction History Data Table */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Payment History & Receipts</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-3.5 rounded-l-xl">Invoice ID</th>
                <th className="p-3.5">Date</th>
                <th className="p-3.5">Payment Method</th>
                <th className="p-3.5">Amount</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 rounded-r-xl">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              <tr>
                <td className="p-3.5 font-mono font-bold text-slate-900">INV-2026-90412</td>
                <td className="p-3.5">Jul 10, 2026</td>
                <td className="p-3.5">UPI / GPay / PhonePe</td>
                <td className="p-3.5 font-bold text-slate-900">₹3,499.00</td>
                <td className="p-3.5"><Badge variant="green">Successful</Badge></td>
                <td className="p-3.5">
                  <button onClick={handleDownloadInvoice} className="text-brand-600 font-bold hover:underline">Download PDF</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
