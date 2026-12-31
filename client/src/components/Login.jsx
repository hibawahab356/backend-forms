
import React, { useRef } from 'react';
import {
    Button,
    Container,
    Row,
    Col,
    Card,
    Form
} from 'react-bootstrap';
import axios from 'axios';

function Login() { 
const name = useRef()
  const email = useRef()
  const password = useRef()

    const loginEmail = useRef()
  const loginPassword = useRef()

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
  const handleLogin = async (event) => {
    event.preventDefault()

    const userData = {

      userEmail: loginEmail.current.value,
      userPassword: loginPassword.current.value

    }

    console.log(userData)

    try {
      const response = await axios.post(
        'http://localhost:5000/auth/login',
        JSON.stringify(userData),
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      const data = response.data;

      console.log(data);
      localStorage.setItem("token", data?.token)

    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }


    return (
        <Container className="my-5">
            <Card className="shadow" style={{ borderRadius: '20px' }}>
                <Card.Body className="p-4">
                    <Row className="align-items-center">

                        <Col md={6}>
                            <h1 className="text-center fw-bold mb-5">
                                Login
                            </h1>

                            <Form onSubmit={handleLogin}>
                                <Form.Group className="mb-4">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        ref={loginEmail}
                                        placeholder="Enter your email"
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        ref={loginPassword}
                                        placeholder="Enter your password"
                                        required
                                    />
                                </Form.Group>

                                <Button
                                    type="submit"
                                    variant="primary"
                                    className="w-100"
                                   
                                >
                                    Login
                                </Button>
                            </Form>
                        </Col>

                        <Col md={6} className="mt-4 mt-md-0">
                            <Card.Img
                                src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
                                alt="Login illustration"
                            />
                        </Col>

                    </Row>
                </Card.Body>
            </Card>
        </Container>
    );
}

export default Login;
