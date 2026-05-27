'use client'

import Jobportalwork from "@/components/ui/Jobportalwork";
import Hero from "@/components/ui/Hero";
import Navbar from "@/components/ui/Navbar";
import Navbar2 from "@/components/ui/Navbar2";
import Popularcategory from "@/components/ui/Popularcategory";
import Vacancy from "@/components/ui/Vacancy";
import Featurejob from "@/components/ui/Featurejob";

const HomePage = () => {
    return (
        <>
            <div className="bg-slate-600/7">

                <div className="font-inter ">
                    <Navbar />
                    <Navbar2 />
                    <Hero />
                    <Vacancy />
                    <Jobportalwork />
                    <Popularcategory />
                    <Featurejob />
                </div>
            </div>

        </>
    )
}

export default HomePage;