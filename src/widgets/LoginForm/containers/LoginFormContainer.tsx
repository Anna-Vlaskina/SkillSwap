import React, { useState, useCallback, useEffect } from 'react';
import { LoginForm } from '../index';
import { useAuth } from '@/features/auth/hooks/useAuth';

interface LoginFormContainerProps {
onRegister: () => void; 
onGoogleLogin: () => void; 
onAppleLogin: () => void; 
onLoginSuccess?: () => void;
}

export const LoginFormContainer = (props: LoginFormContainerProps) => {
const { login, isLoading, error, clearError, isAuthenticated } = useAuth();
const [formData, setFormData] = useState({ email: '', password: '' });

// Вызываем onLoginSuccess при успешной аутентификации
useEffect(() => {
if (isAuthenticated && props.onLoginSuccess) {
props.onLoginSuccess();
}
}, [isAuthenticated, props.onLoginSuccess]);

const handleChange = useCallback((data: { email?: string; password?: string }) => {
setFormData(prev => ({ ...prev, ...data }));
if (error) clearError();
}, [error, clearError]);

const handleLogin = useCallback(async () => {
if (!formData.email || !formData.password) return;
await login({ email: formData.email, password: formData.password });
}, [formData, login]);

return (
<LoginForm
data={formData}
onChange={handleChange}
onLogin={handleLogin}
errors={error || undefined}
isLoading={isLoading}
onRegister={props.onRegister}
onGoogleLogin={props.onGoogleLogin}
onAppleLogin={props.onAppleLogin}
/>
);
};