const multer = require('multer')

const storage = multer.diskStorage({
    destination:(req,file,callback)=>{
        callback(null,'./uploads')
    },
    filename:(req,file,callback)=>{
        callback(null,`IMG-${Date.now()}-${file.originalname}`)
    }
})

const multerMiddleware = multer({storage})

module.exports = multerMiddleware