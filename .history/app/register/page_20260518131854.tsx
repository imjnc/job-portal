'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { BriefcaseBusiness } from 'lucide-react';
import { CircleUserRound } from 'lucide-react';
import { Building2 } from 'lucide-react';
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from '@/components/ui/label';
import Link from 'next/link';

interface RegistrationFormData {
    name: string;
    userName: string;
    email: string;
    password: string;
    confirmPassword: string;
    role: 'applicant' | 'employer';
}

const Registration: React.FC = () => {

    const [formData, setFormData] = useState<RegistrationFormData>({
        name: '',
        userName: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'applicant',
    });

    return (
        <>
            <div>
                <div className='flex items-center gap-2'>
                    <BriefcaseBusiness className='size-8 text-blue-700' strokeWidth={1.8} />
                    <span className='text-xl font-semibold font-inter'>Jobpilot</span>
                </div>

                <form action="">
                    <div>
                        <h1 className="scroll-m-20  text-4xl font-extrabold tracking-tight text-balance">
                            Create Account
                        </h1>
                        <p>Already have an account? <Link href="/login" className='text-blue-700'>Login</Link></p>
                    </div>
                    <div className=''>
                        <p className='uppercase text-center'>Create Account  as a </p>
                        <div className='flex items-center justify-around gap-2' >
                            <div className='flex gap-2 bg-blue-700'>
                                <CircleUserRound />
                                <span>Candidate</span>
                            </div>
                            <div className='flex gap-2'> <Building2 />
                                <span>Employer</span></div>
                        </div>
                    </div>
                    <div className='flex'>
                        <Input type='text' placeholder='Fullname' />
                        <Input type='text' placeholder='Username' />

                    </div>
                    <div>    <Input type='email' placeholder='Email' />
                        <Input type='password' placeholder='Password' />
                        <Input type='password' placeholder='Confirm Password' /></div>
                    <div>
                        <Select>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select Role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectItem value="light">Candidate</SelectItem>
                                    <SelectItem value="dark">Employer</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className='flex'>
                        <Checkbox />
                        <span>I've Read and agree to the <Link href="/terms" className='text-blue-700'>Terms of Service</Link></span>
                    </div>
                    <div>
                        <Button>Create Account</Button>
                    </div>
                    <div className='flex flex-col gap-2'>
                        OR <hr />
                        <div className='flex items-center gap-2'>
                            <Facebook />
                            Sign up with Facebook
                        </div>
                        <div className='flex items-center gap-2'>
                            <Google />
                            Sign up with Google
                        </div>
                    </div>
                </form>
            </div>

        </>
    )
}

export default Registration;