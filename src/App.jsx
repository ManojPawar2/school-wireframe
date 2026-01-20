import React, { useState } from 'react';
import { FileText, Users, BookOpen, Calendar, Award, FileCheck, LayoutDashboard, LogIn, Menu, X } from 'lucide-react';

const WireframeDoc = () => {
  const [activeSection, setActiveSection] = useState('overview');

  const sections = [
    { id: 'overview', name: 'Project Overview', icon: FileText },
    { id: 'architecture', name: 'Information Architecture', icon: LayoutDashboard },
    { id: 'userflow', name: 'User Flow Diagrams', icon: Users },
    { id: 'wireframes', name: 'Screen Wireframes', icon: Menu },
    { id: 'features', name: 'Feature Specifications', icon: Award },
    { id: 'database', name: 'Database Schema', icon: FileCheck }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white py-8 px-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">School Management System</h1>
          <p className="text-blue-100 text-lg">Wireframing Design Document - Tech Championship 2025</p>
          <p className="text-blue-200 text-sm mt-2">Presenter: Manoj Pawar | VJTI, Mumbai</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex gap-6 p-6">
        {/* Sidebar Navigation */}
        <nav className="w-64 bg-white rounded-lg shadow-md p-4 h-fit sticky top-6">
          <h3 className="font-semibold text-gray-700 mb-4">Navigation</h3>
          {sections.map(section => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                  activeSection === section.id 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <Icon size={20} />
                <span className="text-sm font-medium">{section.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Main Content */}
        <main className="flex-1 bg-white rounded-lg shadow-md p-8">
          {activeSection === 'overview' && <OverviewSection />}
          {activeSection === 'architecture' && <ArchitectureSection />}
          {activeSection === 'userflow' && <UserFlowSection />}
          {activeSection === 'wireframes' && <WireframesSection />}
          {activeSection === 'features' && <FeaturesSection />}
          {activeSection === 'database' && <DatabaseSection />}
        </main>
      </div>
    </div>
  );
};

const OverviewSection = () => (
  <div>
    <h2 className="text-3xl font-bold text-gray-800 mb-6">Project Overview</h2>
    
    <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
      <h3 className="font-semibold text-lg text-blue-900 mb-2">Problem Statement</h3>
      <p className="text-gray-700">
        Government schools still rely on manual registers for attendance, marks, TC creation, and parent communication. 
        This causes delays, errors, and extra workload for teachers.
      </p>
    </div>

    <div className="bg-green-50 border-l-4 border-green-600 p-6 mb-6">
      <h3 className="font-semibold text-lg text-green-900 mb-2">Solution</h3>
      <p className="text-gray-700">
        A unified School Management System that digitizes attendance, student records, marks entry, fee tracking, 
        and Transfer Certificates with separate dashboards for Admin, Teachers, and Parents.
      </p>
    </div>

    <h3 className="text-xl font-semibold text-gray-800 mb-4 mt-8">Tech Stack</h3>
    <div className="grid grid-cols-2 gap-4">
      <div className="border rounded-lg p-4">
        <h4 className="font-semibold text-blue-600 mb-2">Frontend</h4>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• HTML5</li>
          <li>• CSS3</li>
          <li>• Bootstrap 5</li>
          <li>• Vanilla JavaScript</li>
        </ul>
      </div>
      <div className="border rounded-lg p-4">
        <h4 className="font-semibold text-red-600 mb-2">Backend</h4>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Python 3.10+</li>
          <li>• FastAPI Framework</li>
          <li>• Uvicorn Server</li>
          <li>• Pydantic Models</li>
        </ul>
      </div>
      <div className="border rounded-lg p-4">
        <h4 className="font-semibold text-purple-600 mb-2">Database</h4>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• MySQL 8.0</li>
          <li>• PyMySQL Driver</li>
          <li>• Structured Schema</li>
        </ul>
      </div>
      <div className="border rounded-lg p-4">
        <h4 className="font-semibold text-orange-600 mb-2">Deployment</h4>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• PythonAnywhere</li>
          <li>• Render.com</li>
          <li>• Railway.app</li>
        </ul>
      </div>
    </div>

    <h3 className="text-xl font-semibold text-gray-800 mb-4 mt-8">Key Benefits</h3>
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
          <span className="text-green-600 font-bold">✓</span>
        </div>
        <p className="text-gray-700">Instant Transfer Certificates that eliminate delays and manual paperwork</p>
      </div>
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
          <span className="text-green-600 font-bold">✓</span>
        </div>
        <p className="text-gray-700">Reduced teacher workload through automation of repetitive tasks</p>
      </div>
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
          <span className="text-green-600 font-bold">✓</span>
        </div>
        <p className="text-gray-700">Accurate, error-free records maintained digitally for easy retrieval</p>
      </div>
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
          <span className="text-green-600 font-bold">✓</span>
        </div>
        <p className="text-gray-700">Real-time communication with parents to keep them actively involved</p>
      </div>
    </div>
  </div>
);

const ArchitectureSection = () => (
  <div>
    <h2 className="text-3xl font-bold text-gray-800 mb-6">Information Architecture</h2>
    
    <div className="mb-8">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">System Components</h3>
      <div className="border-2 border-gray-300 rounded-lg p-6 bg-gray-50">
        <div className="text-center mb-6">
          <div className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold">
            School Management System
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white border-2 border-blue-400 rounded-lg p-4 text-center">
            <LogIn className="mx-auto mb-2 text-blue-600" size={32} />
            <h4 className="font-semibold text-blue-800">Authentication Layer</h4>
            <p className="text-sm text-gray-600 mt-2">Session-based login, Role management</p>
          </div>
          
          <div className="bg-white border-2 border-green-400 rounded-lg p-4 text-center">
            <LayoutDashboard className="mx-auto mb-2 text-green-600" size={32} />
            <h4 className="font-semibold text-green-800">Admin Dashboard</h4>
            <p className="text-sm text-gray-600 mt-2">System overview, Analytics</p>
          </div>
          
          <div className="bg-white border-2 border-purple-400 rounded-lg p-4 text-center">
            <Users className="mx-auto mb-2 text-purple-600" size={32} />
            <h4 className="font-semibold text-purple-800">User Management</h4>
            <p className="text-sm text-gray-600 mt-2">Admin, Teacher, Parent roles</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 mt-4">
          <div className="bg-orange-50 border border-orange-300 rounded p-3 text-center">
            <Users className="mx-auto mb-1 text-orange-600" size={24} />
            <p className="text-xs font-semibold">Students Module</p>
          </div>
          <div className="bg-red-50 border border-red-300 rounded p-3 text-center">
            <Calendar className="mx-auto mb-1 text-red-600" size={24} />
            <p className="text-xs font-semibold">Attendance Module</p>
          </div>
          <div className="bg-indigo-50 border border-indigo-300 rounded p-3 text-center">
            <BookOpen className="mx-auto mb-1 text-indigo-600" size={24} />
            <p className="text-xs font-semibold">Marks Module</p>
          </div>
          <div className="bg-teal-50 border border-teal-300 rounded p-3 text-center">
            <FileCheck className="mx-auto mb-1 text-teal-600" size={24} />
            <p className="text-xs font-semibold">TC/Report Module</p>
          </div>
        </div>
      </div>
    </div>

    <h3 className="text-xl font-semibold text-gray-800 mb-4">Navigation Structure</h3>
    <div className="bg-gray-50 border rounded-lg p-6">
      <div className="space-y-2">
        <div className="bg-white border-l-4 border-blue-600 p-3">
          <strong className="text-blue-800">Login Page</strong>
          <p className="text-sm text-gray-600">Entry point - Username/Password authentication</p>
        </div>
        <div className="ml-6 space-y-2">
          <div className="bg-white border-l-4 border-green-600 p-3">
            <strong className="text-green-800">Dashboard</strong>
            <p className="text-sm text-gray-600">Overview with statistics and charts</p>
          </div>
          <div className="ml-6 space-y-2">
            <div className="bg-white border-l-4 border-orange-600 p-3">
              <strong className="text-orange-800">Students</strong> - Add, View, Edit, Delete student records
            </div>
            <div className="bg-white border-l-4 border-red-600 p-3">
              <strong className="text-red-800">Marks</strong> - Enter marks, View records, Calculate percentages
            </div>
            <div className="bg-white border-l-4 border-purple-600 p-3">
              <strong className="text-purple-800">Attendance</strong> - Mark attendance, View trends
            </div>
            <div className="bg-white border-l-4 border-indigo-600 p-3">
              <strong className="text-indigo-800">Report Card</strong> - Generate and download report cards
            </div>
            <div className="bg-white border-l-4 border-teal-600 p-3">
              <strong className="text-teal-800">Transcript</strong> - Generate Transfer Certificates
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const UserFlowSection = () => (
  <div>
    <h2 className="text-3xl font-bold text-gray-800 mb-6">User Flow Diagrams</h2>
    
    <h3 className="text-xl font-semibold text-gray-800 mb-4">1. Authentication Flow</h3>
    <div className="bg-gray-50 border rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="bg-blue-100 border-2 border-blue-600 rounded-lg px-6 py-4 text-center">
          <p className="font-semibold text-blue-800">User visits site</p>
        </div>
        <div className="text-2xl text-gray-400">→</div>
        <div className="bg-green-100 border-2 border-green-600 rounded-lg px-6 py-4 text-center">
          <p className="font-semibold text-green-800">Login Page</p>
          <p className="text-xs text-gray-600">Enter credentials</p>
        </div>
        <div className="text-2xl text-gray-400">→</div>
        <div className="bg-purple-100 border-2 border-purple-600 rounded-lg px-6 py-4 text-center">
          <p className="font-semibold text-purple-800">Validate</p>
          <p className="text-xs text-gray-600">Check DB</p>
        </div>
      </div>
      <div className="flex items-center justify-center gap-4">
        <div className="bg-green-100 border-2 border-green-600 rounded-lg px-6 py-4 text-center">
          <p className="font-semibold text-green-800">✓ Success</p>
          <p className="text-xs text-gray-600">Create session → Dashboard</p>
        </div>
        <div className="bg-red-100 border-2 border-red-600 rounded-lg px-6 py-4 text-center">
          <p className="font-semibold text-red-800">✗ Failed</p>
          <p className="text-xs text-gray-600">Show error → Retry</p>
        </div>
      </div>
    </div>

    <h3 className="text-xl font-semibold text-gray-800 mb-4">2. Student Management Flow</h3>
    <div className="bg-gray-50 border rounded-lg p-6 mb-8">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 border-2 border-blue-400 rounded-lg p-4">
          <h4 className="font-semibold text-blue-800 mb-3">Add Student</h4>
          <ol className="text-sm space-y-2 text-gray-700">
            <li>1. Click "Students" menu</li>
            <li>2. Fill student form (Name, Roll, Class, etc.)</li>
            <li>3. Click "Add Student" button</li>
            <li>4. FastAPI validates data</li>
            <li>5. Insert into MySQL database</li>
            <li>6. Show success message</li>
          </ol>
        </div>
        <div className="bg-green-50 border-2 border-green-400 rounded-lg p-4">
          <h4 className="font-semibold text-green-800 mb-3">View Students</h4>
          <ol className="text-sm space-y-2 text-gray-700">
            <li>1. Navigate to Students page</li>
            <li>2. Scroll to "All Students" section</li>
            <li>3. View table with all student data</li>
            <li>4. Search/Filter if needed</li>
            <li>5. Click student for details</li>
          </ol>
        </div>
      </div>
    </div>

    <h3 className="text-xl font-semibold text-gray-800 mb-4">3. Marks Entry Flow</h3>
    <div className="bg-gray-50 border rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between">
        <div className="bg-orange-100 border-2 border-orange-600 rounded-lg px-4 py-3 w-1/4 text-center">
          <p className="font-semibold text-sm">Select Student</p>
        </div>
        <div className="text-2xl text-gray-400">→</div>
        <div className="bg-orange-100 border-2 border-orange-600 rounded-lg px-4 py-3 w-1/4 text-center">
          <p className="font-semibold text-sm">Enter Subject</p>
        </div>
        <div className="text-2xl text-gray-400">→</div>
        <div className="bg-orange-100 border-2 border-orange-600 rounded-lg px-4 py-3 w-1/4 text-center">
          <p className="font-semibold text-sm">Add Marks</p>
        </div>
        <div className="text-2xl text-gray-400">→</div>
        <div className="bg-green-100 border-2 border-green-600 rounded-lg px-4 py-3 w-1/4 text-center">
          <p className="font-semibold text-sm">Save & View</p>
        </div>
      </div>
    </div>

    <h3 className="text-xl font-semibold text-gray-800 mb-4">4. Report Generation Flow</h3>
    <div className="bg-gray-50 border rounded-lg p-6">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
          <div className="flex-1 bg-white border rounded p-3">
            <p className="font-semibold">Navigate to Report Card or Transcript page</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
          <div className="flex-1 bg-white border rounded p-3">
            <p className="font-semibold">Select student from dropdown</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
          <div className="flex-1 bg-white border rounded p-3">
            <p className="font-semibold">System fetches all student data (marks, attendance, info)</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">4</div>
          <div className="flex-1 bg-white border rounded p-3">
            <p className="font-semibold">Generate formatted document with school branding</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">5</div>
          <div className="flex-1 bg-green-100 border-2 border-green-600 rounded p-3">
            <p className="font-semibold">Download PDF or Email to parent</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const WireframesSection = () => (
  <div>
    <h2 className="text-3xl font-bold text-gray-800 mb-6">Screen Wireframes</h2>
    
    {/* Login Page */}
    <div className="mb-10">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">1. Login Page</h3>
      <div className="border-2 border-gray-300 rounded-lg p-8 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-3 flex items-center justify-center">
              <span className="text-white text-2xl">🎓</span>
            </div>
            <h3 className="text-xl font-bold">School Management System</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Username</label>
              <div className="border-2 border-gray-300 rounded px-3 py-2 bg-gray-50">
                <span className="text-gray-400 text-sm">Enter username</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Password</label>
              <div className="border-2 border-gray-300 rounded px-3 py-2 bg-gray-50">
                <span className="text-gray-400 text-sm">Enter password</span>
              </div>
            </div>
            <div className="bg-blue-600 text-white text-center py-3 rounded font-semibold">
              Login
            </div>
            <div className="text-center">
              <a href="#" className="text-blue-600 text-sm">Forgot Password?</a>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Dashboard */}
    <div className="mb-10">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">2. Admin Dashboard</h3>
      <div className="border-2 border-gray-300 rounded-lg p-6 bg-gray-50">
        <div className="flex gap-4 mb-6">
          <div className="w-48 bg-white border rounded-lg p-4 space-y-2">
            <div className="font-semibold text-sm text-gray-600">SIDEBAR</div>
            <div className="bg-blue-100 text-blue-800 px-3 py-2 rounded text-sm font-semibold">Dashboard</div>
            <div className="px-3 py-2 text-sm">Students</div>
            <div className="px-3 py-2 text-sm">Marks</div>
            <div className="px-3 py-2 text-sm">Attendance</div>
            <div className="px-3 py-2 text-sm">Report Card</div>
            <div className="px-3 py-2 text-sm">Transcript</div>
            <div className="px-3 py-2 text-sm text-red-600">Logout</div>
          </div>
          
          <div className="flex-1 space-y-4">
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-bold text-lg mb-4">Admin Dashboard</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="border-2 border-blue-200 bg-blue-50 rounded p-4 text-center">
                  <p className="text-sm text-gray-600 mb-1">Total Students</p>
                  <p className="text-3xl font-bold text-blue-600">5</p>
                </div>
                <div className="border-2 border-green-200 bg-green-50 rounded p-4 text-center">
                  <p className="text-sm text-gray-600 mb-1">Attendance Records</p>
                  <p className="text-3xl font-bold text-green-600">5</p>
                </div>
                <div className="border-2 border-purple-200 bg-purple-50 rounded p-4 text-center">
                  <p className="text-sm text-gray-600 mb-1">Marks Entries</p>
                  <p className="text-3xl font-bold text-purple-600">6</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold mb-3">Average Marks by Subject</h5>
                <div className="h-32 bg-gradient-to-t from-blue-200 to-blue-400 rounded flex items-end justify-center">
                  <span className="text-xs text-gray-600 mb-2">[Bar Chart]</span>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold mb-3">Attendance Trend</h5>
                <div className="h-32 bg-gradient-to-br from-green-100 to-green-200 rounded flex items-center justify-center">
                  <span className="text-xs text-gray-600">[Line Chart]</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Student Management */}
    <div className="mb-10">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">3. Student Management</h3>
      <div className="border-2 border-gray-300 rounded-lg p-6 bg-gray-50">
        <div className="bg-white rounded-lg p-6 mb-4">
          <h4 className="font-bold text-lg mb-4">Add New Student</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Name</label>
              <div className="border rounded px-3 py-2 bg-gray-50 text-sm text-gray-400">Enter student name</div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Roll Number</label>
              <div className="border rounded px-3 py-2 bg-gray-50 text-sm text-gray-400">Enter roll number</div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Class</label>
              <div className="border rounded px-3 py-2 bg-gray-50 text-sm text-gray-400">e.g., 10</div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Section</label>
              <div className="border rounded px-3 py-2 bg-gray-50 text-sm text-gray-400">e.g., A</div>
            </div>
          </div>
          <div className="mt-4 bg-blue-600 text-white text-center py-3 rounded font-semibold">
            Add Student
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-6">
          <h4 className="font-bold mb-3">All Students (5)</h4>
          <div className="border rounded overflow-hidden">
            <div className="bg-gray-100 grid grid-cols-6 gap-2 p-3 text-sm font-semibold">
              <div>Roll No</div>
              <div>Name</div>
              <div>Class</div>
              <div>Section</div>
              <div>Gender</div>
              <div>Contact</div>
            </div>
            <div className="grid grid-cols-6 gap-2 p-3 text-sm border-t">
              <div>001</div>
              <div>Alice Johnson</div>
              <div>10</div>
              <div>A</div>
              <div>F</div>
              <div>9876543210</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Marks Management */}
    <div className="mb-10">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">4. Marks Management</h3>
      <div className="border-2 border-gray-300 rounded-lg p-6 bg-gray-50">
        <div className="bg-white rounded-lg p-6">
          <h4 className="font-bold text-lg mb-4">Add Marks</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Select Student</label>
              <div className="border rounded px-3 py-2 bg-gray-50 text-sm text-gray-400">Choose a student ▼</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Subject</label>
                <div className="border rounded px-3 py-2 bg-gray-50 text-sm text-gray-400">e.g., Mathematics</div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Exam Type</label>
                <div className="border rounded px-3 py-2 bg-gray-50 text-sm text-gray-400">Unit Test ▼</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Marks Obtained</label>
                <div className="border rounded px-3 py-2 bg-gray-50 text-sm text-gray-400">e.g., 85</div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Max Marks</label>
                <div className="border rounded px-3 py-2 bg-gray-50 text-sm text-gray-400">e.g., 100</div>
              </div>
            </div>
            <div className="bg-blue-600 text-white text-center py-3 rounded font-semibold">Add Marks</div>
          </div>
        </div>
      </div>
    </div>

    {/* Report Card */}
    <div className="mb-10">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">5. Report Card Generation</h3>
      <div className="border-2 border-gray-300 rounded-lg p-6 bg-gray-50">
        <div className="bg-white rounded-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold text-lg">Student Report Card</h4>
            <div className="flex gap-2">
              <div className="border-2 border-blue-600 text-blue-600 px-4 py-2 rounded text-sm font-semibold">🖨️ Print</div>
              <div className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-semibold">📄 Download PDF</div>
            </div>
          </div>
          
          <div className="border rounded-lg p-6">
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-full mx-auto mb-2 flex items-center justify-center text-white text-xl">🎓</div>
              <h5 className="font-bold">School Management System</h5>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
              <div><strong>Name:</strong> Bob Smith</div>
              <div><strong>Roll Number:</strong> 002</div>
              <div><strong>Class:</strong> 10-A</div>
              <div><strong>Date of Birth:</strong> 22/05/2009</div>
            </div>
            
            <div className="border rounded overflow-hidden">
              <div className="bg-gray-100 grid grid-cols-5 gap-2 p-3 text-sm font-semibold">
                <div>Subject</div>
                <div>Marks Obtained</div>
                <div>Max Marks</div>
                <div>Exam Type</div>
                <div>Percentage</div>
              </div>
              <div className="grid grid-cols-5 gap-2 p-3 text-sm border-t">
                <div>Mathematics</div>
                <div>78</div>
                <div>100</div>
                <div>Mid</div>
                <div>78.0%</div>
              </div>
            </div>
            
            <div className="mt-4 bg-blue-50 p-4 rounded flex justify-between">
              <div><strong>Total Marks:</strong> 160 / 200</div>
              <div className="text-blue-600 font-bold text-lg">Overall: 80.00%</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Transcript */}
    <div>
      <h3 className="text-xl font-semibold text-gray-800 mb-4">6. Transcript Certificate</h3>
      <div className="border-2 border-gray-300 rounded-lg p-6 bg-gray-50">
        <div className="bg-white rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-lg">Academic Transcript Certificate</h4>
            <div className="flex gap-2">
              <div className="border-2 border-blue-600 text-blue-600 px-4 py-2 rounded text-sm font-semibold">🖨️ Print</div>
              <div className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-semibold">📄 Download PDF</div>
            </div>
          </div>
          
          <div className="border-2 border-blue-600 rounded-lg p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl">🎓</div>
              <h5 className="text-xl font-bold text-blue-800">ACADEMIC TRANSCRIPT CERTIFICATE</h5>
              <div className="h-1 bg-blue-600 w-32 mx-auto mt-3"></div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded mb-4">
              <h6 className="font-semibold mb-2">Student Information</h6>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><strong>Name:</strong> Bob Smith</div>
                <div><strong>Roll Number:</strong> 002</div>
                <div><strong>Class / Section:</strong> 10 - A</div>
                <div><strong>Academic Year:</strong> 2024-2025</div>
              </div>
            </div>
            
            <div className="text-center text-sm text-gray-600 mt-6">
              <p>This is an official document issued by School Management System.</p>
              <p>For verification, please contact the school administration office.</p>
              <div className="mt-6 pt-4 border-t flex justify-between">
                <div className="text-center">
                  <div className="border-t-2 border-gray-400 pt-1 px-8">Class Teacher Signature</div>
                </div>
                <div className="text-center">
                  <div className="border-t-2 border-gray-400 pt-1 px-8">Principal Signature</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const FeaturesSection = () => (
  <div>
    <h2 className="text-3xl font-bold text-gray-800 mb-6">Feature Specifications</h2>
    
    <div className="space-y-6">
      <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">🔐 Authentication & Authorization</h3>
        <ul className="space-y-2 text-gray-700">
          <li>• <strong>Session-based login:</strong> Secure cookie-based sessions for user authentication</li>
          <li>• <strong>Role management:</strong> Support for Admin, Teacher, and Parent roles</li>
          <li>• <strong>Password security:</strong> Hashed password storage using bcrypt</li>
          <li>• <strong>Automatic logout:</strong> Session timeout after inactivity</li>
        </ul>
      </div>

      <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded">
        <h3 className="text-lg font-semibold text-green-900 mb-3">👥 Student Management</h3>
        <ul className="space-y-2 text-gray-700">
          <li>• <strong>CRUD Operations:</strong> Create, Read, Update, Delete student records</li>
          <li>• <strong>Student Information:</strong> Name, Roll Number, Class, Section, DOB, Gender, Contact</li>
          <li>• <strong>Search & Filter:</strong> Quick search by name, roll number, or class</li>
          <li>• <strong>Bulk Import:</strong> Upload CSV files for bulk student enrollment</li>
          <li>• <strong>Student Profile:</strong> Comprehensive view with academic history</li>
        </ul>
      </div>

      <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded">
        <h3 className="text-lg font-semibold text-purple-900 mb-3">📊 Marks Management</h3>
        <ul className="space-y-2 text-gray-700">
          <li>• <strong>Marks Entry:</strong> Record marks for different subjects and exam types</li>
          <li>• <strong>Exam Types:</strong> Support for Unit Tests, Mid-term, Finals, etc.</li>
          <li>• <strong>Auto Calculation:</strong> Automatic percentage and grade calculation</li>
          <li>• <strong>Subject-wise Analysis:</strong> View average marks per subject</li>
          <li>• <strong>Historical Records:</strong> Maintain complete academic history</li>
        </ul>
      </div>

      <div className="bg-orange-50 border-l-4 border-orange-600 p-6 rounded">
        <h3 className="text-lg font-semibold text-orange-900 mb-3">📅 Attendance Management</h3>
        <ul className="space-y-2 text-gray-700">
          <li>• <strong>Daily Attendance:</strong> Mark present/absent for each student</li>
          <li>• <strong>Attendance Trends:</strong> Visual charts showing attendance patterns</li>
          <li>• <strong>Bulk Marking:</strong> Mark attendance for entire class at once</li>
          <li>• <strong>Attendance Reports:</strong> Generate monthly/yearly attendance reports</li>
          <li>• <strong>Alerts:</strong> Automatic alerts for low attendance</li>
        </ul>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded">
        <h3 className="text-lg font-semibold text-indigo-900 mb-3">📄 Report Generation</h3>
        <ul className="space-y-2 text-gray-700">
          <li>• <strong>Report Cards:</strong> Generate comprehensive student report cards</li>
          <li>• <strong>Transfer Certificates:</strong> Create official TC documents instantly</li>
          <li>• <strong>PDF Export:</strong> Download reports as professionally formatted PDFs</li>
          <li>• <strong>Email Integration:</strong> Send reports directly to parents via email</li>
          <li>• <strong>Print Ready:</strong> Formatted for direct printing on official letterhead</li>
        </ul>
      </div>

      <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded">
        <h3 className="text-lg font-semibold text-teal-900 mb-3">📈 Analytics & Dashboard</h3>
        <ul className="space-y-2 text-gray-700">
          <li>• <strong>Real-time Statistics:</strong> Live count of students, attendance, marks entries</li>
          <li>• <strong>Visual Charts:</strong> Bar charts for marks, line charts for attendance trends</li>
          <li>• <strong>Performance Analytics:</strong> Class average, top performers, improvement tracking</li>
          <li>• <strong>Custom Reports:</strong> Generate custom reports based on filters</li>
        </ul>
      </div>
    </div>
  </div>
);

const DatabaseSection = () => (
  <div>
    <h2 className="text-3xl font-bold text-gray-800 mb-6">Database Schema Design</h2>
    
    <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 mb-6 rounded">
      <h3 className="font-semibold text-yellow-900 mb-2">Database: MySQL 8.0</h3>
      <p className="text-gray-700">Relational database with normalized tables for efficient data management and querying</p>
    </div>

    <div className="space-y-6">
      {/* Users Table */}
      <div className="bg-white border-2 border-blue-400 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center text-white font-bold">U</div>
          <h3 className="text-lg font-semibold text-blue-900">users</h3>
        </div>
        <div className="bg-gray-50 rounded p-4">
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="font-mono bg-white p-2 rounded border">
              <strong className="text-blue-600">id</strong> INT PRIMARY KEY AUTO_INCREMENT
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>username</strong> VARCHAR(50) UNIQUE NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>password</strong> VARCHAR(255) NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>role</strong> ENUM('admin', 'teacher', 'parent')
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>created_at</strong> TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            </div>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white border-2 border-green-400 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-green-600 rounded flex items-center justify-center text-white font-bold">S</div>
          <h3 className="text-lg font-semibold text-green-900">students</h3>
        </div>
        <div className="bg-gray-50 rounded p-4">
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="font-mono bg-white p-2 rounded border">
              <strong className="text-green-600">id</strong> INT PRIMARY KEY AUTO_INCREMENT
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>roll_number</strong> VARCHAR(20) UNIQUE NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>name</strong> VARCHAR(100) NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>class</strong> VARCHAR(10) NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>section</strong> VARCHAR(5) NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>date_of_birth</strong> DATE
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>gender</strong> ENUM('M', 'F', 'Other')
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>contact_number</strong> VARCHAR(15)
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>parent_email</strong> VARCHAR(100)
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>created_at</strong> TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            </div>
          </div>
        </div>
      </div>

      {/* Marks Table */}
      <div className="bg-white border-2 border-purple-400 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-purple-600 rounded flex items-center justify-center text-white font-bold">M</div>
          <h3 className="text-lg font-semibold text-purple-900">marks</h3>
        </div>
        <div className="bg-gray-50 rounded p-4">
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="font-mono bg-white p-2 rounded border">
              <strong className="text-purple-600">id</strong> INT PRIMARY KEY AUTO_INCREMENT
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong className="text-orange-600">student_id</strong> INT FOREIGN KEY → students(id)
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>subject</strong> VARCHAR(50) NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>marks_obtained</strong> DECIMAL(5,2) NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>max_marks</strong> DECIMAL(5,2) NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>exam_type</strong> VARCHAR(50) NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>percentage</strong> DECIMAL(5,2) GENERATED
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>created_at</strong> TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white border-2 border-orange-400 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-orange-600 rounded flex items-center justify-center text-white font-bold">A</div>
          <h3 className="text-lg font-semibold text-orange-900">attendance</h3>
        </div>
        <div className="bg-gray-50 rounded p-4">
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="font-mono bg-white p-2 rounded border">
              <strong className="text-orange-600">id</strong> INT PRIMARY KEY AUTO_INCREMENT
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong className="text-orange-600">student_id</strong> INT FOREIGN KEY → students(id)
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>date</strong> DATE NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>status</strong> ENUM('present', 'absent') NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>remarks</strong> TEXT
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>created_at</strong> TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            </div>
          </div>
        </div>
      </div>

      {/* Fees Table */}
      <div className="bg-white border-2 border-teal-400 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-teal-600 rounded flex items-center justify-center text-white font-bold">F</div>
          <h3 className="text-lg font-semibold text-teal-900">fees</h3>
        </div>
        <div className="bg-gray-50 rounded p-4">
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="font-mono bg-white p-2 rounded border">
              <strong className="text-teal-600">id</strong> INT PRIMARY KEY AUTO_INCREMENT
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong className="text-orange-600">student_id</strong> INT FOREIGN KEY → students(id)
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>amount</strong> DECIMAL(10,2) NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>payment_date</strong> DATE NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>fee_type</strong> VARCHAR(50) NOT NULL
            </div>
            <div className="font-mono bg-white p-2 rounded border">
              <strong>status</strong> ENUM('paid', 'pending', 'overdue')
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="mt-8 bg-gray-100 border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">📊 Database Relationships</h3>
      <ul className="space-y-2 text-gray-700">
        <li>• <strong>students → marks:</strong> One-to-Many (One student can have multiple mark entries)</li>
        <li>• <strong>students → attendance:</strong> One-to-Many (One student can have multiple attendance records)</li>
        <li>• <strong>students → fees:</strong> One-to-Many (One student can have multiple fee payments)</li>
        <li>• All foreign keys have CASCADE DELETE to maintain referential integrity</li>
      </ul>
    </div>
  </div>
);

export default WireframeDoc;