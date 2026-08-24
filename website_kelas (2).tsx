import React, { useState, useEffect } from 'react';
import { Home, Calendar, Bell, Image as ImageIcon, Users, BookOpen, Menu, X, Shield, FileText, Trash2, Plus, LogIn, LogOut, UserCheck, ChevronRight, CheckCircle2, Instagram, Mail, Moon, Sun, Info } from 'lucide-react';

const ClassWebsite = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // --- TEMA (DARK MODE) ---
  const [isDarkMode, setIsDarkMode] = useState(false);

  // --- STATE UNTUK POPUP BIODATA ---
  const [selectedMember, setSelectedMember] = useState(null);

  // --- STATE UNTUK LOGIN ADMIN ---
  const [currentUser, setCurrentUser] = useState(null); 
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  // --- "DATABASE" 5 AKUN ADMIN ---
  const adminsDB = [
    { username: 'walikelas', password: '123', role: 'Wali Kelas', name: 'Bpk. Haryanto' },
    { username: 'ketua', password: '123', role: 'Ketua Kelas', name: 'Budi Santoso' },
    { username: 'wakil', password: '123', role: 'Wakil Ketua', name: 'Siti Aminah' },
    { username: 'sekretaris', password: '123', role: 'Sekretaris', name: 'Andi Wijaya' },
    { username: 'bendahara', password: '123', role: 'Bendahara', name: 'Rina Melati' },
  ];

  const [assignments, setAssignments] = useState([
    { id: 1, subject: 'Matematika', title: 'LKS Halaman 45', deadline: '20 Oktober 2026', description: 'Kerjakan soal essay nomor 1 sampai 5 di buku tugas.', expiryDate: '2026-10-30T23:59' },
    { id: 2, subject: 'Bahasa Indonesia', title: 'Membuat Puisi', deadline: '22 Oktober 2026', description: 'Buatlah puisi bertema pahlawan, minimal 4 bait.', expiryDate: '2026-10-30T23:59' }
  ]);

  const [newAnnouncement, setNewAnnouncement] = useState({ title: '', date: '', content: '', expiryDate: '' });
  const [newAssignment, setNewAssignment] = useState({ subject: '', title: '', deadline: '', description: '', expiryDate: '' });

  const scheduleData = [
    { day: 'Senin', subjects: ['Upacara', 'Matematika', 'Fisika', 'Istirahat', 'B. Indonesia'] },
    { day: 'Selasa', subjects: ['Biologi', 'Kimia', 'Istirahat', 'Sejarah', 'Penjaskes'] },
    { day: 'Rabu', subjects: ['B. Inggris', 'Seni Budaya', 'Istirahat', 'MTK Minat', 'Prakarya'] },
    { day: 'Kamis', subjects: ['Agama', 'PPKn', 'Istirahat', 'Geografi', 'Sosiologi'] },
    { day: 'Jumat', subjects: ['Senam', 'Pramuka', 'Istirahat', 'Wali Kelas'] },
  ];

  const [announcements, setAnnouncements] = useState([
    { id: 1, title: 'Ujian Tengah Semester', date: '15 Okt 2026', content: 'Ujian Tengah Semester akan dimulai pada tanggal 20 Oktober. Harap persiapkan diri dengan baik.', expiryDate: '2026-10-30T23:59' },
    { id: 2, title: 'Iuran Kas Kelas', date: '10 Okt 2026', content: 'Mengingatkan kembali kepada seluruh siswa untuk melunasi iuran kas bulan ini kepada bendahara.', expiryDate: '2026-10-31T23:59' },
  ]);

  // Data Guru (Untuk Tab Info)
  const teachersList = [
    { subject: 'Wali Kelas & Matematika', name: 'Bpk. Haryanto, S.Pd' },
    { subject: 'Fisika', name: 'Ibu Ratna Dewi, S.Si' },
    { subject: 'Kimia', name: 'Bpk. Budi Darmawan, S.Pd' },
    { subject: 'Biologi', name: 'Ibu Khadijah, M.Si' },
    { subject: 'B. Indonesia', name: 'Ibu Ningsih, S.Pd' },
    { subject: 'B. Inggris', name: 'Mr. John Doe, S.Pd' },
  ];

  const namesList = [
    'Budi Santoso', 'Siti Aminah', 'Andi Wijaya', 'Nisa Kamila', 'Rina Melati', 'Dimas Anggara',
    'Aditya Pratama', 'Ayu Lestari', 'Bayu Saputra', 'Citra Kirana', 'Dani Ramadhan', 'Dewi Sartika', 
    'Eko Pangestu', 'Erisa Putri', 'Fajar Hidayat', 'Fitri Rahmawati', 'Gilang Dirga', 'Gita Gutawa',
    'Hadi Sucipto', 'Hana Saraswati', 'Iqbal Ramadhan', 'Intan Nuraini', 'Joko Anwar', 'Jihan Fahira', 
    'Kevin Julio', 'Kartika Putri', 'Lukman Hakim', 'Lesti Kejora', 'Muhammad Ilham', 'Maia Estianty',
    'Naufal Azhar', 'Nadia Vega', 'Okan Kornelius', 'Olla Ramlan', 'Putra Siregar', 'Putri Titian', 
    'Rizky Billar', 'Rossa Roslaina', 'Surya Saputra', 'Syifa Hadju'
  ];
  const rolesList = ['Ketua Kelas', 'Wakil Ketua', 'Sekretaris 1', 'Sekretaris 2', 'Bendahara 1', 'Bendahara 2'];
  
  const classMembers = namesList.map((name, index) => {
    const id = index + 1;
    return {
      id: id,
      name: name,
      role: index < 6 ? rolesList[index] : 'Siswa',
      img: `https://i.pravatar.cc/150?u=IPA1_2026_${id}`,
      nis: `242510${id.toString().padStart(2, '0')}`,
      ttl: `Jakarta, ${Math.floor(Math.random() * 28) + 1} ${['Jan', 'Mar', 'Mei', 'Jul', 'Agt', 'Okt'][id % 6]} 2008`,
      hobi: id % 2 === 0 ? 'Membaca, Nonton Film' : 'Futsal, Musik',
      cita: id % 3 === 0 ? 'Dokter' : id % 2 === 0 ? 'Pengusaha' : 'Programmer',
      quote: 'Teruslah melangkah walaupun rintangan menghadang.'
    };
  });

  const typingWords = ["Pelajar Berprestasi", "Generasi Inovatif", "Calon Pemimpin", "Creative Creator"];
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const checkExpiry = () => {
      const now = new Date().getTime();
      setAnnouncements(prev => prev.filter(a => !a.expiryDate || new Date(a.expiryDate).getTime() > now));
      setAssignments(prev => prev.filter(a => !a.expiryDate || new Date(a.expiryDate).getTime() > now));
    };
    checkExpiry();
    const interval = setInterval(checkExpiry, 60000); // Tiap 1 menit
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let timer = setTimeout(() => {
      const i = loopNum % typingWords.length;
      const fullText = typingWords[i];
      setTypedText(isDeleting ? fullText.substring(0, typedText.length - 1) : fullText.substring(0, typedText.length + 1));
      setTypingSpeed(isDeleting ? 50 : 100);

      if (!isDeleting && typedText === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    }, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, loopNum, typingSpeed]);

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const user = adminsDB.find(u => u.username === loginForm.username && u.password === loginForm.password);
    if (user) {
      setCurrentUser(user);
      setShowLoginModal(false);
      setLoginError('');
      setLoginForm({ username: '', password: '' });
    } else {
      setLoginError('Username atau password salah!');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    if (activeTab === 'admin') setActiveTab('home');
    setIsMobileMenuOpen(false);
  };

  const isAdmin = currentUser !== null;

  const handleAddAnnouncement = (e) => {
    e.preventDefault();
    if (!newAnnouncement.title || !newAnnouncement.content) return;
    const newId = announcements.length ? Math.max(...announcements.map(a => a.id)) + 1 : 1;
    setAnnouncements([{ id: newId, ...newAnnouncement }, ...announcements]);
    setNewAnnouncement({ title: '', date: '', content: '', expiryDate: '' });
  };
  const handleDeleteAnnouncement = (id) => setAnnouncements(announcements.filter(a => a.id !== id));

  const handleAddAssignment = (e) => {
    e.preventDefault();
    if (!newAssignment.subject || !newAssignment.title) return;
    const newId = assignments.length ? Math.max(...assignments.map(a => a.id)) + 1 : 1;
    setAssignments([{ id: newId, ...newAssignment }, ...assignments]);
    setNewAssignment({ subject: '', title: '', deadline: '', description: '', expiryDate: '' });
  };
  const handleDeleteAssignment = (id) => setAssignments(assignments.filter(a => a.id !== id));

  // Tema warna dinamis berdasarkan isDarkMode
  const theme = {
    bg: isDarkMode ? 'bg-slate-900' : 'bg-[#F8FAFC]',
    card: isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100',
    cardHover: isDarkMode ? 'hover:border-blue-500 hover:shadow-blue-900/20' : 'hover:shadow-md',
    textMain: isDarkMode ? 'text-slate-300' : 'text-gray-600',
    textTitle: isDarkMode ? 'text-white' : 'text-gray-900',
    textMuted: isDarkMode ? 'text-slate-400' : 'text-gray-500',
    nav: isDarkMode ? 'bg-slate-900/90 border-slate-800 shadow-slate-900/50' : 'bg-white/80 border-gray-100 shadow-sm',
    input: isDarkMode ? 'bg-slate-700 border-slate-600 text-white focus:ring-blue-500' : 'bg-gray-50 border-gray-200 text-gray-900 focus:ring-blue-500',
    modalCard: isDarkMode ? 'bg-slate-800' : 'bg-white',
    infoBox: isDarkMode ? 'bg-slate-700/50 border-slate-600' : 'bg-gray-50 border-gray-100',
  };

  const NavButton = ({ id, label }) => (
    <button
      onClick={() => handleNavClick(id)}
      className={`px-3 py-2 text-sm font-semibold transition-colors duration-200 border-b-2 ${
        activeTab === id
          ? 'text-blue-600 border-blue-600'
          : `${isDarkMode ? 'text-slate-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'} border-transparent`
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${theme.bg} ${theme.textMain}`}>
      
      {/* MODAL BIODATA ANGGOTA */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
          <div className={`${theme.modalCard} rounded-[2rem] shadow-2xl w-full max-w-sm md:max-w-md overflow-hidden animate-in zoom-in-95 duration-200 relative border ${isDarkMode ? 'border-slate-700' : 'border-white'}`}>
            <div className="absolute top-4 right-4 z-20">
              <button onClick={() => setSelectedMember(null)} className="bg-black/20 hover:bg-black/40 text-white backdrop-blur-md p-2 rounded-full transition">
                <X size={20} />
              </button>
            </div>
            
            <div className="h-32 relative bg-blue-600 overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-tr ${isDarkMode ? 'from-blue-900 to-blue-600' : 'from-blue-700 to-blue-400'} opacity-90`}></div>
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-black/10 rounded-full blur-xl"></div>
            </div>
            
            <div className="px-6 md:px-8 pb-8 pt-0 relative z-10">
              <div className={`w-28 h-28 mx-auto -mt-14 rounded-full border-4 ${isDarkMode ? 'border-slate-800 bg-slate-800' : 'border-white bg-white'} shadow-xl overflow-hidden relative`}>
                <img src={selectedMember.img} alt={selectedMember.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
              
              <div className="text-center mt-4 mb-6">
                <h3 className={`text-2xl font-black ${theme.textTitle}`}>{selectedMember.name}</h3>
                <span className={`inline-block font-bold px-3 py-1 rounded-full text-sm mt-2 border shadow-sm ${isDarkMode ? 'bg-blue-900/50 text-blue-300 border-blue-800' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                  {selectedMember.role}
                </span>
              </div>
              
              <div className={`space-y-3 p-5 rounded-2xl border shadow-sm ${theme.infoBox}`}>
                <div className={`grid grid-cols-3 gap-2 border-b pb-2 items-center ${isDarkMode ? 'border-slate-600' : 'border-gray-200'}`}>
                  <span className={`text-sm font-semibold ${theme.textMuted}`}>NIS</span>
                  <span className={`text-sm font-bold col-span-2 ${theme.textTitle}`}>{selectedMember.nis}</span>
                </div>
                <div className={`grid grid-cols-3 gap-2 border-b pb-2 items-center ${isDarkMode ? 'border-slate-600' : 'border-gray-200'}`}>
                  <span className={`text-sm font-semibold ${theme.textMuted}`}>TTL</span>
                  <span className={`text-sm font-bold col-span-2 ${theme.textTitle}`}>{selectedMember.ttl}</span>
                </div>
                <div className={`grid grid-cols-3 gap-2 border-b pb-2 items-center ${isDarkMode ? 'border-slate-600' : 'border-gray-200'}`}>
                  <span className={`text-sm font-semibold ${theme.textMuted}`}>Hobi</span>
                  <span className={`text-sm font-bold col-span-2 ${theme.textTitle}`}>{selectedMember.hobi}</span>
                </div>
                <div className={`grid grid-cols-3 gap-2 border-b pb-2 items-center ${isDarkMode ? 'border-slate-600' : 'border-gray-200'}`}>
                  <span className={`text-sm font-semibold ${theme.textMuted}`}>Cita-cita</span>
                  <span className={`text-sm font-bold col-span-2 ${theme.textTitle}`}>{selectedMember.cita}</span>
                </div>
                <div className="pt-2">
                  <span className={`text-xs font-semibold block mb-1 ${theme.textMuted}`}>Motto:</span>
                  <p className={`text-sm italic font-medium leading-relaxed ${theme.textTitle}`}>"{selectedMember.quote}"</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL LOGIN */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className={`${theme.modalCard} rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 border ${isDarkMode ? 'border-slate-700' : 'border-transparent'}`}>
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className={`text-2xl font-bold flex items-center ${theme.textTitle}`}>
                  <Shield className="mr-2 text-blue-600" /> Admin Login
                </h2>
                <button onClick={() => setShowLoginModal(false)} className={`p-2 rounded-full ${isDarkMode ? 'bg-slate-700 text-slate-300 hover:text-white' : 'bg-gray-100 text-gray-400 hover:text-gray-600'}`}>
                  <X size={20} />
                </button>
              </div>
              
              <p className={`text-sm mb-6 ${theme.textMuted}`}>Area khusus pengurus kelas XII IPA 1.</p>

              {loginError && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 border border-red-200 rounded-xl text-sm font-medium">
                  {loginError}
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-5">
                <div>
                  <label className={`block text-sm font-bold mb-2 ${theme.textTitle}`}>Username</label>
                  <input type="text" required value={loginForm.username} onChange={(e) => setLoginForm({...loginForm, username: e.target.value})} className={`w-full rounded-xl p-3 outline-none transition ${theme.input}`} placeholder="Masukkan username" />
                </div>
                <div>
                  <label className={`block text-sm font-bold mb-2 ${theme.textTitle}`}>Password</label>
                  <input type="password" required value={loginForm.password} onChange={(e) => setLoginForm({...loginForm, password: e.target.value})} className={`w-full rounded-xl p-3 outline-none transition ${theme.input}`} placeholder="Masukkan password" />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3.5 px-4 rounded-xl hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                  Masuk ke Sistem
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <nav className={`${theme.nav} backdrop-blur-md sticky top-0 z-50 border-b transition-colors duration-300`}>
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleNavClick('home')}>
              <span className="text-blue-500 font-black text-xl tracking-tighter">&lt;/&gt;</span>
              <span className={`text-lg font-extrabold tracking-tight ${theme.textTitle}`}>XII IPA 1</span>
            </div>

            <div className="hidden md:flex items-center space-x-2">
              <NavButton id="home" label="Beranda" />
              <NavButton id="schedule" label="Jadwal" />
              <NavButton id="announcements" label="Papan Info" />
              <NavButton id="assignments" label="Tugas" />
              <NavButton id="gallery" label="Galeri" />
              <NavButton id="info" label="Info Kelas" />
              {isAdmin && <NavButton id="admin" label="Dashboard" />}
              
              <div className={`ml-4 pl-4 border-l flex items-center space-x-3 ${isDarkMode ? 'border-slate-700' : 'border-gray-200'}`}>
                {/* Dark Mode Toggle Desktop */}
                <button 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                  title="Toggle Tema"
                >
                  {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                </button>

                {isAdmin ? (
                  <button onClick={handleLogout} className="flex items-center space-x-2 text-sm font-bold text-red-500 hover:text-red-600 bg-red-50/50 px-4 py-2 rounded-full transition">
                    <LogOut size={16} /> <span>Keluar</span>
                  </button>
                ) : (
                  <button onClick={() => setShowLoginModal(true)} className="flex items-center space-x-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-full shadow-sm hover:shadow-md transition">
                    <LogIn size={16} /> <span>Login Admin</span>
                  </button>
                )}
              </div>
            </div>

            <div className="md:hidden flex items-center space-x-3">
              <button onClick={() => setIsDarkMode(!isDarkMode)} className={`p-2 rounded-full ${isDarkMode ? 'text-yellow-400' : 'text-gray-500'}`}>
                {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
              </button>
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`p-1 ${theme.textTitle}`}>
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className={`md:hidden ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'} border-t shadow-xl absolute w-full z-40 transition-colors`}>
            <div className="flex flex-col px-4 pt-2 pb-6 space-y-1">
              {['home', 'schedule', 'announcements', 'assignments', 'gallery', 'info'].map((tab) => (
                <button key={tab} onClick={() => handleNavClick(tab)} className={`text-left px-4 py-3 font-semibold rounded-lg capitalize ${activeTab === tab ? 'text-blue-500 bg-blue-50/10' : `${theme.textMain} hover:bg-slate-500/10`}`}>
                  {tab === 'home' ? 'Beranda' : tab === 'schedule' ? 'Jadwal Pelajaran' : tab === 'announcements' ? 'Papan Info' : tab === 'assignments' ? 'Tugas & PR' : tab === 'gallery' ? 'Galeri Momen' : 'Info Kelas'}
                </button>
              ))}
              {isAdmin && <button onClick={() => handleNavClick('admin')} className="text-left px-4 py-3 font-semibold text-blue-500 hover:bg-blue-50/10 rounded-lg">Admin Dashboard</button>}
              
              <div className={`pt-4 mt-2 border-t ${isDarkMode ? 'border-slate-800' : 'border-gray-100'}`}>
                {isAdmin ? (
                   <button onClick={handleLogout} className="w-full text-left px-4 py-3 font-bold text-red-500 bg-red-500/10 rounded-xl flex items-center">
                     <LogOut size={18} className="mr-2"/> Keluar Mode Admin
                   </button>
                ) : (
                  <button onClick={() => { setIsMobileMenuOpen(false); setShowLoginModal(true); }} className="w-full text-center py-3 font-bold text-white bg-blue-600 rounded-xl shadow-md">
                    Login Pengurus
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      <main className="max-w-6xl mx-auto w-full p-4 md:p-6 lg:p-8">
        
        {/* TAB: BERANDA */}
        {activeTab === 'home' && (
          <div className="space-y-12 animate-in fade-in duration-700 slide-in-from-bottom-8">
            <div className={`${theme.card} rounded-[2rem] p-8 md:p-16 shadow-sm text-center relative overflow-hidden border transition-colors duration-300`}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-blue-500/20 blur-[80px] rounded-full pointer-events-none"></div>
              
              <div className="relative z-10 max-w-3xl mx-auto">
                <span className={`inline-block py-1.5 px-4 rounded-full font-bold text-sm mb-6 border ${isDarkMode ? 'bg-blue-900/30 text-blue-400 border-blue-800' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                  Selamat Datang di Portal Resmi
                </span>
                <h1 className={`text-4xl md:text-6xl font-black leading-tight mb-4 ${theme.textTitle}`}>
                  Kami Adalah <br className="hidden md:block"/>
                  <span className="text-blue-500 h-[1.2em] inline-block min-w-[200px] drop-shadow-sm">
                    {typedText}<span className="animate-pulse text-gray-400">|</span>
                  </span>
                </h1>
                <p className={`md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed ${theme.textMuted}`}>
                  Wadah kreativitas, inovasi, dan persaudaraan para siswa-siswi XII IPA 1. 
                  Solid dalam kebersamaan, unggul dalam prestasi.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button onClick={() => handleNavClick('schedule')} className="w-full sm:w-auto bg-blue-600 text-white font-bold py-3.5 px-8 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center">
                    Jelajahi Kelas <ChevronRight size={18} className="ml-1" />
                  </button>
                  <button onClick={() => handleNavClick('info')} className={`w-full sm:w-auto font-bold py-3.5 px-8 rounded-xl border-2 transition-all ${isDarkMode ? 'bg-transparent text-slate-300 border-slate-700 hover:bg-slate-800' : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'}`}>
                    Info Kelas
                  </button>
                </div>
              </div>

              <div className={`mt-12 rounded-2xl overflow-hidden shadow-2xl mx-auto max-w-4xl border-4 ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-white bg-gray-100'} aspect-[21/9]`}>
                 <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200&h=500" alt="Suasana Kelas" className="w-full h-full object-cover opacity-90" />
              </div>
            </div>

            {/* TENTANG KELAS KITA */}
            <div className={`${theme.card} rounded-[2rem] p-8 md:p-12 border shadow-sm transition-colors duration-300 relative overflow-hidden`}>
              <div className="absolute -right-10 -bottom-10 text-blue-500/5 pointer-events-none">
                <Users size={250} />
              </div>
              <div className="relative z-10 max-w-4xl mx-auto space-y-6 text-center">
                <div>
                  <span className={`inline-block py-1.5 px-4 rounded-full font-bold text-xs tracking-wider uppercase border mb-4 ${isDarkMode ? 'bg-blue-900/30 text-blue-400 border-blue-800' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                    Kisah Kami
                  </span>
                  <h2 className={`text-3xl md:text-4xl font-black ${theme.textTitle}`}>Tentang Kelas Kita</h2>
                </div>
                <div className="space-y-4 text-left md:text-center">
                  <p className={`${theme.textMain} leading-relaxed text-lg`}>
                    Kelas XII IPA 1 bukan sekadar kumpulan siswa yang kebetulan berada di ruangan yang sama. Kami adalah keluarga besar yang saling mendukung, berbagi tawa, dan berjuang bersama menghadapi ujian serta tantangan masa depan.
                  </p>
                  <p className={`${theme.textMain} leading-relaxed`}>
                    Dikenal dengan solidaritasnya, kelas kami selalu aktif berpartisipasi dalam berbagai acara sekolah. Bersama <span className="font-semibold text-blue-500">Bapak Haryanto</span> sebagai wali kelas, kami siap mengukir kenangan indah di tahun terakhir masa putih abu-abu ini!
                  </p>
                </div>
              </div>
            </div>

            {/* ANGGOTA KELAS */}
            <div className={`py-8 rounded-[2rem] px-4 md:px-8 border ${theme.card} shadow-sm transition-colors duration-300`}>
              <div className="text-center mb-10 pt-4">
                <h2 className={`text-3xl font-black mb-3 ${theme.textTitle}`}>Anggota Kelas</h2>
                <p className={`${theme.textMuted} max-w-xl mx-auto`}>Kenali lebih dekat teman-teman hebat dari kelas XII IPA 1.</p>
              </div>

              <div className="flex overflow-x-auto space-x-6 pb-8 snap-x snap-mandatory hide-scrollbar">
                {classMembers.map((member, idx) => (
                  <div key={idx} onClick={() => setSelectedMember(member)} className={`snap-center cursor-pointer shrink-0 w-64 rounded-[2rem] p-6 border text-center flex flex-col items-center transition-all duration-300 group ${theme.infoBox} ${isDarkMode ? 'hover:border-blue-500 hover:bg-slate-700' : 'hover:-translate-y-2 hover:shadow-xl hover:border-blue-300'}`}>
                    <div className={`w-24 h-24 rounded-full overflow-hidden mb-4 border-4 shadow-md group-hover:scale-105 transition-transform duration-300 ${isDarkMode ? 'border-slate-800' : 'border-white'}`}>
                      <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                    </div>
                    <h4 className={`font-bold text-lg ${theme.textTitle}`}>{member.name}</h4>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full mt-2 transition-colors ${isDarkMode ? 'bg-blue-900/40 text-blue-400 group-hover:bg-blue-600 group-hover:text-white' : 'text-blue-600 bg-blue-100 group-hover:bg-blue-600 group-hover:text-white'}`}>{member.role}</span>
                  </div>
                ))}
              </div>
              <style dangerouslySetInnerHTML={{__html: `.hide-scrollbar::-webkit-scrollbar { display: none; } .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`}} />
            </div>
          </div>
        )}

        {/* TAB: INFO KELAS (BARU) */}
        {activeTab === 'info' && (
          <div className="space-y-8 animate-in fade-in duration-500 py-8">
            <div className="text-center mb-10">
              <h1 className={`text-3xl font-black mb-3 ${theme.textTitle}`}>Informasi Kelas</h1>
              <div className="w-16 h-1.5 bg-blue-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Visi Misi */}
              <div className={`${theme.card} p-8 rounded-[2rem] border shadow-sm`}>
                <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mb-6">
                  <Info size={24} />
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${theme.textTitle}`}>Visi & Misi</h3>
                <div className="space-y-4">
                  <div>
                    <strong className={`block mb-1 ${theme.textTitle}`}>Visi:</strong>
                    <p className={`${theme.textMain} leading-relaxed`}>Menjadi kelas yang unggul dalam bidang akademik dan non-akademik, berakhlak mulia, serta melek teknologi cerdas.</p>
                  </div>
                  <div>
                    <strong className={`block mb-1 ${theme.textTitle}`}>Misi:</strong>
                    <ul className={`space-y-2 ${theme.textMain}`}>
                      <li className="flex items-start"><CheckCircle2 size={18} className="text-green-500 mr-2 shrink-0 mt-0.5"/> Menciptakan lingkungan belajar kondusif.</li>
                      <li className="flex items-start"><CheckCircle2 size={18} className="text-green-500 mr-2 shrink-0 mt-0.5"/> Menjunjung tinggi solidaritas kekeluargaan.</li>
                      <li className="flex items-start"><CheckCircle2 size={18} className="text-green-500 mr-2 shrink-0 mt-0.5"/> Disiplin waktu dan kebersihan kelas.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Aturan Kelas */}
              <div className={`${theme.card} p-8 rounded-[2rem] border shadow-sm`}>
                <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-2xl flex items-center justify-center mb-6">
                  <Shield size={24} />
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${theme.textTitle}`}>Aturan Kelas</h3>
                <ul className={`space-y-3 ${theme.textMain} list-disc pl-5 marker:text-orange-500`}>
                  <li>Dilarang makan makanan berat saat pelajaran berlangsung.</li>
                  <li>Uang kas wajib dibayar tepat waktu (Rp 5.000/minggu).</li>
                  <li>Petugas piket wajib datang 15 menit lebih awal.</li>
                  <li>Dilarang membuang sampah di kolong meja!</li>
                  <li>Saling menghormati antar teman dan guru.</li>
                </ul>
              </div>
            </div>

            {/* Daftar Guru */}
            <div className={`${theme.card} p-8 rounded-[2rem] border shadow-sm mt-8`}>
              <h3 className={`text-2xl font-bold mb-6 text-center ${theme.textTitle}`}>Daftar Guru Pengajar</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {teachersList.map((teacher, idx) => (
                  <div key={idx} className={`p-4 rounded-xl border ${theme.infoBox} flex items-center space-x-4`}>
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center font-bold">
                      {teacher.name.charAt(0)}
                    </div>
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-wider text-blue-500`}>{teacher.subject}</p>
                      <p className={`font-semibold ${theme.textTitle}`}>{teacher.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB: JADWAL PELAJARAN */}
        {activeTab === 'schedule' && (
          <div className="animate-in fade-in duration-500 py-8">
            <h1 className={`text-3xl font-black mb-2 ${theme.textTitle}`}>Jadwal Pelajaran</h1>
            <p className={`${theme.textMuted} mb-8`}>Semester Ganjil 2026/2027</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {scheduleData.map((dayData, index) => (
                <div key={index} className={`${theme.card} rounded-[2rem] p-6 border shadow-sm ${theme.cardHover} transition-all`}>
                  <h3 className={`text-xl font-bold text-blue-500 mb-4 border-b-2 pb-2 ${isDarkMode ? 'border-slate-700' : 'border-gray-50'}`}>{dayData.day}</h3>
                  <ul className="space-y-3">
                    {dayData.subjects.map((subject, idx) => (
                      <li key={idx} className={`flex items-center ${subject === 'Istirahat' ? `text-sm py-1 font-medium rounded-lg px-2 ${isDarkMode ? 'bg-slate-700 text-slate-400' : 'bg-gray-50 text-gray-400'}` : `font-semibold ${theme.textMain}`}`}>
                        {subject !== 'Istirahat' && <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-3"></div>}
                        {subject}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: PENGUMUMAN */}
        {activeTab === 'announcements' && (
          <div className="animate-in fade-in duration-500 py-8">
            <h1 className={`text-3xl font-black mb-8 ${theme.textTitle}`}>Papan Informasi</h1>
            
            <div className="space-y-4 max-w-3xl">
              {announcements.map((announcement) => (
                <div key={announcement.id} className={`${theme.card} p-6 rounded-[2rem] border shadow-sm flex flex-col md:flex-row gap-4 relative overflow-hidden group`}>
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-500"></div>
                  <div className="md:w-32 shrink-0">
                    <span className={`inline-block text-xs font-bold px-3 py-1.5 rounded-lg border ${isDarkMode ? 'bg-blue-900/30 text-blue-400 border-blue-800' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                      {announcement.date}
                    </span>
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h2 className={`text-xl font-bold ${theme.textTitle}`}>{announcement.title}</h2>
                      {isAdmin && (
                        <button onClick={() => handleDeleteAnnouncement(announcement.id)} className="text-red-400 hover:text-red-600 bg-red-500/10 p-2 rounded-xl transition">
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                    <p className={`${theme.textMain} leading-relaxed`}>{announcement.content}</p>
                  </div>
                </div>
              ))}
              {announcements.length === 0 && (
                <div className={`text-center py-16 rounded-[2rem] border-2 border-dashed ${isDarkMode ? 'border-slate-700 bg-slate-800/50' : 'border-gray-200 bg-white'}`}>
                  <Bell className={`mx-auto h-12 w-12 mb-4 ${isDarkMode ? 'text-slate-600' : 'text-gray-300'}`} />
                  <p className={`font-medium ${theme.textMuted}`}>Belum ada info terbaru.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: TUGAS / PR */}
        {activeTab === 'assignments' && (
          <div className="animate-in fade-in duration-500 py-8">
            <h1 className={`text-3xl font-black mb-2 ${theme.textTitle}`}>Daftar Tugas & PR</h1>
            <p className={`${theme.textMuted} mb-8`}>Kerjakan sebelum tenggat waktu ya!</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {assignments.map((assignment) => (
                <div key={assignment.id} className={`${theme.card} p-6 rounded-[2rem] border shadow-sm relative overflow-hidden group`}>
                  <div className="absolute top-0 left-0 w-full h-1 bg-orange-500 group-hover:h-2 transition-all"></div>
                  <div className="flex justify-between items-start mb-4 mt-2">
                    <div>
                      <span className="text-xs font-black text-orange-500 uppercase tracking-widest">{assignment.subject}</span>
                      <h2 className={`text-xl font-bold mt-1 ${theme.textTitle}`}>{assignment.title}</h2>
                    </div>
                    {isAdmin && (
                      <button onClick={() => handleDeleteAssignment(assignment.id)} className="text-red-400 hover:text-red-600 bg-red-500/10 p-2 rounded-xl transition">
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  <p className={`${theme.textMain} mb-6 text-sm leading-relaxed`}>{assignment.description}</p>
                  <div className={`flex items-center text-sm font-bold w-fit px-4 py-2 rounded-xl ${isDarkMode ? 'text-red-400 bg-red-500/10' : 'text-red-500 bg-red-50'}`}>
                    <Calendar size={16} className="mr-2" /> Tenggat: {assignment.deadline}
                  </div>
                </div>
              ))}
              {assignments.length === 0 && (
                <div className={`col-span-full text-center py-16 rounded-[2rem] border-2 border-dashed ${isDarkMode ? 'border-slate-700 bg-slate-800/50' : 'border-gray-200 bg-white'}`}>
                  <FileText className={`mx-auto h-12 w-12 mb-4 ${isDarkMode ? 'text-slate-600' : 'text-gray-300'}`} />
                  <p className={`font-medium ${theme.textMuted}`}>Hore! Tidak ada tugas.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: GALERI */}
        {activeTab === 'gallery' && (
          <div className="animate-in fade-in duration-500 py-8">
            <h1 className={`text-3xl font-black mb-8 ${theme.textTitle}`}>Galeri Momen</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((item, index) => (
                <div key={index} className={`group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition aspect-square ${isDarkMode ? 'bg-slate-800' : 'bg-gray-200'}`}>
                  <img src={`https://images.unsplash.com/photo-${1523050854058 + index}?auto=format&fit=crop&q=80&w=600`} alt={`Galeri`} className="w-full h-full object-cover group-hover:scale-110 transition duration-500 opacity-90" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-4">
                    <span className="text-white font-bold text-sm">Kenangan {index+1}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: ADMIN PANEL */}
        {activeTab === 'admin' && isAdmin && (
          <div className="animate-in fade-in duration-500 py-8">
            <div className="bg-blue-600 rounded-[2rem] p-8 md:p-10 text-white shadow-xl mb-8 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
               <div className="absolute right-0 top-0 opacity-10">
                 <Shield size={200} className="-mr-10 -mt-10" />
               </div>
              <div className="relative z-10 text-center md:text-left mb-4 md:mb-0">
                <span className="bg-blue-500 text-blue-100 font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wider">Mode Admin</span>
                <h1 className="text-3xl font-black mt-3">Halo, {currentUser.name}!</h1>
                <p className="text-blue-100 mt-2 font-medium">Gunakan panel ini untuk mengelola konten kelas.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className={`${theme.card} p-8 rounded-[2rem] border shadow-sm`}>
                <h2 className={`text-xl font-bold mb-6 flex items-center ${theme.textTitle}`}>
                  <Bell className="mr-3 text-blue-500" size={24} /> Buat Pengumuman
                </h2>
                <form onSubmit={handleAddAnnouncement} className="space-y-5">
                  <div>
                    <label className={`block text-sm font-bold mb-2 ${theme.textTitle}`}>Judul</label>
                    <input type="text" required value={newAnnouncement.title} onChange={(e) => setNewAnnouncement({...newAnnouncement, title: e.target.value})} className={`w-full rounded-xl p-3 outline-none ${theme.input}`} placeholder="Info Ujian" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-sm font-bold mb-2 ${theme.textTitle}`}>Tanggal Tayang</label>
                      <input type="text" required value={newAnnouncement.date} onChange={(e) => setNewAnnouncement({...newAnnouncement, date: e.target.value})} className={`w-full rounded-xl p-3 outline-none ${theme.input}`} placeholder="15 Okt 2026" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2 text-red-500">Batas Tayang (Auto Hapus)</label>
                      <input type="datetime-local" required value={newAnnouncement.expiryDate} onChange={(e) => setNewAnnouncement({...newAnnouncement, expiryDate: e.target.value})} className={`w-full rounded-xl p-3 outline-none border-red-500/50 focus:ring-red-500 ${isDarkMode ? 'bg-slate-700 text-white' : 'bg-gray-50'}`} />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-sm font-bold mb-2 ${theme.textTitle}`}>Isi Pengumuman</label>
                    <textarea required value={newAnnouncement.content} onChange={(e) => setNewAnnouncement({...newAnnouncement, content: e.target.value})} className={`w-full rounded-xl p-3 outline-none h-32 resize-none ${theme.input}`} placeholder="Detail info..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 shadow-md transition">
                    Posting Pengumuman
                  </button>
                </form>
              </div>

              <div className={`${theme.card} p-8 rounded-[2rem] border shadow-sm`}>
                <h2 className={`text-xl font-bold mb-6 flex items-center ${theme.textTitle}`}>
                  <FileText className="mr-3 text-orange-500" size={24} /> Tambah Tugas/PR
                </h2>
                <form onSubmit={handleAddAssignment} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-sm font-bold mb-2 ${theme.textTitle}`}>Mapel</label>
                      <input type="text" required value={newAssignment.subject} onChange={(e) => setNewAssignment({...newAssignment, subject: e.target.value})} className={`w-full rounded-xl p-3 outline-none ${theme.input}`} placeholder="Matematika" />
                    </div>
                    <div>
                      <label className={`block text-sm font-bold mb-2 ${theme.textTitle}`}>Tenggat</label>
                      <input type="text" required value={newAssignment.deadline} onChange={(e) => setNewAssignment({...newAssignment, deadline: e.target.value})} className={`w-full rounded-xl p-3 outline-none ${theme.input}`} placeholder="Besok Pagi" />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-sm font-bold mb-2 ${theme.textTitle}`}>Judul Tugas</label>
                    <input type="text" required value={newAssignment.title} onChange={(e) => setNewAssignment({...newAssignment, title: e.target.value})} className={`w-full rounded-xl p-3 outline-none ${theme.input}`} placeholder="LKS Hal 45" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-red-500">Batas Tayang (Auto Hapus)</label>
                    <input type="datetime-local" required value={newAssignment.expiryDate} onChange={(e) => setNewAssignment({...newAssignment, expiryDate: e.target.value})} className={`w-full rounded-xl p-3 outline-none border-red-500/50 focus:ring-red-500 ${isDarkMode ? 'bg-slate-700 text-white' : 'bg-gray-50'}`} />
                  </div>
                  <div>
                    <label className={`block text-sm font-bold mb-2 ${theme.textTitle}`}>Instruksi</label>
                    <textarea required value={newAssignment.description} onChange={(e) => setNewAssignment({...newAssignment, description: e.target.value})} className={`w-full rounded-xl p-3 outline-none h-20 resize-none ${theme.input}`} placeholder="Cara pengerjaan..."></textarea>
                  </div>
                  <button type="submit" className={`w-full font-bold py-3.5 rounded-xl shadow-md transition ${isDarkMode ? 'bg-orange-600 text-white hover:bg-orange-500' : 'bg-gray-900 text-white hover:bg-black'}`}>
                    Posting Tugas
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <div className={`py-12 text-center pb-20 border-t ${isDarkMode ? 'border-slate-800' : 'border-gray-200 mt-10'}`}>
        <h3 className={`text-2xl font-bold mb-6 ${theme.textTitle}`}>Hubungi Kami</h3>
        <div className="flex justify-center space-x-4">
          <button className={`w-12 h-12 rounded-full flex items-center justify-center transition-all border ${isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-400 hover:text-blue-400 hover:bg-slate-700' : 'bg-white border-gray-200 text-gray-600 hover:text-blue-600 hover:shadow-lg'}`}><Instagram size={20}/></button>
          <button className={`w-12 h-12 rounded-full flex items-center justify-center transition-all border ${isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-400 hover:text-blue-400 hover:bg-slate-700' : 'bg-white border-gray-200 text-gray-600 hover:text-blue-600 hover:shadow-lg'}`}><Mail size={20}/></button>
        </div>
        <p className={`text-sm mt-8 ${theme.textMuted}`}>© 2026 XII IPA 1. Dibuat dengan 💙.</p>
      </div>

    </div>
  );
};

export default ClassWebsite;