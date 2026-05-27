'use client'

import React, { useState } from 'react'
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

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
        <div>
            <Input type='text' placeholder='Username' />
        </div>
    )
}

export default Registration;