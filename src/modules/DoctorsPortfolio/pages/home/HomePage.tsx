import { AvailableTimeCard } from "../../components/AvailableTimeCard"
import { CommonQuestion } from "../../components/CommonQuestion"
import { DoctorResume } from "../../components/DoctorResume"
import { DoctorServices } from "../../components/DoctorServices"
import { HeroSection } from "../../components/HeroSection"
import { TimeLine } from "../../components/TimeLine"
import { TrustSignalCrad } from "../../components/TrustSignalCard"

export const HomePage = () => {
    return (
        <>
        <HeroSection />

        <TrustSignalCrad />

        <DoctorResume />
        
        <TimeLine />

        <DoctorServices />

        <CommonQuestion />

        <AvailableTimeCard />

        </>
    )
}
