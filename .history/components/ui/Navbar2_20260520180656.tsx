import { Button } from "./button";
import ButtonBlue from "./ButtonBlue";
import CountrySelect from "./CountrySelect";
import Logo from "./Logo";

const Navbar2 = () => {
    return (
        <>
            <div className="flex border ">

                <Logo className="font-medium" />
                <div className="flex gap-2 items-center w-full justify-between">
                    <div className="flex  justify-between items-center border rounded-xl m-3">
                        <CountrySelect
                            className="w-full"
                            inputClassName="!p-0 text-sm bg-transparent"
                        />
                        <input type="text" placeholder="Search" className="border-transparent outline-0 rounded-md px-2 py-1 h-full" />
                    </div>
                    <div className="flex">
                        <ButtonBlue className="bg-white text-blue-800 hover:bg-transparent w-fit border-2 text-sm border-blue-800">Sign Up</ButtonBlue>
                        <ButtonBlue className="w-fit p-3 text-sm">Post A Jobs</ButtonBlue>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Navbar2;