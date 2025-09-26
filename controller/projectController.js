const projects = require('../models/projectModel')

// add projects
exports.addProjectController = async (req, res) => {
    console.log("inside project controller");
    const userId = req.userId
    console.log(userId);
    const { title, languages, overview, github, website } = req.body
    const projectImg = req.file.filename
    console.log(title, languages, overview, github, website, projectImg);

    try {
        const existingProject = await projects.findOne({ github })
        if (existingProject) {
            res.status(406).json("Project already exists...Please upload another project..!")
        } else {
            const newProject = new projects({
                title, languages, overview, github, website, projectImg, userId
            })
            await newProject.save()
            res.status(200).json(newProject)
        }
    } catch (err) {
        res.status(401).json(err)
    }

}

// Get home projects- no need for authorization .
exports.homePageProjectController = async (req, res) => {
    console.log("inside project controller");
    try {
        const allHomeProjects = await projects.find().limit(3)
        res.status(200).json(allHomeProjects)
    } catch (err) {
        res.status(401).json(err)
    }

}

// Get all projects- no need for authorization .
exports.allProjectsController = async (req, res) => {
    const searchKey = req.query.search
    console.log(searchKey);

    console.log("inside allProjectsController");
    const query = {
        languages: {
            $regex: searchKey, $options: 'i'
        }
    }
    try {
        const allProjects = await projects.find(query)
        res.status(200).json(allProjects)
    } catch (err) {
        res.status(401).json(err)
    }

}

// Get user projects - need of authorization !!
exports.userProjectsController = async (req, res) => {
    console.log("inside userProjectsController");
    const userId = req.userId
    try {
        const allUserProjects = await projects.find({ userId })
        res.status(200).json(allUserProjects)
    } catch (err) {
        res.status(401).json(err)
    }

}

// editProjects - need of authorization !!
exports.editProjectsController = async (req, res) => {
    console.log("inside editProjectsController");
    const id = req.params.id
    const userId = req.userId
    const { title, languages, overview, github, website, projectImg } = req.body
    const reUploadProjectImg = req.file ? req.file.filename : projectImg;
    try {
        const updateProjects = await projects.findByIdAndUpdate({ _id: id }, { title, languages, overview, github, website, projectImg: reUploadProjectImg, userId }, { new: true })
        await updateProjects.save()
        res.status(200).json(updateProjects)
    } catch (err) {
        res.status(401).json(err)
    }

}

//removeProject - need authorization !!
exports.removeProjectController = async (req,res) =>{
    console.log("Remove Project Controller");
    const {id} = req.params
    try{
        const deleteProject = await projects.findByIdAndDelete({_id:id})
        res.status(200).json(deleteProject)
    }catch(err){
        res.status(401).json(err)
    }    
}
