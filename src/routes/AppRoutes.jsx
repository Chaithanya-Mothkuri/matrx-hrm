import {Routes, Route} from 'react-router-dom'
import Login from '../pages/auth/Login'
import EmployeeLayout from '../layout/employee/EmployeeLayout'
import EmployeeDashboard from '../pages/employee/Dashboard'
import AdminLayout from '../layout/admin/AdminLayout'
import AdminDashboard from '../pages/admin/Dashboard'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/employee" element={<EmployeeLayout />}>
        <Route index element={<EmployeeDashboard />} />
      </Route>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes