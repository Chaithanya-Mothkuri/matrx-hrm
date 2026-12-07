import { useState } from 'react'
import {CForm, CFormInput, CFormSelect, CFormTextarea, CButton, CFormLabel} from "@coreui/react"
import LeaveContext from '../../context/LeaveContext.jsx'
import { useContext } from 'react'
import { v4 as uuidv4 } from 'uuid';

const ApplyLeave = () => {
  const { addLeaveRequest } = useContext(LeaveContext)
  const [dateError, setDateError] = useState('')
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    leaveType: 'sick',
    reason: ''
  })

  const onChangeStartDate = event => {
    setFormData({...formData, startDate: event.target.value})
    if(formData.endDate && event.target.value > formData.endDate) {
      setDateError('Start date cannot be after end date')
    } else {
      setDateError('')
     
    }
  }
  const onChangeEndDate = (e) => {
    setFormData({...formData, endDate: e.target.value})
    if(formData.startDate && e.target.value < formData.startDate) {
      setDateError('End date cannot be before start date')
    } else {
      setDateError('')
      
    }
  }
  const onChangeLeaveType = (e) => {
    setFormData({...formData, leaveType: e.target.value})
  }
  const onChangeReason = (e) => {
    setFormData({...formData, reason: e.target.value})
  }
  const submitLeave = (e) => {
    e.preventDefault()
    const duration = calculateDuration()
    if (duration === 0) {
      setDateError('Please select valid leave dates')
      return
    }
    addLeaveRequest({id: uuidv4(),...formData,duration, status: 'Pending'})
    alert("Leave request submitted successfully!")
    
    setFormData({
      startDate: '',
      endDate: '',
      leaveType: 'sick',
      reason: ''
    })
    setDateError('')
  }
  const calculateDuration = () => {
    if(!formData.startDate || !formData.endDate ||
    formData.endDate < formData.startDate) { 
      return 0
    }
    const endDate = new Date(formData.endDate)
    const startDate = new Date(formData.startDate)
    const duration = (endDate - startDate) / (1000 * 60 * 60 * 24) + 1
    return duration
  }

  return (
    <div>
      <h1>Apply Leave</h1>
      <CForm onSubmit={submitLeave}>
        
          <CFormLabel htmlFor="startDate">Start Date</CFormLabel>
          <CFormInput type="date" name="startDate" id="startDate" placeholder="Start Date" value={formData.startDate} onChange={onChangeStartDate} required />
       
        
          <CFormLabel htmlFor="endDate">End Date</CFormLabel>
          <CFormInput type="date" name="endDate" id="endDate" placeholder="End Date" value={formData.endDate} onChange={onChangeEndDate} required />
                  
          <CFormLabel htmlFor="leaveType">Leave Type</CFormLabel>
          <CFormSelect name="leaveType" id="leaveType" value={formData.leaveType} onChange={onChangeLeaveType}>
            <option value="sick">Sick Leave</option>
            <option value="casual">Casual Leave</option>
            <option value="earned">Earned Leave</option>
          </CFormSelect>
        
        
          <CFormLabel htmlFor="reason">Reason</CFormLabel>
          <CFormTextarea name="reason" id="reason" placeholder="Reason for leave" value={formData.reason} onChange={onChangeReason} />
        
        <CButton type="submit" color="primary">
          Submit
        </CButton>
        {dateError && <p>{dateError}</p>}
        {!dateError && formData.startDate && formData.endDate && (
          <p>Duration: {calculateDuration()} days</p>
        )}
      </CForm>
    </div>
  )
}   
export default ApplyLeave