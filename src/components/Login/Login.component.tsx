/**
 * This file contains the rendering logic and UI for the Login form.
 */
import { useState } from 'react';

import { SubmitHandler, useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

import { Alert, Button, Snackbar, TextField } from '@mui/material';

import { FormComponent } from '@/components';
import { LoginProps } from '@/components';
import { Form } from '@/components/Form/Form.styles';
import { REGISTER_ROUTE } from '@/constant';
import { LoginFormValues, loginSchema } from '@/validations';

import { zodResolver } from '@hookform/resolvers/zod';

export const Login = ({ onLogin }: LoginProps) => {
    const [error, setError] = useState('');
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

    /**
     * This function handles the onSubmit functionality of the form
     * @param data
     */
    const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
        const success = await onLogin(data);
        if (!success) {
            setError('Invalid email or password');
        }
    };

    return (
        <>
            <FormComponent
                title="Welcome Back"
                subtitle="Log in to continue"
                footer={
                    <>
                        New here? <Link to={REGISTER_ROUTE}>Sign up</Link>
                    </>
                }
            >
                <Form
                    onSubmit={(event) => {
                        void handleSubmit(onSubmit)(event);
                    }}
                    noValidate
                >
                    <TextField
                        {...register('email')}
                        label="Email"
                        type="email"
                        error={Boolean(errors.email)}
                        helperText={errors.email?.message}
                    />

                    <TextField
                        {...register('password')}
                        label="Password"
                        type="password"
                        error={Boolean(errors.password)}
                        helperText={errors.password?.message}
                    />

                    <Button
                        disabled={isSubmitting}
                        type="submit"
                        color="secondary"
                        variant="contained"
                    >
                        {isSubmitting ? 'Loading...' : 'Log In'}
                    </Button>
                </Form>
            </FormComponent>
            <Snackbar
                open={error !== ''}
                autoHideDuration={3000}
                onClose={() => setError('')}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
            >
                <Alert severity="error" variant="filled">
                    {error}
                </Alert>
            </Snackbar>
        </>
    );
};
