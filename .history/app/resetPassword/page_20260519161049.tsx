'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from "@/components/ui/input"
import { ArrowRight, BriefcaseBusiness } from 'lucide-react';
import { Eye, EyeOff } from 'lucide-react';
import Google from '@/components/ui/Google';

interface ResetPasswordFormData {
    password: string;
    confirmPassword: string;
}

const ForgetPassword: React.FC = () => {
    const [formData, setFormData] = useState<ResetPasswordFormData>({
        password: '',
        confirmPassword: '',
    })
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const Facebook = () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
    );


    return (
        <div className='grid  min-h-screen bg-gray-50 font-inter'>
            <div className="flex flex-col p-8 w-full">
                {/* Navbar-style Logo */}
                <div className='flex items-center gap-2 justify-center'>
                    <BriefcaseBusiness className='size-8 text-blue-700' strokeWidth={1.8} />
                    <span className='text-3xl font-bold tracking-tight'>Jobpilot</span>
                </div>

                {/* Centered Form Area */}
                <div className="flex-1 flex items-center justify-center">
                    <div className='w-full md:w-1/2 lg:w-1/3 space-y-8'>
                        <div className="space-y-3 text-center">
                            <h1 className="text-3xl font-semibold tracking-tight">Reset Password</h1>
                            <p className="text-muted-foreground leading-relaxed ">
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Inventore cumque alias libero sunt debitis dignissimos! Und pariatur?
                            </p>
                        </div>

                        <form className="space-y-6">
                            <div className="relative">
                                <Input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder='Password'
                                    className="h-12 rounded-xl pr-10"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                            <div className="relative">
                                <Input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    placeholder='Confirm Password'
                                    className="h-12 rounded-xl pr-10"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                                >
                                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>

                            <Button className="w-full h-12 rounded-sm bg-blue-700 hover:bg-blue-800 text-lg font-semibold transition-all flex items-center justify-center gap-2">
                                Reset Password <ArrowRight size={20} />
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
                                <Button variant="outline" className="h-12 rounded-xl border-gray-200 hover:bg-gray-50 gap-3">
                                    <Facebook />
                                    <span>Facebook</span>
                                </Button>
                                <Button variant="outline" className="h-12 rounded-xl border-gray-200 hover:bg-gray-50 gap-3">
                                    <Google />
                                    <span>Google</span>
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Trapezoid Image Section */}
            {/* <div className="relative hidden md:block trapezoid">
                <Image
                    src="https://plus.unsplash.com/premium_photo-1664474834472-6c7d1e3198e2?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Reset your password"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-blue-900/10" />
            </div> */}
        </div>
    )
}

export default ForgetPassword;