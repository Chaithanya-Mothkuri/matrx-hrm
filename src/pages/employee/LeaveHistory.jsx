import { CTable, CTableBody, CTableRow, CTableHeaderCell, CTableDataCell, CTableHead, CButton} from "@coreui/react"
import { useContext } from 'react'
import LeaveContext from '../../context/LeaveContext.jsx'
  
const LeaveHistory = () => {
  const { leaveRequests, cancelLeaveRequest } = useContext(LeaveContext)
  const onLeaveCancel = (requestId) => {
    cancelLeaveRequest(requestId)
  }

  return (
    <div>
      <CTable>
        <CTableHead>
           <CTableRow>
          <CTableHeaderCell>Start Date</CTableHeaderCell>
          <CTableHeaderCell>End Date</CTableHeaderCell>
          <CTableHeaderCell>Leave Type</CTableHeaderCell>
          <CTableHeaderCell>Duration</CTableHeaderCell>
          <CTableHeaderCell>Status</CTableHeaderCell>
          <CTableHeaderCell>Reason</CTableHeaderCell>
          <CTableHeaderCell>Action</CTableHeaderCell>
        </CTableRow>
        </CTableHead>
       
        <CTableBody>
          
            {leaveRequests.length === 0 ? (
              <CTableRow>
              <CTableDataCell colSpan={6} className="text-center">No leave requests found</CTableDataCell>
              </CTableRow>
            ) : (
              leaveRequests.map((request) => (
                <CTableRow key={request.id}>
                  <CTableDataCell>{request.startDate}</CTableDataCell>
                  <CTableDataCell>{request.endDate}</CTableDataCell>
                  <CTableDataCell>{request.leaveType}</CTableDataCell>
                  <CTableDataCell>{request.duration} Days</CTableDataCell>
                  <CTableDataCell>{request.status}</CTableDataCell>
                  <CTableDataCell>{request.reason}</CTableDataCell>
                  <CTableDataCell>{request.status === 'Pending' ? 
                    <CButton color="danger" onClick={() => onLeaveCancel(request.id)}>Cancel</CButton> : null}
                  </CTableDataCell>
                </CTableRow>
              ))
            )}
            
        </CTableBody>
      </CTable>
    </div>
  )
}
export default LeaveHistory
