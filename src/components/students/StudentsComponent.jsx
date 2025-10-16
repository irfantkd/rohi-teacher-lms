import React, { useMemo } from 'react'
import Header from '../ui/Header'
import Table from '../ui/Table'
import { useGetQuery } from '../../api/apiSlice'
import { GraduationCap } from 'lucide-react'
import { useSelector } from 'react-redux'
import { selectCurrentUser } from '../../features/auth/authSlice'

const columns = [
  "Name", "Course Name", "Class name", "Batch Name", "Status"
]

const StudentsComponent = () => {
  // Get logged-in user info
  const currentUser = useSelector(selectCurrentUser);
  const userRole = currentUser?.role;
  const teacherName = `${currentUser?.first_name || ''} ${currentUser?.last_name || ''}`.trim();

  console.log("Current User:", currentUser);
  console.log("User Role:", userRole);
  console.log("Teacher Name:", teacherName);

  const { data: students } = useGetQuery({
    path: "admin/students"
  })

  console.log("All Students:", students);

  // FRONTEND FILTERING: Filter students by teacher_name
  const filteredStudents = useMemo(() => {
    if (!students?.data) return [];

    // If user is admin, show all students
    if (userRole === 'admin') {
      return students.data;
    }

    // If user is teacher, show only their students
    if (userRole === 'teacher' && teacherName) {
      const filtered = students.data.filter(
        (student) => student.teacher_name === teacherName
      );
      console.log(`Filtered ${filtered.length} students for teacher "${teacherName}"`);
      return filtered;
    }

    // Default: return all (or empty for other roles)
    return students.data;
  }, [students, userRole, teacherName]);

  console.log("Filtered Students:", filteredStudents);

  // Map filtered students to table format
  const mappedData = filteredStudents?.map((student) => ({
    id: student?.id,
    name: student?.first_name + " " + student?.last_name,
    "course name": student?.course,
    "class name": student?.class_name,
    "batch name": student?.batch_name,
    status: student?.status || "Pending",
  }));

  return (
    <div className='w-11/12 mx-auto'>
      <Header
        title={userRole === 'teacher' ? "My Students" : "Students"}
        icon={<GraduationCap />}
        TotalCategories={mappedData?.length}
      />
      <Table
        columns={columns}
        data={mappedData || []}
        TableHeadingAction={true}
        sourceComponent='StudentsComponent'
      />
    </div>
  )
}

export default StudentsComponent