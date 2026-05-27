import { PhoneCall } from 'lucide-react';
import CountrySelect from './CountrySelect';

const Navbar = () => {
    return (
        <>
            <div className="flex flex-col justify-center border ">

                <div className="flex justify-between items-center">
                    <ul className="flex gap-4">
                        <li>Home</li>
                        <li>Jobs</li>
                        <li>Companies</li>
                        <li>About</li>
                        <li>Contact</li>
                        <li>Login</li>
                    </ul>
                    <div className='flex gap-2 '>
                        <PhoneCall className='self-center' size={20} />
                        <span className='self-center'>+91 1234567890</span>
                        <CountrySelect
                            className="p-0 m-0 border h-full items-center flex "
                            inputClassName="!p-0 text-md bg-transparent" />
                    </div>

                </div>
            </div>

        </>
    )
}

export default Navbar;