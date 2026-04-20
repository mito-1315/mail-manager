import { Mail, Search, Star, Calendar, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useState, useRef, useEffect } from 'react';
import { DayPicker, CaptionProps } from 'react-day-picker';
import { format } from 'date-fns';
import 'react-day-picker/dist/style.css';

interface Sender {
  id: string;
  name: string;
  email: string;
  emailCount: number;
  lastActivity: string;
  icon: string;
  color: string;
  starred: boolean;
}

type SenderGroup = 'all' | 'important' | 'regular';

// Helper function to parse lastActivity text into a Date
const parseLastActivity = (activityText: string): Date => {
  const today = new Date(2026, 3, 20); // April 20, 2026
  const text = activityText.toLowerCase();

  if (text.includes('today') || text.includes('toitte')) {
    return new Date(today);
  } else if (text.includes('yesterday') || text.includes('festerday')) {
    const date = new Date(today);
    date.setDate(date.getDate() - 1);
    return date;
  } else if (text.includes('hour')) {
    return new Date(today);
  } else if (text.includes('day')) {
    const match = text.match(/(\d+)\s*day/);
    const days = match ? parseInt(match[1]) : 1;
    const date = new Date(today);
    date.setDate(date.getDate() - days);
    return date;
  } else if (text.includes('week')) {
    const match = text.match(/(\d+)\s*week/);
    const weeks = match ? parseInt(match[1]) : 1;
    const date = new Date(today);
    date.setDate(date.getDate() - (weeks * 7));
    return date;
  }

  return new Date(today);
};

const mockSenders: Sender[] = [
  {
    id: '1',
    name: 'Amazon',
    email: 'no-reply@amazon.com',
    emailCount: 876,
    lastActivity: 'Last: 2 days ago',
    icon: '📦',
    color: '#FF9900',
    starred: true,
  },
  {
    id: '2',
    name: 'LinkedIn',
    email: 'messages-noreply@linkedin.com',
    emailCount: 502,
    lastActivity: 'Last: 1 day ago',
    icon: '💼',
    color: '#0A66C2',
    starred: false,
  },
  {
    id: '3',
    name: 'Facebook',
    email: 'notification@facebookmail.com',
    emailCount: 378,
    lastActivity: 'Last: 1 hour ago',
    icon: '👤',
    color: '#1877F2',
    starred: false,
  },
  {
    id: '4',
    name: 'YouTube',
    email: 'noreply@youtube.com',
    emailCount: 194,
    lastActivity: 'Last: 3 days ago',
    icon: '▶️',
    color: '#FF0000',
    starred: false,
  },
  {
    id: '5',
    name: 'Slack',
    email: 'feedback@slack.com',
    emailCount: 132,
    lastActivity: 'Last: 3 days ago',
    icon: '💬',
    color: '#4A154B',
    starred: false,
  },
  {
    id: '6',
    name: 'Udemy',
    email: 'no-reply@udemy.com',
    emailCount: 118,
    lastActivity: 'Yesterday',
    icon: '🎓',
    color: '#A435F0',
    starred: false,
  },
  {
    id: '7',
    name: 'Twitter',
    email: 'info@twitter.com',
    emailCount: 105,
    lastActivity: 'Today',
    icon: '🐦',
    color: '#1DA1F2',
    starred: false,
  },
  {
    id: '8',
    name: 'Medium',
    email: 'noreply@medium.com',
    emailCount: 84,
    lastActivity: 'Yesterday',
    icon: 'M',
    color: '#000000',
    starred: false,
  },
  {
    id: '9',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@gmail.com',
    emailCount: 45,
    lastActivity: 'Last: 1 day ago',
    icon: '👤',
    color: '#4285F4',
    starred: false,
  },
  {
    id: '10',
    name: 'Diya Patel',
    email: 'diya.patel@yahoo.com',
    emailCount: 32,
    lastActivity: 'Last: 3 days ago',
    icon: '👤',
    color: '#6001D2',
    starred: false,
  },
  {
    id: '11',
    name: 'Rohan Verma',
    email: 'rohan.verma@outlook.com',
    emailCount: 28,
    lastActivity: 'Last: 2 days ago',
    icon: '👤',
    color: '#0078D4',
    starred: true,
  },
  {
    id: '12',
    name: 'Sneha Iyer',
    email: 'sneha.iyer@gmail.com',
    emailCount: 56,
    lastActivity: 'Yesterday',
    icon: '👤',
    color: '#4285F4',
    starred: false,
  },
  {
    id: '13',
    name: 'Arjun Nair',
    email: 'arjun.nair@protonmail.com',
    emailCount: 19,
    lastActivity: 'Last: 5 days ago',
    icon: '👤',
    color: '#6D4AFF',
    starred: false,
  },
  {
    id: '14',
    name: 'Meera Reddy',
    email: 'meera.reddy@gmail.com',
    emailCount: 41,
    lastActivity: 'Last: 1 day ago',
    icon: '👤',
    color: '#4285F4',
    starred: true,
  },
  {
    id: '15',
    name: 'Karthik Raj',
    email: 'karthik.raj@yahoo.com',
    emailCount: 37,
    lastActivity: 'Last: 4 days ago',
    icon: '👤',
    color: '#6001D2',
    starred: false,
  },
  {
    id: '16',
    name: 'Ananya Gupta',
    email: 'ananya.gupta@outlook.com',
    emailCount: 63,
    lastActivity: 'Last: 2 hours ago',
    icon: '👤',
    color: '#0078D4',
    starred: false,
  },
  {
    id: '17',
    name: 'Rahul Mehta',
    email: 'rahul.mehta@gmail.com',
    emailCount: 72,
    lastActivity: 'Today',
    icon: '👤',
    color: '#4285F4',
    starred: true,
  },
  {
    id: '18',
    name: 'Priya Singh',
    email: 'priya.singh@yahoo.com',
    emailCount: 24,
    lastActivity: 'Last: 1 week ago',
    icon: '👤',
    color: '#6001D2',
    starred: false,
  },
  {
    id: '19',
    name: 'Aditya Kulkarni',
    email: 'aditya.kulkarni@gmail.com',
    emailCount: 88,
    lastActivity: 'Yesterday',
    icon: '👤',
    color: '#4285F4',
    starred: false,
  },
  {
    id: '20',
    name: 'Kavya Nair',
    email: 'kavya.nair@outlook.com',
    emailCount: 51,
    lastActivity: 'Last: 3 days ago',
    icon: '👤',
    color: '#0078D4',
    starred: false,
  },
  {
    id: '21',
    name: 'Vikram Joshi',
    email: 'vikram.joshi@yahoo.com',
    emailCount: 35,
    lastActivity: 'Last: 6 days ago',
    icon: '👤',
    color: '#6001D2',
    starred: false,
  },
  {
    id: '22',
    name: 'Pooja Shah',
    email: 'pooja.shah@gmail.com',
    emailCount: 47,
    lastActivity: 'Last: 2 days ago',
    icon: '👤',
    color: '#4285F4',
    starred: true,
  },
  {
    id: '23',
    name: 'Nikhil Bansal',
    email: 'nikhil.bansal@protonmail.com',
    emailCount: 16,
    lastActivity: 'Last: 1 week ago',
    icon: '👤',
    color: '#6D4AFF',
    starred: false,
  },
  {
    id: '24',
    name: 'Neha Kapoor',
    email: 'neha.kapoor@gmail.com',
    emailCount: 59,
    lastActivity: 'Yesterday',
    icon: '👤',
    color: '#4285F4',
    starred: false,
  },
  {
    id: '25',
    name: 'Suresh Kumar',
    email: 'suresh.kumar@yahoo.com',
    emailCount: 22,
    lastActivity: 'Last: 5 days ago',
    icon: '👤',
    color: '#6001D2',
    starred: false,
  },
  {
    id: '26',
    name: 'Lakshmi Devi',
    email: 'lakshmi.devi@outlook.com',
    emailCount: 31,
    lastActivity: 'Last: 3 days ago',
    icon: '👤',
    color: '#0078D4',
    starred: false,
  },
  {
    id: '27',
    name: 'Manoj Yadav',
    email: 'manoj.yadav@gmail.com',
    emailCount: 68,
    lastActivity: 'Last: 1 day ago',
    icon: '👤',
    color: '#4285F4',
    starred: true,
  },
  {
    id: '28',
    name: 'Deepika Rao',
    email: 'deepika.rao@yahoo.com',
    emailCount: 26,
    lastActivity: 'Last: 4 days ago',
    icon: '👤',
    color: '#6001D2',
    starred: false,
  },
  {
    id: '29',
    name: 'Sanjay Pillai',
    email: 'sanjay.pillai@gmail.com',
    emailCount: 53,
    lastActivity: 'Today',
    icon: '👤',
    color: '#4285F4',
    starred: false,
  },
  {
    id: '30',
    name: 'Harini Krishnan',
    email: 'harini.krishnan@outlook.com',
    emailCount: 44,
    lastActivity: 'Last: 2 days ago',
    icon: '👤',
    color: '#0078D4',
    starred: false,
  },
  {
    id: '31',
    name: 'Vigneshwaran S',
    email: 'vignesh.s@gmail.com',
    emailCount: 39,
    lastActivity: 'Yesterday',
    icon: '👤',
    color: '#4285F4',
    starred: false,
  },
  {
    id: '32',
    name: 'Ashwin Prakash',
    email: 'ashwin.prakash@yahoo.com',
    emailCount: 21,
    lastActivity: 'Last: 1 week ago',
    icon: '👤',
    color: '#6001D2',
    starred: false,
  },
  {
    id: '33',
    name: 'Shruti Mishra',
    email: 'shruti.mishra@gmail.com',
    emailCount: 77,
    lastActivity: 'Last: 3 hours ago',
    icon: '👤',
    color: '#4285F4',
    starred: true,
  },
  {
    id: '34',
    name: 'Tarun Saxena',
    email: 'tarun.saxena@outlook.com',
    emailCount: 48,
    lastActivity: 'Last: 4 days ago',
    icon: '👤',
    color: '#0078D4',
    starred: false,
  },
  {
    id: '35',
    name: 'Gaurav Choudhary',
    email: 'gaurav.choudhary@gmail.com',
    emailCount: 34,
    lastActivity: 'Last: 2 days ago',
    icon: '👤',
    color: '#4285F4',
    starred: false,
  },
  {
    id: '36',
    name: 'Aishwarya Menon',
    email: 'aishwarya.menon@yahoo.com',
    emailCount: 29,
    lastActivity: 'Last: 5 days ago',
    icon: '👤',
    color: '#6001D2',
    starred: false,
  },
  {
    id: '37',
    name: 'Rohit Shetty',
    email: 'rohit.shetty@gmail.com',
    emailCount: 65,
    lastActivity: 'Yesterday',
    icon: '👤',
    color: '#4285F4',
    starred: false,
  },
  {
    id: '38',
    name: 'Tanya Arora',
    email: 'tanya.arora@outlook.com',
    emailCount: 42,
    lastActivity: 'Last: 3 days ago',
    icon: '👤',
    color: '#0078D4',
    starred: true,
  },
  {
    id: '39',
    name: 'Kiran Das',
    email: 'kiran.das@gmail.com',
    emailCount: 36,
    lastActivity: 'Last: 1 day ago',
    icon: '👤',
    color: '#4285F4',
    starred: false,
  },
  {
    id: '40',
    name: 'Swathi R',
    email: 'swathi.r@yahoo.com',
    emailCount: 27,
    lastActivity: 'Last: 6 days ago',
    icon: '👤',
    color: '#6001D2',
    starred: false,
  },
  {
    id: '41',
    name: 'Abhishek Jain',
    email: 'abhishek.jain@gmail.com',
    emailCount: 81,
    lastActivity: 'Today',
    icon: '👤',
    color: '#4285F4',
    starred: false,
  },
  {
    id: '42',
    name: 'Ritu Agarwal',
    email: 'ritu.agarwal@outlook.com',
    emailCount: 55,
    lastActivity: 'Last: 2 days ago',
    icon: '👤',
    color: '#0078D4',
    starred: false,
  },
  {
    id: '43',
    name: 'Naveen Kumar',
    email: 'naveen.kumar@gmail.com',
    emailCount: 49,
    lastActivity: 'Yesterday',
    icon: '👤',
    color: '#4285F4',
    starred: false,
  },
  {
    id: '44',
    name: 'Bhavana Shetty',
    email: 'bhavana.shetty@yahoo.com',
    emailCount: 33,
    lastActivity: 'Last: 4 days ago',
    icon: '👤',
    color: '#6001D2',
    starred: false,
  },
  {
    id: '45',
    name: 'Prakash N',
    email: 'prakash.n@gmail.com',
    emailCount: 62,
    lastActivity: 'Last: 1 day ago',
    icon: '👤',
    color: '#4285F4',
    starred: true,
  },
  {
    id: '46',
    name: 'Monika Saini',
    email: 'monika.saini@outlook.com',
    emailCount: 38,
    lastActivity: 'Last: 3 days ago',
    icon: '👤',
    color: '#0078D4',
    starred: false,
  },
  {
    id: '47',
    name: 'Ajay Singh',
    email: 'ajay.singh@gmail.com',
    emailCount: 70,
    lastActivity: 'Yesterday',
    icon: '👤',
    color: '#4285F4',
    starred: false,
  },
  {
    id: '48',
    name: 'Divya Shankar',
    email: 'divya.shankar@yahoo.com',
    emailCount: 25,
    lastActivity: 'Last: 5 days ago',
    icon: '👤',
    color: '#6001D2',
    starred: false,
  },
];

export default function InboxPage() {
  const navigate = useNavigate();
  const [senders, setSenders] = useState(mockSenders);
  const [selectAll, setSelectAll] = useState(false);
  const [selectedSenders, setSelectedSenders] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [senderGroup, setSenderGroup] = useState<SenderGroup>('all');
  const [showGroupDropdown, setShowGroupDropdown] = useState(false);
  const [startDate, setStartDate] = useState<Date>(new Date(2024, 3, 1));
  const [endDate, setEndDate] = useState<Date>(new Date(2026, 3, 30));
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  const [showStartYearPicker, setShowStartYearPicker] = useState(false);
  const [showEndYearPicker, setShowEndYearPicker] = useState(false);
  const [startYearOffset, setStartYearOffset] = useState(0);
  const [endYearOffset, setEndYearOffset] = useState(0);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const startPickerRef = useRef<HTMLDivElement>(null);
  const endPickerRef = useRef<HTMLDivElement>(null);
  const groupDropdownRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    navigate('/');
  };

  // Filter senders based on search query, group, and date
  const filteredSenders = senders.filter(sender => {
    // Apply search filter
    const matchesSearch = sender.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          sender.email.toLowerCase().includes(searchQuery.toLowerCase());

    // Apply group filter
    const matchesGroup = senderGroup === 'all' ||
                         (senderGroup === 'important' && sender.starred) ||
                         (senderGroup === 'regular' && !sender.starred);

    // Apply date filter
    const activityDate = parseLastActivity(sender.lastActivity);
    const matchesDate = activityDate >= startDate && activityDate <= endDate;

    return matchesSearch && matchesGroup && matchesDate;
  });

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedSenders(new Set());
    } else {
      // Only select senders from the currently filtered list
      setSelectedSenders(new Set(filteredSenders.map(s => s.id)));
    }
    setSelectAll(!selectAll);
  };

  const toggleSender = (id: string) => {
    const newSelected = new Set(selectedSenders);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedSenders(newSelected);
    setSelectAll(newSelected.size === filteredSenders.length);
  };

  const toggleStar = (id: string) => {
    setSenders(senders.map(sender =>
      sender.id === id ? { ...sender, starred: !sender.starred } : sender
    ));
  };

  const totalEmails = filteredSenders.reduce((sum, sender) => sum + sender.emailCount, 0);

  const CustomCaption = ({
    displayMonth,
    onYearClick,
    onPrevMonth,
    onNextMonth
  }: {
    displayMonth: Date;
    onYearClick: () => void;
    onPrevMonth: () => void;
    onNextMonth: () => void;
  }) => {
    return (
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <button
          type="button"
          onClick={onPrevMonth}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onYearClick();
          }}
          className="font-medium text-gray-900 hover:bg-gray-100 px-3 py-1.5 rounded transition-colors"
        >
          {format(displayMonth, 'MMMM yyyy')}
        </button>
        <button
          type="button"
          onClick={onNextMonth}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    );
  };

  const YearPicker = ({
    currentYear,
    onYearSelect,
    yearOffset,
    onPrevYears,
    onNextYears
  }: {
    currentYear: number;
    onYearSelect: (year: number) => void;
    yearOffset: number;
    onPrevYears: () => void;
    onNextYears: () => void;
  }) => {
    const baseYear = currentYear + (yearOffset * 12);
    const years = Array.from({ length: 12 }, (_, i) => baseYear - 5 + i);

    return (
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <button
            type="button"
            onClick={onPrevYears}
            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="text-sm font-medium text-gray-700">
            {years[0]} - {years[years.length - 1]}
          </div>
          <button
            type="button"
            onClick={onNextYears}
            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {years.map((year) => (
            <button
              key={year}
              type="button"
              onClick={() => onYearSelect(year)}
              className={`px-4 py-2.5 rounded-lg font-medium transition-all ${
                year === currentYear
                  ? 'bg-blue-600 text-white shadow-sm hover:bg-blue-700'
                  : 'bg-white border border-gray-200 text-gray-700 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              {year}
            </button>
          ))}
        </div>
      </div>
    );
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (startPickerRef.current && !startPickerRef.current.contains(event.target as Node)) {
        setShowStartPicker(false);
      }
      if (endPickerRef.current && !endPickerRef.current.contains(event.target as Node)) {
        setShowEndPicker(false);
      }
      if (groupDropdownRef.current && !groupDropdownRef.current.contains(event.target as Node)) {
        setShowGroupDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-end mb-8">
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">mito@example.com</span>
            <button
              onClick={handleLogout}
              className="text-blue-600 hover:text-blue-700 text-sm"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl mb-8">Your Inbox, Organized.</h1>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search senders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <div className="relative" ref={startPickerRef}>
                <input
                  type="text"
                  value={format(startDate, 'MM/dd/yyyy')}
                  readOnly
                  onClick={() => {
                    setShowStartPicker(!showStartPicker);
                    setShowEndPicker(false);
                  }}
                  className="w-24 px-3 py-2 border border-gray-300 rounded-lg text-sm cursor-pointer hover:bg-gray-50"
                />
                {showStartPicker && (
                  <>
                    <div className="md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40" onClick={() => setShowStartPicker(false)} />
                    <div className="fixed md:absolute left-1/2 top-1/2 md:left-0 md:top-full -translate-x-1/2 -translate-y-1/2 md:translate-x-0 md:translate-y-0 md:mt-2 z-50 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden min-w-[320px]">
                    {showStartYearPicker ? (
                      <YearPicker
                        currentYear={startDate.getFullYear()}
                        yearOffset={startYearOffset}
                        onYearSelect={(year) => {
                          const newDate = new Date(startDate);
                          newDate.setFullYear(year);
                          setStartDate(newDate);
                          setShowStartYearPicker(false);
                          setStartYearOffset(0);
                        }}
                        onPrevYears={() => setStartYearOffset(startYearOffset - 1)}
                        onNextYears={() => setStartYearOffset(startYearOffset + 1)}
                      />
                    ) : (
                      <DayPicker
                        mode="single"
                        selected={startDate}
                        month={startDate}
                        onMonthChange={setStartDate}
                        onSelect={(date) => {
                          if (date) {
                            setStartDate(date);
                            setShowStartPicker(false);
                            setShowStartYearPicker(false);
                          }
                        }}
                        components={{
                          Caption: (props) => (
                            <CustomCaption
                              displayMonth={props.displayMonth}
                              onYearClick={() => setShowStartYearPicker(true)}
                              onPrevMonth={() => {
                                const newDate = new Date(startDate);
                                newDate.setMonth(newDate.getMonth() - 1);
                                setStartDate(newDate);
                              }}
                              onNextMonth={() => {
                                const newDate = new Date(startDate);
                                newDate.setMonth(newDate.getMonth() + 1);
                                setStartDate(newDate);
                              }}
                            />
                          ),
                        }}
                      />
                    )}
                  </div>
                  </>
                )}
              </div>
              <span className="text-gray-400">-</span>
              <div className="relative" ref={endPickerRef}>
                <input
                  type="text"
                  value={format(endDate, 'MM/dd/yyyy')}
                  readOnly
                  onClick={() => {
                    setShowEndPicker(!showEndPicker);
                    setShowStartPicker(false);
                  }}
                  className="w-24 px-3 py-2 border border-gray-300 rounded-lg text-sm cursor-pointer hover:bg-gray-50"
                />
                {showEndPicker && (
                  <>
                    <div className="md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40" onClick={() => setShowEndPicker(false)} />
                    <div className="fixed md:absolute left-1/2 top-1/2 md:left-0 md:top-full -translate-x-1/2 -translate-y-1/2 md:translate-x-0 md:translate-y-0 md:mt-2 z-50 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden min-w-[320px]">
                    {showEndYearPicker ? (
                      <YearPicker
                        currentYear={endDate.getFullYear()}
                        yearOffset={endYearOffset}
                        onYearSelect={(year) => {
                          const newDate = new Date(endDate);
                          newDate.setFullYear(year);
                          setEndDate(newDate);
                          setShowEndYearPicker(false);
                          setEndYearOffset(0);
                        }}
                        onPrevYears={() => setEndYearOffset(endYearOffset - 1)}
                        onNextYears={() => setEndYearOffset(endYearOffset + 1)}
                      />
                    ) : (
                      <DayPicker
                        mode="single"
                        selected={endDate}
                        month={endDate}
                        onMonthChange={setEndDate}
                        onSelect={(date) => {
                          if (date) {
                            setEndDate(date);
                            setShowEndPicker(false);
                            setShowEndYearPicker(false);
                          }
                        }}
                        components={{
                          Caption: (props) => (
                            <CustomCaption
                              displayMonth={props.displayMonth}
                              onYearClick={() => setShowEndYearPicker(true)}
                              onPrevMonth={() => {
                                const newDate = new Date(endDate);
                                newDate.setMonth(newDate.getMonth() - 1);
                                setEndDate(newDate);
                              }}
                              onNextMonth={() => {
                                const newDate = new Date(endDate);
                                newDate.setMonth(newDate.getMonth() + 1);
                                setEndDate(newDate);
                              }}
                            />
                          ),
                        }}
                      />
                    )}
                  </div>
                  </>
                )}
              </div>
            </div>
            <button
              onClick={() => {
                if (selectedSenders.size > 0) {
                  setShowDeleteModal(true);
                }
              }}
              disabled={selectedSenders.size === 0}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Delete Emails
            </button>
          </div>
        </div>

        {/* Senders List */}
        <div className="bg-white rounded-lg shadow-sm">
          {/* Select All Header */}
          <div className="border-b border-gray-200 px-6 py-3">
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectAll}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm">Select All</span>
              </label>
              <div className="relative" ref={groupDropdownRef}>
                <button
                  onClick={() => setShowGroupDropdown(!showGroupDropdown)}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <span>
                    {senderGroup === 'all' && 'All'}
                    {senderGroup === 'important' && 'Important senders'}
                    {senderGroup === 'regular' && 'Regular senders'}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>
                {showGroupDropdown && (
                  <div className="absolute top-full mt-1 left-0 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[160px] z-50">
                    <button
                      onClick={() => {
                        setSenderGroup('all');
                        setShowGroupDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                        senderGroup === 'all' ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                      }`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => {
                        setSenderGroup('important');
                        setShowGroupDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                        senderGroup === 'important' ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                      }`}
                    >
                      Important senders
                    </button>
                    <button
                      onClick={() => {
                        setSenderGroup('regular');
                        setShowGroupDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                        senderGroup === 'regular' ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                      }`}
                    >
                      Regular senders
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sender Items */}
          <div className="divide-y divide-gray-200 max-h-[640px] overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300/60 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400/70">
            {filteredSenders.map((sender) => (
              <div
                key={sender.id}
                className="px-6 py-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    checked={selectedSenders.has(sender.id)}
                    onChange={() => toggleSender(sender.id)}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <div className="w-40">
                    <div className="text-sm">{sender.name}</div>
                    <div className="text-xs text-gray-500">
                      {sender.emailCount.toLocaleString()} emails
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-gray-600 truncate">
                      {sender.email}
                    </div>
                  </div>
                  <div className="hidden md:block text-sm text-gray-500 mr-4 whitespace-nowrap">
                    {sender.lastActivity}
                  </div>
                  <button
                    onClick={() => toggleStar(sender.id)}
                    className="text-gray-400 hover:text-yellow-500 transition-colors"
                  >
                    <Star
                      className="w-5 h-5"
                      fill={sender.starred ? '#EAB308' : 'none'}
                      stroke={sender.starred ? '#EAB308' : 'currentColor'}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 px-6 py-3 text-sm text-gray-600">
            {filteredSenders.length} senders • {totalEmails.toLocaleString()} emails
          </div>
        </div>

        {/* Page Footer */}
        <footer className="mt-12 border-t border-gray-200 pt-8 pb-6">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-6">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-pink-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a
                href="mailto:off.mithu1315@gmail.com"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
            <div className="text-sm text-gray-600">
              <a href="mailto:off.mithu1315@gmail.com" className="hover:text-blue-600 transition-colors">
                off.mithu1315@gmail.com
              </a>
            </div>
            <div className="text-xs text-gray-500">
              © 2026 Mail Manager. All rights reserved.
            </div>
          </div>
        </footer>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-md flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[80vh] flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl">Confirm Deletion</h2>
            </div>

            <div className="px-6 py-4 overflow-y-auto flex-1">
              <p className="text-sm text-gray-600 mb-4">
                The following Mail IDs will be deleted:
              </p>
              <div className="bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto border border-gray-200 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300/60 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-transparent hover:[&::-webkit-scrollbar-thumb]:bg-gray-400/70">
                <ul className="space-y-2">
                  {Array.from(selectedSenders).map((senderId) => {
                    const sender = senders.find(s => s.id === senderId);
                    return (
                      <li key={senderId} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="text-gray-400">•</span>
                        <div>
                          <div className="font-medium">Mail ID: {senderId}</div>
                          {sender && (
                            <div className="text-xs text-gray-500">
                              {sender.name} ({sender.email}) - {sender.emailCount.toLocaleString()} emails
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedSenders(new Set());
                  setSelectAll(false);
                }}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
