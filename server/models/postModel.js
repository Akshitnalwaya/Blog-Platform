const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const postsFile = path.join(__dirname, '../data/posts.json');

const readPosts = () => {
    try {
        const data = fs.readFileSync(postsFile, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const writePosts = (posts) => {
    fs.writeFileSync(postsFile, JSON.stringify(posts, null, 2));
};

const getAllPosts = () => {
    const posts = readPosts();
    return posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

const getPostById = (id) => {
    const posts = readPosts();
    return posts.find(post => post.id === id);
};

const createPost = (postData) => {
    const posts = readPosts();
    const newPost = {
        id: uuidv4(),
        title: postData.title,
        content: postData.content,
        author: postData.author || 'Admin',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    posts.push(newPost);
    writePosts(posts);
    return newPost;
};

const updatePost = (id, postData) => {
    const posts = readPosts();
    const index = posts.findIndex(post => post.id === id);

    if (index === -1) return null;

    posts[index] = {
        ...posts[index],
        title: postData.title || posts[index].title,
        content: postData.content || posts[index].content,
        updatedAt: new Date().toISOString()
    };

    writePosts(posts);
    return posts[index];
};

const deletePost = (id) => {
    const posts = readPosts();
    const index = posts.findIndex(post => post.id === id);

    if (index === -1) return false;

    posts.splice(index, 1);
    writePosts(posts);
    return true;
};

module.exports = {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
};
