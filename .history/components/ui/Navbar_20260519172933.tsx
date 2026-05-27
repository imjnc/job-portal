import { PhoneCall } from 'lucide-react';

const Navbar = () => {
    return (
        <>
            <div className=" border">

                <div className="flex justify-between">
                    <ul className="flex gap-4">
                        <li>Home</li>
                        <li>Jobs</li>
                        <li>Companies</li>
                        <li>About</li>
                        <li>Contact</li>
                        <li>Login</li>
                    </ul>
                    <div>
                        <PhoneCall /> <span>+91 1234567890</span>
                    </div>

                </div>
            </div>

        </>
    )
}

export default Navbar;