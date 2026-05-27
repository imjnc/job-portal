'use client'

import React, { useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import Image from 'next/image'
import Google from '@/components/ui/Google';
import Facebook from '@/components/ui/Facebook';
import Logo from '@/components/ui/Logo'
import H1 from '@/components/ui/H1'
import ButtonBlue from '@/components/ui/ButtonBlue'
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation'

interface LoginFormData {
    email: string;
    password: string;
}

interface LoginErrors {
    email?: string;
    password?: string;
    general?: string;
}

const Login: React.FC = () => {
    const router = useRouter()
    const [formData, setFormData] = useState<LoginFormData>({
        email: '',
        password: '',
    });
    const [errors, setErrors] = useState<LoginErrors>({})
    const [loading, setLoading] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')

    const validateField = useCallback((field: keyof LoginFormData, value: string) => {
        const newErrors: LoginErrors = { ...errors }

        switch (field) {
            case 'email':
                if (!value.trim()) newErrors.email = 'Email is required'
                else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) newErrors.email = 'Invalid email address'
                else delete newErrors.email
                break
            case 'password':
                if (!value) newErrors.password = 'Password is required'
                else delete newErrors.password
                break
        }

        setErrors(newErrors)
        return newErrors
    }, [errors])

    const handleChange = useCallback((field: keyof LoginFormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }))
        validateField(field, value)
    }, [validateField])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSuccessMessage('')

        const allErrors: LoginErrors = {}
        ;(['email', 'password'] as const).forEach(field => {
            const err = validateField(field, formData[field])
            Object.assign(allErrors, err)
        })

        if (allErrors.email || allErrors.password) {
            setErrors(allErrors)
            return
        }

        setLoading(true)
        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            const data = await res.json()

            if (res.ok) {
                setSuccessMessage('Login successful! Redirecting...')
                setTimeout(() => router.push('/'), 2000)
            } else {
                if (res.status === 401) {
                    setErrors({ general: 'Invalid email or password' })
                } else if (res.status === 403) {
                    setErrors({ general: 'Account is not active. Please verify your email.' })
                } else {
                    setErrors({ general: data.message || 'Login failed. Please try again.' })
                }
            }
        } catch (error) {
            setErrors({ general: 'Something went wrong. Please try again.' })
        }
        setLoading(false)
    }

    return (
        <>
            <div className='grid grid-cols-2 min-h-screen bg-gray-50 font-inter'>
                <div className="flex flex-col p-8 w-full">
                    <Logo />

                    <div className="flex-1 flex items-center justify-center">
                        <div className='w-full space-y-8'>
                            <div className="space-y-2">
                                <H1>Sign in</H1>
                                <p className="text-muted-foreground">Don&apos;t have an account? <Link href="/register" className='text-blue-700 hover:underline font-medium'>Create Account</Link></p>
                            </div>

                            {successMessage && (
                                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                                    {successMessage}
                                </div>
                            )}

                            {errors.general && (
                                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                                    {errors.general}
                                </div>
                            )}

                            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <Input
                                            type='email'
                                            placeholder='Email Address'
                                            className={`h-12 rounded-xl ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                                            value={formData.email}
                                            onChange={(e) => handleChange('email', e.target.value)}
                                        />
                                        {errors.email && <p className="text-red-600 text-xs">{errors.email}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <Input
                                            type='password'
                                            placeholder='Password'
                                            className={`h-12 rounded-xl ${errors.password ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                                            value={formData.password}
                                            onChange={(e) => handleChange('password', e.target.value)}
                                        />
                                        {errors.password && <p className="text-red-600 text-xs">{errors.password}</p>}
                                    </div>
                                </div>

                                <div className='flex items-center justify-between'>
                                    <div className='flex items-center gap-2'>
                                        <Checkbox id="remember" />
                                        <Label htmlFor="remember" className="text-sm font-normal cursor-pointer">
                                            Remember me
                                        </Label>
                                    </div>
                                    <Link href="/forgetPassword" className='text-blue-700 hover:underline text-sm'>
                                        Forget Password?
                                    </Link>
                                </div>

                                <ButtonBlue disabled={loading}>
                                    {loading ? 'Signing in...' : <>Sign In <ArrowRight size={20} /></>}
                                </ButtonBlue>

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

                <div className="relative hidden md:block trapezoid">
                    <Image
                        src="https://plus.unsplash.com/premium_photo-1664474834472-6c7d1e3198e2?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="Join our community"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-blue-900/10" />
                </div>
            </div>
        </>
    )
}

export default Login
