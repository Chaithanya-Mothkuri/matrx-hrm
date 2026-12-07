import { CCol, CRow } from "@coreui/react"
import SummaryCard from "../../components/common/SummaryCard"
const Dashboard = () => {
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Welcome Back!</p>
      <CRow>
         <CCol md={6} lg={3}>
          <SummaryCard title="Total Employees" value="50" />
         </CCol>
        <CCol md={6} lg={3}>
          <SummaryCard title="Present Today" value="42" />
        </CCol>
        <CCol md={6} lg={3}>
          <SummaryCard title="Pending Leave Requests" value="5" />
        </CCol>
        <CCol md={6} lg={3}>
          <SummaryCard title="Employees on Leave" value="3" />
        </CCol>
      </CRow>
    </div>
  )
}

export default Dashboard
            