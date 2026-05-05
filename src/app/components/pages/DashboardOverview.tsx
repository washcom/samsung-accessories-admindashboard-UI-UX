import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  ChevronDown,
  Search,
  Settings,
  UserRound,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const revenueData = [
  { day: '1 AUG', value: 22500 },
  { day: '2 AUG', value: 9600 },
  { day: '3 AUG', value: 14867 },
  { day: '4 AUG', value: 12800 },
  { day: '5 AUG', value: 16000 },
  { day: '6 AUG', value: 21000 },
  { day: '7 AUG', value: 25000 },
  { day: '8 AUG', value: 21200 },
];

const orderStatusData = [
  { name: 'Delivered', value: 54, color: '#6fe7a1' },
  { name: 'On way', value: 24, color: '#7894ee' },
  { name: 'Awaiting', value: 12, color: '#f0945f' },
  { name: 'Cancelled', value: 8, color: '#ff7d7b' },
];

const categoryData = [
  { name: 'Apple MacBook Air M2', value: 25, color: '#f6a065' },
  { name: 'Apple Watch Series 9', value: 25, color: '#7398ff' },
  { name: 'Acoustics JBL Charge 5', value: 25, color: '#ffd24d' },
  { name: 'Acoustics Divoom SongBird-HQ', value: 13, color: '#fb7d79' },
  { name: 'Apple AirPods Pro 2', value: 12, color: '#4dd487' },
];

const stats = [
  { label: 'Total revenue', value: '$ 99.560', change: '2,67%', positive: true, featured: true },
  { label: 'Total orders', value: '35', change: '2,67%', positive: false },
  { label: 'Total visitors', value: '45.600', change: '2,67%', positive: false },
  { label: 'Net profit', value: '$ 60.450', change: '5,67%', positive: true },
];

function ProfileAvatar() {
  return (
    <div className="relative h-11 w-11 overflow-hidden rounded-full bg-[#c8d4ff] shadow-sm">
      <div className="absolute inset-x-2 bottom-0 h-8 rounded-t-full bg-[#1e2f73]" />
      <div className="absolute left-1/2 top-2 h-4 w-4 -translate-x-1/2 rounded-full bg-[#d29b84]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(255,255,255,0.55),transparent_26%)]" />
    </div>
  );
}

function ArrowButton({ dark = false }: { dark?: boolean }) {
  return (
    <button
      aria-label="Open details"
      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition ${
        dark ? 'bg-[#303033] text-white hover:bg-black' : 'bg-[#f7f8fb] text-[#17191d] hover:bg-[#edf1f6]'
      }`}
    >
      <ArrowUpRight size={17} />
    </button>
  );
}

function TrendBadge({ positive, value }: { positive: boolean; value: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold ${
        positive ? 'bg-[#8cf0b8] text-[#0e7a37]' : 'bg-[#ff7d7b] text-white'
      }`}
    >
      {positive ? '↑' : '↓'} {value}
    </span>
  );
}

export function DashboardOverview() {
  return (
    <section className="w-full">
      <header className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
          <label className="relative block w-full md:w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#15171a]" size={19} />
            <input
              aria-label="Search"
              placeholder="Search"
              className="h-12 w-full rounded-[18px] border border-white/80 bg-white pl-12 pr-4 text-sm text-[#111318] shadow-sm outline-none placeholder:text-[#9298a3]"
            />
          </label>
          <p className="text-sm font-semibold text-[#0352c8]">Today, Mon 22 Nov</p>
        </div>

        <div className="flex items-center gap-3 self-end lg:self-auto">
          <button aria-label="Settings" className="grid h-11 w-11 place-items-center rounded-[16px] border border-white/80 bg-white shadow-sm">
            <Settings size={18} />
          </button>
          <button aria-label="Notifications" className="grid h-11 w-11 place-items-center rounded-[16px] border border-white/80 bg-white shadow-sm">
            <Bell size={18} />
          </button>
          <ProfileAvatar />
        </div>
      </header>

      <div className="mb-7 flex justify-end">
        <div className="flex items-center gap-3">
          <button className="flex h-11 items-center gap-3 rounded-[16px] border border-white/80 bg-white px-5 text-sm font-semibold shadow-sm">
            This month <ChevronDown size={16} />
          </button>
          <button aria-label="Calendar" className="grid h-11 w-11 place-items-center rounded-[16px] border border-white/80 bg-white shadow-sm">
            <CalendarDays size={17} />
          </button>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[560px_1fr]">
        <div className="grid gap-5 sm:grid-cols-2">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className={`min-h-[170px] rounded-[20px] border p-5 ${
                stat.featured
                  ? 'border-white/25 bg-[#4b35ff] text-white shadow-[0_16px_34px_rgba(75,53,255,0.26)]'
                  : 'border-[#e8edf5] bg-white text-black shadow-[0_12px_30px_rgba(28,46,74,0.06)]'
              }`}
            >
              <div className="mb-8 flex items-start justify-between">
                <p className="text-base font-medium">{stat.label}</p>
                <ArrowButton />
              </div>
              <div className="flex items-center gap-4">
                <strong className="text-[30px] font-semibold leading-none">{stat.value}</strong>
                <TrendBadge positive={stat.positive} value={stat.change} />
              </div>
              <p className={`mt-5 text-xs ${stat.featured ? 'text-white/55' : 'text-[#8c929c]'}`}>This month vs last</p>
            </article>
          ))}
        </div>

        <article className="min-h-[355px] rounded-[20px] border border-[#e8edf5] bg-white p-5 text-black shadow-[0_12px_30px_rgba(28,46,74,0.06)]">
          <div className="mb-6 flex items-start justify-between">
            <div className="flex items-center gap-12">
              <h2 className="text-xl font-semibold">Revenue</h2>
              <p className="text-xs text-[#969ba5]">This month vs last</p>
            </div>
            <ArrowButton dark />
          </div>
          <div className="h-[285px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 10, right: 8, bottom: 0, left: -6 }}>
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#8a929d', fontSize: 11 }}
                  tickFormatter={(value) => `$ ${Number(value).toLocaleString()}`}
                />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#6f7681', fontSize: 11 }} />
                <Tooltip
                  cursor={{ fill: 'rgba(75,53,255,0.06)' }}
                  contentStyle={{ border: 0, borderRadius: 12, boxShadow: '0 12px 30px rgba(0,0,0,0.12)' }}
                  formatter={(value) => [`$ ${Number(value).toLocaleString()}`, 'Revenue']}
                />
                <Bar dataKey="value" radius={[10, 10, 10, 10]} fill="#4935f5" barSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_1fr_540px]">
        <article className="min-h-[260px] rounded-[20px] border border-[#e8edf5] bg-white p-5 shadow-[0_12px_30px_rgba(28,46,74,0.06)]">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h2 className="text-xl font-semibold">Orders by Status</h2>
              <p className="mt-1 text-sm text-[#8c929c]">98 orders this month</p>
            </div>
            <ArrowButton />
          </div>
          <div className="grid items-center gap-4 md:grid-cols-[150px_1fr]">
            <div className="relative h-[150px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={orderStatusData} innerRadius={42} outerRadius={68} paddingAngle={2} dataKey="value">
                    {orderStatusData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ border: 0, borderRadius: 12, boxShadow: '0 12px 30px rgba(0,0,0,0.12)' }}
                    formatter={(value) => [`${value} orders`, 'Status']}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
                <strong className="text-2xl font-semibold leading-none">98</strong>
              </div>
            </div>
            <div className="space-y-3 text-sm">
              {orderStatusData.map((status) => (
                <div key={status.name} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: status.color }} />
                    <span className="text-[#505660]">{status.name}</span>
                  </div>
                  <span className="font-semibold">{status.value}</span>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="relative min-h-[260px] overflow-hidden rounded-[20px] border border-[#e8edf5] bg-white p-5 shadow-[0_12px_30px_rgba(28,46,74,0.06)]">
          <div className="absolute -right-9 -top-12 h-36 w-36 rounded-full border border-[#8fb2ff]/50" />
          <div className="absolute right-3 top-0 h-28 w-28 rounded-full border border-[#8fb2ff]/40" />
          <div className="mb-20 grid h-12 w-12 place-items-center rounded-full bg-[#f6f7fb]">
            <UserRound size={18} />
          </div>
          <div className="flex items-end gap-4">
            <strong className="text-[48px] font-semibold leading-none">17</strong>
            <span className="pb-2 text-[28px] leading-none">customers</span>
          </div>
          <p className="mt-4 text-sm">
            17 customers <span className="text-[#ff6b6b]">are waiting</span> for response.
          </p>
        </article>

        <article className="rounded-[20px] border border-[#e8edf5] bg-white p-5 shadow-[0_12px_30px_rgba(28,46,74,0.06)]">
          <div className="mb-4 flex items-start justify-between">
            <div className="flex items-center gap-9">
              <h2 className="text-xl font-semibold">Sales by Category</h2>
              <p className="text-xs text-[#969ba5]">This month vs last</p>
            </div>
            <ArrowButton dark />
          </div>
          <div className="grid items-center gap-5 md:grid-cols-[210px_1fr]">
            <div className="h-[210px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    innerRadius={58}
                    outerRadius={92}
                    paddingAngle={0}
                    dataKey="value"
                    label={({ value }) => `${value}%`}
                    labelLine={false}
                  >
                    {categoryData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4 text-sm">
              {categoryData.map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[#505660]">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
