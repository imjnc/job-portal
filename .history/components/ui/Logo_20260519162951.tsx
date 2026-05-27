import { BriefcaseBusiness } from 'lucide-react';
import { cn } from '@/lib/utils';

const Logo = ({ className }: { className?: string }) => {
    return (
        <div className={cn('', className)}>
            <BriefcaseBusiness className='size-8 text-blue-700' strokeWidth={1.8} />
            <span className='text-3xl font-bold tracking-tight'>Jobpilot</span>
        </div>
    )
}

export default Logo;