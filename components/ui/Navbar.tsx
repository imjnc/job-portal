import { PhoneCall } from 'lucide-react';
import CountrySelect from './CountrySelect';

const Navbar = () => {
    return (
        <>
            <div className="lg:w-4/5  w-full mx-auto flex flex-col justify-center py-3">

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
                        <PhoneCall size={20} className='cursor-pointer' />
                        <p className='text-sm cursor-pointer'>+91-1234567890</p>
                        <CountrySelect
                            className="w-1/2 m-0 p-0 h-full"
                            inputClassName="!p-0 text-sm bg-transparent m-0" />
                    </div>

                </div>
            </div>

        </>
    )
}

export default Navbar;