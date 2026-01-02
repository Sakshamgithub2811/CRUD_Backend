    const mongoose = require('mongoose');
    const entrySchema = new mongoose.Schema({
        name:{
            type:String,
            required:true,
            trim:true
        },
        age:{
            type:Number,
            required:true
        },
        dob:{
            type:Date,
            required:true
        },
        isDeleted:{
            type:Boolean,
            default:false
        },
        deletedAt:{
            type:Date,
            default:null
        },
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'user',
            required:[true,"User is required"]
        }
    },
        {
            timestamps:true
        }
    );

    module.exports = mongoose.model("Entry",entrySchema);