import { BriefcaseBusiness } from 'lucide-react';

const Logo = () => {
    return (
        <div className='flex items-center gap-2'>
            <BriefcaseBusiness className='size-8 text-blue-700' strokeWidth={1.8} />
            <span className='text-3xl font-bold tracking-tight'>Jobpilot</span>
        </div>
    )
}

export default Logo;