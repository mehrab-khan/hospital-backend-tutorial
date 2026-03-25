import patientModel from '../model/crudModel.js'

const getAllPatientData = async (req, res) => {
    try {
        const data = await patientModel.find({})
        res.status(200).json(data)
    }
    catch (err) {
        console.log(err)
        res.status(500).send("Server Error")
    }
}

const createNewPatient = async (req, res) => {
    try {
        const { name, age, phone } = req.body
        const newData = new patientModel({
            name: name,
            age: age,
            phone: phone
        })
        if (newData) {
            await newData.save()
            console.log("New Patient Data Created")
        }
        res.status(201).json(newData)
    }
    catch (err) {
        console.log(err)
        res.status(500).send("Server Error")
    }
}

const updateData = async (req, res) => {
    try {
        const data = await patientModel.findByIdAndUpdate(req.params.id, req.body, { new: true })
        res.status(200).json(data)
    }
    catch (err) {
        console.log(err)
        res.status(500).send("Server Error")
    }
}

const deleteData = async (req, res) => {
    try {
        const data = await patientModel.findByIdAndDelete(req.params.id)
        res.status(200).json(data)
    }
    catch (err) {
        console.log(err)
        res.status(500).send("Server Error")
    }
}

const readDataById = async (req, res) => {
    try {
        const data = await patientModel.findById(req.params.id)
        res.status(200).json(data)
    }
    catch (err) {
        console.log(err)
        res.status(500).send("Server Error")
    }
}

export { getAllPatientData, createNewPatient, updateData, deleteData, readDataById }