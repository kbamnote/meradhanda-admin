import { useState, useEffect } from 'react';
import { LogOut, RefreshCcw, Download, Search, Filter } from 'lucide-react';
import { API_BASE_URL } from './config';

export default function AdminDashboard({ onLogout }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/bookings`);
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setBookings(data);
    } catch (err) {
      setError('Error loading bookings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredBookings = bookings.filter(booking => 
    booking.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.phoneNumber.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex">
      {/* Sidebar - Simple & Clean */}
      <div className="w-20 lg:w-64 bg-white border-r border-gray-100 flex flex-col items-center py-8 px-4">
        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-xl mb-12 shadow-lg shadow-blue-500/20">
          M
        </div>
        
        <nav className="flex-1 space-y-4 w-full">
          <div className="w-full p-4 bg-blue-50 text-blue-600 rounded-2xl flex items-center gap-4 cursor-pointer group">
            <Filter size={24} className="flex-shrink-0" />
            <span className="hidden lg:block font-bold">Bookings</span>
          </div>
          {/* Add more nav items here if needed */}
        </nav>

        <button 
          onClick={onLogout}
          className="w-full p-4 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-2xl flex items-center gap-4 transition-all mt-auto group"
        >
          <LogOut size={24} className="flex-shrink-0" />
          <span className="hidden lg:block font-bold">Logout</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-24 bg-white border-b border-gray-100 flex items-center justify-between px-8 lg:px-12">
          <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Booking Management</h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Real-time Lead Tracking</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search leads..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-gray-50 border border-gray-100 rounded-xl pl-12 pr-4 py-2.5 w-64 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm font-medium"
              />
            </div>
            <button 
              onClick={fetchBookings}
              className="p-2.5 text-gray-500 hover:bg-gray-100 rounded-xl transition-colors"
              title="Refresh"
            >
              <RefreshCcw size={20} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-8 lg:p-12 overflow-y-auto">
          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl font-bold text-sm">
              {error}
            </div>
          )}

          <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-50 bg-gray-50/50">
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Timestamp</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Lead Info</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Business</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Industry</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Status</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {loading && bookings.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-8 py-20 text-center">
                        <div className="flex flex-col items-center gap-3">
                          <RefreshCcw className="animate-spin text-blue-600" size={32} />
                          <span className="text-gray-400 font-bold">Synchronizing leads...</span>
                        </div>
                      </td>
                    </tr>
                  ) : filteredBookings.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-8 py-20 text-center text-gray-400 font-bold">
                        No leads found matching your criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredBookings.map((booking) => (
                      <tr key={booking._id} className="hover:bg-blue-50/30 transition-colors group">
                        <td className="px-8 py-6">
                          <div className="text-sm font-black text-gray-900">
                            {new Date(booking.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                          </div>
                          <div className="text-[10px] text-gray-400 font-bold">
                            {new Date(booking.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="font-black text-gray-900">{booking.fullName}</div>
                          <div className="text-xs text-blue-600 font-bold">{booking.phoneNumber}</div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="text-sm font-bold text-gray-700">{booking.companyName}</div>
                          <div className="text-[10px] text-gray-400 font-black uppercase">{booking.businessSize}</div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="px-3 py-1 bg-gray-100 text-gray-600 text-[10px] font-black uppercase rounded-lg tracking-widest">
                            {booking.industryType}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-green-600">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                            New Request
                          </span>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                            <Download size={18} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
