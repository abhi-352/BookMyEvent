import React from 'react';
import { Container, Button, Row, Col, Card, Carousel } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../../assets/styles/Client.css';

import VietinBankLogo from '../../assets/images/vietinbank.png';
import MbbankLogo from '../../assets/images/mb-bank.png';
import NisseiLogo from '../../assets/images/nissei.png';
import SamSungLogo from '../../assets/images/samsung.png';
import SonyLogo from '../../assets/images/sony.png';
import VietCombankLogo from '../../assets/images/vietcombank.jpeg';
import VrbLogo from '../../assets/images/vrb.png';
import Testimonials from '../../assets/images/testimonial-bg.png';
import HeroEvent1 from '../../assets/images/hero-event-1.png';
import HeroEvent2 from '../../assets/images/hero-event-2.png';

import EventHome from '../../assets/images/Event_Home.png';
import ProductLaunch from '../../assets/images/product-launch.jpg';
import Inauguration from '../../assets/images/inauguration.jpeg';
import Groundbreaking from '../../assets/images/groundbreaking.jpg';
import EventPerformance from '../../assets/images/event-performance.jpg';
import Conference from '../../assets/images/conference.jpg';

function Home() {
    return (
        <div>
            {/* Hero Section with Carousel */}
            <section className="hero-section">
                <Carousel fade>
                    <Carousel.Item>
                        <div
                            className="hero-slide"
                            style={{
                                backgroundImage: `url(${HeroEvent1})`,
                            }}
                        >
                            <Container className="h-100 d-flex flex-column justify-content-center align-items-center text-center">
                                <h1>HOT SERVICES PROVIDED BY EVENTPRO</h1>
                                <p className="lead">Professional, creative, and reliable event organization.</p>
                                <Button variant="light" size="lg" as={Link} to="/contact" className="mt-3">
                                    Discover Now
                                </Button>
                            </Container>
                        </div>
                    </Carousel.Item>
                    <Carousel.Item>
                        <div
                            className="hero-slide"
                            style={{
                                backgroundImage: `url(${HeroEvent2})`,
                            }}
                        >
                            <Container className="h-100 d-flex flex-column justify-content-center align-items-center text-center">
                                <h1>TOP-TIER EVENT ORGANIZATION</h1>
                                <p className="lead">Turn your ideas into reality with EventPro.</p>
                                <Button variant="light" size="lg" as={Link} to="/contact" className="mt-3">
                                    Contact Now
                                </Button>
                            </Container>
                        </div>
                    </Carousel.Item>
                </Carousel>
            </section>

            {/* Services Section */}
            <section className="services-section">
                <Container>
                    <h2 className="text-center mb-5">HOT SERVICES PROVIDED BY EVENTPRO</h2>
                    <Row>
                        <Col md={4} className="mb-4">
                            <Card className="service-card">
                                <Card.Img variant="top" src={ProductLaunch} />
                                <Card.Body>
                                    <Card.Title>ROAD SHOW ORGANIZATION</Card.Title>
                                    <Card.Text>Effectively promote your brand with creative roadshow campaigns.</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={4} className="mb-4">
                            <Card className="service-card">
                                <Card.Img variant="top" src={Inauguration} />
                                <Card.Body>
                                    <Card.Title>ART PERFORMANCE ORGANIZATION</Card.Title>
                                    <Card.Text>Deliver impressive and unique artistic performances.</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={4} className="mb-4">
                            <Card className="service-card">
                                <Card.Img variant="top" src={Groundbreaking} />
                                <Card.Body>
                                    <Card.Title>GRAND OPENING - INAUGURATION ORGANIZATION</Card.Title>
                                    <Card.Text>Make your opening or inauguration event truly memorable.</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={4} className="mb-4">
                            <Card className="service-card">
                                <Card.Img variant="top" src={EventPerformance} />
                                <Card.Body>
                                    <Card.Title>NEW PRODUCT LAUNCH ORGANIZATION</Card.Title>
                                    <Card.Text>Introduce new products with grand and professional events.</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={4} className="mb-4">
                            <Card className="service-card">
                                <Card.Img variant="top" src={Conference} />
                                <Card.Body>
                                    <Card.Title>GROUNDBREAKING - FOUNDATION CEREMONY ORGANIZATION</Card.Title>
                                    <Card.Text>Mark the start of your project with a meaningful and solemn event.</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={4} className="mb-4">
                            <Card className="service-card">
                                <Card.Img variant="top" src={EventHome} />
                                <Card.Body>
                                    <Card.Title>CONFERENCE - SEMINAR ORGANIZATION</Card.Title>
                                    <Card.Text>Organize professional conferences ensuring the success of your event.</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Call to Action Section */}
            <section className="cta-section">
                <Container className="text-center">
                    <h2>WHY YOU SHOULD CHOOSE EVENTPRO</h2>
                    <Button variant="light" size="lg" as={Link} to="/contact" className="mt-3 cta-button">
                        Contact Now
                    </Button>
                </Container>
            </section>

            {/* Testimonials Section */}
            <section className="testimonials-section">
                <Container>
                    <h2 className="text-center mb-5">WHAT OUR CLIENTS SAY ABOUT US</h2>
                    <Carousel fade>
                        <Carousel.Item>
                            <div
                                className="testimonial-slide"
                                style={{
                                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${Testimonials})`,
                                }}
                            >
                                <Row className="justify-content-center">
                                    <Col md={8} className="text-center">
                                        <p>
                                            Ms. Nguyễn Phương Nga, Deputy Director of XDev Vietnam Co., Ltd: 
                                            We had the opportunity to cooperate with EventPro and were very satisfied with their professional and responsible working style. 
                                            We look forward to long-term cooperation...
                                        </p>
                                        <h5>Mark Jance / Facebook</h5>
                                        <div className="stars">
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                        </div>
                                    </Col>
                                </Row>
                            </div>
                        </Carousel.Item>
                    </Carousel>
                </Container>
            </section>

            {/* Partners Section */}
            <section className="partners-section">
                <Container>
                    <h2 className="text-center mb-5">Our Clients</h2>
                    <Row className="justify-content-center align-items-center">
                        <Col xs={6} md={2} className="text-center mb-4">
                            <img src={VietCombankLogo} alt="Vietcombank" className="partner-logo" />
                        </Col>
                        <Col xs={6} md={2} className="text-center mb-4">
                            <img src={VietinBankLogo} alt="VietinBank" className="partner-logo" />
                        </Col>
                        <Col xs={6} md={2} className="text-center mb-4">
                            <img src={MbbankLogo} alt="MB Bank" className="partner-logo" />
                        </Col>
                        <Col xs={6} md={2} className="text-center mb-4">
                            <img src={VrbLogo} alt="VRB" className="partner-logo" />
                        </Col>
                        <Col xs={6} md={2} className="text-center mb-4">
                            <img src={SamSungLogo} alt="Samsung" className="partner-logo" />
                        </Col>
                        <Col xs={6} md={2} className="text-center mb-4">
                            <img src={NisseiLogo} alt="Nissei" className="partner-logo" />
                        </Col>
                        <Col xs={6} md={2} className="text-center mb-4">
                            <img src={SonyLogo} alt="Sony" className="partner-logo" />
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Footer Section */}
            <footer className="footer-section">
                <Container>
                    <Row>
                        <Col md={3} className="mb-4">
                            <h5>ABOUT US</h5>
                            <p>
                                EVENTPRO ADVERTISING AND EVENT ORGANIZATION CO., LTD was established in 2000.
                                It is one of the leading companies in the event organization industry in Vietnam.
                            </p>
                            <div className="social-icons">
                                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                                    <i className="fab fa-facebook-f"></i>
                                </a>
                                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                                    <i className="fab fa-twitter"></i>
                                </a>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                                    <i className="fab fa-instagram"></i>
                                </a>
                            </div>
                        </Col>
                        <Col md={3} className="mb-4">
                            <h5>HANOI OFFICE</h5>
                            <p>
                                Address: 28 Dien Bien Phu, Dien Bien, Ba Dinh, Hanoi, Vietnam
                            </p>
                        </Col>
                        <Col md={3} className="mb-4">
                            <h5>MAP</h5>

                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d95033.0806625854!2d106.74852675295902!3d10.819735168822618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3174d85e042bf04b%3A0xbb26baec1664394d!2zVGjhu6cgxJDhu6ljLCBI4buTIENow60gTWluaCwgVmnhu4d0IE5hbQ!5e1!3m2!1svi!2s!4v1743469233724!5m2!1svi!2s"
                                width="100%"
                                height="200"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"></iframe>
                        </Col>
                        <Col md={3} className="mb-4">
                            <h5>WORKING HOURS</h5>
                            <p>
                                Company working hours <br />
                                From 8 AM - 10 PM (including Sat & Sun)
                            </p>
                        </Col>
                    </Row>
                </Container>
            </footer>
        </div>
    );
}

export default Home;
