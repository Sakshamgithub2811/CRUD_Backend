const express = require('express');
const router = express.Router();
const Entry = require('../models/entry.model');
const auth = require('../middlewares/auth');


// test route
router.get('/test',auth,(req,res)=>{
    res.send('this is a test route for index routes');
});
// add entries
router.post("/add",async(req,res)=>{
    console.log("inside add",req.body);
    try{
        const {name,age,dob} = req.body;

        await Entry.create({
            name,
            age,
            dob,

        })
        res.redirect("/data/homepage");
    }
    catch(error){
        console.log(error);
        res.status(500).send("failed to create an Entry");
    }
});

//homepage
router.get('/homepage',auth,async(req,res)=>{
    try{
        const entries = await Entry.find({
            isDeleted:false, 
             user: { $exists: true, $eq: req.user._id }
        });

        console.log("entries",entries);
        res.render('homepage',{
            entries
        });
    }
    catch(error){
        console.log(error);
        res.status(500).send("failed to fetch entries");
    }
});

//soft delete
router.post("/delete/:id",async(req,res)=>{
    try{
        const { id } = req.params;
        await Entry.findByIdAndUpdate(id,{
            isDeleted:true,
            deletedAt:new Date()
        });

        req.flash("success_msg","Entry deleted successfully");

        res.redirect('/data/homepage');
     }
     catch(error){
        console.log(error);
        req.flash("error_msg", "Delete failed. Please try again.");

        res.status(500).send("delete failed");
     }
});

router.post("/edit/:id",async(req,res)=>{
    console.log(req.body);
    try{
        const {name,age,dob} = req.body;
        const {id} = req.params;

        await Entry.findByIdAndUpdate(id,{
            name,age,dob,
            updatedAt:new Date()
        },
        { new: true }
        );

        res.redirect('/data/homepage');
    }catch(error){
        console.error(error);
        res.status(500).send("Failed to update entry");
    }
});





module.exports = router;