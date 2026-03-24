require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI);

app.listen(3000, ()=> {
    console.log('Server is running on port 3000');
})

const Employee = mongoose.model('employee', new mongoose.Schema({
    name: String,
    time:String,
}));

app.post('/api/employee', async (req, res) => {
    const employee = new Employee (req.body);
    await employee.save();
    res.send(employee);console.log("Added new employee:", employee);
})

app.get('/api/employee', async (req, res) =>{
    const employee = await Employee.find();
    res.send(employee);console.log("Fetched all employee");
});