
import React from 'react';
import { useRef } from 'react';
import axios from 'axios'
import {
    Button,
    Container,
    Row,
    Col,
    Card,
    Form
} from 'react-bootstrap';

function Signup() {
    const name = useRef()
    const email = useRef()
    const password = useRef()


   const handleSubmit = async (event) => {
        event.preventDefault()

        const userData = {
            userName: name.current.value,
            userEmail: email.current.value,
            userPassword: password.current.value

        }

        console.log(userData)

        try {
            const response = await axios.post(
                'http://localhost:5000/auth/signup',
                JSON.stringify(userData),
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );

            const data = response.data;

            console.log(data);

        } catch (error) {
            console.log(error.response?.data?.message || error.message);
        }
    }

    return (
        <Container fluid>

            <Card
                className="text-black m-5"
                style={{ borderRadius: '25px' }}
            >
                <Card.Body>

                    <Row>

                        <Col
                            md={10}
                            lg={6}
                            className="order-2 order-lg-1 d-flex flex-column align-items-center"
                        >

                            <h1 className="text-center fw-bold mb-5 mt-4">
                                Sign up
                            </h1>

                            <Form className="w-100 px-4" onSubmit={handleSubmit}>

                                <Form.Group className="d-flex align-items-center mb-4">
                                    <Form.Label className="me-3 mb-0">
                                        <i className="fas fa-user"></i>
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                         ref={name}
                                        placeholder="Your Name"
                                    />
                                </Form.Group>

                                <Form.Group className="d-flex align-items-center mb-4">
                                    <Form.Label className="me-3 mb-0">
                                        <i className="fas fa-envelope"></i>
                                    </Form.Label>

                                    <Form.Control
                                        type="email"
                                         ref={email}
                                        placeholder="Your Email"
                                    />
                                </Form.Group>

                                <Form.Group className="d-flex align-items-center mb-4">
                                    <Form.Label className="me-3 mb-0">
                                        <i className="fas fa-lock"></i>
                                    </Form.Label>

                                    <Form.Control
                                        type="password"
                                         ref={password}
                                        placeholder="Password"
                                    />
                                </Form.Group>


                                <Button
                                    variant="primary"
                                    size="lg"
                                    className="mb-4 w-100"
                                    type='submit'
                                >
                                    Register
                                </Button>

                            </Form>

                        </Col>

                        <Col
                            md={10}
                            lg={6}
                            className="order-1 order-lg-2 d-flex align-items-center"
                        >

                            <Card.Img
                                src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-registration/draw1.webp"
                                fluid
                            />

                        </Col>

                    </Row>

                </Card.Body>
            </Card>

        </Container>
    );
}

export default Signup;
