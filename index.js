//load package
const express=require('express');
const mongoose =require('mongoose');
const cors=require('cors');

//create express app
const app=express();
app.use(express.json());
app.use(cors());

//database connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
.then(() => console.log("BIT MongoDB connected"))
.catch(err => console.log("connection error:",err));

//model+schema
const Course=mongoose.model( "Course",new  mongoose.Schema({name:String,age:Number,email:String}),"courses");


//read route
app.get("/courses",async(_req,res)=>{
    try{
         const course=await Course.find().select('-__v').lean();
         res.json(course);
    }
    catch(e){
     res.status(500).json({error:e.error});
    }
    
});


//create route
app.post("/courses",async (req,res)=>
{
    try{
    const course=await Course.create({
        name:req.body.name,
        age:Number(req.body.age),
        email:req.body.email,
    });
    res.status(201).json(course);
    }
    catch{
 res.status(400).json({error:e.error});
    }
});

//update
app.put("/courses/:id", async (req, res) => {
  try {
    const updated = await Course.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        age: Number(req.body.age),
        email: req.body.email
      },
      { new: true }
    );

    if (!updated) return res.status(404).json({ error: "Not Found" });

    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});


app.delete("/courses/:_id",async(req,res)=>
{
    try{
        const deleted=await Course.findByIdAndDelete(req.params.id);
    if(!deleted)return res.status(404).json({error:"Not Found"});
res.json({ok:true});
}
catch(e)
{
    res.status(400).json({error:e.message});
}
});

const port=process.env.port||4000;
app.listen(port,()=> console.log('LISTENING TO PORT ${port}...'));

// // const courses=[
// //     {id:1,name:"Kavya",age:19,email:"kavya@gmail.com"},
// //     {id:2,name:"Dhivagar",age:18,email:"dhiva@gmail.com"},
// //     {id:3,name:"Naveen",age:19,email:"naveen@gmail.com"}
// // ]

// app.get('/',(req,res)=>{
//     res.send('HELLO CLIENT');
// });


// app.get('/api/courses',(req,res)=>{
//     res.send(courses);
// });

// app.get('/api/courses/:id',(req,res)=>{
//     const course=courses.find(c=>c.id==parseInt(req.params.id));
//     if(!courses)
//         return res.status(400).send('The course with given Id was not found!');
//     res.send(course);
// });

// app.post('/api/courses',(req,res)=>{
//     // if(!res.body.name||req.body.length<3)
//     // {
//     //     //400 bad request
//     //     res.status(400).send('Name should be mininum 3 characters');
//     //     return;
//     // }


//     //validate using joi

//     const schema=Joi.object({
//         name:Joi.string().min(3).required(),
//         age:Joi.number(),
//         email:Joi.string(),
//     });
    
//     const {error,value}=schema.validate(req.body);
//     if(error){
//         console.error(error.details[0].message);
//         return res.status(400).send(error.details[0].message);
//     }

//    const course={
//     id:courses.length+1,
//     name:value.name,
//     age:value.age,
//     email:value.email
//    } ;
//    courses.push(course);
//    res.send(course);
// });

// // app.get('/api/courses/:year/:month/:date',(req,res)=>{
// //     res.send(req.params);
// // });

// //PUT - Updating single course using id 
// //Look for the course using ID - if not return 404
// // if exist Validate 
// //update the Course
// //Return the response

// app.put('/api/courses/:id',(req,res)=>
// {
//   const course=courses.find(c=>c.id==parseInt(req.params.id));
//     if(!courses)
//         return res.status(400).send('The course with given Id was not found!');
// //if exist
// const schema=Joi.object({
//         name:Joi.string().min(3).required(),
//         age:Joi.number(),
//         email:Joi.string(),
//     });
    
//     const {error,value}=schema.validate(req.body);
//     if(error){
//         console.error(error.details[0].message);
//         return res.status(400).send(error.details[0].message);
//     }

//     //update the course
//     course.name=value.name;
//     course.age=value.age;
//     course.email=value.email;
//     res.send(course);
//     });


//     //DELETE -delete from search
//     app.delete('/api/courses/:id',(req,res)=>{
//         const course=courses.find(c=>c.id==parseInt(req.params.id));
//     if(!courses){
//         return res.status(400).send('The course with given Id was not found!');
//     }
//     const index=courses.indexOf(courses);
//     courses.splice(index,1);

//     res.send(course);
//    } )

// const port=process.env.port||4000;
// app.listen(port,()=> console.log("LISTENING TO PORT ${port}..."));
