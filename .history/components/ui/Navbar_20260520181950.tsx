import { PhoneCall } from 'lucide-react';
import CountrySelect from './CountrySelect';

const Navbar = () => {
    return (
        <>
            <div className="flex flex-col justify-center  border ">

                <div className="flex justify-between items-center">
                    <ul className="flex gap-4">
                        <li>Home</li>
                        <li>Jobs</li>
                        <li>Companies</li>
                        <li>About</li>
                        <li>Contact</li>
                        <li>Login</li>
                    </ul>
                    <div className='flex gap-2 w-full'>
                        <PhoneCall className='self-center' size={17} />
                        <span className='self-center'>+91 1234567890</span>
                        <CountrySelect
                            className="w-fit"
                            inputClassName="!p-0 text-sm bg-transparent" />
                    </div>

                </div>
            </div>

        </>
    )
}

export default Navbar;