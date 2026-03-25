import React, { useState, useEffect } from 'react';

const App = () => {
  const [view, setView] = useState('landing'); // 'landing', 'admin', 'user'
  const [tables, setTables] = useState([]);
  const [userName, setUserName] = useState('');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [passInput, setPassInput] = useState('');

  const ADMIN_PASSWORD = "admin123";


  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('restro_master')) || [
      { id: 1, name: "Premium Cabin", capacity: 4, status: "Available", bookedBy: "", menu: "Paneer Tikka, Dal Makhani" },
      { id: 2, name: "Pool Side", capacity: 2, status: "Available", bookedBy: "", menu: "Pasta, Red Wine (Non-Alc)" }
    ];
    setTables(saved);
  }, []);

  const updateStorage = (newData) => {
    setTables(newData);
    localStorage.setItem('restro_master', JSON.stringify(newData));
  };

  // --- ACTIONS ---
  const handleBooking = (tableId) => {
    if (!userName) return alert("Pehle apna naam enter karein!");
    const updated = tables.map(t => t.id === tableId ? { ...t, status: 'Reserved', bookedBy: userName } : t);
    updateStorage(updated);
    alert("Table Reserved! Hum aapka wait kar rahe hain.");
  };

  const handleLeave = (tableId) => {
    const updated = tables.map(t => t.id === tableId ? { ...t, status: 'Available', bookedBy: '' } : t);
    updateStorage(updated);
    alert("Thank you! Table ab khali hai.");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 font-sans selection:bg-orange-500/30">
      
      
      <nav className="p-6 flex justify-between items-center border-b border-white/5 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <h1 onClick={() => setView('landing')} className="text-2xl font-black tracking-tighter text-orange-500 cursor-pointer italic">BHOJAN.</h1>
        <div className="flex gap-4 items-center">
          <button onClick={() => setView('admin')} className="text-xs font-bold text-slate-500 hover:text-white transition-colors uppercase tracking-widest">Staff Only</button>
          {userName && <span className="bg-orange-500/10 text-orange-500 px-3 py-1 rounded-full text-[10px] font-black uppercase border border-orange-500/20">Guest: {userName}</span>}
        </div>
      </nav>

      {/* --- 1. LANDING PAGE --- */}
      {view === 'landing' && (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-6">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 bg-orange-600/10 blur-[120px] rounded-full"></div>
          <h2 className="text-7xl font-black mb-4 tracking-tighter leading-none animate-in fade-in slide-in-from-top-8 duration-700">Don't Wait in Line.<br/><span className="text-orange-600">Book Your Table.</span></h2>
          <p className="text-slate-500 max-w-lg mb-10 text-lg font-medium">Experience fine dining with seamless digital reservations. Fast, easy, and always available.</p>
          <div className="flex gap-4">
            <button onClick={() => setView('user')} className="px-10 py-5 bg-orange-600 hover:bg-orange-500 rounded-2xl font-black text-lg transition-all shadow-2xl shadow-orange-900/20 hover:-translate-y-1">BOOK A TABLE NOW</button>
          </div>
        </div>
      )}


      {view === 'admin' && (
        <div className="max-w-6xl mx-auto p-6 md:p-10 animate-in slide-in-from-bottom-8 duration-500">
          {!isAdminLoggedIn ? (
            <div className="max-w-md mx-auto bg-white/5 border border-white/10 p-10 rounded-[2.5rem] backdrop-blur-xl mt-20">
              <h3 className="text-2xl font-black mb-6 text-center">Owner Authentication</h3>
              <input type="password" placeholder="Master Key" onChange={(e)=>setPassInput(e.target.value)} className="w-full bg-black/40 border border-white/10 p-4 rounded-xl mb-4 outline-none focus:border-orange-500" />
              <button onClick={() => passInput === ADMIN_PASSWORD ? setIsAdminLoggedIn(true) : alert("Wrong Password!")} className="w-full bg-orange-600 py-4 rounded-xl font-bold">Unlock Floor Map</button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-8">
              {/* Add Table Form */}
              <div className="lg:col-span-4 bg-white/5 p-8 rounded-3xl border border-white/10 h-fit">
                <h3 className="text-xl font-black mb-6 border-l-4 border-orange-600 pl-3 uppercase tracking-tighter text-orange-600">List New Table</h3>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.target);
                  const newT = { id: Date.now(), name: f.get('n'), capacity: f.get('c'), menu: f.get('m'), status: 'Available', bookedBy: '' };
                  updateStorage([...tables, newT]);
                  e.target.reset();
                }} className="space-y-4">
                  <input name="n" placeholder="Table Name (e.g. Roof Top)" className="w-full bg-black/20 border border-white/5 p-3 rounded-xl" required />
                  <input name="c" type="number" placeholder="Seats Count" className="w-full bg-black/20 border border-white/5 p-3 rounded-xl" required />
                  <textarea name="m" placeholder="Special Dishes for this table (Menu)" className="w-full bg-black/20 border border-white/5 p-3 rounded-xl h-24" required />
                  <button className="w-full bg-white text-black py-4 rounded-xl font-black hover:bg-orange-500 transition-colors">ADD TABLE</button>
                </form>
                <button onClick={() => {setIsAdminLoggedIn(false); setView('landing')}} className="w-full mt-4 text-slate-500 text-xs font-bold uppercase underline">Exit Dashboard</button>
              </div>

              {/* Table Status List */}
              <div className="lg:col-span-8 space-y-4">
                <h3 className="text-2xl font-black mb-6">Live Restaurant Map</h3>
                {tables.map(t => (
                  <div key={t.id} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex justify-between items-center group hover:bg-white/[0.08] transition-all">
                    <div>
                      <h4 className="font-bold text-xl">{t.name} <span className="text-xs text-slate-500 ml-2">({t.capacity} Seats)</span></h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-sm truncate italic text-orange-200">Menu: {t.menu}</p>
                      {t.bookedBy && <p className="text-xs font-black mt-2 text-orange-500 tracking-widest uppercase">👤 Reserved By: {t.bookedBy}</p>}
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-[10px] font-black px-2 py-1 rounded-full ${t.status === 'Reserved' ? 'bg-orange-500 text-black' : 'bg-green-500/10 text-green-500 border border-green-500/20'}`}>
                        {t.status}
                      </span>
                      <button onClick={() => updateStorage(tables.filter(x => x.id !== t.id))} className="text-slate-600 hover:text-red-500 font-bold transition-colors">✕</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {view === 'user' && (
        <div className="max-w-6xl mx-auto p-6 md:p-10 animate-in fade-in zoom-in-95 duration-500">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <button onClick={() => setView('landing')} className="text-slate-500 mb-2 hover:text-white transition-all text-sm uppercase font-bold tracking-widest">← Back to Home</button>
              <h2 className="text-5xl font-black tracking-tighter">Choose Your Spot</h2>
              <p className="text-slate-500 mt-2">Pick a table that fits your vibe and group size.</p>
            </div>
            
            <div className="w-full md:w-64 bg-white/5 border border-white/10 p-4 rounded-2xl shadow-xl">
              <p className="text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">Your Identity</p>
              <input value={userName} onChange={(e)=>setUserName(e.target.value)} placeholder="Full Name Please" className="bg-transparent w-full text-orange-500 font-bold outline-none border-b border-white/10 pb-2 focus:border-orange-500 transition-all placeholder:text-slate-700" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tables.map(t => (
              <div key={t.id} className={`relative p-8 rounded-[2.5rem] border-2 transition-all duration-500 group ${t.status === 'Reserved' ? 'bg-white border-white' : 'bg-black border-white/10 hover:border-orange-500 hover:shadow-2xl hover:shadow-orange-900/20'}`}>
                
                <div className={`text-5xl mb-6 transition-transform group-hover:scale-110 duration-500 ${t.status === 'Reserved' ? 'text-black' : 'text-orange-500'}`}>
                   {t.capacity > 4 ? '👨‍👩‍👧‍👦' : '🍽️'}
                </div>
                
                <h3 className={`text-2xl font-black tracking-tight ${t.status === 'Reserved' ? 'text-black' : 'text-white'}`}>{t.name}</h3>
                <p className={`text-sm font-bold mb-4 ${t.status === 'Reserved' ? 'text-slate-400' : 'text-slate-500'}`}>Capacity: {t.capacity} People</p>
                
                <div className={`p-4 rounded-2xl mb-6 text-xs leading-relaxed font-medium italic ${t.status === 'Reserved' ? 'bg-slate-100 text-slate-500' : 'bg-white/5 text-slate-400'}`}>
                  "Recommended Dishes: {t.menu}"
                </div>

                {t.status === 'Available' ? (
                  <button onClick={() => handleBooking(t.id)} className="w-full bg-orange-600 py-4 rounded-2xl font-black text-white hover:bg-orange-500 shadow-xl shadow-orange-900/20 transition-all active:scale-95 uppercase tracking-widest">Reserve Table</button>
                ) : (
                  <div>
                    {t.bookedBy === userName ? (
                      <button onClick={() => handleLeave(t.id)} className="w-full bg-red-600 py-4 rounded-2xl font-black text-white hover:bg-red-500 transition-all shadow-xl shadow-red-900/10 uppercase tracking-widest">Leave & Pay Table</button>
                    ) : (
                      <div className="w-full py-4 text-center font-black bg-slate-200 text-slate-400 rounded-2xl cursor-not-allowed uppercase tracking-widest italic">Busy Dining...</div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
          {tables.length === 0 && <div className="text-center py-20 text-slate-600 font-bold italic tracking-widest">Maaf kijiye, abhi koi table listed nahi hai.</div>}
        </div>
      )}

      {/* --- FOOTER --- */}
      <footer className="p-20 text-center opacity-20 text-xs font-black uppercase tracking-[0.5em] mt-20">
        Taste the Future &copy; 2026
      </footer>
    </div>
  );
};

export default App;