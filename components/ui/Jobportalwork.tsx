import {
    UserRoundPen,
    CloudUpload,
    SearchX,
    BadgeCheck,
} from 'lucide-react';

import H1 from './H1';

const workData = [
    {
        id: 1,
        icon: UserRoundPen,
        title: 'Create account',
        description:
            'Aliquam facilisis egestas sapien, nec tempor leo tristique at.',
    },
    {
        id: 2,
        icon: CloudUpload,
        title: 'Upload CV/Resume',
        description:
            'Curabitur sit amet maximus ligula. Nam a nulla ante.',
    },
    {
        id: 3,
        icon: SearchX,
        title: 'Find suitable job',
        description:
            'Phasellus quis eleifend ex. Morbi nec fringilla nibh.',
    },
    {
        id: 4,
        icon: BadgeCheck,
        title: 'Apply job',
        description:
            'Curabitur sit amet maximus ligula. Nam a nulla ante.',
    },
];

const Jobportalwork = () => {
    return (
        <section className="bg-[#f5f7fc] py-20">



            <div className="mx-auto w-full px-4 font-inter lg:w-4/5">

                {/* Heading */}
                <div className="mb-16">
                    <H1 className="text-center text-4xl font-bold text-gray-900">
                        How Jobpilot Work
                    </H1>
                </div>

                {/* Cards Wrapper */}
                <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Arrow 1 */}
                    <div className="absolute left-[18%] -top-10 hidden lg:block z-1">
                        <svg
                            width="220"
                            height="120"
                            viewBox="0 0 200 100"
                            fill="none"
                            className="text-blue-300"
                        >
                            <path
                                d="M 20 80 Q 100 10 180 80"
                                className="stroke-current stroke-[2] [stroke-dasharray:8_6]"
                            />
                            <path
                                d="M 175 65 L 180 80 L 165 82"
                                className="stroke-current stroke-[2] fill-none"
                            />
                        </svg>
                    </div>

                    {/* Arrow 2 */}
                    <div className="absolute left-[43%] top-10 hidden lg:block rotate-180 z-10">
                        <svg
                            width="220"
                            height="120"
                            viewBox="0 0 200 100"
                            fill="none"
                            className="text-blue-300"
                        >
                            {/* Your exact curve remains completely unchanged */}
                            <path
                                d="M 20 80  Q 100 10 180 80"
                                className="stroke-current stroke-[2] [stroke-dasharray:8_6]"
                            />
                            {/* Arrowhead placed at the other side so it rotates onto the right side */}
                            <path
                                d="M 35 65 L 20 80 L 35 82"
                                className="stroke-current stroke-[2] fill-none"
                            />
                        </svg>
                    </div>



                    {/* Arrow 3 */}
                    <div className="absolute left-[68%] -top-10 hidden lg:block z-1">
                        <svg
                            width="220"
                            height="120"
                            viewBox="0 0 200 100"
                            fill="none"
                            className="text-blue-300"
                        >
                            <path
                                d="M 20 80 Q 100 10 180 80"
                                className="stroke-current stroke-[2] [stroke-dasharray:8_6]"
                            />
                            <path
                                d="M 175 65 L 180 80 L 165 82"
                                className="stroke-current stroke-[2] fill-none"
                            />
                        </svg>
                    </div>

                    {/* Your Cards */}
                    {workData.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.id}
                                className="group relative z-0 flex flex-col items-center rounded-xl p-6 text-center hover:shadow-sm transition-all duration-300 hover:bg-white"
                            >
                                {/* Icon Box */}
                                <div className="rounded-full bg-white p-4 border border-blue-100 transition-all duration-300 group-hover:bg-blue-700">
                                    <Icon className="size-7 text-blue-600 transition-all duration-300 group-hover:text-white" />
                                </div>

                                <h3 className="mt-4 text-lg font-semibold">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Jobportalwork;