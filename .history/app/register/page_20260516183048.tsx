import React, { useState } from 'react'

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
        name: '';
        userName: '';
        email: '' ;
        password: '' ;
        confirmPassword: '';
        role: 'applicant';

    });

    return (
        <div>PAGE</div>
    )
}

export default Registration;