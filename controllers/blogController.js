const saveBlog = async (req, res) => {
    const { title, details } = req.body;
    const userId = req.user?.id;

    if (!userId) {
        return res.status(400).json({ error: "User ID is missing." });
    }

    if (!req.models || !req.models.Blog) {
        return res.status(500).json({ error: "Blog model is not initialized." });
    }

    try {
        const blog = await req.models.Blog.create({ title, details, userId });
        res.status(201).json({ message: "Blog created successfully.", blog });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error creating blog.", details: error.message });
    }
};

const getAllBlogs = async (req, res) => {
    if (!req.models || !req.models.Blog) {
        return res.status(500).json({ error: "Blog model is not initialized." });
    }

    try {
        const blogs = await req.models.Blog.findAll();
        res.status(200).json(blogs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error retrieving blogs.", details: error.message });
    }
};

module.exports = {
    saveBlog,
    getAllBlogs
};
