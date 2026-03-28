require("dotenv").config(); 
const mongoose = require("mongoose"); 
const Job = require("./models/Job"); 
 
const jobs = [ 
  { title: "Frontend Developer", company: "TechCorp", location: "Bangalore", salary: "6-8 LPA", description: "Build modern React applications with Vite and Tailwind CSS. Focus on premium UI and responsive design.", type: "Full-time" }, 
  { title: "Backend Engineer", company: "StartupXYZ", location: "Remote", salary: "8-12 LPA", description: "Work with Node.js and MongoDB to build scalable REST APIs. Implement JWT authentication and role-based access.", type: "Remote" }, 
  { title: "UI/UX Designer", company: "DesignHub", location: "Mumbai", salary: "5-7 LPA", description: "Create compelling user experiences using Figma and conduct user research for our flagship products.", type: "Full-time" }, 
  { title: "Part-time Content Writer", company: "Blogify", location: "Remote", salary: "2-3 LPA", description: "Write blog posts about modern web design and development trends. SEO knowledge is a plus.", type: "Part-time" },
]; 
 
mongoose.connect(process.env.MONGO_URI) 
  .then(async () => { 
    // Optional: Clear existing jobs before seeding
    await Job.deleteMany({});
    await Job.insertMany(jobs); 
    console.log("Jobs seeded!"); 
    process.exit(); 
  })
  .catch(err => {
    console.error("Seeding failed: ", err);
    process.exit(1);
  });