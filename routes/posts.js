const express =require('express')
const router= express.Router();
const Post = require('../model/post')
 
// Get post
router.get('/' , async(req,res) =>{
    try {
        const posts = await Post.find()
        res.json(posts)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
})

// Get single post
router.get('/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.json(post);  // Moved outside the if block
    } catch (error) {
        res.status(500).json({ 
            message: "Error fetching post",
            error: error.message 
        });
    }
});

//Create new post
router.post('/', async (req, res) => {
    const post = new Post({
        title: req.body.title,
        content: req.body.content,
        category: req.body.category,
        author: req.body.author,  // Fixed typo: auther -> author
        image: req.body.image
    })
    try {
        const Newpost = await post.save()
        res.status(201).json(Newpost)  // Fixed: status() instead of send()
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

//Update new post
router.put('/:id', async (req, res) => {
    try {
        // 1. First find the post by ID
        const post = await Post.findById(req.params.id);
        
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        // 2. Update the post fields
        post.title = req.body.title || post.title;
        post.content = req.body.content || post.content;
        post.category = req.body.category || post.category;
        post.author = req.body.author || post.author;  // Fixed typo: auther → author
        post.image = req.body.image || post.image;
        post.updatedAt = Date.now();  // Fixed typo: updateAt → updatedAt

        // 3. Save the updated post
        const updatedPost = await post.save();
        res.json(updatedPost);
        
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// Delete id

router.delete('/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        
        if (!post) {
            return res.status(404).json({ message: "Post not Found" });
        }

        // Add code here to actually delete the post
        // For example:
        await Post.findByIdAndDelete(post._id);
        
        res.json({ message: "Post deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

module.exports = router