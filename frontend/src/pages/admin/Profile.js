import React, { useState, useEffect } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

function AdminProfile() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState({
        username: '',
        fullName: '',
        email: '',
        phone: '',
        address: '',
    });

    const [password, setPassword] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const [error, setError] = useState('');

    // Fetch current admin information
    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                setError('Please log in to view profile');
                toast.error('Please log in to view profile');
                navigate('/login');
                return;
            }

            const response = await axios.get('http://localhost:5000/api/users/me', {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setProfile(response.data);
        } catch (error) {
            console.error('Error fetching profile information:', error);
            setError(error.response?.data?.message || 'Failed to fetch profile');
            toast.error(error.response?.data?.message || 'Failed to fetch profile');
            if (error.response?.status === 401) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                navigate('/login');
            }
        }
    };

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        fetchProfile();
    }, []);

    // Frontend validation
    const validateProfile = () => {
        if (!profile.username || profile.username.length < 3) {
            setError('Username must be at least 3 characters');
            return false;
        }
        if (!profile.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
            setError('Invalid email');
            return false;
        }
        // Bypass phone validation
        return true;
    };

    const validatePassword = () => {
        if (!password.oldPassword || !password.newPassword || !password.confirmPassword) {
            setError('Please fill in all fields');
            return false;
        }
        if (password.newPassword !== password.confirmPassword) {
            setError('Confirm password does not match!');
            return false;
        }
        if (password.newPassword.length < 6) {
            setError('New password must be at least 6 characters');
            return false;
        }
        return true;
    };

    // Update personal information
    const handleSaveProfile = async () => {
        if (!validateProfile()) {
            toast.error(error);
            return;
        }

        try {
            const token = localStorage.getItem('token');
            if (!token) {
                setError('Please log in to update profile');
                toast.error('Please log in to update profile');
                navigate('/login');
                return;
            }

            const response = await axios.put('http://localhost:5000/api/users/me', profile, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setProfile(response.data);
            toast.success('Profile has been updated!');
            setError('');

            // Update user info in localStorage
            localStorage.setItem('user', JSON.stringify({
                id: response.data._id,
                email: response.data.email,
                role: response.data.role,
            }));
        } catch (error) {
            console.error('Error updating profile:', error);
            setError(error.response?.data?.message || 'Profile update failed');
            toast.error(error.response?.data?.message || 'Profile update failed');
            if (error.response?.status === 401) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                navigate('/login');
            }
        }
    };

    // Change password
    const handleChangePassword = async () => {
        if (!validatePassword()) {
            toast.error(error);
            return;
        }

        try {
            const token = localStorage.getItem('token');
            if (!token) {
                setError('Please log in to change password');
                toast.error('Please log in to change password');
                navigate('/login');
                return;
            }

            await axios.put('http://localhost:5000/api/users/change-password', password, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setPassword({ oldPassword: '', newPassword: '', confirmPassword: '' });
            toast.success('Password has been changed!');
            setError('');
        } catch (error) {
            console.error('Error changing password:', error);
            setError(error.response?.data?.message || 'Password change failed');
            toast.error(error.response?.data?.message || 'Password change failed');
            if (error.response?.status === 401) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                navigate('/login');
            }
        }
    };

    return (
        <Container>
            <ToastContainer />
            <h2 className="mb-4">Admin Profile</h2>
            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}
            <h4>Personal Information</h4>
            <Form className="admin-form mb-5">
                <Form.Group className="mb-3">
                    <Form.Label>Username</Form.Label>
                    <Form.Control
                        type="text"
                        value={profile.username}
                        onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                    />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control
                        type="text"
                        value={profile.fullName || ''}
                        onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                    />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control
                        type="text"
                        value={profile.phone || ''}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Address</Form.Label>
                    <Form.Control
                        type="text"
                        value={profile.address || ''}
                        onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                    />
                </Form.Group>
                <Button variant="primary" onClick={handleSaveProfile}>
                    Save information
                </Button>
            </Form>

            <h4>Change Password</h4>
            <Form className="admin-form">
                <Form.Group className="mb-3">
                    <Form.Label>Old password</Form.Label>
                    <Form.Control
                        type="password"
                        value={password.oldPassword}
                        onChange={(e) => setPassword({ ...password, oldPassword: e.target.value })}
                        required
                    />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>New password</Form.Label>
                    <Form.Control
                        type="password"
                        value={password.newPassword}
                        onChange={(e) => setPassword({ ...password, newPassword: e.target.value })}
                        required
                    />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Confirm new password</Form.Label>
                    <Form.Control
                        type="password"
                        value={password.confirmPassword}
                        onChange={(e) => setPassword({ ...password, confirmPassword: e.target.value })}
                        required
                    />
                </Form.Group>
                <Button variant="primary" onClick={handleChangePassword}>
                    Change Password
                </Button>
            </Form>
        </Container>
    );
}

export default AdminProfile;