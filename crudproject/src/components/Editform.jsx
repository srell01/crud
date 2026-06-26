import React, { use, useEffect, useState } from 'react'
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';


function Editform() {
     const [name, setname] = useState("")
      const [age, setage] = useState("")
      const [designation, setdesignation] = useState("")
      const [salary, setsalary] = useState("")
      const Navigate=useNavigate("")
    const {id}=useParams()
    console.log(id)
    const getemployeedetails=async()=>{
         try{
    const reqres=await axios.get(`http://localhost:5000/getempetails/${id}`) 
    console.log(reqres.data.details.name);
    setname(reqres.data.details.name)
    setage(reqres.data.details.age)
    setdesignation(reqres.data.details.designation)
    setsalary(reqres.data.details.salary)
  }
  catch(e){   
    console.log(e)
  }

    }
    useEffect(()=>{getemployeedetails()},[])
   const updateemployee=async(e)=>{
    e.preventDefault()
    const body = { name, age, designation, salary }
    try{
    const reqres=await axios.put(`http://localhost:5000/updateemployee/${id}`,body)
    console.log("reqres")
    alert("update employee")
    Navigate('/')
    }
    catch(e){
      console.log(e)
    }
   }   
  return (
    <div>
      <Form className='mt-5 w-50 m-auto' onSubmit={updateemployee}>
          <Row>
            <Form.Label column lg={2}>
              Name
            </Form.Label>
            <Col>
              <Form.Control
                type="text"
                placeholder="Name of employee"
                value={name} onChange={(e) => setname(e.target.value)}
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
                  value={age} onChange={(e) => setage(e.target.value)}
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
                 value={designation} onChange={(e) => setdesignation(e.target.value)}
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
                 value={salary} onChange={(e) => setsalary(e.target.value)}
              />
            </Col>
          </Row>

          <br />
          <Row></Row>

          <div className="d-flex justify-content-center">
            <Button variant="success" type="submit" onClick={updateemployee}>
              Save
            </Button>
          </div>
        </Form>
    </div>
  )
}

export default Editform
