import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Form, Button, Spinner } from 'react-bootstrap';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const BookingForm = () => {
    const [formData, setFormData] = useState({
        customerName: '',
        email: '',
        eventType: '',
        eventDate: '',
    });
    const [eventTypes, setEventTypes] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch event type list
    useEffect(() => {
        const fetchEventTypes = async () => {
            setLoading(true);
            try {
                const response = await axios.get('/api/event-types/public');
                // Lấy eventTypes từ response.data.eventTypes
                setEventTypes(Array.isArray(response.data.eventTypes) ? response.data.eventTypes : []);
            } catch (error) {
                console.error('Error fetching event types:', error);
                setEventTypes([]);
                toast.error('Unable to load event types');
            } finally {
                setLoading(false);
            }
        };
        fetchEventTypes();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('/api/bookings/public', formData);
            toast.success('Yêu cầu đặt lịch đã được gửi thành công!');
            setFormData({
                customerName: '',
                email: '',
                eventType: '',
                eventDate: '',
            });
        } catch (error) {
            console.error('Error submitting booking request:', error);
            toast.error(error.response?.data?.message || 'Error submitting booking request');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container className="my-5">
            <ToastContainer />
            <h2 className="text-center mb-4">Book an Event</h2>
            <Form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm">
                <Form.Group className="mb-3" controlId="customerName">
                    <Form.Label>Customer Name</Form.Label>
                    <Form.Control
                        type="text"
                        name="customerName"
                        value={formData.customerName}
                        onChange={handleChange}
                        required
                        placeholder="Enter your name"
                        disabled={loading}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="email">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Enter your email"
                        disabled={loading}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="eventType">
                    <Form.Label>Event Type</Form.Label>
                    <Form.Select
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        required
                        disabled={loading || eventTypes.length === 0}
                    >
                        <option value="">Select event type</option>
                        {eventTypes.map((type) => (
                            <option key={type._id} value={type.name}>
                                {type.name}
                            </option>
                        ))}
                    </Form.Select>
                    {eventTypes.length === 0 && !loading && (
                        <Form.Text className="text-danger">
                            No event types available
                        </Form.Text>
                    )}
                </Form.Group>

                <Form.Group className="mb-3" controlId="eventDate">
                    <Form.Label>Event Date</Form.Label>
                    <Form.Control
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        required
                        disabled={loading}
                    />
                </Form.Group>

                <Button
                    variant="primary"
                    type="submit"
                    className="w-100"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <Spinner
                                as="span"
                                animation="border"
                                size="sm"
                                role="status"
                                aria-hidden="true"
                            /> Sending...
                        </>
                    ) : (
                        'Submit request'
                    )}
                </Button>
            </Form>
        </Container>
    );
};

export default BookingForm;