
export interface TimeLineEventCardProps {
    title: string;
    event: string;
    year: string;
    imagen?: string;
}


export const TimeLineEventCard = ({ title, event, year, imagen }: TimeLineEventCardProps) => {
    return (
        <div className='flex h-full flex-col gap-2 rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/70 transition-all duration-200 hover:-translate-y-1 hover:bg-emerald-50'>
            <div className='border-b border-emerald-100 pb-2 text-lg font-bold text-emerald-800'>
                {title}
            </div>
            <div className='text-sm leading-relaxed text-slate-700 font-semibold'>
                {year}
            </div>
            {imagen && (
                <div className='mb-2'>
                    <img src={imagen} alt={title} className='w-full rounded-lg' />
                </div>
            )}
            <div className='text-sm leading-relaxed text-slate-700'>
                {event}
            </div>
        </div>
    )
}
