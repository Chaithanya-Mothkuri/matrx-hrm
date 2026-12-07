import {Routes, Route} from 'react-router-dom'
import Login from '../pages/auth/Login'
import EmployeeLayout from '../layout/employee/EmployeeLayout'
import EmployeeDashboard from '../pages/employee/Dashboard'
import EmployeeProfile from '../pages/employee/Profile'
import EmployeeAttendance from '../pages/employee/Attendance'
import ApplyLeave from '../pages/employee/ApplyLeave'
import AdminLayout from '../layout/admin/AdminLayout'
import AdminDashboard from '../pages/admin/Dashboard'
import AdminAttendance from '../pages/admin/Attendance'
import EmployeesList from '../pages/admin/Employees'
import LeaveRequests from '../pages/admin/LeaveRequests'
import LeaveHistory from '../pages/employee/LeaveHistory'


const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/employee" element={<EmployeeLayout />}>
        <Route index element={<EmployeeDashboard />} />
        <Route path="dashboard" element={<EmployeeDashboard />} />
        <Route path="profile" element={<EmployeeProfile />} />
        <Route path="attendance" element={<EmployeeAttendance />} />
        <Route path="apply-leave" element={<ApplyLeave />} />
        <Route path="leave-history" element={<LeaveHistory />} />
      </Route>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="attendance" element={<AdminAttendance />} />
        <Route path="employees" element={<EmployeesList />} />
        <Route path="leave-requests" element={<LeaveRequests />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes