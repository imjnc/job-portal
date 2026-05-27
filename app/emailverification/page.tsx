'use client'

import React, { useState, useRef } from 'react'
import { Input } from "@/components/ui/input"
import Logo from '@/components/ui/Logo';
import ButtonBlue from '@/components/ui/ButtonBlue';
import H1 from '@/components/ui/H1';
import { ArrowRight } from 'lucide-react';

const EmailVerification: React.FC = () => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        let val = e.target.value;
        if (!/^[0-9]*$/.test(val)) return;

        const newOtp = [...otp];

        // Handle iOS autofill which might bypass maxLength
        if (val.length > 1) {
            const pastedData = val.slice(0, 6).split('');
            for (let i = 0; i < 6; i++) {
                newOtp[i] = pastedData[i] || '';
            }
            setOtp(newOtp);
            const focusIndex = pastedData.length < 6 ? pastedData.length : 5;
            inputRefs.current[focusIndex]?.focus();
            return;
        }

        newOtp[index] = val;
        setOtp(newOtp);

        if (val !== '' && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const text = e.clipboardData.getData('text');
        const pastedData = text.replace(/[^0-9]/g, '').slice(0, 6).split('');

        if (pastedData.length > 0) {
            const newOtp = [...otp];
            for (let i = 0; i < 6; i++) {
                newOtp[i] = pastedData[i] || '';
            }
            setOtp(newOtp);

            // Focus the last filled box, or the end if fully completely filled
            const focusIndex = pastedData.length < 6 ? pastedData.length : 5;
            inputRefs.current[focusIndex]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    return (
        <div className='grid  min-h-screen bg-gray-50 font-inter'>
            <div className="flex flex-col p-8 w-full">
                {/* Navbar-style Logo */}
                <Logo className='justify-center' />

                {/* Centered Form Area */}
                <div className="flex-1 flex items-center justify-center">
                    <div className='w-full md:w-1/2 lg:w-1/3 space-y-8'>
                        <div className="space-y-3 text-center">
                            <H1>Email Verification</H1>
                            <p className="text-muted-foreground leading-relaxed ">
                                We've sent a verification code to <span className='font-semibold text-black'>emailaddress@gmail.com</span>.
                            </p>
                        </div>

                        <form className="space-y-6">
                            <div className="flex justify-center gap-3">
                                {otp.map((digit, index) => (
                                    <Input
                                        key={index}
                                        type="text"
                                        inputMode="numeric"
                                        pattern="[0-9]*"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleChange(index, e)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                        onPaste={handlePaste}
                                        onFocus={(e) => e.target.select()}
                                        ref={(el) => {
                                            inputRefs.current[index] = el;
                                        }}
                                        className="h-14 w-14 text-center text-2xl font-semibold rounded-xl p-0 focus:ring-blue-600 focus-visible:ring-blue-600 border-gray-300 shadow-sm"
                                    />
                                ))}
                            </div>

                            <ButtonBlue type="button">Verify My Account <ArrowRight size={20} /> </ButtonBlue>

                            <p className="text-center text-muted-foreground text-sm">
                                Didn't receive the code? <button type="button" className="text-blue-600 font-semibold hover:underline">Resend</button>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EmailVerification;