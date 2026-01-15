import React, { useState, useCallback} from 'react';
import { LoginForm } from '../index';
import { useAuth } from '@/features/auth/hooks/useAuth';

interface LoginFormContainerProps {
onRegister: () => void; 
onGoogleLogin: () => void; 
onAppleLogin: () => void; 
onLoginSuccess?: () => void;
}

export const LoginFormContainer = (props: LoginFormContainerProps) => {
const { login, isLoading, error, clearError } = useAuth();
const [formData, setFormData] = useState({ email: '', password: '' });

const handleChange = useCallback((data: { email?: string; password?: string }) => {
setFormData(prev => ({ ...prev, ...data }));
if (error) clearError();
}, [error, clearError]);

const handleLogin = useCallback(async () => {
if (!formData.email || !formData.password) return;
try {
  await login({ email: formData.email, password: formData.password });
  // Вызываем onLoginSuccess после успешного входа
  if (props.onLoginSuccess) {
    props.onLoginSuccess();
  }
} catch (error) {
}
}, [formData, login, props.onLoginSuccess]);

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