import { Button } from "./button";
import ButtonBlue from "./ButtonBlue";
import CountrySelect from "./CountrySelect";
import { Search } from 'lucide-react';
import Logo from "./Logo";
import { Input } from "@/components/ui/input";

const Navbar2 = () => {
    return (
        <>
            <div className="bg-white py-3">

                <div className="lg:w-4/5 w-full mx-auto font-inter">

                    {/* Main Navbar */}
                    <div className="flex items-center justify-between">

                        {/* Logo */}
                        <Logo className="font-semibold shrink-0" />

                        {/* Right Section */}
                        <div className="flex items-center justify-between flex-1 justify-around">

                            {/* Search Box */}
                            {/* Search Box */}
                            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden w-fit bg-white shadow-sm ml- lg:ml-6">

                                {/* Country Select */}
                                <div className="p-3 border-r border-gray-200 flex items-center">
                                    <CountrySelect
                                        className="w-full"
                                        inputClassName="w-full text-sm bg-transparent outline-none"
                                    />
                                </div>

                                {/* Search Icon */}
                                <div className="px-3 flex items-center justify-center text-blue-700 shrink-0">
                                    <Search size={22} className="cursor-pointer" />
                                </div>

                                {/* Input */}
                                <div className="flex items-center">
                                    <Input
                                        type="text"
                                        placeholder="Job title, keyword, company"
                                        className="px-4 py-3 border-0 outline-none focus-visible:ring-0 text-sm bg-transparent w-64"
                                    />
                                </div>

                            </div>

                            {/* Buttons */}
                            <div className="flex items-center gap-3 shrink-0">
                                <ButtonBlue
                                    className="px-4
                        bg-transparent
                        text-blue-800
                        border-2
                        border-blue-800
                        hover:bg-blue-50
                      w-fit
                        text-sm" >
                                    Sign Up
                                </ButtonBlue>

                                <ButtonBlue
                                    className="px-4 m-0 w-fit  text-sm" >
                                    Post A Job
                                </ButtonBlue>

                            </div>
                        </div>
                    </div>

                </div>
            </div>

        </>
    )
}

export default Navbar2;