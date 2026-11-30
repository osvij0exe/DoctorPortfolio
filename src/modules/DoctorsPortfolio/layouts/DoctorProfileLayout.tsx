import { Outlet } from "react-router"
import { CustomHeader } from "../../../components/Custom/CustomHeader"
import { CustomFooter } from "../../../components/Custom/CustomFooter"

export const DoctorProfileLayout = () => {
    return (
        <>
        <CustomHeader />
        <Outlet />
        <CustomFooter/>
        </>
    )
}
