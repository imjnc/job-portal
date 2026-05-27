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

interface RegistrationFormData {
    name: string;
    userName: string;
    email: string;
    password: string;
    confirmPassword: string;
    role: 'applicant' | 'employer';
}

const Facebook = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

const Google = () => (
    <svg width="20" height="20" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
    </svg>
);

const forgetPassword: React.FC = () => {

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

export default Registration; 'use client'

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

interface RegistrationFormData {
    name: string;
    userName: string;
    email: string;
    password: string;
    confirmPassword: string;
    role: 'applicant' | 'employer';
}

const Facebook = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

const Google = () => (
    <svg width="20" height="20" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
    </svg>
);

const forgetPassword: React.FC = () => {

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