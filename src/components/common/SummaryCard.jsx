import { CCard, CCardBody, CCardTitle } from "@coreui/react"
const SummaryCard = ({ title, value}) => {
  return (
    <CCard>
        <CCardBody>
            <CCardTitle>{title}</CCardTitle>
            <h2>{value}</h2>
        </CCardBody>
    </CCard>
  )
}
export default SummaryCard
