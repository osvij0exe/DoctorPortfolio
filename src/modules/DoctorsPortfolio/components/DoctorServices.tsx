import { ServiceCards } from "../../../components/ui/ServiceCards"

export const DoctorServices = () => {
    return (
    <>
        <div className="w-full bg-linear-to-br from-emerald-300 via-white to-emerald-300 py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <ServiceCards />
            </div>
        </div>
    </>
    )
}
