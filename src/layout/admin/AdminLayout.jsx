import {Outlet} from 'react-router-dom'

import Header from '../../components/common/Header'
import AdminSidebar from './AdminSidebar'
const AdminLayout = () => {
  return (
    <>
        <Header userName="Admin Name" role="Admin"/>
        <AdminSidebar />
        <Outlet />
    </>
    )
}

export default AdminLayout