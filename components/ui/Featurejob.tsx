import { ArrowRight } from "lucide-react";
import H1 from "./H1";
import Google from "./Google";
import { MapPin } from 'lucide-react';
import { Bookmark } from 'lucide-react';

import {
    GoogleIcon,
    AdobeIcon,
    NetflixIcon,
    AmazonIcon,
    SpotifyIcon,
    MetaIcon,
    MicrosoftIcon,
    IBMIcon,
    TeslaIcon,
    OpenAIIcon,
    CanvaIcon,
    OracleIcon,
} from "./CompanyIcons";

const jobs = [
    {
        id: 1,
        title: "Technical Support Specialist",
        type: "Part-Time",
        salary: "$20k - $25k",
        company: "Google",
        location: "Dhaka",
        logo: Google,
    },
    {
        id: 2,
        title: "UI/UX Designer",
        type: "Full-Time",
        salary: "$30k - $40k",
        company: "Adobe",
        location: "New York",
        logo: AdobeIcon,
    },
    {
        id: 3,
        title: "Frontend Developer",
        type: "Remote",
        salary: "$45k - $60k",
        company: "Netflix",
        location: "California",
        logo: NetflixIcon,
    },
    {
        id: 4,
        title: "Backend Engineer",
        type: "Full-Time",
        salary: "$50k - $70k",
        company: "Amazon",
        location: "Seattle",
        logo: AmazonIcon,
    },
    {
        id: 5,
        title: "Mobile App Developer",
        type: "Remote",
        salary: "$35k - $55k",
        company: "Spotify",
        location: "Sweden",
        logo: SpotifyIcon,
    },
    {
        id: 6,
        title: "Digital Marketer",
        type: "Part-Time",
        salary: "$18k - $28k",
        company: "Meta",
        location: "London",
        logo: MetaIcon,
    },
    {
        id: 7,
        title: "Data Analyst",
        type: "Full-Time",
        salary: "$40k - $50k",
        company: "Microsoft",
        location: "Toronto",
        logo: MicrosoftIcon,
    },
    {
        id: 8,
        title: "Cyber Security Expert",
        type: "Remote",
        salary: "$60k - $80k",
        company: "IBM",
        location: "Berlin",
        logo: IBMIcon,
    },
    {
        id: 9,
        title: "Software Engineer",
        type: "Full-Time",
        salary: "$55k - $75k",
        company: "Tesla",
        location: "Texas",
        logo: TeslaIcon,
    },
    {
        id: 10,
        title: "AI Engineer",
        type: "Remote",
        salary: "$70k - $95k",
        company: "OpenAI",
        location: "San Francisco",
        logo: OpenAIIcon,
    },
    {
        id: 11,
        title: "Graphic Designer",
        type: "Part-Time",
        salary: "$22k - $30k",
        company: "Canva",
        location: "Sydney",
        logo: CanvaIcon,
    },
    {
        id: 12,
        title: "Cloud Engineer",
        type: "Full-Time",
        salary: "$65k - $85k",
        company: "Oracle",
        location: "Dubai",
        logo: OracleIcon,
    },
];


const Featurejob = () => {
    return (
        <>
            <section className="bg-[#f5f7fc] pb-10">



                <div className="mx-auto w-full px-4 font-inter lg:w-4/5">
                    <div className="flex justify-between items-center">
                        <H1>Featured job </H1>
                        <p className="flex border py-3 px-4 text-lg items-center text-blue-600">View all <ArrowRight className="ml-2" /> </p>
                    </div>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 my-4">

                        {jobs.map((job) => (


                            <div className="max-w-sm p-5 rounded-2xl shadow-lg bg-white space-y-4" key={job.id}>

                                <div>
                                    <h2 className="font-bold text-xl">{job.title}</h2>
                                    <p className="text-sm text-gray-500">
                                        <span className="text-green-600 uppercase font-extrabold">{job.type}</span> • {job.salary}
                                    </p>
                                </div>

                                <div className="flex justify-between items-center">

                                    <div className="flex items-center gap-3">
                                        <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
                                            {/* <Google /> */}
                                            <job.logo className="w-8 h-8" />
                                        </div>

                                        <div>
                                            <h3 className="font-semibold">Google Inc.</h3>
                                            <p className="text-sm text-gray-500 flex items-center gap-1">
                                                <MapPin size={14} /> {job.location}
                                            </p>
                                        </div>
                                    </div>

                                    <Bookmark />
                                </div>
                            </div>

                        ))}
                    </div></div>
            </section>
        </>
    )

}
export default Featurejob;