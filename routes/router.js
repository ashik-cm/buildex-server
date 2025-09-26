const express = require('express')
const userController = require('../controller/userController')
const projectController = require('../controller/projectController')
const jwtMiddleware = require ('../middlewares/jwtMiddleware')
const multerMiddleware = require('../middlewares/multerMiddleware')

const router = new express.Router()


// register route http://localhost:4000/register
router.post('/register',userController.registerController)
// login route http://localhost:4000/login
router.post('/login',userController.loginController)
// add-project route http://localhost:4000/add-project
router.post('/add-project',jwtMiddleware,multerMiddleware.single('projectImg'),projectController.addProjectController)
// home-project route http://localhost:4000/home-project
router.get('/home-project',projectController.homePageProjectController)
// all-project route http://localhost:4000/all-project
router.get('/all-project',jwtMiddleware,projectController.allProjectsController)
// user-project route http://localhost:4000/user-project
router.get('/user-project',jwtMiddleware,projectController.userProjectsController)
// projects/10/edit route http://localhost:4000/projects/10/edit
router.put('/projects/:id/edit',jwtMiddleware,multerMiddleware.single('projectImg'),projectController.editProjectsController)
// projects/10/edit route http://localhost:4000/projects/10/edit
router.delete('/projects/:id/remove',jwtMiddleware,projectController.removeProjectController)
// edit-user route http://localhost:4000/edit-user
router.put('/edit-user',jwtMiddleware,multerMiddleware.single('profilePic'),userController.editUserController)


module.exports = router