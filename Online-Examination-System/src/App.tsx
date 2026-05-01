import React, { useState } from 'react';
import { 
  GraduationCap, 
  User, 
  Lock, 
  ChevronDown, 
  ShieldCheck, 
  UserRound, 
  Briefcase,
  LayoutDashboard,
  PlusCircle,
  FileText,
  BarChart3,
  LogOut,
  Users,
  BookOpen,
  TrendingUp,
  ClipboardCheck,
  Eye,
  Mail,
  Phone,
  ArrowLeft,
  CheckCircle2,
  Building2,
  Hash,
  Shapes,
  Library
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';

type View = 'login' | 'register' | 'admin' | 'teacher' | 'student';
type TeacherSubView = 'dashboard' | 'create' | 'manage' | 'results';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const resultData = [
  { name: 'Kannada', score: 85, color: '#3b82f6' },
  { name: 'English', score: 60, color: '#10b981' },
  { name: 'Science', score: 27, color: '#f59e0b' },
  { name: 'Physics', score: 99, color: '#ef4444' },
];

export default function App() {
  const [view, setView] = useState<View>('login');
  const [teacherSubView, setTeacherSubView] = useState<TeacherSubView>('dashboard');
  const [isRegistered, setIsRegistered] = useState(false);
  
  // Login State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [role, setRole] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [loginErrors, setLoginErrors] = useState<Record<string, string>>({});

  // Registration State
  const [regData, setRegData] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: '',
    academic: {
      grade: '',
      section: '',
      rollNo: '',
      department: '',
      specialization: ''
    },
    agreed: false
  });

  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);

  const [regErrors, setRegErrors] = useState<Record<string, string>>({});

  const validateRegistration = () => {
    const errors: Record<string, string> = {};
    
    if (!regData.username.trim()) errors.username = 'Username is required';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!emailRegex.test(regData.email)) {
      errors.email = 'Invalid email format';
    }
    
    const phoneRegex = /^\d{10}$/;
    if (!regData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(regData.phone)) {
      errors.phone = 'Phone must be 10 digits';
    }
    
    // Password Strength: uppercase, lowercase, number, special character, min 8
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!regData.password) {
      errors.password = 'Password is required';
    } else if (!passwordRegex.test(regData.password)) {
      errors.password = 'Must have uppercase, lowercase, number, special char & min 8 chars';
    }
    
    if (regData.password !== regData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    if (!regData.role) {
      errors.role = 'Please select a role';
    } else {
      if (regData.role === 'student') {
        if (!regData.academic.grade.trim()) errors.grade = 'Grade is required';
        if (!regData.academic.section.trim()) errors.section = 'Section is required';
        if (!regData.academic.rollNo.trim()) errors.rollNo = 'Roll number is required';
      } else if (regData.role === 'teacher') {
        if (!regData.academic.department.trim()) errors.department = 'Department is required';
        if (!regData.academic.specialization.trim()) errors.specialization = 'Specialization is required';
      }
    }
    
    if (!regData.agreed) {
      errors.agreed = 'You must accept the terms';
    }
    
    setRegErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const roles = [
    { id: 'admin', label: 'Admin', icon: ShieldCheck },
    { id: 'teacher', label: 'Teacher', icon: Briefcase },
    { id: 'student', label: 'Student', icon: UserRound },
  ];

  const resetRegistrationForm = () => {
    setIsRegistered(false);
    setRegErrors({});
    setRegData({
      username: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      role: '',
      academic: {
        grade: '',
        section: '',
        rollNo: '',
        department: '',
        specialization: ''
      },
      agreed: false
    });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!username.trim()) errors.username = 'Username is required';
    if (!password) errors.password = 'Password is required';
    if (!role) errors.role = 'Please select a role';
    
    setLoginErrors(errors);
    
    if (Object.keys(errors).length === 0) {
      setView(role as View);
    }
  };

  const handleLogout = () => {
    setView('login');
    setRole('');
    setUsername('');
    setPassword('');
    setLoginErrors({});
    // Reset registration state
    resetRegistrationForm();
  };

  const Sidebar = ({ currentView, menuItems, activeColor, activeIndex, onSelect }: { currentView: View, menuItems: any[], activeColor: string, activeIndex: number, onSelect?: (idx: number) => void }) => (
    <div className="w-64 bg-[#f7fafc] border-r border-slate-200 flex flex-col h-full">
      <div className="flex-1 py-4">
        {menuItems.map((item, idx) => (
          <button
            key={idx}
            onClick={() => onSelect?.(idx)}
            className={`w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${
              idx === activeIndex 
                ? `${activeColor} text-white` 
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <item.icon className={`w-5 h-5 ${idx === activeIndex ? 'text-white' : 'text-[#3182ce]'}`} />
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-auto">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-6 py-4 text-sm font-medium text-slate-600 hover:bg-slate-100 border-t border-slate-200"
        >
          <LogOut className="w-5 h-5 text-slate-400" />
          Logout
        </button>
      </div>
    </div>
  );

  const DashboardHeader = ({ title, userRole }: { title: string, userRole: string }) => (
    <header className="bg-[#3b5998] py-3 px-6 flex items-center justify-between shadow-sm z-20">
      <div className="flex items-center gap-3">
        <GraduationCap className="w-7 h-7 text-white" />
        <h1 className="text-xl font-semibold text-white tracking-tight">
          Online Examination System
        </h1>
      </div>
      <button 
        onClick={handleLogout}
        className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors"
      >
        <User className="w-4 h-4" />
        Logout
      </button>
    </header>
  );

  const DashboardCard = ({ icon: Icon, label, color, bgColor, onClick }: { icon: any, label: string, color: string, bgColor?: string, onClick?: () => void }) => (
    <motion.div 
      whileHover={{ y: -5 }}
      onClick={onClick}
      className={`bg-white border border-slate-100 rounded-lg shadow-sm p-6 flex flex-col items-center justify-center gap-4 cursor-pointer hover:shadow-md transition-all ${bgColor || ''}`}
    >
      <div className={`p-4 rounded-lg ${bgColor ? 'bg-white/20' : 'bg-slate-50'}`}>
        <Icon className={`w-8 h-8 ${color}`} />
      </div>
      <span className={`font-semibold text-center ${bgColor ? 'text-white' : 'text-slate-700'}`}>{label}</span>
    </motion.div>
  );

  if (view === 'register') {
    return (
      <div className="min-h-screen flex flex-col bg-[#f0f4f8]">
        <header className="bg-[#3b5998] py-4 px-6 flex items-center justify-center shadow-md">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-white" />
            <h1 className="text-2xl font-semibold text-white tracking-tight">
              Online Examination System
            </h1>
          </div>
        </header>
        <main className="flex-1 flex items-center justify-center p-6 sm:p-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden"
          >
            <div className="bg-[#3b5998] p-6 text-center text-white">
              <h2 className="text-3xl font-bold">{isRegistered ? 'Registration Successful!' : 'Create Account'}</h2>
              <p className="text-white/80 mt-1">{isRegistered ? 'Your account has been created successfully' : 'Join the future of examinations'}</p>
            </div>
            
            <AnimatePresence mode="wait">
              {isRegistered ? (
                <motion.div 
                  key="success-view"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-12 text-center space-y-6"
                >
                  <div className="flex justify-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-slate-800">Success!</h3>
                    <p className="text-slate-600">
                      You can now login with your credentials to access the dashboard.
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      resetRegistrationForm();
                      setView('login');
                    }}
                    className="w-full py-4 bg-[#3b5998] text-white font-bold rounded-xl shadow-xl hover:bg-[#2c5282] transition-all"
                  >
                    Go to Login
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form 
                  key="reg-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-8 space-y-6"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (validateRegistration()) {
                      setIsRegistered(true);
                    }
                  }}
                >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Personal Info Section */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 border-b border-slate-100 pb-2 flex items-center gap-2">
                    <UserRound className="w-3 h-3" /> Personal Information
                  </h3>
                  
                  <div className="relative group">
                    <CheckCircle2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#4a90e2]" />
                    <input
                      required
                      type="text"
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#3b5998] outline-none transition-all"
                      placeholder="Username"
                      value={regData.username}
                      onChange={(e) => setRegData({...regData, username: e.target.value})}
                    />
                  </div>
                  {regErrors.username && <p className="text-xs text-red-500 mt-1 ml-1">{regErrors.username}</p>}

                  <div className="relative group">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#4a90e2]" />
                    <input
                      required
                      type="email"
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#3b5998] outline-none transition-all"
                      placeholder="Email Address"
                      value={regData.email}
                      onChange={(e) => setRegData({...regData, email: e.target.value})}
                    />
                  </div>
                  {regErrors.email && <p className="text-xs text-red-500 mt-1 ml-1">{regErrors.email}</p>}

                  <div className="relative group">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#4a90e2]" />
                    <input
                      required
                      type="tel"
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#3b5998] outline-none transition-all"
                      placeholder="Phone Number"
                      value={regData.phone}
                      onChange={(e) => setRegData({...regData, phone: e.target.value})}
                    />
                  </div>
                  {regErrors.phone && <p className="text-xs text-red-500 mt-1 ml-1">{regErrors.phone}</p>}
                </div>

                {/* Security Section */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 border-b border-slate-100 pb-2 flex items-center gap-2">
                    <Lock className="w-3 h-3" /> Security
                  </h3>

                  <div className="relative group">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#4a90e2]" />
                    <input
                      required
                      type={showRegPassword ? 'text' : 'password'}
                      className="block w-full pl-10 pr-10 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#3b5998] outline-none transition-all"
                      placeholder="Create Password"
                      value={regData.password}
                      onChange={(e) => setRegData({...regData, password: e.target.value})}
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword(!showRegPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#3b5998] transition-colors"
                    >
                      <Eye className="h-5 w-5" />
                    </button>
                  </div>
                  {regErrors.password && <p className="text-xs text-red-500 mt-1 ml-1 max-w-[250px] leading-tight">{regErrors.password}</p>}

                  <div className="relative group">
                    <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#4a90e2]" />
                    <input
                      required
                      type={showRegConfirmPassword ? 'text' : 'password'}
                      className="block w-full pl-10 pr-10 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#3b5998] outline-none transition-all"
                      placeholder="Confirm Password"
                      value={regData.confirmPassword}
                      onChange={(e) => setRegData({...regData, confirmPassword: e.target.value})}
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegConfirmPassword(!showRegConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#3b5998] transition-colors"
                    >
                      <Eye className="h-5 w-5" />
                    </button>
                  </div>
                  {regErrors.confirmPassword && <p className="text-xs text-red-500 mt-1 ml-1">{regErrors.confirmPassword}</p>}

                  <div className="relative group">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#4a90e2]" />
                    <select
                      required
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#3b5998] outline-none transition-all bg-white appearance-none"
                      value={regData.role}
                      onChange={(e) => setRegData({...regData, role: e.target.value})}
                    >
                      <option value="" disabled>Select Role</option>
                      <option value="student">Student</option>
                      <option value="teacher">Teacher</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                  </div>
                  {regErrors.role && <p className="text-xs text-red-500 mt-1 ml-1">{regErrors.role}</p>}
                </div>
              </div>

              {/* Dynamic Academic Details */}
              <AnimatePresence mode="wait">
                {regData.role === 'student' && (
                  <motion.div 
                    key="student-fields"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-200 border-dashed"
                  >
                    <div className="col-span-full">
                       <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                        <Shapes className="w-3 h-3" /> Academic Details (Student)
                      </h3>
                    </div>
                    <div className="relative">
                      <Shapes className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <input
                        required
                        type="text"
                        placeholder="Grade/Class"
                        className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#3b5998] outline-none bg-white"
                        value={regData.academic.grade}
                        onChange={(e) => setRegData({...regData, academic: {...regData.academic, grade: e.target.value}})}
                      />
                      {regErrors.grade && <p className="text-[10px] text-red-500 mt-1">{regErrors.grade}</p>}
                    </div>
                    <div className="relative">
                      <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <input
                        required
                        type="text"
                        placeholder="Section"
                        className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#3b5998] outline-none bg-white"
                        value={regData.academic.section}
                        onChange={(e) => setRegData({...regData, academic: {...regData.academic, section: e.target.value}})}
                      />
                      {regErrors.section && <p className="text-[10px] text-red-500 mt-1">{regErrors.section}</p>}
                    </div>
                    <div className="relative">
                      <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <input
                        required
                        type="text"
                        placeholder="Roll Number"
                        className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#3b5998] outline-none bg-white"
                        value={regData.academic.rollNo}
                        onChange={(e) => setRegData({...regData, academic: {...regData.academic, rollNo: e.target.value}})}
                      />
                      {regErrors.rollNo && <p className="text-[10px] text-red-500 mt-1">{regErrors.rollNo}</p>}
                    </div>
                  </motion.div>
                )}

                {regData.role === 'teacher' && (
                  <motion.div 
                    key="teacher-fields"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-200 border-dashed"
                  >
                    <div className="col-span-full">
                       <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                        <Library className="w-3 h-3" /> Professional Details (Teacher)
                      </h3>
                    </div>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <input
                        required
                        type="text"
                        placeholder="Department"
                        className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#3b5998] outline-none bg-white"
                        value={regData.academic.department}
                        onChange={(e) => setRegData({...regData, academic: {...regData.academic, department: e.target.value}})}
                      />
                      {regErrors.department && <p className="text-[10px] text-red-500 mt-1">{regErrors.department}</p>}
                    </div>
                    <div className="relative">
                      <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <input
                        required
                        type="text"
                        placeholder="Specialization"
                        className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#3b5998] outline-none bg-white"
                        value={regData.academic.specialization}
                        onChange={(e) => setRegData({...regData, academic: {...regData.academic, specialization: e.target.value}})}
                      />
                      {regErrors.specialization && <p className="text-[10px] text-red-500 mt-1">{regErrors.specialization}</p>}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <input
                  required
                  type="checkbox"
                  id="terms"
                  className="mt-1 w-4 h-4 text-[#3b5998] border-slate-300 rounded focus:ring-[#3b5998]"
                  checked={regData.agreed}
                  onChange={(e) => setRegData({...regData, agreed: e.target.checked})}
                />
                <label htmlFor="terms" className="text-sm text-slate-600 leading-snug">
                  I agree to the <span className="text-[#3b5998] font-bold cursor-pointer hover:underline">Terms of Service</span> and <span className="text-[#3b5998] font-bold cursor-pointer hover:underline">Privacy Policy</span>.
                </label>
                {regErrors.agreed && <p className="text-[10px] text-red-500 mt-1 block w-full">{regErrors.agreed}</p>}
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 bg-[#3b5998] text-white font-bold rounded-xl shadow-xl hover:bg-[#2c5282] transition-all flex items-center justify-center gap-2"
                >
                  Register Now
                </motion.button>
                
                <button
                  type="button"
                  onClick={() => {
                    resetRegistrationForm();
                    setView('login');
                  }}
                  className="text-slate-500 font-medium hover:text-[#3b5998] transition-colors flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Login
                </button>
              </div>
            </motion.form>
          )}
          </AnimatePresence>
        </motion.div>
        </main>
      </div>
    );
  }

  if (view === 'login') {
    return (
      <div className="min-h-screen flex flex-col bg-[#f0f4f8]">
        <header className="bg-[#3b5998] py-4 px-6 flex items-center justify-center shadow-md">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-white" />
            <h1 className="text-2xl font-semibold text-white tracking-tight">
              Online Examination System
            </h1>
          </div>
        </header>
        <main className="flex-1 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-white rounded-xl shadow-xl border border-slate-100 p-8"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-[#2c5282]">Login</h2>
            </div>
            <form className="space-y-5" onSubmit={handleLogin}>
              <div className="relative group border border-slate-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#3b5998]">
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <User className="h-5 w-5 text-[#3b5998]" />
                </div>
                <input
                  required
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (loginErrors.username) setLoginErrors(prev => ({...prev, username: ''}));
                  }}
                  className={`block w-full pl-10 pr-3 py-3 outline-none text-slate-700 placeholder:text-slate-400 transition-all ${loginErrors.username ? 'bg-red-50' : ''}`}
                  placeholder="Enter your username"
                />
              </div>
              {loginErrors.username && <p className="text-xs text-red-500 mt-1 ml-1">{loginErrors.username}</p>}
              <div className="relative group border border-slate-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#3b5998]">
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <Lock className="h-5 w-5 text-[#3b5998]" />
                </div>
                <input
                  required
                  type={showLoginPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (loginErrors.password) setLoginErrors(prev => ({...prev, password: ''}));
                  }}
                  className={`block w-full pl-10 pr-10 py-3 outline-none text-slate-700 placeholder:text-slate-400 transition-all ${loginErrors.password ? 'bg-red-50' : ''}`}
                  placeholder="Password"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#3b5998] transition-colors"
                >
                  <Eye className="h-5 w-5" />
                </button>
              </div>
              {loginErrors.password && <p className="text-xs text-red-500 mt-1 ml-1">{loginErrors.password}</p>}
              <div className="relative">
                 <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`w-full flex items-center justify-between pl-3 pr-4 py-3 border rounded-lg bg-white text-slate-700 hover:bg-slate-50 transition-colors ${loginErrors.role ? 'border-red-500 bg-red-50' : 'border-slate-300'}`}
                >
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-[#3b5998]" />
                    <span className={role ? 'text-slate-700 font-medium' : 'text-slate-400'}>
                      {roles.find(r => r.id === role)?.label || 'Select Role'}
                    </span>
                  </div>
                  <ChevronDown className={`h-5 w-5 text-[#3b5998] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute z-10 mt-1 w-full bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden"
                    >
                      {roles.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => { 
                            setRole(item.id); 
                            setIsDropdownOpen(false); 
                            if (loginErrors.role) setLoginErrors(prev => ({...prev, role: ''}));
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#f0f7ff] transition-colors"
                        >
                          <item.icon className="h-5 w-5 text-[#3b5998]" />
                          <span className="text-slate-700 font-medium">{item.label}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {loginErrors.role && <p className="text-xs text-red-500 mt-1 ml-1">{loginErrors.role}</p>}
              <button
                type="submit"
                className="w-full py-3 px-4 bg-[#3b5998] hover:bg-[#2c5282] text-white font-bold rounded-lg shadow-lg transition-all"
              >
                Login
              </button>
              <div className="text-center pt-2">
                <p className="text-slate-600 font-medium">
                  Don't have an account?{' '}
                  <button 
                    type="button"
                    onClick={() => {
                      resetRegistrationForm();
                      setView('register');
                    }}
                    className="text-[#2c5282] hover:underline font-bold"
                  >
                    Register
                  </button>
                </p>
              </div>
            </form>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f0f4f8]">
      <DashboardHeader title="Online Examination System" userRole={view} />
      <div className="flex-1 flex overflow-hidden">
        {view === 'admin' && (
          <>
            <Sidebar 
              currentView={view} 
              activeColor="bg-[#3182ce]"
              activeIndex={0}
              menuItems={[
                { label: 'Dashboard', icon: LayoutDashboard },
                { label: 'Manage Teachers', icon: Users },
                { label: 'Manage Students', icon: UserRound },
                { label: 'Manage Exams', icon: BookOpen },
                { label: 'Manage Results', icon: BarChart3 },
              ]} 
            />
            <main className="flex-1 p-8 overflow-y-auto">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#2c5282]">Admin Dashboard</h2>
                <p className="text-slate-600">Welcome, Admin!</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <DashboardCard icon={Users} label="Manage Teachers" color="text-[#3b5998]" />
                <DashboardCard icon={GraduationCap} label="Manage Students" color="text-[#3b5998]" />
                <DashboardCard icon={FileText} label="Manage Exams" color="text-[#3b5998]" />
                <DashboardCard icon={BarChart3} label="Manage Results" color="text-[#3b5998]" />
              </div>
            </main>
          </>
        )}

        {view === 'teacher' && (
          <>
            <Sidebar 
              currentView={view} 
              activeColor="bg-[#f6ad55]"
              activeIndex={
                teacherSubView === 'dashboard' ? 0 :
                teacherSubView === 'create' ? 1 :
                teacherSubView === 'manage' ? 2 : 3
              }
              onSelect={(idx) => {
                const subViews: TeacherSubView[] = ['dashboard', 'create', 'manage', 'results'];
                setTeacherSubView(subViews[idx]);
              }}
              menuItems={[
                { label: 'Dashboard', icon: LayoutDashboard },
                { label: 'Create Exam', icon: PlusCircle },
                { label: 'Manage Exams', icon: FileText },
                { label: 'View Results', icon: BarChart3 },
              ]} 
            />
            <main className="flex-1 p-8 overflow-y-auto">
              <AnimatePresence mode="wait">
                {teacherSubView === 'dashboard' && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div>
                      <h2 className="text-2xl font-bold text-[#2c5282]">Teacher Dashboard</h2>
                      <p className="text-slate-600">Welcome back, Professor! Here's what's happening today.</p>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <DashboardCard 
                        icon={PlusCircle} 
                        label="Create Exam" 
                        color="text-white" 
                        bgColor="bg-[#f6ad55]" 
                        onClick={() => setTeacherSubView('create')}
                      />
                      <DashboardCard 
                        icon={FileText} 
                        label="Manage Exams" 
                        color="text-white" 
                        bgColor="bg-[#3182ce]" 
                        onClick={() => setTeacherSubView('manage')}
                      />
                      <DashboardCard 
                        icon={TrendingUp} 
                        label="Track Progress" 
                        color="text-white" 
                        bgColor="bg-[#48bb78]" 
                        onClick={() => setTeacherSubView('results')}
                      />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Recent Exams Section */}
                      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                          <h3 className="font-bold text-slate-700">Recent Exams</h3>
                          <button onClick={() => setTeacherSubView('manage')} className="text-xs font-bold text-[#3182ce] hover:underline uppercase tracking-wider">View All</button>
                        </div>
                        <div className="divide-y divide-slate-50">
                          {[
                            { name: 'Mathematics Quiz', date: 'Today, 10:00 AM', students: 24, status: 'Live' },
                            { name: 'Physics Mid-term', date: 'Yesterday', students: 42, status: 'Completed' },
                            { name: 'Chemistry Lab Prep', date: '12 Oct 2024', students: 18, status: 'Draft' },
                          ].map((exam, i) => (
                            <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                              <div className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${exam.status === 'Live' ? 'bg-green-500 animate-pulse' : exam.status === 'Completed' ? 'bg-blue-500' : 'bg-slate-300'}`}></div>
                                <div>
                                  <p className="text-sm font-semibold text-slate-700">{exam.name}</p>
                                  <p className="text-xs text-slate-400">{exam.date}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-xs font-bold text-slate-500">{exam.students} Students</p>
                                <p className={`text-[10px] font-bold uppercase ${exam.status === 'Live' ? 'text-green-600' : 'text-slate-400'}`}>{exam.status}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Class Performance Overview */}
                      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                        <div className="flex justify-between items-center mb-6">
                          <h3 className="font-bold text-slate-700">Class Performance</h3>
                          <TrendingUp className="w-5 h-5 text-green-500" />
                        </div>
                        <div className="h-[200px]">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={resultData.slice(0, 3)}>
                              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                              <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ fontSize: '12px', borderRadius: '8px' }} />
                              <Bar dataKey="score" radius={[4, 4, 0, 0]} barSize={30}>
                                {resultData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Bar>
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-50 flex justify-around">
                          <div className="text-center">
                            <p className="text-xs text-slate-400">Avg. Score</p>
                            <p className="text-lg font-bold text-[#2c5282]">78%</p>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-slate-400">Passing</p>
                            <p className="text-lg font-bold text-green-600">92%</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center pt-4">
                      <button className="bg-[#3b78c2] hover:bg-[#2c5282] text-white font-bold py-3 px-16 rounded-lg shadow-lg transition-all flex items-center gap-2">
                        <GraduationCap className="w-5 h-5" />
                        Start New Session
                      </button>
                    </div>
                  </motion.div>
                )}

                {teacherSubView === 'create' && (
                  <motion.div
                    key="create"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="max-w-2xl mx-auto"
                  >
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold text-[#2c5282]">Create New Exam</h2>
                      <p className="text-slate-600">Fill in the details to set up a new examination.</p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Exam Title</label>
                        <input type="text" placeholder="e.g. Mid-term Mathematics" className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-[#f6ad55]" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">Subject</label>
                          <select className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-[#f6ad55]">
                            <option>Mathematics</option>
                            <option>Physics</option>
                            <option>Chemistry</option>
                            <option>Biology</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">Duration (Minutes)</label>
                          <input type="number" placeholder="60" className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-[#f6ad55]" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Instructions</label>
                        <textarea rows={4} placeholder="Enter exam instructions for students..." className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-[#f6ad55]"></textarea>
                      </div>
                      <div className="flex justify-end gap-4 pt-4">
                        <button onClick={() => setTeacherSubView('dashboard')} className="px-6 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-lg transition-colors">Cancel</button>
                        <button className="px-8 py-2 bg-[#f6ad55] text-white font-bold rounded-lg shadow-md hover:bg-[#e69d45] transition-colors">Create Exam</button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {teacherSubView === 'manage' && (
                  <motion.div
                    key="manage"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold text-[#2c5282]">Manage Exams</h2>
                      <p className="text-slate-600">View and edit your existing examinations.</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                      <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-200">
                          <tr>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Exam Name</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Subject</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {[
                            { name: 'Unit Test 1', subject: 'Physics', date: '2024-03-15', status: 'Active' },
                            { name: 'Mid-term Exam', subject: 'Mathematics', date: '2024-04-02', status: 'Draft' },
                            { name: 'Final Revision', subject: 'Chemistry', date: '2024-02-20', status: 'Completed' },
                          ].map((exam, i) => (
                            <tr key={i} className="hover:bg-slate-50 transition-colors">
                              <td className="px-6 py-4 font-medium text-slate-700">{exam.name}</td>
                              <td className="px-6 py-4 text-slate-600">{exam.subject}</td>
                              <td className="px-6 py-4 text-slate-600">{exam.date}</td>
                              <td className="px-6 py-4">
                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                  exam.status === 'Active' ? 'bg-green-100 text-green-700' :
                                  exam.status === 'Draft' ? 'bg-slate-100 text-slate-700' :
                                  'bg-blue-100 text-blue-700'
                                }`}>
                                  {exam.status}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <button className="text-[#3182ce] hover:underline font-medium text-sm">Edit</button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}

                {teacherSubView === 'results' && (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold text-[#2c5282]">View Results</h2>
                      <p className="text-slate-600">Analyze student performance across different exams.</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="text-lg font-semibold text-slate-700 mb-6">Class Average Performance</h3>
                        <div className="h-[300px]">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={resultData}>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                              <XAxis dataKey="name" axisLine={false} tickLine={false} />
                              <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                              <Tooltip cursor={{ fill: '#f8fafc' }} />
                              <Bar dataKey="score" radius={[4, 4, 0, 0]} barSize={40}>
                                {resultData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Bar>
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="text-lg font-semibold text-slate-700 mb-4">Quick Stats</h3>
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 rounded-lg">
                            <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">Total Students</p>
                            <p className="text-2xl font-bold text-blue-900">42</p>
                          </div>
                          <div className="p-4 bg-green-50 rounded-lg">
                            <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-1">Pass Percentage</p>
                            <p className="text-2xl font-bold text-green-900">88%</p>
                          </div>
                          <div className="p-4 bg-orange-50 rounded-lg">
                            <p className="text-xs font-bold text-orange-600 uppercase tracking-wider mb-1">Top Score</p>
                            <p className="text-2xl font-bold text-orange-900">99/100</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </main>
          </>
        )}

        {view === 'student' && (
          <>
            <Sidebar 
              currentView={view} 
              activeColor="bg-[#38b2ac]"
              activeIndex={0}
              menuItems={[
                { label: 'Dashboard', icon: LayoutDashboard },
                { label: 'Take Exam', icon: ClipboardCheck },
                { label: 'View Results', icon: Eye },
                { label: 'Track Progress', icon: TrendingUp },
              ]} 
            />
            <main className="flex-1 p-8 overflow-y-auto">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#2c5282]">Results</h2>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 max-w-5xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <h3 className="text-lg font-semibold text-slate-700">Your Progress</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg border border-slate-100">
                        <span className="text-slate-600 font-medium">Total Exams Taken:</span>
                        <span className="font-bold text-[#2c5282] text-lg">12</span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg border border-slate-100">
                        <span className="text-slate-600 font-medium">Average Score:</span>
                        <span className="font-bold text-[#2c5282] text-lg">91%</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-widest">Score by Exam</h4>
                      <div className="space-y-3">
                        {resultData.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }}></div>
                            <span className="text-sm font-medium text-slate-600 flex-1">{item.name}</span>
                            <span className="text-sm font-bold text-slate-800">{item.score}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="h-[400px] flex items-end">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={resultData} margin={{ top: 20, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="name" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
                          dy={10}
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
                          domain={[0, 100]}
                        />
                        <Tooltip 
                          cursor={{ fill: '#f8fafc' }}
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="score" radius={[6, 6, 0, 0]} barSize={45}>
                          {resultData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </main>
          </>
        )}
      </div>
    </div>
  );
}
