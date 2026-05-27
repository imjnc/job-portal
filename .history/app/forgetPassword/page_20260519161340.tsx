'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from "@/components/ui/input"
import { ArrowRight, BriefcaseBusiness } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image'
import Google from '@/components/ui/Google';
import Facebook from '@/components/ui/Facebook';

const ForgetPassword: React.FC = () => {
    const [email, setEmail] = useState('');

    return (
        <div className='grid grid-cols-2 min-h-screen bg-gray-50 font-inter'>
            <div className="flex flex-col p-8 w-full">
                {/* Navbar-style Logo */}
                <div className='flex items-center gap-2'>
                    <BriefcaseBusiness className='size-8 text-blue-700' strokeWidth={1.8} />
                    <span className='text-3xl font-bold tracking-tight'>Jobpilot</span>
                </div>

                {/* Centered Form Area */}
                <div className="flex-1 flex items-center justify-center">
                    <div className='w-full space-y-8'>
                        <div className="space-y-3">
                            <h1 className="text-3xl font-normal tracking-tight">Forget Password</h1>
                            <p className="text-muted-foreground leading-relaxed">
                                Go back to <Link href="/login" className='text-blue-700 hover:underline font-medium'>Sign In</Link>
                            </p>
                            <p className="text-muted-foreground leading-relaxed">
                                Don't have an account? <Link href="/register" className='text-blue-700 hover:underline font-medium'>Create Account</Link>
                            </p>
                        </div>

                        <form className="space-y-6">
                            <div className="space-y-4">
                                <Input
                                    type='email'
                                    placeholder='Email Address'
                                    className="h-12 rounded-xl"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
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
            <div className="relative hidden md:block trapezoid">
                <Image
                    src="https://plus.unsplash.com/premium_photo-1664474834472-6c7d1e3198e2?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Reset your password"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-blue-900/10" />
            </div>
        </div>
    )
}

export default ForgetPassword;