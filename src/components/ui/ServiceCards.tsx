import { type DoctorServices, type Details, doctorServices } from '../../mocks/DoctorServices.mocks';
import { TbClockHour4 } from 'react-icons/tb';
import { CiCircleCheck } from 'react-icons/ci';
import { AnchorButton } from './AnchorButton';

export const ServiceCards = () => {
    return (
        <>
        <div className='flex flex-wrap justify-center gap-6 lg:gap-8'
        >
            {doctorServices.map((service: DoctorServices) => (
                <div 
                    key={service.id}
                    className="group relative 
                        flex w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)] 
                        flex-col justify-between rounded-2xl 
                        p-6 sm:p-8
                        hover:translate-y-1  transition-all duration-300 bg-white
                        border
                        "
                >
                    {/* icon & duration */}
                    <div className='flex items-center justify-between mb-6'>
                        <div className='w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600
                            flex items-center justify-center 
                            group-hover:bg-emerald-600 group-hover:text-white 
                            transition-colors duration-300'>
                                <service.icon className='w-6 h-6' />
                        </div>
                        <span className='inline-flex items-center gap-1.5 
                            text-xs font-medium text-slate-500 bg-slate-100 
                            px-2.5 py-1 rounded-md'>
                            <TbClockHour4 className='w-3.5 h-3.5 text-slate-400' />
                            {service.duration}
                        </span>
                    </div>
    
                    {/* title & des */}
                    <h3 className='text-xl font-bold text-slate-900 mb-3
                            group-hover:text-emerald-700 transition-colors'>
                        {service.title}
                    </h3>
                    <p className='text-slate-600 text-sm leading-relaxed mb-6'>
                        {service.description}
                    </p>
    
                    {/* details list */}
                    <div className='border-t border-slate-100 pt-4 mb-6'>
                        <p className='text-xs font-semibold uppercase
                            tracking-wider text-slate-400 mb-3'>
                            ¿Qué incluye?
                        </p>
                        <ul className='space-y-2.5'>
                            {service.details.map((detail:Details) => (
                                <li key={detail.id} className='flex items-start gap-2.5 text-sm text-slate-700'>
                                    <CiCircleCheck  className='w-4 h-4 text-emerald-500 shrink-0 mt-0.5'/>
                                    {detail.text}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <AnchorButton  buttonNanmeValue='Agendar cita'/>
                </div>
            ))}
        </div>
        </>
    )
}
