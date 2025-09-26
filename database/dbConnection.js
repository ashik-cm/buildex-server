const mongoose = require ('mongoose')

const connectionString = process.env.DBCONNECTIONSTRING

mongoose.connect(connectionString).then(res=>{
    console.log('Database connection successful with Buildex server')
}).catch(err=>{
    console.log('Database connection failed with Buildex server', err);
    console.log(err);    
})
