import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import '../../assets/styles/Client.css';
import EventAbout from '../../assets/images/Logo.png';
import NewBeginning from '../../assets/images/new-beginning.png';

function About() {
    return (
        <div>
            {/* Header Section */}
            <section className="about-header-section">
                <Container className="text-center">
                    <h1>EVENTPRO COMPANY - XoanDev</h1>
                    <p className="lead">Specializing in Pacific Architecture and Construction</p>
                    <Button href="/contact" className="cta-button mt-3">
                        Contact Now
                    </Button>
                </Container>
            </section>

            {/* Introduction Section */}
            <section className="about-section">
                <Container>
                    <Row className="align-items-center">
                        <Col md={6} className="mb-4 mb-md-0">
                            <h2>GENERAL INTRODUCTION</h2>
                            <p>
                                EventPro was established in 2000, specializing in architecture and construction with outstanding quality, engineering, and aesthetics, meeting the expectations and desires of clients from office buildings to high-end residences...
                            </p>
                            <p>
                                After 25 years of building and development, EventPro has become a strong Construction Group with 12 member companies, 2,500 engineers and architects, and over 5,000 employees, supported by modern and synchronized machinery and equipment.
                            </p>
                        </Col>
                        <Col md={6}>
                            <img
                                src={EventAbout}
                                alt="EventPro Introduction"
                                className="img-fluid rounded"
                            />
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Milestone Section */}
            <section className="about-section bg-light">
                <Container>
                    <Row className="align-items-center">
                        <Col md={6} className="order-md-2 mb-4 mb-md-0">
                            <h2>MILESTONES</h2>
                            <p>
                                More than twenty years ago, EventPro pioneered decisive steps as the country entered a period of renewal.
                            </p>
                            <p>
                                Today, those steps have left a mark with the first inaugurations across many fields, while maintaining a steadfast and stronger-than-ever stance and identity.
                            </p>
                        </Col>
                        <Col md={6} className="order-md-1">
                            <img
                                src={NewBeginning}
                                alt="Historical milestone"
                                className="img-fluid rounded"
                            />
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Vision Section (Thêm mới để tăng tính chuyên nghiệp) */}
            <section className="about-section">
                <Container className="text-center">
                    <h2>VISION & MISSION</h2>
                    <p className="lead mx-auto" style={{ maxWidth: '800px' }}>
                        EventPro is committed to delivering sustainable, aesthetic, and creative works that enhance quality of life and contribute to community development.
                    </p>
                    <Button href="/portfolio" className="cta-button mt-3">
                        View Our Projects
                    </Button>
                </Container>
            </section>
        </div>
    );
}

export default About;