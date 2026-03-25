import express from 'express'
import { getAllPatientData , createNewPatient, updateData, deleteData, readDataById} from '../controllers/controllers.js'
const route = express.Router()

route.get("/", getAllPatientData)

route.post("/create", createNewPatient)

route.put('/update/:id', updateData)

route.delete('/delete/:id', deleteData)

route.get('/read/:id', readDataById)

export default route