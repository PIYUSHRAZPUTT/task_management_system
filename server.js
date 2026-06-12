import connectionDb from "./configration/db.js";
import app from "./src/app.js";
const PORT= process.env.PORT;


connectionDb();
app.listen(PORT, ()=>{
    console.log('Server is running on PORT NO. ', PORT);
})