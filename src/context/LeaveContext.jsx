import React, {useState} from 'react'

const LeaveContext = React.createContext({
    leaveRequests: [],
    addLeaveRequest: () => {},
    updateLeaveStatus: () => {},
    cancelLeaveRequest: () => {}
})
export default LeaveContext

export const LeaveProvider = ({ children }) => {
    const [leaveRequests, setLeaveRequests] = useState([])
    const addLeaveRequest = (leaveRequest) => {
        setLeaveRequests(prevState => [...prevState, leaveRequest])
    }
    const updateLeaveStatus = (leaveId, newStatus) => {
        setLeaveRequests(prevState => prevState.map(request => {
            if (request.id === leaveId) {
                return { ...request, status: newStatus }
            }
            return request
        }))
    }
    const cancelLeaveRequest = (leaveId) => {
        setLeaveRequests(prevState => prevState.map(request => {
            if(request.id === leaveId) {
                return {...request, status: 'Cancelled'}
            }
            return request
        }))
    }

    return (
        <LeaveContext.Provider value={{ leaveRequests, addLeaveRequest, updateLeaveStatus , cancelLeaveRequest }}>
            {children}
        </LeaveContext.Provider>
    )
}