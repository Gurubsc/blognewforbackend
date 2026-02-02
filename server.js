const express = require('express')
const  mongoose = require('mongoose')
const bodypaser = require('body-parser')
const postRoter = require('./routes/posts')
const cors = require('cors');

//new express app
const app = express()
const PORT = process.env.PORT || 3000

//middleware
app.use(bodypaser.json())

app.use(cors());


//connect mongodb
mongoose.connect('mongodb+srv://gunu1082_db_user:C3iwfbdnIgE4mVk7@cluster0.ak4tvk3.mongodb.net/bloger?retryWrites=true&w=majority' )
.then(() => console.log("mongodb connect"))
.catch((err) => console.log("db error", err))

app.use('/api/posts' , postRoter) 

app.get('/' , (req,res) => {
    res.send("Hello world")
})


app.listen(PORT , console.log(`server is run ${PORT}`))