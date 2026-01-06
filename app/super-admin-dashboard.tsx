'use client';
import React, {
  useState,
  ChangeEvent,
  FormEvent,
  KeyboardEvent,
  MouseEvent,
} from "react";
import {
  Users,
  Shield,
  UserPlus,
  Settings,
  BarChart3,
  Database,
  Activity,
  AlertCircle,
  CheckCircle,
  XCircle,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Menu,
  X,
  LogOut,
  Search,
  Bell,
  Lock,
} from "lucide-react";

// types
type UserRole = "Administrator" | "Interviewer";
type UserStatus = "Active" | "Inactive";

interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
}

interface NewUserState {
  name: string;
  email: string;
  role: UserRole;
  password: string;
  phone: string;
  department: string;
}

const SuperAdminDashboard: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("techstrota@gmail.com");
  const [password, setPassword] = useState<string>("123456");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"overview" | "users" | "system" | "activity">(
    "overview"
  );
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [showAddUserModal, setShowAddUserModal] = useState<boolean>(false);

  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: "John Admin",
      email: "john@company.com",
      role: "Administrator",
      status: "Active",
      createdAt: "2024-01-15",
    },
    {
      id: 2,
      name: "Sarah Interviewer",
      email: "sarah@company.com",
      role: "Interviewer",
      status: "Active",
      createdAt: "2024-01-20",
    },
    {
      id: 3,
      name: "Mike Admin",
      email: "mike@company.com",
      role: "Administrator",
      status: "Inactive",
      createdAt: "2024-02-01",
    },
    {
      id: 4,
      name: "Emma Interviewer",
      email: "emma@company.com",
      role: "Interviewer",
      status: "Active",
      createdAt: "2024-02-10",
    },
  ]);

  const [newUser, setNewUser] = useState<NewUserState>({
    name: "",
    email: "",
    role: "Administrator",
    password: "",
    phone: "",
    department: "",
  });

  const handleLogin = (e: MouseEvent<HTMLButtonElement> | FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
    }
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handlePasswordKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (email && password) {
        setIsLoggedIn(true);
      }
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
  };

  const handleAddUser = (e: MouseEvent<HTMLButtonElement> | FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const user: User = {
      id: users.length + 1,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      status: "Active",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setUsers((prev) => [...prev, user]);
    setShowAddUserModal(false);
    setNewUser({
      name: "",
      email: "",
      role: "Administrator",
      password: "",
      phone: "",
      department: "",
    });
  };

  const toggleUserStatus = (userId: number) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === userId
          ? { ...user, status: user.status === "Active" ? "Inactive" : "Active" }
          : user
      )
    );
  };

  const deleteUser = (userId: number) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers((prev) => prev.filter((user) => user.id !== userId));
    }
  };

  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
    let pass = "";
    for (let i = 0; i < 12; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setNewUser((prev) => ({ ...prev, password: pass }));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-linear-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-linear-to-br from-purple-600 to-blue-600 rounded-2xl mb-3 shadow-lg">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900">Super Admin</h1>
              <p className="text-gray-500">System Control Panel</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-gray-800 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                  placeholder="superadmin@company.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                    className="w-full text-gray-800 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition pr-12"
                    placeholder="••••••••"
                    onKeyPress={handlePasswordKeyPress}
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                onClick={handleLogin}
                className="w-full bg-linear-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
              >
                Sign In as Super Admin
              </button>
            </div>

            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
              <Lock className="w-4 h-4" />
              <span>Highest level access - Use responsibly</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const stats = [
    { label: 'Total Admins', value: users.filter(u => u.role === 'Administrator').length, icon: Shield, color: 'purple', bg: 'bg-purple-100', text: 'text-purple-600' },
    { label: 'Total Interviewers', value: users.filter(u => u.role === 'Interviewer').length, icon: Users, color: 'blue', bg: 'bg-blue-100', text: 'text-blue-600' },
    { label: 'Active Users', value: users.filter(u => u.status === 'Active').length, icon: CheckCircle, color: 'green', bg: 'bg-green-100', text: 'text-green-600' },
    { label: 'Inactive Users', value: users.filter(u => u.status === 'Inactive').length, icon: XCircle, color: 'orange', bg: 'bg-orange-100', text: 'text-orange-600' },
  ];

  const systemStats = [
    { label: 'System Status', value: 'Operational', status: 'success' },
    { label: 'Database', value: 'Connected', status: 'success' },
    { label: 'Email Service', value: 'Active', status: 'success' },
    { label: 'Last Backup', value: '2 hours ago', status: 'info' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-linear-to-r from-purple-600 to-blue-600 text-white sticky top-0 z-50 shadow-lg">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-white hover:bg-opacity-10"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-white bg-opacity-20 backdrop-blur rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6" />
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-xl font-bold">Super Admin Panel</h1>
                  <p className="text-xs text-purple-100">Full System Control</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
              <button className="p-2 hover:bg-white hover:bg-opacity-10 rounded-lg relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-3 py-2 hover:bg-white hover:bg-opacity-10 rounded-lg transition"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className={`${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out shadow-lg lg:shadow-none`}>
          <nav className="p-4 space-y-2 mt-16 lg:mt-0">
            <button
              onClick={() => { setActiveTab('overview'); setIsMobileMenuOpen(false); }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                activeTab === 'overview'
                  ? 'bg-linear-to-r from-purple-600 to-blue-600 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              <span className="font-medium">Overview</span>
            </button>
            
            <button
              onClick={() => { setActiveTab('users'); setIsMobileMenuOpen(false); }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                activeTab === 'users'
                  ? 'bg-linear-to-r from-purple-600 to-blue-600 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Users className="w-5 h-5" />
              <span className="font-medium">User Management</span>
            </button>
            
            <button
              onClick={() => { setActiveTab('system'); setIsMobileMenuOpen(false); }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                activeTab === 'system'
                  ? 'bg-linear-to-r from-purple-600 to-blue-600 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span className="font-medium">System Settings</span>
            </button>
            
            <button
              onClick={() => { setActiveTab('activity'); setIsMobileMenuOpen(false); }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                activeTab === 'activity'
                  ? 'bg-linear-to-r from-purple-600 to-blue-600 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Activity className="w-5 h-5" />
              <span className="font-medium">Activity Logs</span>
            </button>
          </nav>
        </aside>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {activeTab === 'overview' && (
              <>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">System Overview</h2>
                  <p className="text-gray-500 mt-1">Monitor and manage your entire system</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
                        <div className="flex items-center justify-between mb-4">
                          <div className={`p-3 ${stat.bg} rounded-lg`}>
                            <Icon className={`w-6 h-6 ${stat.text}`} />
                          </div>
                        </div>
                        <div>
                          <p className="text-gray-500 text-sm">{stat.label}</p>
                          <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <Database className="w-5 h-5 mr-2 text-purple-600" />
                    System Health
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {systemStats.map((item, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">{item.label}</span>
                          {item.status === 'success' && <CheckCircle className="w-5 h-5 text-green-500" />}
                          {item.status === 'info' && <AlertCircle className="w-5 h-5 text-blue-500" />}
                        </div>
                        <p className="text-lg font-semibold text-gray-900 mt-1">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'users' && (
              <>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">User Management</h2>
                    <p className="text-gray-500 mt-1">Create and manage admin & interviewer accounts</p>
                  </div>
                  <button
                    onClick={() => setShowAddUserModal(true)}
                    className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-linear-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition shadow-lg"
                  >
                    <UserPlus className="w-5 h-5" />
                    <span>Add New User</span>
                  </button>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Name</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Email</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Role</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Created</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {users.map((user) => (
                          <tr key={user.id} className="hover:bg-gray-50 transition">
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-linear-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                                  {user.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <span className="font-medium text-gray-900">{user.name}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-gray-600">{user.email}</td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                user.role === 'Administrator' 
                                  ? 'bg-purple-100 text-purple-700' 
                                  : 'bg-blue-100 text-blue-700'
                              }`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                user.status === 'Active' 
                                  ? 'bg-green-100 text-green-700' 
                                  : 'bg-gray-100 text-gray-700'
                              }`}>
                                {user.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-gray-600">{user.createdAt}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => toggleUserStatus(user.id)}
                                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                                  title={user.status === 'Active' ? 'Deactivate' : 'Activate'}
                                >
                                  <Edit2 className="w-4 h-4 text-gray-600" />
                                </button>
                                <button
                                  onClick={() => deleteUser(user.id)}
                                  className="p-2 hover:bg-red-50 rounded-lg transition"
                                  title="Delete User"
                                >
                                  <Trash2 className="w-4 h-4 text-red-600" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'system' && (
              <>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">System Settings</h2>
                  <p className="text-gray-500 mt-1">Configure system-wide settings</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Email Configuration</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Server</label>
                        <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="smtp.example.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Port</label>
                        <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="587" />
                      </div>
                      <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
                        Save Email Settings
                      </button>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Database Backup</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Last Backup</span>
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        </div>
                        <p className="text-lg font-semibold text-gray-900 mt-1">2 hours ago</p>
                      </div>
                      <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                        Backup Now
                      </button>
                      <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition">
                        View Backup History
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'activity' && (
              <>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Activity Logs</h2>
                  <p className="text-gray-500 mt-1">Monitor system activities and user actions</p>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center space-x-2">
                      <Search className="w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search activity logs..."
                        className="flex-1 border-none outline-none"
                      />
                    </div>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {[
                      { action: 'User Created', user: 'Super Admin', details: 'Created new administrator account', time: '10 minutes ago', type: 'success' },
                      { action: 'Login Success', user: 'John Admin', details: 'Logged in from 192.168.1.1', time: '1 hour ago', type: 'info' },
                      { action: 'User Deactivated', user: 'Super Admin', details: 'Deactivated Mike Admin account', time: '2 hours ago', type: 'warning' },
                      { action: 'System Backup', user: 'System', details: 'Automated backup completed successfully', time: '2 hours ago', type: 'success' },
                    ].map((log, index) => (
                      <div key={index} className="p-4 sm:p-6 hover:bg-gray-50 transition">
                        <div className="flex items-start space-x-4">
                          <div className={`p-2 rounded-lg ${
                            log.type === 'success' ? 'bg-green-100' :
                            log.type === 'warning' ? 'bg-orange-100' :
                            'bg-blue-100'
                          }`}>
                            <Activity className={`w-5 h-5 ${
                              log.type === 'success' ? 'text-green-600' :
                              log.type === 'warning' ? 'text-orange-600' :
                              'text-blue-600'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-semibold text-gray-900">{log.action}</h4>
                              <span className="text-sm text-gray-500">{log.time}</span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{log.details}</p>
                            <p className="text-xs text-gray-500 mt-1">By: {log.user}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>

      {showAddUserModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">Add New User</h3>
                <button
                  onClick={() => setShowAddUserModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder="john@company.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={newUser.phone}
                  onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder="+91 9876543210"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role *</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                >
                  <option value="Administrator">Administrator</option>
                  <option value="Interviewer">Interviewer</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <input
                  type="text"
                  value={newUser.department}
                  onChange={(e) => setNewUser({ ...newUser, department: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder="IT / HR / Finance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newUser.password}
                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                    placeholder="Enter password"
                  />
                  <button
                    onClick={generatePassword}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition whitespace-nowrap"
                  >
                    Generate
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">Password will be sent to user email</p>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowAddUserModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddUser}
                  className="flex-1 px-4 py-2 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition"
                >
                  Create User
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuperAdminDashboard;