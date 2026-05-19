const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let users = [];

// SIGNUP API
app.post('/signup', (req, res) => {

    const { name, email, password } = req.body;

    const existingUser = users.find(user => user.email === email);

    if(existingUser){

        return res.json({
            success:false,
            message:'User already exists'
        });

    }

    users.push({
        name,
        email,
        password
    });

    res.json({
        success:true,
        message:'Signup Successful'
    });

});

// LOGIN API
app.post('/login', (req, res) => {

    const { email, password } = req.body;

    const user = users.find(
        user => user.email === email && user.password === password
    );

    if(user){

        res.json({
            success:true,
            message:'Login Successful',
            username:user.name
        });

    }
    else{

        res.json({
            success:false,
            message:'Invalid Email or Password'
        });

    }

});

app.listen(5000, () => {
    console.log('Server Running on Port 5000');
});