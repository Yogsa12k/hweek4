const { Router } = require("express");
const router = Router();
const userMiddleware = require("../middleware/user");
const {User , Course} = require('../db')
const jwt = require("jsonwebtoken")
const {JWT_SECRET} = require("../config")

// User Routes
router.post('/signup', async (req, res) => {
   const username = req.body.username;
   const password = req.body.password;

   const user = await User.create({
        username,
        password
    })
        res.json({
            "msg" : "User created"
        })
});


router.post('/signin', async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
  
    const user = await User.findOne({
        username,
        password
    })

    const email = await User.findOne({
        username
    })
    const pass = await User.findOne({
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
        const token = jwt.sign({username : username} , JWT_SECRET) 
        res.json({
            "msg" : token
        })
    }

});

router.get('/courses', async (req, res) => {
    // Implement listing all courses logic
    const allcourses = await Course.find({})
    res.json({
        All_Courses : allcourses
    })
});

router.post('/courses/:courseId', userMiddleware,async (req, res) => {
    const courseId = req.params.courseId;
    const username = req.username;
    
    const purchasingCourse = await User.updateOne({
        username : username
    },{
        "$push" : {
            "purchasedCourses" : courseId
        }
    })
    res.json( username + "  Purchased A Course ")
});


router.get('/purchasedCourses', userMiddleware, async (req, res) => {
    const user = await User.findOne({
        username : req.username
    })

    const course = await Course.find({
        _id:{
            "$in" : user.purchasedCourses
        }   
    })
    res.json({
        "Courses" : course
    })
});

module.exports = router