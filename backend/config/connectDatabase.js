const mongoose=require("mongoose");
const connectDatabase=()=>{
    mongoose.connect(process.env.DB_URL).then(()=>{
        console.log("db connected");

    })
}
module.exports=connectDatabase;