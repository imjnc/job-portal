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
                        <PhoneCall />
                    </div>

                </div>
            </div>

        </>
    )
}

export default Navbar;