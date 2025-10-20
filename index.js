const express=require("express")

const app=express()
app.use(express.json())

app.post('/',(req, res) =>{
    const data=req.body;
    console.log(data);
    res.send("response")

})

app.listen(3000,()=>{
    console.log("Server Started at 3000")
})