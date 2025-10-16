import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Tabs, Tab, Alert } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../../assets/styles/Client.css';

function Login() {
    const [loginData, setLoginData] = useState({ email: '', password: '' });
    const [signupData, setSignupData] = useState({
        username: '',
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        address: '',
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Handle login
    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (!loginData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginData.email)) {
            setError('Invalid email');
            toast.error('Invalid email');
            return;
        }
        if (!loginData.password || loginData.password.length < 6) {
            setError('Password must be at least 6 characters');
            toast.error('Password must be at least 6 characters');
            return;
        }

        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', {
                email: loginData.email,
                password: loginData.password,
            });

            const { token, user } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            toast.success('Login successful!');

            // Redirect based on role
            if (user.role === 'admin') {
                navigate('/admin/dashboard');
            } else if (user.role === 'staff') {
                navigate('/staff/dashboard');
            } else {
                navigate('/account');
            }
        } catch (error) {
            setError(error.response?.data?.message || 'Login failed');
            toast.error(error.response?.data?.message || 'Login failed');
        }
    };

    // Handle signup
    const handleSignupSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (!signupData.username || signupData.username.length < 3) {
            setError('Username must be at least 3 characters');
            toast.error('Username must be at least 3 characters');
            return;
        }
        if (!signupData.fullName || signupData.fullName.length < 3) {
            setError('Full name must be at least 3 characters');
            toast.error('Full name must be at least 3 characters');
            return;
        }
        if (!signupData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupData.email)) {
            setError('Invalid email');
            toast.error('Invalid email');
            return;
        }
        if (!signupData.password || signupData.password.length < 6) {
            setError('Password must be at least 6 characters');
            toast.error('Password must be at least 6 characters');
            return;
        }
        if (signupData.password !== signupData.confirmPassword) {
            setError('Confirm password does not match!');
            toast.error('Confirm password does not match!');
            return;
        }
        // Bypass phone validation

        try {
            const response = await axios.post('http://localhost:5000/api/auth/register', signupData);
            const { token, user } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            toast.success('Registration successful!');
            navigate('/account');
        } catch (error) {
            setError(error.response?.data?.message || 'Registration failed');
            toast.error(error.response?.data?.message || 'Registration failed');
        }
    };

    // Handle logout
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        toast.success('Logout successful!');
        navigate('/login');
    };

    return (
        <div className="login-page">
            <ToastContainer />
            <section className="login-form-section">
                <Container>
                    <Row className="justify-content-center">
                        <Col md={6}>
                            {error && <Alert variant="danger">{error}</Alert>}
                            <Tabs defaultActiveKey="login" id="auth-tabs" className="mb-4">
                                <Tab eventKey="login" title="Login">
                                    <Form onSubmit={handleLoginSubmit}>
                                        <Form.Group className="mb-3" controlId="loginEmail">
                                            <Form.Control
                                                type="email"
                                                placeholder="Enter email"
                                                value={loginData.email}
                                                onChange={(e) =>
                                                    setLoginData({ ...loginData, email: e.target.value })
                                                }
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="loginPassword">
                                            <Form.Control
                                                type="password"
                                                placeholder="Enter password"
                                                value={loginData.password}
                                                onChange={(e) =>
                                                    setLoginData({ ...loginData, password: e.target.value })
                                                }
                                                required
                                            />
                                        </Form.Group>

                                        <div className="text-center">
                                            <Button type="submit" className="auth-button">
                                                Login
                                            </Button>
                                        </div>
                                    </Form>
                                </Tab>

                                <Tab eventKey="signup" title="Sign up">
                                    <Form onSubmit={handleSignupSubmit}>
                                        <Form.Group className="mb-3" controlId="signupUsername">
                                            <Form.Control
                                                type="text"
                                                placeholder="Enter username"
                                                value={signupData.username}
                                                onChange={(e) =>
                                                    setSignupData({ ...signupData, username: e.target.value })
                                                }
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="signupFullName">
                                            <Form.Control
                                                type="text"
                                                placeholder="Enter full name"
                                                value={signupData.fullName}
                                                onChange={(e) =>
                                                    setSignupData({ ...signupData, fullName: e.target.value })
                                                }
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="signupEmail">
                                            <Form.Control
                                                type="email"
                                                placeholder="Enter email"
                                                value={signupData.email}
                                                onChange={(e) =>
                                                    setSignupData({ ...signupData, email: e.target.value })
                                                }
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="signupPassword">
                                            <Form.Control
                                                type="password"
                                                placeholder="Enter password"
                                                value={signupData.password}
                                                onChange={(e) =>
                                                    setSignupData({ ...signupData, password: e.target.value })
                                                }
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="signupConfirmPassword">
                                            <Form.Control
                                                type="password"
                                                placeholder="Confirm password"
                                                value={signupData.confirmPassword}
                                                onChange={(e) =>
                                                    setSignupData({
                                                        ...signupData,
                                                        confirmPassword: e.target.value,
                                                    })
                                                }
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="signupPhone">
                                            <Form.Control
                                                type="text"
                                                placeholder="Enter phone number (optional)"
                                                value={signupData.phone}
                                                onChange={(e) =>
                                                    setSignupData({ ...signupData, phone: e.target.value })
                                                }
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="signupAddress">
                                            <Form.Control
                                                type="text"
                                                placeholder="Enter address (optional)"
                                                value={signupData.address}
                                                onChange={(e) =>
                                                    setSignupData({ ...signupData, address: e.target.value })
                                                }
                                            />
                                        </Form.Group>

                                        <div className="text-center">
                                            <Button type="submit" className="auth-button">
                                                Sign up
                                            </Button>
                                        </div>
                                    </Form>
                                </Tab>
                            </Tabs>
                        </Col>
                    </Row>
                </Container>
            </section>

            <footer className="login-footer">
                <Container className="text-center">
                    <p>© 2025 XoanDev. All Rights Reserved.</p>
                    {localStorage.getItem('token') && (
                        <Button variant="link" onClick={handleLogout}>
                            Logout
                        </Button>
                    )}
                </Container>
            </footer>
        </div>
    );
}

export default Login;