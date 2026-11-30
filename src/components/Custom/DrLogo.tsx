import { doctorResumes } from "../../mocks/DoctorResume.mocks"

interface DrLogoProps {
    className?: string;
}


export const DrLogo = ({ className }: DrLogoProps) => {
    return (
        <>
                        <a className={`inline-flex items-center gap-3 hover:scale-105 transition-all `}>
                            <img src="/src/assets/heart_logo.png" alt="Retrato de la Dra. Jessica Jocelyn" className="h-12 w-12 object-contain" />
                            <p className={`${className}`}>{doctorResumes[0].prefix} {doctorResumes[0].givenName} {doctorResumes[0].familyName}</p>
                        </a>
        </>
    )
}
