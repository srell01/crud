import React, { useState } from 'react'
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AddForm() {
  const [name, setname] = useState("")
  const [age, setage] = useState("")
  const [designation, setdesignation] = useState("")
  const [salary, setsalary] = useState("")
  const Navigate =useNavigate();

  console.log(name, age, designation, salary)

  const Addemployee = async (e) => {
    e.preventDefault()
    const body = { name, age, designation, salary }

    try {
      const result = await axios.post("http://localhost:5000/addEmp", body)
      console.log(result)
      alert("employee registered succesfully")
      Navigate("/")
    }
    catch (e) {
      console.log(e.response)
      alert(e.response.data.Message)
    }
  }

  return (
    <>
      <div>
        <Form className='mt-5 w-50 m-auto' onSubmit={Addemployee}>
          <Row>
            <Form.Label column lg={2}>
              Name
            </Form.Label>
            <Col>
              <Form.Control
                type="Name"
                placeholder="Name of employee"
                onChange={(e) => setname(e.target.value)}
              />
            </Col>
          </Row>

          <br />
          <Row></Row>

          <Row>
            <Form.Label column lg={2}>
              Age
            </Form.Label>
            <Col>
              <Form.Control
                type="Age"
                placeholder="Age"
                onChange={(e) => setage(e.target.value)}
              />
            </Col>
          </Row>

          <br />
          <Row></Row>

          <Row>
            <Form.Label column lg={2}>
              Designation
            </Form.Label>
            <Col>
              <Form.Control
                type="Designation"
                placeholder="Designation"
                onChange={(e) => setdesignation(e.target.value)}
              />
            </Col>
          </Row>

          <br />
          <Row></Row>

          <Row>
            <Form.Label column lg={2}>
              Salary
            </Form.Label>
            <Col>
              <Form.Control
                type="Salary"
                placeholder="Salary"
                onChange={(e) => setsalary(e.target.value)}
              />
            </Col>
          </Row>

          <br />
          <Row></Row>

          <div className="d-flex justify-content-center">
            <Button variant="success" type="submit">
              Save
            </Button>
          </div>
        </Form>
      </div>
    </>
  )
}