import { User, BookOpen, Calendar, Award, Mail, Phone, MapPin, Clock } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useGetQuery } from '../../api/apiSlice';

const DashboardComponent = () => {
  const {data : teacherData} = useGetQuery({
    path : "/teacher/get-teacher"
  })
  
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });

  const statsCards = [
    {
      title: "Active Classes",
      value: teacherData?.data?.batch_count || 0,
      icon: <BookOpen className="w-6 h-6" />,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Experience",
      value: `${teacherData?.data?.experience || 0} Years`,
      icon: <Award className="w-6 h-6" />,
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Total Students",
      value: teacherData?.data?.classes?.reduce((acc, cls) => acc + (cls.students_count || 0), 0) || 0,
      icon: <User className="w-6 h-6" />,
      color: "from-green-500 to-green-600"
    }
  ];



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="w-11/12 mx-auto">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-[#014376] to-[#0165a8] rounded-2xl shadow-xl p-8 mb-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Welcome back, {teacherData?.data?.first_name || 'Teacher'}! 👋
              </h1>
              <p className="text-blue-100 text-lg">
                Here's your dashboard overview
              </p>
              <div className="mt-4 flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{currentDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{currentTime}</span>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                {teacherData?.data?.avatar?.file_url ? (
                  <img 
                    src={teacherData?.data?.avatar.file_url} 
                    alt="Profile" 
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="w-12 h-12" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Profile Card & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Profile Card */}
          <div className="lg:col-span-1 bg-white rounded-2xl shadow-lg p-6">
            <div className="flex flex-col items-center">
              <div className="relative mb-4">
                {teacherData?.data?.avatar?.file_url ? (
                  <img
                    src={teacherData?.data?.avatar.file_url}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover border-4 border-[#014376]"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#014376] to-[#0165a8] flex items-center justify-center border-4 border-white shadow-lg">
                    <User className="w-16 h-16 text-white" />
                  </div>
                )}
                <div className={`absolute bottom-0 right-0 w-6 h-6 rounded-full border-4 border-white ${
                  teacherData?.data?.active_status === "1" ? "bg-green-500" : "bg-gray-400"
                }`}></div>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-1">
                {teacherData?.data?.first_name || ''} {teacherData?.data?.last_name || ''}
              </h2>
              <p className="text-[#014376] font-semibold mb-4">
                {teacherData?.data?.designation || 'Teacher'}
              </p>
              
              <div className="w-full space-y-3">
                {teacherData?.data?.email && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Mail className="w-5 h-5 text-[#014376]" />
                    <span className="text-sm truncate">{teacherData?.data?.email}</span>
                  </div>
                )}
                {teacherData?.data?.contact && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Phone className="w-5 h-5 text-[#014376]" />
                    <span className="text-sm">{teacherData?.data?.contact}</span>
                  </div>
                )}
                {teacherData?.data?.city && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <MapPin className="w-5 h-5 text-[#014376]" />
                    <span className="text-sm">{teacherData?.data?.city}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
            {statsCards.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-4`}>
                  {stat.icon}
                </div>
                <h3 className="text-gray-500 text-sm font-medium mb-1">
                  {stat.title}
                </h3>
                <p className="text-2xl font-bold text-gray-800">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Qualification Card */}
          {teacherData?.data?.qualification && (
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Award className="w-6 h-6 text-[#014376]" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Qualification</h3>
              </div>
              <p className="text-gray-600 text-lg">
                {teacherData?.data?.qualification}
              </p>
            </div>
          )}

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Quick Actions</h3>
            </div>
            <div className="space-y-3">
              <button className="w-full py-3 bg-gradient-to-r from-[#014376] to-[#0165a8] text-white rounded-lg font-semibold hover:opacity-90 transition-opacity">
                View My Classes
              </button>
              <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                View Schedule
              </button>
            </div>
          </div>
        </div>

        {/* Motivational Quote */}
        <div className="mt-8">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white text-center shadow-lg">
            <p className="text-2xl font-bold mb-2">
              "The mediocre teacher tells. The good teacher explains. The superior teacher demonstrates. The great teacher inspires."
            </p>
            <p className="text-sm opacity-90">- William Arthur Ward</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardComponent;