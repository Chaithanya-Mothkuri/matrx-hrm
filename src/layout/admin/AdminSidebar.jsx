import {CSidebar,CNav,CNavItem} from '@coreui/react'
import {Link} from 'react-router-dom'

const AdminSidebar = () => {
  return (
    <CSidebar>
          <CNav>
            <CNavItem>
            <Link to="/admin/dashboard">Dashboard</Link>
          </CNavItem>
          <CNavItem>
            <Link to="/admin/employees">Employees</Link>
          </CNavItem>
          <CNavItem>
            <Link to="/admin/attendance">Attendance</Link>
          </CNavItem>
          <CNavItem>
            <Link to="/admin/leave-requests">Leave Requests</Link>
          </CNavItem>
          <CNavItem>
            <Link to="/employee/">Employee</Link>
          </CNavItem>
          </CNav>
        </CSidebar>
  )
}
export default AdminSidebar