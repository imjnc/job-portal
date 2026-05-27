'use client'

import React, { useState, useCallback, useEffect } from 'react'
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
import { CircleUserRound } from 'lucide-react';
import { Building2 } from 'lucide-react';
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import Image from 'next/image'
import Google from "@/components/ui/Google";
import Facebook from "@/components/ui/Facebook";
import Logo from '@/components/ui/Logo'
import ButtonBlue from '@/components/ui/ButtonBlue'
import H1 from '@/components/ui/H1'
import { useRouter } from 'next/navigation'

interface RegistrationFormData {
    name: string;
    userName: string;
    email: string;
    password: string;
    confirmPassword: string;
    role: 'applicant' | 'employer';
}

interface FormErrors {
    name?: string;
    userName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    role?: string;
    terms?: string;
    general?: string;
}

const mapRoleToApi = (role: 'applicant' | 'employer'): 'CANDIDATE' | 'EMPLOYER' => {
    return role === 'applicant' ? 'CANDIDATE' : 'EMPLOYER'
}

const Registration: React.FC = () => {
    const router = useRouter()
    const [formData, setFormData] = useState<RegistrationFormData>({
        name: '',
        userName: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'applicant',
    })
    const [errors, setErrors] = useState<FormErrors>({})
    const [termsAccepted, setTermsAccepted] = useState(false)
    const [loading, setLoading] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')
    const [userNameChecking, setUserNameChecking] = useState(false)
    const [emailChecking, setEmailChecking] = useState(false)

    const validateField = useCallback((field: keyof RegistrationFormData, value: string) => {
        const newErrors: FormErrors = { ...errors }

        switch (field) {
            case 'name':
                if (!value.trim()) newErrors.name = 'Full name is required'
                else if (value.length > 150) newErrors.name = 'Full name must be 150 characters or less'
                else if (!/^[a-zA-Z\s'-]+$/.test(value)) newErrors.name = 'Full name can only contain letters, spaces, apostrophes, and hyphens'
                else delete newErrors.name
                break
            case 'userName':
                if (!value.trim()) newErrors.userName = 'Username is required'
                else if (value.length < 3) newErrors.userName = 'Username must be at least 3 characters'
                else if (!/^[a-zA-Z0-9_.]+$/.test(value)) newErrors.userName = 'Username can only contain letters, numbers, dots, and underscores'
                else delete newErrors.userName
                break
            case 'email':
                if (!value.trim()) newErrors.email = 'Email is required'
                else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) newErrors.email = 'Invalid email address'
                else delete newErrors.email
                break
            case 'password':
                if (!value) newErrors.password = 'Password is required'
                else if (value.length < 8) newErrors.password = 'Password must be at least 8 characters'
                else if (!/[A-Z]/.test(value)) newErrors.password = 'Password must contain at least one uppercase letter'
                else if (!/[a-z]/.test(value)) newErrors.password = 'Password must contain at least one lowercase letter'
                else if (!/[0-9]/.test(value)) newErrors.password = 'Password must contain at least one number'
                else if (!/[!@#$%^&*()_+\-=\[\]{};':"\|,.<>\/?]/.test(value)) newErrors.password = 'Password must contain at least one special character'
                else delete newErrors.password
                break
            case 'confirmPassword':
                if (!value) newErrors.confirmPassword = 'Please confirm your password'
                else if (value !== formData.password) newErrors.confirmPassword = 'Passwords do not match'
                else delete newErrors.confirmPassword
                break
            case 'role':
                if (!value) newErrors.role = 'Please select a role'
                else delete newErrors.role
                break
        }

        setErrors(newErrors)
        return newErrors
    }, [formData.password, errors])

    const handleChange = useCallback((field: keyof RegistrationFormData, value: string) => {
        setFormData(prev => {
            const updated = { ...prev, [field]: value }
            return updated
        })
        validateField(field, value)
    }, [validateField])

    // Check username availability after debounce
    useEffect(() => {
        if (!formData.userName || formData.userName.length < 3) return

        const timer = setTimeout(async () => {
            setUserNameChecking(true)
            try {
                const res = await fetch(`/api/check-username?username=${encodeURIComponent(formData.userName)}`)
                const data = await res.json()
                if (!data.available) {
                    setErrors(prev => ({ ...prev, userName: data.message }))
                } else {
                    setErrors(prev => { const rest = { ...prev }; delete rest.userName; return rest })
                }
            } catch { /* ignore */ }
            setUserNameChecking(false)
        }, 500)

        return () => clearTimeout(timer)
    }, [formData.userName])

    // Check email availability after debounce
    useEffect(() => {
        if (!formData.email || !formData.email.includes('@')) return

        const timer = setTimeout(async () => {
            setEmailChecking(true)
            try {
                const res = await fetch(`/api/check-email?email=${encodeURIComponent(formData.email)}`)
                const data = await res.json()
                if (!data.available) {
                    setErrors(prev => ({ ...prev, email: data.message }))
                } else {
                    setErrors(prev => { const rest = { ...prev }; delete rest.email; return rest })
                }
            } catch { /* ignore */ }
            setEmailChecking(false)
        }, 500)

        return () => clearTimeout(timer)
    }, [formData.email])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSuccessMessage('')

        // Validate all fields
        const allErrors: FormErrors = {}
            ; (['name', 'userName', 'email', 'password', 'confirmPassword'] as const).forEach(field => {
                const err = validateField(field, formData[field])
                Object.assign(allErrors, err)
            })

        if (!termsAccepted) allErrors.terms = 'You must agree to the Terms of Service'

        if (Object.keys(allErrors).some(k => k !== 'general' && allErrors[k as keyof FormErrors])) {
            setErrors(allErrors)
            return
        }

        setLoading(true)
        try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    role: mapRoleToApi(formData.role),
                }),
            })

            const data = await res.json()

            if (res.ok) {
                setSuccessMessage('Account created successfully! Redirecting to login...')
                setTimeout(() => router.push('/login'), 2000)
            } else {
                if (data.errors) {
                    const serverErrors: FormErrors = {}
                    Object.entries(data.errors).forEach(([key, value]) => {
                        serverErrors[key as keyof FormErrors] = Array.isArray(value) ? value[0] : (value as string)
                    })
                    setErrors(serverErrors)
                } else {
                    setErrors({ general: data.message || 'Registration failed' })
                }
            }
        } catch (error) {
            setErrors({ general: 'Something went wrong. Please try again.' })
        }
        setLoading(false)
    }

    return (
        <>
            <div className='grid grid-cols-2 bg-gray-50 font-inter min-h-screen'>
                <div className="flex items-center justify-center p-4 ">
                    <div className="w-full p-8 space-y-8">
                        <Logo />

                        <div className="space-y-2">
                            <H1>Create Account</H1>
                            <p className="text-muted-foreground">Already have an account? <Link href="/login" className='text-blue-700 hover:underline font-medium'>Log In</Link></p>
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
                            {/* Role Selection */}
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

                            {/* Name & Username */}
                            <div className='grid grid-cols-2 gap-4'>
                                <div className="space-y-1">
                                    <Input
                                        type='text'
                                        placeholder='Fullname'
                                        className={`h-12 rounded-xl ${errors.name ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                                        value={formData.name}
                                        onChange={(e) => handleChange('name', e.target.value)}
                                    />
                                    {errors.name && <p className="text-red-600 text-xs">{errors.name}</p>}
                                </div>
                                <div className="space-y-1">
                                    <Input
                                        type='text'
                                        placeholder='Username'
                                        className={`h-12 rounded-xl ${errors.userName ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                                        value={formData.userName}
                                        onChange={(e) => handleChange('userName', e.target.value)}
                                    />
                                    {userNameChecking && <p className="text-gray-500 text-xs">Checking availability...</p>}
                                    {errors.userName && <p className="text-red-600 text-xs">{errors.userName}</p>}
                                </div>
                            </div>

                            {/* Email, Password, Confirm Password */}
                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <Input
                                        type='email'
                                        placeholder='Email Address'
                                        className={`h-12 rounded-xl ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                                        value={formData.email}
                                        onChange={(e) => handleChange('email', e.target.value)}
                                    />
                                    {emailChecking && <p className="text-gray-500 text-xs">Checking availability...</p>}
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
                                <div className="space-y-1">
                                    <Input
                                        type='password'
                                        placeholder='Confirm Password'
                                        className={`h-12 rounded-xl ${errors.confirmPassword ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                                        value={formData.confirmPassword}
                                        onChange={(e) => handleChange('confirmPassword', e.target.value)}
                                    />
                                    {errors.confirmPassword && <p className="text-red-600 text-xs">{errors.confirmPassword}</p>}
                                </div>
                            </div>

                            {/* Role Select */}
                            <div className="space-y-4">
                                <Select onValueChange={(v) => setFormData(prev => ({ ...prev, role: v as 'applicant' | 'employer' }))} value={formData.role}>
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

                            {/* Terms */}
                            <div className='flex items-start gap-3'>
                                <Checkbox id="terms" checked={termsAccepted} onCheckedChange={(checked) => setTermsAccepted(checked as boolean)} />
                                <Label htmlFor="terms" className="text-sm font-normal leading-tight">
                                    I&apos;ve read and agree to the <Link href="/terms" className='text-blue-700 hover:underline'>Terms of Service</Link>
                                </Label>
                            </div>
                            {errors.terms && <p className="text-red-600 text-xs -mt-3">{errors.terms}</p>}

                            {/* Submit */}
                            <ButtonBlue disabled={loading}>
                                {loading ? 'Creating Account...' : 'Create Account'}
                            </ButtonBlue>

                            {/* OR divider */}
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-gray-200" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-white px-4 text-muted-foreground font-bold tracking-widest">OR</span>
                                </div>
                            </div>

                            {/* Social buttons */}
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

export default Registration
