import {CSidebar,CNav,CNavItem} from '@coreui/react'
import {Link} from 'react-router-dom'
const EmployeeSidebar = () => {
  return (
    <CSidebar>
          <CNav>
            <CNavItem>
            <Link to="/employee/dashboard">Dashboard</Link>
          </CNavItem>
          <CNavItem>
            <Link to="/employee/profile">Profile</Link>
          </CNavItem>
          <CNavItem>
            <Link to="/employee/attendance">Attendance</Link>
          </CNavItem>
          <CNavItem>
            <Link to="/employee/apply-leave">Apply Leave</Link>
          </CNavItem>
          <CNavItem>
            <Link to="/employee/leave-history">Leave History</Link>
          </CNavItem>
          <CNavItem>
            <Link to="/admin/">Admin</Link>
          </CNavItem>
          </CNav>
        </CSidebar>
  )
}
export default EmployeeSidebar