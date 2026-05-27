import CountrySelect from "./CountrySelect";
import Logo from "./Logo";

const Navbar2 = () => {
    return (
        <>
            <div className="flex flex-col justify-center  border ">

                <Logo className="font-medium" />
                <div>
                    <CountrySelect />
                    <input type="text" placeholder="Search" />
                </div>
            </div>

        </>
    )
}

export default Navbar2;