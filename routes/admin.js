const { Router } = require("express");
const adminMiddleware = require("../middleware/admin");
const router = Router();
const {Admin, Course} = require('../db')
const jwt = require("jsonwebtoken")
const {JWT_SECRET} = require("../config")

router.post('/signup', (req, res) => {
    // Implement admin signup logic
    const username = req.body.username;
    const password = req.body.password;
    Admin.create({
        username,
        password
    })

    .then(function(){
        res.json({
            "msg" : "Admin created successfully"
        })
    })
});

router.post('/signin',async (req, res) => {
    // Implement admin signup logic
    const username = req.body.username;
    const password = req.body.password;
    
    const user = await Admin.findOne({
        username,
        password
    })

    const email = await Admin.findOne({
        username
    })
    
    const pass = await Admin.findOne({
        password
    })

    if(!email){
        res.json({
            "msg" : "username is wrong buddy!"
        })
    }
    if(!pass){
        res.json({
            "msg" : "password is absolutaly wrong"
        })
    }

    if(user){
        let token = jwt.sign({ username }, JWT_SECRET);
        res.json({
            "token" : token
        })
    }
});


router.post('/courses', adminMiddleware, async (req, res) => {
    const title = req.body.title;
    const description = req.body.description;
    const imageLink= req.body.imageLink;
    const price = req.body.price;
    
    const coursedetails = await Course.create({
            title,
            description,
            imageLink,
            price
    })

    res.json({
        "msg" : "Course created successfully",
        "courseId" : coursedetails._id
    })
});

router.get('/courses', adminMiddleware, async (req, res) => {
    // Implement fetching all courses logic
    const allCourses = await Course.find({})
    res.json({
         "All_Courses" : allCourses
    })
});

module.exports = router;