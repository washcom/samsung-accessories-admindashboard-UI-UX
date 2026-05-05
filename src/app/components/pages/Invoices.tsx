import { Download, FileText, Plus, Search, Send } from 'lucide-react';

const invoiceStats = [
  { label: 'Issued', value: '184', helper: '32 this week' },
  { label: 'Paid', value: '142', helper: '$96,430 collected' },
  { label: 'Overdue', value: '18', helper: '$12,850 outstanding' },
  { label: 'Drafts', value: '24', helper: 'Awaiting review' },
];

const invoices = [
  { id: 'INV-12048', customer: 'Kris Payer', issued: '26.07.2024', due: '02.08.2024', total: '$1,302.38', status: 'paid' },
  { id: 'INV-12047', customer: 'Anna Trevor', issued: '25.07.2024', due: '01.08.2024', total: '$884.00', status: 'sent' },
  { id: 'INV-12046', customer: 'Miles Carter', issued: '25.07.2024', due: '31.07.2024', total: '$2,120.50', status: 'overdue' },
  { id: 'INV-12045', customer: 'Lena Moore', issued: '24.07.2024', due: '31.07.2024', total: '$640.25', status: 'draft' },
  { id: 'INV-12044', customer: 'Owen Clark', issued: '24.07.2024', due: '30.07.2024', total: '$319.99', status: 'paid' },
];

function statusClass(status: string) {
  if (status === 'paid') return 'bg-[#f0fff6] text-[#1fb55f]';
  if (status === 'sent') return 'bg-[#eef3ff] text-[#587be8]';
  if (status === 'overdue') return 'bg-[#fff2f4] text-[#ff606d]';
  return 'bg-[#fff8e7] text-[#d59a1b]';
}

export function Invoices() {
  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="mb-2 text-3xl font-semibold text-black">Invoices</h1>
          <p className="text-[#7c838e]">Create, send, and track customer invoices</p>
        </div>
        <button className="flex items-center gap-2 rounded-[18px] bg-[#2f3032] px-6 py-3 text-white shadow-[0_14px_34px_rgba(0,0,0,0.18)] transition-all hover:bg-black">
          <Plus size={20} />
          <span>Create invoice</span>
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {invoiceStats.map((stat) => (
          <article key={stat.label} className="rounded-[20px] border border-[#e8edf5] bg-white p-5 shadow-[0_12px_30px_rgba(28,46,74,0.06)]">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-[#7c838e]">{stat.label}</p>
              <FileText size={18} className="text-[#59616f]" />
            </div>
            <strong className="block text-3xl font-semibold">{stat.value}</strong>
            <p className="mt-3 text-sm text-[#7c838e]">{stat.helper}</p>
          </article>
        ))}
      </div>

      <div className="rounded-[20px] border border-[#e8edf5] bg-white p-5 shadow-[0_12px_30px_rgba(28,46,74,0.06)]">
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <label className="relative block w-full md:w-[320px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#15171a]" size={19} />
            <input
              aria-label="Search invoices"
              placeholder="Search invoices"
              className="h-12 w-full rounded-[16px] border border-[#e8edf5] bg-[#f8fafc] pl-12 pr-4 text-sm outline-none placeholder:text-[#9298a3] focus:border-[#b9c2d0] focus:bg-white"
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <button className="flex h-11 items-center gap-2 rounded-[14px] border border-[#e8edf5] bg-white px-4 text-sm font-semibold shadow-sm">
              <Send size={17} />
              Send reminders
            </button>
            <button className="flex h-11 items-center gap-2 rounded-[14px] border border-[#e8edf5] bg-white px-4 text-sm font-semibold shadow-sm">
              <Download size={17} />
              Export
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-[10px] border border-[#e8edf5]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left">
              <thead>
                <tr className="bg-[#e9edf5] text-xs font-semibold uppercase text-[#59616f]">
                  <th className="px-5 py-4">Invoice</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Issued</th>
                  <th className="px-5 py-4">Due</th>
                  <th className="px-5 py-4">Total</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="border-t border-[#edf0f5] text-sm">
                    <td className="px-5 py-4 font-semibold">{invoice.id}</td>
                    <td className="px-5 py-4">{invoice.customer}</td>
                    <td className="px-5 py-4 text-[#7c838e]">{invoice.issued}</td>
                    <td className="px-5 py-4 text-[#7c838e]">{invoice.due}</td>
                    <td className="px-5 py-4 font-semibold">{invoice.total}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-md px-3 py-1.5 text-xs font-semibold ${statusClass(invoice.status)}`}>
                        {invoice.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
