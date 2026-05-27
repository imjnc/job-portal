import { Input } from '@mui/material';
import { Search } from 'lucide-react';
import Image from 'next/image';
import ButtonBlue from './ButtonBlue';
import { MapPin } from 'lucide-react';
import { BriefcaseBusiness } from 'lucide-react';
import { Building2 } from 'lucide-react';
import { UsersRound } from 'lucide-react';
import H1 from './H1';
import { cn } from '@/lib/utils';

type CardProps = {
    className?: string;
};

export default function Hero({ className }: CardProps) {

    const statsData = [
        {
            id: 1,
            icon: BriefcaseBusiness,
            count: '1,75,890',
            title: 'Live Job',
        },
        {
            id: 2,
            icon: Building2,
            count: '75,890',
            title: 'Companies',
        },
        {
            id: 3,
            icon: UsersRound,
            count: '1,75,890',
            title: 'Candidates',
        },
        {
            id: 4,
            icon: BriefcaseBusiness,
            count: '1,76,890',
            title: 'New Job',
        },
    ];
    return (
        <>
            <div className={cn('lg:w-4/5 w-full mx-auto font-inter', className)}>
                <section className="relative  py-16 lg:py-24">
                    {/* <div className="container mx-auto px-4"> */}
                    <div className="grid grid-cols-2 items-center gap-12 lg:grid-cols-12">

                        {/* Content Column (6/12) */}
                        <div className="lg:col-span-6">
                            <H1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                                Find a job that suits your interest & skills
                            </H1>
                            <p className="mt-6 text-lg leading-8 text-gray-600">
                                Build your next project faster with our premium components. Fully responsive,
                                accessible, and easy to customize for any brand.
                            </p>
                            <div className="mt-10 flex items-center gap-x-6">
                                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden w-fit bg-white shadow-sm">

                                    {/* Search Icon */}
                                    <div className="px-3 flex items-center justify-center text-blue-700 shrink-0">
                                        <Search size={22} className="cursor-pointer" />
                                    </div>

                                    {/* Input */}
                                    <div className="flex items-center">
                                        <Input
                                            type="text"
                                            placeholder="Job title, keyword, company"
                                            className="px-4 py-3 border-0 outline-none focus-visible:ring-0 text-sm bg-transparent w-50"
                                        />
                                    </div>
                                    <div className="px-3 flex items-center justify-center text-blue-700 shrink-0">
                                        <MapPin size={22} className="cursor-pointer" />
                                    </div>

                                    {/* Input */}
                                    <div className="flex items-center">
                                        <Input
                                            type="text"
                                            placeholder="Your Location"
                                            className="px-4 py-3 border-0 outline-none focus-visible:ring-0 text-sm bg-transparent w-40"
                                        />
                                    </div>

                                    <ButtonBlue className='w-fit mx-2 text-sm px-7'>Find Job</ButtonBlue>

                                </div>
                            </div>
                            <p className='my-4'> Suggestion : <span>Designer ,programming, Digital marketing ,video ,animation</span></p>
                        </div>

                        {/* Image Column (6/12) */}

                        {/* Image Column (6/12) */}
                        <div className="lg:col-span-6 flex justify-center lg:justify-end     px-4 lg:px-10">
                            <Image
                                src="/Illustration.png"
                                alt="Hero image description"
                                width={600}
                                height={500}
                                priority
                                className="w-full max-w-[550px] object-contain"
                            />
                        </div>

                    </div>
                    {/* </div> */}
                </section>
                <section className="mb-10">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        {statsData.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.id}
                                    className="group flex items-center rounded-xl border border-gray-100 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                                >

                                    {/* Icon Box */}
                                    <div className="rounded-lg border border-blue-100 bg-blue-50 p-4 transition-all duration-300 group-hover:border-blue-700 group-hover:bg-blue-700">
                                        <Icon
                                            className="size-8 text-blue-700 transition-all duration-300 group-hover:text-white"
                                            strokeWidth={1.8}
                                        />
                                    </div>

                                    {/* Content */}
                                    <div className="ml-4">
                                        <p className="text-2xl font-semibold text-gray-900">
                                            {item.count}
                                        </p>

                                        <p className="text-gray-500">
                                            {item.title}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section >
            </div>
        </>
    );
}
