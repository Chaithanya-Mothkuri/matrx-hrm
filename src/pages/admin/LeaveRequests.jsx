import { CTable, CTableHead, CTableRow, CTableHeaderCell, CTableBody, CTableDataCell, CBadge, CButton } from "@coreui/react"
import { useContext } from 'react'
import LeaveContext from '../../context/LeaveContext.jsx'
import './LeaveRequests.css'

const LeaveRequests = () => {
  const { leaveRequests, updateLeaveStatus } = useContext(LeaveContext)
  const handleStatusChange = (leaveId, newStatus) => {
    updateLeaveStatus(leaveId, newStatus)
  }
  console.log(leaveRequests)
  return (
    <div>
      <CTable>
        <CTableHead>
          <CTableRow>
            <CTableHeaderCell>Employee Name</CTableHeaderCell>
            <CTableHeaderCell>Start Date</CTableHeaderCell>
            <CTableHeaderCell>End Date</CTableHeaderCell>
            <CTableHeaderCell>Leave Type</CTableHeaderCell>
            <CTableHeaderCell>Duration</CTableHeaderCell>
            <CTableHeaderCell>Status</CTableHeaderCell>
            <CTableHeaderCell>Reason</CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {leaveRequests.length === 0 ? (
            <CTableRow>
              <CTableDataCell colSpan={7} className="text-center">No leave requests found</CTableDataCell>
            </CTableRow>
          ) : (
            leaveRequests.map((request) => (
              <CTableRow key={request.id}>
                <CTableDataCell>Test Employee</CTableDataCell>
                <CTableDataCell>{request.startDate}</CTableDataCell>
                <CTableDataCell>{request.endDate}</CTableDataCell>
                <CTableDataCell>{request.leaveType}</CTableDataCell>
                <CTableDataCell>{request.duration} Days</CTableDataCell>
                <CTableDataCell>
                  {request.status === 'Pending' ? (
                    <>
                      <CButton
                        color="success"
                        size="sm"
                        onClick={() => handleStatusChange(request.id, 'Approved')}
                      >
                        Approve
                      </CButton>

                      <CButton
                        color="danger"
                        size="sm"
                        onClick={() => handleStatusChange(request.id, 'Rejected')}
                      >
                        Reject
                      </CButton>
                    </>
                   ) : (
                    <CBadge color={request.status === 'Approved' ? 'success' : 'danger'}>
                      {request.status}
                    </CBadge>
                  )}
                  
                </CTableDataCell>
                <CTableDataCell>{request.reason}</CTableDataCell>
              </CTableRow>
            ))
          )}
        </CTableBody>
      </CTable>
    </div>
  )
}
export default LeaveRequests