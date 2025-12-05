import React, { useState, useEffect } from 'react';
import { Plus, Briefcase, Search, LayoutDashboard, ExternalLink, X, MoreHorizontal, Calendar, MapPin, DollarSign, User, FileText } from 'lucide-react';

const JobTrackerApp = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [applications, setApplications] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [chartPeriod, setChartPeriod] = useState('week');
  const [customDateRange, setCustomDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });
  const [slideoverApp, setSlideoverApp] = useState(null);
  const [statusDropdown, setStatusDropdown] = useState(null);
  
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    notes: '',
    status: 'Applied',
    url: '',
    dateApplied: new Date().toISOString().split('T')[0],
    location: '',
    salaryRange: '',
    contactPerson: ''
  });

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const result = await window.storage.get('job-applications');
      if (result) {
        setApplications(JSON.parse(result.value));
      } else {
        // Load dummy data if no applications exist
        const dummyData = [
          {
            id: '1',
            company: 'Atlassian',
            position: 'Senior Software Engineer',
            notes: 'Really excited about this role. Team seems great from the job description. Need to prepare System Design questions.',
            status: 'Interview',
            url: 'https://www.seek.com.au',
            dateApplied: '2024-11-15',
            location: 'Sydney, NSW',
            salaryRange: '$140k - $170k',
            contactPerson: 'Sarah Chen - Engineering Manager'
          },
          {
            id: '2',
            company: 'Canva',
            position: 'Frontend Developer',
            notes: 'Applied through referral from John. First round went well, waiting for technical assessment.',
            status: 'Interview',
            url: 'https://www.linkedin.com',
            dateApplied: '2024-11-20',
            location: 'Sydney, NSW',
            salaryRange: '$120k - $150k',
            contactPerson: 'Michael Wong - Tech Lead'
          },
          {
            id: '3',
            company: 'Commonwealth Bank',
            position: 'Full Stack Developer',
            notes: 'Large organization, lots of legacy systems. Benefits package looks good.',
            status: 'Applied',
            url: 'https://www.seek.com.au',
            dateApplied: '2024-11-28',
            location: 'Sydney, NSW',
            salaryRange: '$110k - $135k',
            contactPerson: ''
          },
          {
            id: '4',
            company: 'Afterpay',
            position: 'Backend Engineer',
            notes: 'Fast-paced fintech. Interview process was tough but fair. Received verbal offer, waiting for written confirmation.',
            status: 'Offer',
            url: 'https://www.linkedin.com',
            dateApplied: '2024-11-10',
            location: 'Melbourne, VIC',
            salaryRange: '$130k - $160k',
            contactPerson: 'David Kim - Head of Engineering'
          },
          {
            id: '5',
            company: 'Telstra',
            position: 'Software Engineer',
            notes: 'Not a good culture fit. Interview felt very corporate and rigid.',
            status: 'Rejected',
            url: 'https://www.seek.com.au',
            dateApplied: '2024-11-05',
            location: 'Melbourne, VIC',
            salaryRange: '$100k - $120k',
            contactPerson: 'Emma White - Recruiter'
          },
          {
            id: '6',
            company: 'REA Group',
            position: 'Senior Frontend Engineer',
            notes: 'Property tech company. Tech stack looks modern. Good work-life balance mentioned.',
            status: 'Applied',
            url: 'https://www.seek.com.au',
            dateApplied: '2024-12-01',
            location: 'Melbourne, VIC',
            salaryRange: '$135k - $155k',
            contactPerson: ''
          },
          {
            id: '7',
            company: 'Atlassian',
            position: 'DevOps Engineer',
            notes: 'Different role at same company. More infrastructure focused than I want.',
            status: 'Withdrawn',
            url: 'https://www.linkedin.com',
            dateApplied: '2024-11-12',
            location: 'Sydney, NSW',
            salaryRange: '$145k - $175k',
            contactPerson: ''
          },
          {
            id: '8',
            company: 'Zip Co',
            position: 'Full Stack Engineer',
            notes: 'Small team, lots of autonomy. Really liked the CTO during the chat.',
            status: 'Interview',
            url: 'https://www.linkedin.com',
            dateApplied: '2024-11-25',
            location: 'Sydney, NSW',
            salaryRange: '$125k - $145k',
            contactPerson: 'James Park - CTO'
          },
          {
            id: '9',
            company: 'Woolworths Group',
            position: 'Software Engineer - eCommerce',
            notes: 'Large retail company going through digital transformation. Stable company.',
            status: 'Applied',
            url: 'https://www.seek.com.au',
            dateApplied: '2024-12-02',
            location: 'Sydney, NSW',
            salaryRange: '$105k - $130k',
            contactPerson: ''
          },
          {
            id: '10',
            company: 'SafetyCulture',
            position: 'Senior Backend Developer',
            notes: 'B2B SaaS product. Interview scheduled for next Tuesday. Need to research their tech stack more.',
            status: 'Applied',
            url: 'https://www.linkedin.com',
            dateApplied: '2024-12-03',
            location: 'Sydney, NSW',
            salaryRange: '$130k - $155k',
            contactPerson: 'Lisa Taylor - Senior Recruiter'
          }
        ];
        await saveApplications(dummyData);
      }
    } catch (error) {
      console.log('No existing applications found');
    }
  };

  const saveApplications = async (apps) => {
    try {
      await window.storage.set('job-applications', JSON.stringify(apps));
      setApplications(apps);
    } catch (error) {
      console.error('Error saving applications:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newApp = {
      ...formData,
      id: editingApp ? editingApp.id : Date.now().toString()
    };

    let updatedApps;
    if (editingApp) {
      updatedApps = applications.map(app => app.id === editingApp.id ? newApp : app);
    } else {
      updatedApps = [...applications, newApp];
    }

    await saveApplications(updatedApps);
    resetForm();
    setIsModalOpen(false);
  };

  const handleEdit = (app) => {
    setEditingApp(app);
    setFormData(app);
    setIsModalOpen(true);
    setActiveDropdown(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this application?')) {
      const updatedApps = applications.filter(app => app.id !== id);
      await saveApplications(updatedApps);
      setSlideoverApp(null);
    }
    setActiveDropdown(null);
  };

  const handleStatusUpdate = async (appId, newStatus) => {
    const updatedApps = applications.map(app => 
      app.id === appId ? { ...app, status: newStatus } : app
    );
    await saveApplications(updatedApps);
    if (slideoverApp && slideoverApp.id === appId) {
      setSlideoverApp({ ...slideoverApp, status: newStatus });
    }
    setStatusDropdown(null);
  };

  const handleSlideoverUpdate = async (field, value) => {
    const updatedApp = { ...slideoverApp, [field]: value };
    const updatedApps = applications.map(app => 
      app.id === slideoverApp.id ? updatedApp : app
    );
    await saveApplications(updatedApps);
    setSlideoverApp(updatedApp);
  };

  const resetForm = () => {
    setFormData({
      company: '',
      position: '',
      notes: '',
      status: 'Applied',
      url: '',
      dateApplied: new Date().toISOString().split('T')[0],
      location: '',
      salaryRange: '',
      contactPerson: ''
    });
    setEditingApp(null);
  };

  const searchJobs = async () => {
    setIsSearching(true);
    setTimeout(async () => {
      try {
        const result = await window.storage.get('simulated-jobs');
        let jobs;
        
        if (!result) {
          jobs = [
            {
              id: 'job1',
              company: 'Tech Corp',
              position: 'Senior Software Engineer',
              location: 'Sydney, NSW',
              salaryRange: '$120k - $150k',
              url: 'https://www.seek.com.au',
              source: 'SEEK',
              postedDate: '2024-12-01',
              status: 'Not Reviewed'
            },
            {
              id: 'job2',
              company: 'Digital Solutions',
              position: 'Frontend Developer',
              location: 'Melbourne, VIC',
              salaryRange: '$100k - $130k',
              url: 'https://www.linkedin.com',
              source: 'LinkedIn',
              postedDate: '2024-12-03',
              status: 'Not Reviewed'
            },
            {
              id: 'job3',
              company: 'Innovation Labs',
              position: 'Full Stack Developer',
              location: 'Brisbane, QLD',
              salaryRange: '$110k - $140k',
              url: 'https://www.seek.com.au',
              source: 'SEEK',
              postedDate: '2024-12-04',
              status: 'Not Reviewed'
            }
          ];
          await window.storage.set('simulated-jobs', JSON.stringify(jobs));
        } else {
          jobs = JSON.parse(result.value);
        }
        
        setSearchResults(jobs);
      } catch (error) {
        console.error('Error loading jobs:', error);
        setSearchResults([]);
      }
      setIsSearching(false);
    }, 1000);
  };

  const updateJobStatus = async (jobId, newStatus) => {
    const updatedJobs = searchResults.map(job => 
      job.id === jobId ? { ...job, status: newStatus } : job
    );
    setSearchResults(updatedJobs);
    await window.storage.set('simulated-jobs', JSON.stringify(updatedJobs));
  };

  const addFromSearch = async (job) => {
    const newApp = {
      company: job.company,
      position: job.position,
      notes: `Found on ${job.source}`,
      status: 'Applied',
      url: job.url,
      dateApplied: new Date().toISOString().split('T')[0],
      location: job.location,
      salaryRange: job.salaryRange,
      contactPerson: '',
      id: Date.now().toString()
    };
    
    const updatedApps = [...applications, newApp];
    await saveApplications(updatedApps);
    await updateJobStatus(job.id, 'Applied');
    alert('Added to applications');
  };

  const statusConfig = {
    'Applied': { color: 'rgb(203, 145, 47)', bg: 'rgba(203, 145, 47, 0.1)' },
    'Interview': { color: 'rgb(234, 179, 8)', bg: 'rgba(234, 179, 8, 0.1)' },
    'Offer': { color: 'rgb(34, 197, 94)', bg: 'rgba(34, 197, 94, 0.1)' },
    'Rejected': { color: 'rgb(235, 87, 87)', bg: 'rgba(235, 87, 87, 0.1)' },
    'Withdrawn': { color: 'rgb(155, 155, 155)', bg: 'rgba(155, 155, 155, 0.1)' }
  };

  const getStatusCount = (status) => {
    return applications.filter(app => app.status === status).length;
  };

  const getChartData = () => {
    if (applications.length === 0) return [];

    const now = new Date();
    const data = [];

    if (chartPeriod === 'day') {
      // Last 14 days
      for (let i = 13; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        const count = applications.filter(app => app.dateApplied === dateStr).length;
        data.push({
          label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          count
        });
      }
    } else if (chartPeriod === 'week') {
      // Last 12 weeks
      for (let i = 11; i >= 0; i--) {
        const weekStart = new Date(now);
        weekStart.setDate(weekStart.getDate() - weekStart.getDay() - (i * 7));
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() + 6);
        
        const count = applications.filter(app => {
          const appDate = new Date(app.dateApplied);
          return appDate >= weekStart && appDate <= weekEnd;
        }).length;
        
        data.push({
          label: `${weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`,
          count
        });
      }
    } else if (chartPeriod === 'month') {
      // Last 12 months
      for (let i = 11; i >= 0; i--) {
        const date = new Date(now);
        date.setMonth(date.getMonth() - i);
        const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
        const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        
        const count = applications.filter(app => {
          const appDate = new Date(app.dateApplied);
          return appDate >= monthStart && appDate <= monthEnd;
        }).length;
        
        data.push({
          label: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
          count
        });
      }
    } else if (chartPeriod === 'custom') {
      // Custom date range - group by day
      const startDate = new Date(customDateRange.start);
      const endDate = new Date(customDateRange.end);
      const daysDiff = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
      
      for (let i = 0; i < daysDiff; i++) {
        const date = new Date(startDate);
        date.setDate(date.getDate() + i);
        const dateStr = date.toISOString().split('T')[0];
        const count = applications.filter(app => app.dateApplied === dateStr).length;
        
        // Show date format based on range length
        const label = daysDiff > 60 
          ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
          : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        
        data.push({ label, count });
      }
    }

    return data;
  };

  const maxCount = Math.max(...(getChartData().map(d => d.count) || [0]), 1);

  const renderDashboard = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-md p-5 border border-gray-200">
        <div className="grid grid-cols-3 gap-8">
          {[
            { label: 'Total Applications', count: applications.length, icon: Briefcase },
            { label: 'Interviews', count: getStatusCount('Interview'), icon: User },
            { label: 'Offers', count: getStatusCount('Offer'), icon: FileText }
          ].map((stat, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-gray-100">
                <stat.icon size={18} className="text-gray-700" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-gray-900">{stat.count}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Application Trend Chart */}
      <div className="bg-white rounded-md border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Application Trend</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setChartPeriod('day')}
                className={`px-2.5 py-1 text-xs rounded ${
                  chartPeriod === 'day'
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Day
              </button>
              <button
                onClick={() => setChartPeriod('week')}
                className={`px-2.5 py-1 text-xs rounded ${
                  chartPeriod === 'week'
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setChartPeriod('month')}
                className={`px-2.5 py-1 text-xs rounded ${
                  chartPeriod === 'month'
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Month
              </button>
              <button
                onClick={() => setChartPeriod('custom')}
                className={`px-2.5 py-1 text-xs rounded ${
                  chartPeriod === 'custom'
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Custom
              </button>
            </div>
          </div>
          {chartPeriod === 'custom' && (
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-2">
                <label className="text-xs text-gray-600">From:</label>
                <input
                  type="date"
                  value={customDateRange.start}
                  onChange={(e) => setCustomDateRange({ ...customDateRange, start: e.target.value })}
                  className="px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-gray-600">To:</label>
                <input
                  type="date"
                  value={customDateRange.end}
                  onChange={(e) => setCustomDateRange({ ...customDateRange, end: e.target.value })}
                  className="px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
            </div>
          )}
        </div>
        <div className="p-6">
          {applications.length > 0 ? (
            <div className="space-y-1">
              <div className="flex items-end justify-between h-64 gap-1">
                {getChartData().map((item, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full group">
                    <div className="relative w-full flex flex-col items-center justify-end h-full">
                      <div
                        className="w-full bg-gray-900 rounded-t hover:bg-gray-700 transition-colors relative group"
                        style={{ height: `${(item.count / maxCount) * 100}%`, minHeight: item.count > 0 ? '4px' : '0' }}
                      >
                        {item.count > 0 && (
                          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {item.count}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-200 mt-2">
                {getChartData().map((item, idx) => {
                  const data = getChartData();
                  const showLabel = data.length <= 30 || idx % Math.ceil(data.length / 12) === 0;
                  return showLabel ? (
                    <div key={idx} className="text-xs text-gray-500 flex-1 text-center" style={{ fontSize: '10px' }}>
                      {item.label}
                    </div>
                  ) : <div key={idx} className="flex-1" />;
                })}
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-400 text-sm py-12">
              No application data to display
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-md border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">Status Overview</h3>
        </div>
        <div className="p-4 space-y-3">
          {['Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn'].map(status => (
            <div key={status} className="flex items-center gap-3">
              <div className="w-20 text-sm text-gray-600">{status}</div>
              <div className="flex-1 bg-gray-100 rounded-full h-2">
                <div
                  className="h-2 rounded-full"
                  style={{ 
                    width: `${applications.length ? (getStatusCount(status) / applications.length) * 100 : 0}%`,
                    backgroundColor: statusConfig[status].color
                  }}
                />
              </div>
              <div className="w-8 text-sm text-gray-900 font-medium text-right">{getStatusCount(status)}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-md border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">Recent Applications</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {applications.slice(-5).reverse().map(app => (
            <div key={app.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between">
              <div className="flex-1">
                <div className="font-medium text-gray-900 mb-1">{app.position}</div>
                <div className="text-sm text-gray-500">{app.company} · {app.location}</div>
              </div>
              <span 
                className="px-2.5 py-1 rounded text-xs font-medium"
                style={{ 
                  color: statusConfig[app.status].color,
                  backgroundColor: statusConfig[app.status].bg
                }}
              >
                {app.status}
              </span>
            </div>
          ))}
          {applications.length === 0 && (
            <div className="p-12 text-center text-gray-400 text-sm">
              No applications yet
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderApplications = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Applications</h2>
        <button
          onClick={() => { resetForm(); setIsModalOpen(true); }}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-white hover:bg-gray-50 text-gray-700 rounded-md border border-gray-300 transition-colors"
        >
          <Plus size={16} /> New
        </button>
      </div>

      <div className="bg-white rounded-md border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="text-left py-2 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Position</th>
              <th className="text-left py-2 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
              <th className="text-left py-2 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="text-left py-2 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
              <th className="text-left py-2 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="text-left py-2 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</th>
              <th className="text-left py-2 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">URL</th>
              <th className="w-12"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {applications.map(app => (
              <tr key={app.id} className="hover:bg-gray-50 transition-colors group">
                <td className="py-3 px-4">
                  <button
                    onClick={() => setSlideoverApp(app)}
                    className="font-medium text-gray-900 text-sm hover:text-blue-600 text-left"
                  >
                    {app.position}
                  </button>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">{app.company}</td>
                <td className="py-3 px-4 relative">
                  <div
                    onMouseEnter={() => setStatusDropdown(app.id)}
                    onMouseLeave={() => setStatusDropdown(null)}
                    className="relative inline-block"
                  >
                    <button
                      className="px-2 py-0.5 rounded text-xs font-medium cursor-pointer"
                      style={{ 
                        color: statusConfig[app.status].color,
                        backgroundColor: statusConfig[app.status].bg
                      }}
                    >
                      {app.status}
                    </button>
                    {statusDropdown === app.id && (
                      <div className="absolute left-0 top-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-10 min-w-[120px]">
                        {['Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn'].map(status => (
                          <button
                            key={status}
                            onClick={() => handleStatusUpdate(app.id, status)}
                            className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">{app.location || '-'}</td>
                <td className="py-3 px-4 text-sm text-gray-600">{app.dateApplied}</td>
                <td className="py-3 px-4 text-sm text-gray-600">
                  <div className="max-w-xs truncate" title={app.notes}>
                    {app.notes || '-'}
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">
                  {app.url ? (
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    '-'
                  )}
                </td>
                <td className="py-3 px-4 relative">
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === app.id ? null : app.id)}
                    className="p-1 hover:bg-gray-200 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <MoreHorizontal size={16} className="text-gray-500" />
                  </button>
                  {activeDropdown === app.id && (
                    <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-10 min-w-[120px]">
                      <button
                        onClick={() => handleEdit(app)}
                        className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(app.id)}
                        className="w-full text-left px-3 py-1.5 text-sm text-red-600 hover:bg-gray-50"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {applications.length === 0 && (
          <div className="p-12 text-center text-gray-400 text-sm">
            No applications yet. Click "New" to add one.
          </div>
        )}
      </div>
    </div>
  );

  const renderSearch = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Job Search</h2>
        <button
          onClick={searchJobs}
          disabled={isSearching}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-white hover:bg-gray-50 text-gray-700 rounded-md border border-gray-300 transition-colors disabled:opacity-50"
        >
          <Search size={16} /> {isSearching ? 'Searching...' : 'Search'}
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
        <p className="text-xs text-blue-900">
          Demo mode: Showing sample listings. Production version would integrate with LinkedIn, SEEK APIs.
        </p>
      </div>

      <div className="space-y-2">
        {searchResults.map(job => (
          <div key={job.id} className="bg-white rounded-md border border-gray-200 p-4 hover:border-gray-300 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-gray-900">{job.position}</h3>
                  <span className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                    {job.source}
                  </span>
                  {job.status !== 'Not Reviewed' && (
                    <span 
                      className="px-1.5 py-0.5 text-xs rounded font-medium"
                      style={{ 
                        color: job.status === 'Applied' ? statusConfig['Applied'].color : 'rgb(155, 155, 155)',
                        backgroundColor: job.status === 'Applied' ? statusConfig['Applied'].bg : 'rgba(155, 155, 155, 0.1)'
                      }}
                    >
                      {job.status}
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-600 mb-2">{job.company}</div>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign size={12} /> {job.salaryRange}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {job.postedDate}
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <button
                  onClick={() => addFromSearch(job)}
                  disabled={job.status === 'Applied'}
                  className="px-3 py-1 text-xs bg-gray-900 text-white rounded hover:bg-gray-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {job.status === 'Applied' ? 'Applied' : 'Add to Applications'}
                </button>
                <button
                  onClick={() => updateJobStatus(job.id, 'Not Interested')}
                  disabled={job.status !== 'Not Reviewed'}
                  className="px-3 py-1 text-xs bg-white text-gray-700 border border-gray-300 rounded hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Pass
                </button>
              </div>
            </div>
          </div>
        ))}
        {searchResults.length === 0 && !isSearching && (
          <div className="bg-white rounded-md border border-gray-200 p-12 text-center text-gray-400 text-sm">
            Click "Search" to find jobs
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 bottom-0 w-60 border-r border-gray-200 bg-gray-50 p-3">
        <div className="mb-6 px-2 pt-2">
          <h1 className="text-base font-semibold text-gray-900">Job Tracker</h1>
          <p className="text-xs text-gray-500 mt-0.5">Your application hub</p>
        </div>
        <nav className="space-y-0.5">
          <button
            onClick={() => setCurrentPage('dashboard')}
            className={`w-full flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm transition-colors ${
              currentPage === 'dashboard'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:bg-white hover:text-gray-900'
            }`}
          >
            <LayoutDashboard size={16} /> Dashboard
          </button>
          <button
            onClick={() => setCurrentPage('applications')}
            className={`w-full flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm transition-colors ${
              currentPage === 'applications'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:bg-white hover:text-gray-900'
            }`}
          >
            <Briefcase size={16} /> Applications
          </button>
          <button
            onClick={() => setCurrentPage('search')}
            className={`w-full flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm transition-colors ${
              currentPage === 'search'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:bg-white hover:text-gray-900'
            }`}
          >
            <Search size={16} /> Job Search
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-60 p-8">
        <div className="max-w-6xl">
          {currentPage === 'dashboard' && renderDashboard()}
          {currentPage === 'applications' && renderApplications()}
          {currentPage === 'search' && renderSearch()}
        </div>
      </div>

      {/* Modal for Add/Edit Application */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-xl w-full shadow-xl">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900">
                {editingApp ? 'Edit Application' : 'New Application'}
              </h2>
              <button
                onClick={() => { setIsModalOpen(false); resetForm(); }}
                className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Company</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="Company name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Position</label>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="Job title"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  >
                    <option>Applied</option>
                    <option>Interview</option>
                    <option>Offer</option>
                    <option>Rejected</option>
                    <option>Withdrawn</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Date Applied</label>
                  <input
                    type="date"
                    name="dateApplied"
                    value={formData.dateApplied}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                    placeholder="Sydney, NSW"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Salary Range</label>
                  <input
                    type="text"
                    name="salaryRange"
                    value={formData.salaryRange}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                    placeholder="$80k - $100k"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Job URL</label>
                <input
                  type="url"
                  name="url"
                  value={formData.url}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Contact Person</label>
                <input
                  type="text"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="Name - Role"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none"
                  placeholder="Additional notes..."
                />
              </div>
            </div>
            <div className="flex gap-2 p-4 border-t border-gray-200">
              <button
                onClick={handleSubmit}
                className="flex-1 bg-gray-900 text-white py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors"
              >
                {editingApp ? 'Save Changes' : 'Create'}
              </button>
              <button
                onClick={() => { setIsModalOpen(false); resetForm(); }}
                className="px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Slideover for Application Details */}
      {slideoverApp && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black bg-opacity-30" onClick={() => setSlideoverApp(null)} />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-2xl bg-white shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between z-10">
              <h2 className="font-semibold text-gray-900 text-lg">{slideoverApp.position}</h2>
              <button
                onClick={() => setSlideoverApp(null)}
                className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Company */}
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Company</label>
                <input
                  type="text"
                  value={slideoverApp.company}
                  onChange={(e) => handleSlideoverUpdate('company', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>

              {/* Position */}
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Position</label>
                <input
                  type="text"
                  value={slideoverApp.position}
                  onChange={(e) => handleSlideoverUpdate('position', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>

              {/* Status */}
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Status</label>
                <select
                  value={slideoverApp.status}
                  onChange={(e) => handleSlideoverUpdate('status', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                >
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Offer</option>
                  <option>Rejected</option>
                  <option>Withdrawn</option>
                </select>
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Location</label>
                <input
                  type="text"
                  value={slideoverApp.location || ''}
                  onChange={(e) => handleSlideoverUpdate('location', e.target.value)}
                  placeholder="Sydney, NSW"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>

              {/* Salary Range */}
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Salary Range</label>
                <input
                  type="text"
                  value={slideoverApp.salaryRange || ''}
                  onChange={(e) => handleSlideoverUpdate('salaryRange', e.target.value)}
                  placeholder="$80k - $100k"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>

              {/* Date Applied */}
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Date Applied</label>
                <input
                  type="date"
                  value={slideoverApp.dateApplied}
                  onChange={(e) => handleSlideoverUpdate('dateApplied', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>

              {/* Job URL */}
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Job URL</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={slideoverApp.url || ''}
                    onChange={(e) => handleSlideoverUpdate('url', e.target.value)}
                    placeholder="https://..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                  {slideoverApp.url && (
                    <a
                      href={slideoverApp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-gray-700"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>

              {/* Contact Person */}
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Contact Person</label>
                <input
                  type="text"
                  value={slideoverApp.contactPerson || ''}
                  onChange={(e) => handleSlideoverUpdate('contactPerson', e.target.value)}
                  placeholder="Name - Role"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Notes</label>
                <textarea
                  value={slideoverApp.notes || ''}
                  onChange={(e) => handleSlideoverUpdate('notes', e.target.value)}
                  rows="8"
                  placeholder="Add your notes about this application..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
                />
              </div>

              {/* Delete Button */}
              <div className="pt-4 border-t border-gray-200">
                <button
                  onClick={() => handleDelete(slideoverApp.id)}
                  className="w-full px-4 py-2 bg-red-50 text-red-600 rounded-md text-sm font-medium hover:bg-red-100 transition-colors"
                >
                  Delete Application
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobTrackerApp;