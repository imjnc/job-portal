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
import Image from 'next/image'
import Google from "@/components/ui/Google";
import Facebook from "@/components/ui/Facebook";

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

    console.log(formData);

    return (
        <>
            <div className='grid grid-cols-2 bg-gray-50 font-inter'>
                <div className="flex items-center justify-center p-4">
                    <div className="w-full p-8 space-y-8">
                        <div className='flex items-center gap-2'>
                            <BriefcaseBusiness className='size-8 text-blue-700' strokeWidth={1.8} />
                            <span className='text-3xl font-bold  tracking-tight'>Jobpilot</span>
                        </div>

                        <div className="space-y-2">
                            <h1 className="text-3xl font-normal tracking-tight">Create Account</h1>
                            <p className="text-muted-foreground">Already have an account? <Link href="/login" className='text-blue-700 hover:underline font-medium'>Log In</Link></p>
                        </div>

                        <form className="space-y-6">
                            <div className='space-y-3 bg-gray-100 p-2 rounded-xl'>
                                <p className='uppercase text-sm text-muted-foreground text-center'>Create Account as a</p>
                                <div className='grid grid-cols-2 gap-4' >
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, role: 'applicant' })}
                                        className={`flex items-center justify-center gap-2 p-3 rounded-sm border-2 transition-all ${formData.role === 'applicant' ? ' bg-blue-950 text-white' : 'bg-gray-100 border-gray-100 text-gray-500'}`}
                                    >
                                        <CircleUserRound size={20} />
                                        <span className="font-semibold">Candidate</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, role: 'employer' })}
                                        className={`flex items-center justify-center gap-2 p-3 rounded-sm border-2 transition-all ${formData.role === 'employer' ? 'bg-blue-950 text-white' : 'bg-gray-100 border-gray-100 text-gray-500'}`}
                                    >
                                        <Building2 size={20} />
                                        <span className="font-semibold">Employer</span>
                                    </button>
                                </div>
                            </div>

                            <div className='grid grid-cols-2 gap-4'>
                                <Input
                                    type='text'
                                    placeholder='Fullname'
                                    className="h-12 rounded-xl"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                                <Input
                                    type='text'
                                    placeholder='Username'
                                    className="h-12 rounded-xl"
                                    value={formData.userName}
                                    onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                                />
                            </div>

                            <div className="space-y-4">
                                <Input
                                    type='email'
                                    placeholder='Email Address'
                                    className="h-12 rounded-xl"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                                <Input
                                    type='password'
                                    placeholder='Password'
                                    className="h-12 rounded-xl"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                                <Input
                                    type='password'
                                    placeholder='Confirm Password'
                                    className="h-12 rounded-xl"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                />
                            </div>

                            <div className="space-y-4">
                                <Select onValueChange={(v) => setFormData({ ...formData, role: v as any })} value={formData.role}>
                                    <SelectTrigger className="w-full h-12 rounded-xl">
                                        <SelectValue placeholder="Select Role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectItem value="applicant">Candidate</SelectItem>
                                            <SelectItem value="employer">Employer</SelectItem>
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className='flex items-start gap-3'>
                                <Checkbox id="terms" className="" />
                                <Label htmlFor="terms" className="text-sm font-normal leading-tight">
                                    I've read and agree to the <Link href="/terms" className='text-blue-700 hover:underline'>Terms of Service</Link>
                                </Label>
                            </div>

                            <Button className="w-full h-12 rounded-sm bg-blue-700 hover:bg-blue-800 text-lg font-semibold transition-all">
                                Create Account
                            </Button>

                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-gray-200" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-white px-4 text-muted-foreground font-bold tracking-widest">OR</span>
                                </div>
                            </div>

                            <div className='grid grid-cols-2 gap-3'>
                                <Button variant="outline" className="h-12 rounded-xl flex items-center gap-3 border-gray-200 hover:bg-gray-50">
                                    <Facebook />
                                    <span>Sign up with Facebook</span>
                                </Button>
                                <Button variant="outline" className="h-12 rounded-xl flex items-center gap-3 border-gray-200 hover:bg-gray-50">
                                    <Google />
                                    <span>Sign up with Google</span>
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
                <div className="relative hidden md:block trapezoid">
                    <Image
                        src="https://plus.unsplash.com/premium_photo-1664474834472-6c7d1e3198e2?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="Join our job portal community"
                        fill
                        className="object-cover "
                        priority
                    />
                    <div className="absolute inset-0 bg-blue-900/10" />
                </div>
            </div>
        </>

    )
}

export default Registration;