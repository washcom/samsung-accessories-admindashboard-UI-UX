import { CreditCard, Download, Plus, Search, WalletCards } from 'lucide-react';

const paymentStats = [
  { label: 'Total collected', value: '$128,420', change: '+12.4%', tone: 'text-[#1fb55f]' },
  { label: 'Pending payouts', value: '$18,260', change: '+3.1%', tone: 'text-[#d59a1b]' },
  { label: 'Failed payments', value: '$2,180', change: '-1.8%', tone: 'text-[#ff606d]' },
  { label: 'Refunded', value: '$5,740', change: '+0.9%', tone: 'text-[#7894ee]' },
];

const payments = [
  { id: 'PAY-80431', customer: 'Kris Payer', method: 'PayPal', amount: '$1,302.38', date: '26.07.2024', status: 'paid' },
  { id: 'PAY-80430', customer: 'Anna Trevor', method: 'Visa ending 4421', amount: '$884.00', date: '25.07.2024', status: 'pending' },
  { id: 'PAY-80429', customer: 'Miles Carter', method: 'Mastercard ending 9018', amount: '$2,120.50', date: '25.07.2024', status: 'paid' },
  { id: 'PAY-80428', customer: 'Lena Moore', method: 'Bank transfer', amount: '$640.25', date: '24.07.2024', status: 'failed' },
  { id: 'PAY-80427', customer: 'Owen Clark', method: 'Apple Pay', amount: '$319.99', date: '24.07.2024', status: 'refunded' },
];

function statusClass(status: string) {
  if (status === 'paid') return 'bg-[#f0fff6] text-[#1fb55f]';
  if (status === 'pending') return 'bg-[#fff8e7] text-[#d59a1b]';
  if (status === 'failed') return 'bg-[#fff2f4] text-[#ff606d]';
  return 'bg-[#eef3ff] text-[#587be8]';
}

export function Payments() {
  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="mb-2 text-3xl font-semibold text-black">Payments</h1>
          <p className="text-[#7c838e]">Track collected payments, payouts, failures, and refunds</p>
        </div>
        <button className="flex items-center gap-2 rounded-[18px] bg-[#2f3032] px-6 py-3 text-white shadow-[0_14px_34px_rgba(0,0,0,0.18)] transition-all hover:bg-black">
          <Plus size={20} />
          <span>Add payment</span>
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {paymentStats.map((stat) => (
          <article key={stat.label} className="rounded-[20px] border border-[#e8edf5] bg-white p-5 shadow-[0_12px_30px_rgba(28,46,74,0.06)]">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-[#7c838e]">{stat.label}</p>
              <WalletCards size={18} className="text-[#59616f]" />
            </div>
            <strong className="block text-3xl font-semibold">{stat.value}</strong>
            <p className={`mt-3 text-sm font-semibold ${stat.tone}`}>{stat.change} this month</p>
          </article>
        ))}
      </div>

      <div className="rounded-[20px] border border-[#e8edf5] bg-white p-5 shadow-[0_12px_30px_rgba(28,46,74,0.06)]">
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <label className="relative block w-full md:w-[320px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#15171a]" size={19} />
            <input
              aria-label="Search payments"
              placeholder="Search payments"
              className="h-12 w-full rounded-[16px] border border-[#e8edf5] bg-[#f8fafc] pl-12 pr-4 text-sm outline-none placeholder:text-[#9298a3] focus:border-[#b9c2d0] focus:bg-white"
            />
          </label>
          <button className="flex h-11 items-center gap-2 rounded-[14px] border border-[#e8edf5] bg-white px-4 text-sm font-semibold shadow-sm">
            <Download size={17} />
            Export
          </button>
        </div>

        <div className="overflow-hidden rounded-[10px] border border-[#e8edf5]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left">
              <thead>
                <tr className="bg-[#e9edf5] text-xs font-semibold uppercase text-[#59616f]">
                  <th className="px-5 py-4">Payment ID</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Method</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id} className="border-t border-[#edf0f5] text-sm">
                    <td className="px-5 py-4 font-semibold">{payment.id}</td>
                    <td className="px-5 py-4">{payment.customer}</td>
                    <td className="px-5 py-4 text-[#7c838e]">
                      <span className="inline-flex items-center gap-2">
                        <CreditCard size={15} />
                        {payment.method}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-semibold">{payment.amount}</td>
                    <td className="px-5 py-4 text-[#7c838e]">{payment.date}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-md px-3 py-1.5 text-xs font-semibold ${statusClass(payment.status)}`}>
                        {payment.status}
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
