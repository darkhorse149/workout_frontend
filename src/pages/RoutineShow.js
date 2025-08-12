import React from 'react'
import { useParams, NavLink } from 'react-router-dom'
import mockRoutines from '../mockRoutines'
import { Card, CardBody, CardTitle, CardSubtitle, Button, CardImg } from 'reactstrap'

const RoutineShow = () => {
  const { id } = useParams()
  const routineId = Number(id)
  const routine = mockRoutines.find(r => r.id === routineId)

  if (!routine) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Routine not found</h2>
        <NavLink to="/routineindex">Back to list</NavLink>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '1rem' }}>
      <Card className="routine-cards" style={{ maxWidth: 600 }}>
        <CardImg top width="100%" src={routine.image} alt={routine.muscle_group} className="routine-picture" />
        <CardBody>
          <CardTitle><b>{routine.muscle_group}</b></CardTitle>
          <CardSubtitle>Sets: {routine.sets}, Reps: {routine.reps}, Weight: {routine.weight}lbs</CardSubtitle>
          <CardSubtitle>{routine.notes}</CardSubtitle>
          <NavLink to="/routineindex" className="nav-link">
            <Button className="routine-button">Back</Button>
          </NavLink>
        </CardBody>
      </Card>
    </div>
  )
}

export default RoutineShow