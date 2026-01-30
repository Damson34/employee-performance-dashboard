import React, { useState, useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Cell, PieChart, Pie } from 'recharts';

// Raw data from the Excel file
const rawData = [
  { community: 'UVWIAMUGE', month: 'September', value: 17 },
  { community: 'UVWIAMUGE', month: 'October', value: 17 },
  { community: 'UVWIAMUGE', month: 'November', value: 39 },
  { community: 'UVWIAMUGE', month: 'December', value: 62 },
  { community: 'UVWIAMA', month: 'September', value: 25 },
  { community: 'UVWIAMA', month: 'October', value: 30 },
  { community: 'UVWIAMA', month: 'November', value: 49 },
  { community: 'UVWIAMA', month: 'December', value: 62 },
  { community: 'OHRERHE', month: 'September', value: 0 },
  { community: 'OHRERHE', month: 'October', value: 19 },
  { community: 'OHRERHE', month: 'November', value: 27 },
  { community: 'OHRERHE', month: 'December', value: 51 },
  { community: 'UGBOMRO', month: 'September', value: 22 },
  { community: 'UGBOMRO', month: 'October', value: 29 },
  { community: 'UGBOMRO', month: 'November', value: 46 },
  { community: 'UGBOMRO', month: 'December', value: 73 },
  { community: 'OKUOKOKO', month: 'September', value: 14 },
  { community: 'OKUOKOKO', month: 'October', value: 27 },
  { community: 'OKUOKOKO', month: 'November', value: 39 },
  { community: 'OKUOKOKO', month: 'December', value: 65 },
  { community: 'EFFURUN', month: 'September', value: 22 },
  { community: 'EFFURUN', month: 'October', value: 30 },
  { community: 'EFFURUN', month: 'November', value: 48 },
  { community: 'EFFURUN', month: 'December', value: 74 },
  { community: 'EKPAN', month: 'September', value: 12 },
  { community: 'EKPAN', month: 'October', value: 19 },
  { community: 'EKPAN', month: 'November', value: 30 },
  { community: 'EKPAN', month: 'December', value: 36 },
  { community: 'UBEJI', month: 'September', value: 5 },
  { community: 'UBEJI', month: 'October', value: 13 },
  { community: 'UBEJI', month: 'November', value: 64 },
  { community: 'UBEJI', month: 'December', value: 91 },
  { community: 'EGBOKODO-ITSEKIRI', month: 'September', value: 3 },
  { community: 'EGBOKODO-ITSEKIRI', month: 'October', value: 18 },
  { community: 'EGBOKODO-ITSEKIRI', month: 'November', value: 41 },
  { community: 'EGBOKODO-ITSEKIRI', month: 'December', value: 76 },
  { community: 'IFIE', month: 'September', value: 0 },
  { community: 'IFIE', month: 'October', value: 18 },
  { community: 'IFIE', month: 'November', value: 43 },
  { community: 'IFIE', month: 'December', value: 41 },
  { community: 'OTEGHELE', month: 'September', value: 3 },
  { community: 'OTEGHELE', month: 'October', value: 11 },
  { community: 'OTEGHELE', month: 'November', value: 24 },
  { community: 'OTEGHELE', month: 'December', value: 16 },
  { community: 'EKROPE', month: 'September', value: 3 },
  { community: 'EKROPE', month: 'October', value: 20 },
  { community: 'EKROPE', month: 'November', value: 23 },
  { community: 'EKROPE', month: 'December', value: 43 },
];

const months = ['September', 'October', 'November', 'December'];
const communities = ['EFFURUN', 'EGBOKODO-ITSEKIRI', 'EKPAN', 'EKROPE', 'IFIE', 'OHRERHE', 'OKUOKOKO', 'OTEGHELE', 'UBEJI', 'UGBOMRO', 'UVWIAMA', 'UVWIAMUGE'];

const monthColors = {
  September: '#F97316',
  October: '#EAB308',
  November: '#22C55E',
  December: '#EF4444'
};

const communityColors = [
  '#F97316', '#EAB308', '#22C55E', '#3B82F6', '#8B5CF6', '#EC4899',
  '#06B6D4', '#84CC16', '#F59E0B', '#EF4444', '#14B8A6', '#A855F7'
];

// Hexagon SVG component
const Hexagon = ({ children, color = '#F97316', size = 120 }) => (
  <div className="relative flex items-center justify-center" style={{ width: size, height: size * 1.15 }}>
    <svg viewBox="0 0 100 115" className="absolute inset-0 w-full h-full">
      <polygon
        points="50,0 100,28.75 100,86.25 50,115 0,86.25 0,28.75"
        fill={color}
        stroke="#fff"
        strokeWidth="1"
      />
    </svg>
    <div className="relative z-10 text-white text-center font-bold">
      {children}
    </div>
  </div>
);

// Filter Checkbox Component
const FilterCheckbox = ({ label, checked, onChange, color }) => (
  <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-700 px-2 py-1 rounded transition-colors">
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="w-4 h-4 rounded accent-orange-500"
    />
    <span className="text-sm text-gray-200 flex items-center gap-2">
      {color && <span className="w-3 h-3 rounded" style={{ backgroundColor: color }}></span>}
      {label}
    </span>
  </label>
);

export default function EmployeePerformanceDashboard() {
  const [selectedMonths, setSelectedMonths] = useState(new Set(months));
  const [selectedCommunities, setSelectedCommunities] = useState(new Set(communities));

  const toggleMonth = (month) => {
    setSelectedMonths(prev => {
      const next = new Set(prev);
      if (next.has(month)) {
        if (next.size > 1) next.delete(month);
      } else {
        next.add(month);
      }
      return next;
    });
  };

  const toggleCommunity = (community) => {
    setSelectedCommunities(prev => {
      const next = new Set(prev);
      if (next.has(community)) {
        if (next.size > 1) next.delete(community);
      } else {
        next.add(community);
      }
      return next;
    });
  };

  const selectAllMonths = () => setSelectedMonths(new Set(months));
  const selectAllCommunities = () => setSelectedCommunities(new Set(communities));

  // Filtered data
  const filteredData = useMemo(() => {
    return rawData.filter(d => 
      selectedMonths.has(d.month) && selectedCommunities.has(d.community)
    );
  }, [selectedMonths, selectedCommunities]);

  // KPIs
  const grandTotal = useMemo(() => {
    return filteredData.reduce((sum, d) => sum + d.value, 0);
  }, [filteredData]);

  const overallPerformance = useMemo(() => {
    const maxPossible = filteredData.length * 100; // Assuming 100 is max per record
    return maxPossible > 0 ? ((grandTotal / maxPossible) * 100).toFixed(1) : 0;
  }, [filteredData, grandTotal]);

  // Performance by Month (Line Chart data)
  const monthlyLineData = useMemo(() => {
    return months
      .filter(m => selectedMonths.has(m))
      .map(month => ({
        month,
        value: filteredData.filter(d => d.month === month).reduce((s, d) => s + d.value, 0)
      }));
  }, [filteredData, selectedMonths]);

  // Performance by Month with percentage (Bar Chart)
  const monthlyBarData = useMemo(() => {
    const total = grandTotal || 1;
    return months
      .filter(m => selectedMonths.has(m))
      .map(month => {
        const value = filteredData.filter(d => d.month === month).reduce((s, d) => s + d.value, 0);
        return {
          month,
          value,
          percentage: ((value / total) * 100).toFixed(1)
        };
      });
  }, [filteredData, grandTotal, selectedMonths]);

  // Performance by Community (Stacked Bar)
  const communityStackedData = useMemo(() => {
    return [...selectedCommunities].map(community => {
      const result = { community: community.length > 8 ? community.substring(0, 8) + '...' : community, fullName: community };
      months.filter(m => selectedMonths.has(m)).forEach(month => {
        const item = filteredData.find(d => d.community === community && d.month === month);
        result[month] = item ? item.value : 0;
      });
      return result;
    });
  }, [filteredData, selectedCommunities, selectedMonths]);

  // Community Profile (percentage contribution)
  const communityProfileData = useMemo(() => {
    const total = grandTotal || 1;
    return [...selectedCommunities].map(community => {
      const value = filteredData.filter(d => d.community === community).reduce((s, d) => s + d.value, 0);
      return {
        community: community.length > 8 ? community.substring(0, 8) + '...' : community,
        fullName: community,
        value,
        percentage: ((value / total) * 100).toFixed(2)
      };
    });
  }, [filteredData, grandTotal, selectedCommunities]);

  // Top performers
  const topPerformers = useMemo(() => {
    return [...communityProfileData].sort((a, b) => b.value - a.value).slice(0, 5);
  }, [communityProfileData]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-orange-500 mb-2">Employee Performance Dashboard</h1>
        <p className="text-gray-400">OY-2024 Community Performance Analysis</p>
      </div>

      <div className="flex gap-4">
        {/* Left Sidebar - Filters */}
        <div className="w-56 flex-shrink-0 space-y-4">
          {/* Month Filter */}
          <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-orange-400 text-sm">📅 Month</h3>
              <button 
                onClick={selectAllMonths}
                className="text-xs text-orange-400 hover:text-orange-300"
              >
                Select All
              </button>
            </div>
            <div className="space-y-1">
              {months.map(month => (
                <FilterCheckbox
                  key={month}
                  label={month}
                  checked={selectedMonths.has(month)}
                  onChange={() => toggleMonth(month)}
                  color={monthColors[month]}
                />
              ))}
            </div>
          </div>

          {/* Community Filter */}
          <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-orange-400 text-sm">🏘️ Communities</h3>
              <button 
                onClick={selectAllCommunities}
                className="text-xs text-orange-400 hover:text-orange-300"
              >
                Select All
              </button>
            </div>
            <div className="space-y-1 max-h-64 overflow-y-auto">
              {communities.map((community, idx) => (
                <FilterCheckbox
                  key={community}
                  label={community}
                  checked={selectedCommunities.has(community)}
                  onChange={() => toggleCommunity(community)}
                  color={communityColors[idx]}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-4">
          {/* KPI Row */}
          <div className="flex gap-4 justify-center items-center">
            <Hexagon color="#EA580C" size={130}>
              <div className="text-xs opacity-80">Grand</div>
              <div className="text-xs opacity-80">Total</div>
              <div className="text-2xl">{grandTotal}</div>
            </Hexagon>
            <Hexagon color="#C2410C" size={130}>
              <div className="text-xs opacity-80">Overall</div>
              <div className="text-xs opacity-80">Performance</div>
              <div className="text-xl">{overallPerformance}%</div>
            </Hexagon>
            <Hexagon color="#9A3412" size={130}>
              <div className="text-xs opacity-80">Active</div>
              <div className="text-xs opacity-80">Communities</div>
              <div className="text-2xl">{selectedCommunities.size}</div>
            </Hexagon>
            <Hexagon color="#7C2D12" size={130}>
              <div className="text-xs opacity-80">Months</div>
              <div className="text-xs opacity-80">Analyzed</div>
              <div className="text-2xl">{selectedMonths.size}</div>
            </Hexagon>
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-2 gap-4">
            {/* Performance Indicator Per Month - Line */}
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h3 className="text-sm font-semibold text-orange-400 mb-3">📈 Performance Trend Per Month</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={monthlyLineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                    labelStyle={{ color: '#F97316' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#F97316" 
                    strokeWidth={3}
                    dot={{ fill: '#F97316', strokeWidth: 2, r: 5 }}
                    activeDot={{ r: 7, fill: '#EA580C' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Percentage Contribution Per Month */}
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h3 className="text-sm font-semibold text-orange-400 mb-3">📊 Percentage Contribution Per Month</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={monthlyBarData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                    formatter={(value, name) => [name === 'value' ? value : `${value}%`, name === 'value' ? 'Value' : 'Percentage']}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {monthlyBarData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={monthColors[entry.month]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-2 gap-4">
            {/* Performance by Community - Stacked Bar */}
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h3 className="text-sm font-semibold text-orange-400 mb-3">🏘️ Performance Indicator Per Community</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={communityStackedData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="community" 
                    tick={{ fill: '#9CA3AF', fontSize: 9 }} 
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                    labelFormatter={(label, payload) => payload?.[0]?.payload?.fullName || label}
                  />
                  <Legend wrapperStyle={{ fontSize: '10px' }} />
                  {months.filter(m => selectedMonths.has(m)).map(month => (
                    <Bar 
                      key={month} 
                      dataKey={month} 
                      stackId="a" 
                      fill={monthColors[month]}
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Community Profile - Line */}
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h3 className="text-sm font-semibold text-orange-400 mb-3">📉 Community Profile OY-2024</h3>
              <ResponsiveContainer width="100%" height={220}>
                <ComposedChart data={communityProfileData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="community" 
                    tick={{ fill: '#9CA3AF', fontSize: 9 }} 
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis 
                    tick={{ fill: '#9CA3AF', fontSize: 11 }}
                    tickFormatter={(val) => `${val}%`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                    formatter={(value, name) => [name === 'percentage' ? `${value}%` : value, name === 'percentage' ? 'Contribution' : 'Total']}
                    labelFormatter={(label, payload) => payload?.[0]?.payload?.fullName || label}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="percentage" 
                    stroke="#F97316" 
                    strokeWidth={2}
                    dot={{ fill: '#F97316', r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-3 gap-4">
            {/* Top Performers */}
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h3 className="text-sm font-semibold text-orange-400 mb-3">🏆 Top 5 Communities</h3>
              <div className="space-y-2">
                {topPerformers.map((item, idx) => (
                  <div key={item.fullName} className="flex items-center gap-2">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      idx === 0 ? 'bg-yellow-500' : idx === 1 ? 'bg-gray-400' : idx === 2 ? 'bg-amber-700' : 'bg-gray-600'
                    }`}>
                      {idx + 1}
                    </span>
                    <span className="flex-1 text-sm truncate">{item.fullName}</span>
                    <span className="text-orange-400 font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly Breakdown Table */}
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 col-span-2">
              <h3 className="text-sm font-semibold text-orange-400 mb-3">📋 Monthly Performance Summary</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left py-2 px-2 text-gray-400">Month</th>
                      <th className="text-right py-2 px-2 text-gray-400">Total</th>
                      <th className="text-right py-2 px-2 text-gray-400">%</th>
                      <th className="text-right py-2 px-2 text-gray-400">Growth</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthlyBarData.map((item, idx) => {
                      const prevValue = idx > 0 ? monthlyBarData[idx - 1].value : item.value;
                      const growth = prevValue > 0 ? (((item.value - prevValue) / prevValue) * 100).toFixed(1) : 0;
                      return (
                        <tr key={item.month} className="border-b border-gray-700/50 hover:bg-gray-700/30">
                          <td className="py-2 px-2 flex items-center gap-2">
                            <span className="w-3 h-3 rounded" style={{ backgroundColor: monthColors[item.month] }}></span>
                            {item.month}
                          </td>
                          <td className="text-right py-2 px-2 font-semibold">{item.value}</td>
                          <td className="text-right py-2 px-2 text-gray-400">{item.percentage}%</td>
                          <td className={`text-right py-2 px-2 ${parseFloat(growth) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {idx > 0 ? `${parseFloat(growth) >= 0 ? '+' : ''}${growth}%` : '-'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-6 text-gray-500 text-sm">
        Data Source: Employee Performance Records | Year: 2024 | Last Updated: December 2024
      </div>
    </div>
  );
}
