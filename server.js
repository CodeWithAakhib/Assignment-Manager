import dotenv from "dotenv"; 
dotenv.config();
import express from "express";
const app = express();
import cors from "cors";
import connectDB from "./config/db.js";
import defaultRouter from "./routes/login.routes.js"
import cookieParser from "cookie-parser";
import assignmentRoute from "./routes/assignmentRoute.routes.js"
import dashboardRoute from "./routes/dashboardRoute.routes.js"

connectDB();

app.use(express.static("public"));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.set("view engine","ejs")
app.use(cookieParser());

app.use('/',defaultRouter)
app.use('/assignment',assignmentRoute)
app.use('/dashboard',dashboardRoute)


try{

  app.listen(process.env.PORT, () => {
    console.log(`Server listning on port ${process.env.PORT}`);
  });
}catch(err){
  console.log(err);
  
}