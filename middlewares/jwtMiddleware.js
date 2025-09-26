const jwt = require('jsonwebtoken')

const jwtMiddleware = (req, res, next) => {
    console.log("inside middleware");
    const token = req.headers['authorization'].split(" ")[1]
    console.log(token);
    if (token!='') {
        try {
            const jwtResponse = jwt.verify(token,process.env.JWTPASSWORD)
            console.log(jwtResponse);
            req.userId = jwtResponse.userId
        } catch (err) {
            res.status(404).json('Authorization Faliled .. please login again')
        }

    } else {
        res.status(404).json('Authorization Failed...Missing of token ... !')
    }
    next()
}

module.exports = jwtMiddleware