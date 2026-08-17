const express=require("express");
const app=express()
app.use(express.json())
let employees=[
    {empid:1,name:"priya",dept:"sale"},
    {empid:2,name:"kavya",dept:"finance"}
]
app.get("/employees",(req,resp)=>{
    resp.json(employees)
})
app.get("/employees/:empid",(req,resp)=>{
    let empid=req.params.empid
    const s=employees.find((s)=>{return s.empid==empid})
    if(s){
        resp.json(s)
    }else{
        resp.status(404).json({"message":"employee recors not found"})
    }
})
app.post("/employees",(req,resp)=>{
    let empid=req.body.empid
    let name=req.body.name
    let dept=req.body.dept
    let s={empid:empid,name:name,dept:dept}
    employees.push(s)
    resp.status(201).json({"message":"new employee created","employee":s})
})
app.put("/employees/:empid",(req,resp)=>{
    let empid=parseInt(req.params.empid)
    let index=employees.findIndex((s)=>s.empid===empid)
    if(index!=-1){
        let name=req.body.name
        let dept=req.body.dept
        let s={empid:empid,name:name,dept:dept}
        employees[index]=s
        resp.json({"message":"employee record updated","employee":s})
    }
    else{ resp.status(404).json({"message":"employee record not found"})
    }
})
app.delete("/employees/:empid",(req,resp)=>{
    let empid=req.params.empid
    let s=employees.find((s)=>{return s.empid==empid})
    if(s){
        employees=employees.filter((s)=>{return s.empid!=empid})
        resp.status(200).json({"message":"employee records delted"})
    }else{
        resp.status(404).json({"message":"employee record not found"})
    }
})
app.listen(3000,()=>{console.log("server started")})