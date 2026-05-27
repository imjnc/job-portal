import CountrySelect from "./CountrySelect";
import Logo from "./Logo";

const Navbar2 = () => {
    return (
        <>
            <div className="flex justify-between  border ">

                <Logo className="font-medium" />
                <div className="flex gap-2">
                    <CountrySelect />
                    <input type="text" placeholder="Search" />
                </div>
            </div>

        </>
    )
}

export default Navbar2;