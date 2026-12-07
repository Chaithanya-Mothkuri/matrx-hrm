import {Outlet} from 'react-router-dom'

import Header from '../../components/common/Header'
import EmployeeSidebar from './EmployeeSidebar'

const EmployeeLayout = () => {
  return (
    <>
        <Header userName="Employee Name" role="Employee"/>
        <EmployeeSidebar />
        <Outlet />
    </>
    )
}

export default EmployeeLayout