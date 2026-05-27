import H1 from "./H1";
import { ArrowRight } from 'lucide-react';
import { PenTool } from 'lucide-react';
import { CodeXml } from 'lucide-react';
import { Megaphone } from 'lucide-react';
import { TvMinimalPlay } from 'lucide-react';
import { Music4 } from 'lucide-react';
import { Briefcase } from 'lucide-react';
import { BriefcaseMedical } from 'lucide-react';
import { Database } from 'lucide-react';
const statsData = [
    {
        id: 1,
        icon: PenTool,
        count: '357 Open position',
        title: 'Graphics & Design',
    },
    {
        id: 2,
        icon: CodeXml,
        count: '312 Open position',
        title: 'Code & Programing',
    },
    {
        id: 3,
        icon: Megaphone,
        count: '297 Open position',
        title: 'Digital Marketing',
    },
    {
        id: 4,
        icon: TvMinimalPlay,
        count: '247 Open position',
        title: 'Video & Animation',
    },
    {
        id: 5,
        icon: Music4,
        count: '204 Open position',
        title: 'Music & Audio',
    }, {
        id: 6,
        icon: Briefcase,
        count: '167 Open position',
        title: 'Account & Finance',
    }, {
        id: 7,
        icon: BriefcaseMedical,
        count: '125 Open position',
        title: 'Health & Care',
    }, {
        id: 8,
        icon: Database,
        count: '57 Open position',
        title: 'Data & Science',
    },


];

const Popularcategory = () => {
    return (
        <>
            <section className="bg-[#f5f7fc] py-15">
                <div className="mx-auto w-full px-4 font-inter lg:w-4/5">
                    <div className="flex justify-between items-center">
                        <H1>Popular Category</H1>
                        <p className="flex text-blue-500 border py-3 px-4 text-lg items-center">View all <ArrowRight className="ml-2" /> </p>
                    </div>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 my-4">
                        {statsData.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.id}
                                    className="group flex items-center rounded-sm border border-gray-100 hover:bg-white p-5  hover:shadow-md hover:border "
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
                                        <p className="text-lg font-semibold text-gray-900">
                                            {item.title}
                                        </p>

                                        <p className="text-gray-500">
                                            {item.count}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </>
    );
}

export default Popularcategory;