import { CCol, CRow } from "@coreui/react"
import SummaryCard from "../../components/common/SummaryCard"

const Dashboard = () => {
  return (
    <div>
      <h1>Employee Dashboard</h1>
      <p>Welcome Back!</p>
      <CRow>
         <CCol md={6} lg={3}>
          <SummaryCard title="Total Working Days" value="22" />
         </CCol>
        <CCol md={6} lg={3}>
          <SummaryCard title="Present Days" value="18" />
        </CCol>
        <CCol md={6} lg={3}>
          <SummaryCard title="Leave Balance" value="12" />
        </CCol>
        <CCol md={6} lg={3}>
          <SummaryCard title="Pending Leave Requests" value="2" />
        </CCol>
      </CRow>
    </div>
  )
}

export default Dashboard