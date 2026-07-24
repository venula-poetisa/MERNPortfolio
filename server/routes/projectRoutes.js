const upload = require("../middleware/upload");
const express = require("express");
const router = express.Router();

const Project = require("../models/Project");


// GET all projects

router.get("/", async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (err) {
        res.status(500).json(err);
    }
});


// ADD project

router.post("/", upload.single("image"), async (req, res) => {
    try {
        const project = new Project({

            title: req.body.title,
            description: req.body.description,
            technologies: req.body.technologies,
            features: req.body.features,
            projectLink: req.body.projectLink,
            image: req.file ? req.file.filename : ""

        });
        await project.save();
        res.status(201).json(project);
    } catch (err) {
        res.status(400).json(err);
    }
});


// UPDATE

router.put("/:id", upload.single("image"), async (req, res) => {
    try {
        const updateData = {

            title: req.body.title,
            description: req.body.description,
            technologies: req.body.technologies,
            features: req.body.features,
            projectLink: req.body.projectLink

        };

        if (req.file) {

            updateData.image = req.file.filename;

        }

        const updated = await Project.findByIdAndUpdate(

            req.params.id,
            updateData,
            { new: true }

        );

        res.json(updated);
    } catch (err) {
        res.status(400).json(err);
    }
});


// DELETE

router.delete("/:id", async (req, res) => {
    try {
        await Project.findByIdAndDelete(req.params.id);

        res.json({
            message: "Project Deleted"
        });

    } catch (err) {
        res.status(400).json(err);
    }
});

module.exports = router;