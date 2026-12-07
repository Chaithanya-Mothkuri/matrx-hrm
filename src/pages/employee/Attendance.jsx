import { CTable, CTableBody, CTableRow, CTableHeaderCell, CTableDataCell, CTableHead} from "@coreui/react"

const Attendance = () => {
  return (
    <div>
      <CTable>
        <CTableHead>
           <CTableRow>
          <CTableHeaderCell>Date</CTableHeaderCell>
          <CTableHeaderCell>Check-in Time</CTableHeaderCell>
          <CTableHeaderCell>Check-out Time</CTableHeaderCell>
          <CTableHeaderCell>Working Hours</CTableHeaderCell>
          <CTableHeaderCell>Status</CTableHeaderCell>
        </CTableRow>
        </CTableHead>
       
        <CTableBody>
          <CTableRow>
            <CTableDataCell>2023-09-01</CTableDataCell>
            <CTableDataCell>09:00 AM</CTableDataCell>
            <CTableDataCell>05:00 PM</CTableDataCell>
            <CTableDataCell>8 hours</CTableDataCell>
            <CTableDataCell>Present</CTableDataCell>
          </CTableRow>
          <CTableRow>
            <CTableDataCell>2023-09-02</CTableDataCell>
            <CTableDataCell>09:20 AM</CTableDataCell>
            <CTableDataCell>05:20 PM</CTableDataCell>
            <CTableDataCell>8 hours</CTableDataCell>
            <CTableDataCell>Present</CTableDataCell>
          </CTableRow>
          <CTableRow>
            <CTableDataCell>2023-09-03</CTableDataCell>
            <CTableDataCell>10:00 AM</CTableDataCell>
            <CTableDataCell>05:00 PM</CTableDataCell>
            <CTableDataCell>7 hours</CTableDataCell>
            <CTableDataCell>Present</CTableDataCell>
          </CTableRow>
        </CTableBody>
      </CTable>
    </div>
  )
}
export default Attendance
