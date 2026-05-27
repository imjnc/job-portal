import React, { useState } from 'react'

interface RegistrationFormData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

const Registration: React.FC = () => {

    const [formData, setFormData] = useState<RegistrationFormData>({ name: '', email: '', password: '', confirmPassword: '' });

    return (
        <div>PAGE</div>
    )
}

export default Registration;