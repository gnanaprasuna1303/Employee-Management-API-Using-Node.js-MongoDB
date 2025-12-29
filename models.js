const mongoose=require('mongoose');
const employeeschema=new mongoose.Schema({
    username:{type:String,required:true},
    marks:{type:Number,required:true},
    password:{type:String,required:true}
});
module.exports=mongoose.model('Employee',employeeschema)