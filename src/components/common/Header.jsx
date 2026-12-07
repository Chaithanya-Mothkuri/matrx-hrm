import {CButton,CHeader,CHeaderBrand} from '@coreui/react'
const Header = (props) => {
    const {userName, role} = props
    return (
         <CHeader>
            <CHeaderBrand>Matrx HRM</CHeaderBrand>
            <div>
                <span>{role}</span>
                <span>{userName}</span>
                <CButton color="secondary">Logout</CButton>
            </div>
         </CHeader>
    )
}
export default Header