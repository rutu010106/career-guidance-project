const express = require("express");
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// ---------- MongoDB ----------
mongoose.connect("mongodb://127.0.0.1:27017/careerDB")
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

// ---------- Middleware ----------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// ---------- LOAD CAREER DATABASE ----------
const careers = JSON.parse(
  fs.readFileSync(path.join(__dirname,"data","careers.json"),"utf8")
);

// ---------- SMART MATCH ENGINE ----------
app.post("/submit", (req,res)=>{

  const scores = {
    technical: Number(req.body.technical)||0,
    creative: Number(req.body.creative)||0,
    social: Number(req.body.social)||0,
    business: Number(req.body.business)||0
  };

  // find highest domain
  const bestDomain = Object.keys(scores).reduce((a,b)=>
    scores[a] > scores[b] ? a : b
  );

  // filter careers for that domain
  const matched = careers.filter(c=>c.domain===bestDomain);

  if(!matched.length){
    return res.json({error:"No career match found"});
  }

  // pick first for now
  const career = matched[0];

  res.json({
    name: career.name,
    salary: career.salary,
    roadmap: career.roadmap,
    youtube: career.youtube
  });

});

// ---------- START SERVER ----------
app.listen(PORT,()=>console.log("Server running on http://localhost:3000"));
