import React, { useState, useEffect } from 'react';
import postsApi from '../../services/api/postsApi';
import './PostsManager.css';

const PostsManager = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({ title: '', body: '' });
    const [editingId, setEditingId] = useState(null);

    // Initial Fetch (GET)
    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        setLoading(true);
        try {
            // Using our service layer
            const data = await postsApi.getAll();
            // JSONPlaceholder returns 100 items, let's just take the first 10 for display
            setPosts(data.slice(0, 10));
            setError(null);
        } catch (err) {
            setError('Failed to fetch posts');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const resetForm = () => {
        setFormData({ title: '', body: '' });
        setEditingId(null);
    };

    // Create (POST) or Update (PUT)
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title || !formData.body) return;

        setLoading(true);
        try {
            if (editingId) {
                // Update existing post
                const updatedPost = await postsApi.update(editingId, {
                    id: editingId,
                    userId: 1, // JSONPlaceholder requires userId
                    ...formData
                });

                // Optimistic UI update (since API doesn't persist changes)
                setPosts(posts.map(post => post.id === editingId ? updatedPost : post));
                console.log('Post updated:', updatedPost);
            } else {
                // Create new post
                const newPost = await postsApi.create({
                    userId: 1,
                    ...formData
                });

                // Add to list (optimistic)
                setPosts([newPost, ...posts]);
                console.log('Post created:', newPost);
            }
            resetForm();
            setError(null);
        } catch (err) {
            setError(editingId ? 'Failed to update post' : 'Failed to create post');
        } finally {
            setLoading(false);
        }
    };

    // Edit functionality (Prepare for PUT)
    const handleEdit = (post) => {
        setFormData({ title: post.title, body: post.body });
        setEditingId(post.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Delete (DELETE)
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this post?')) return;

        setLoading(true);
        try {
            await postsApi.delete(id);
            // Remove locally
            setPosts(posts.filter(post => post.id !== id));
            console.log(`Post ${id} deleted`);
        } catch (err) {
            setError('Failed to delete post');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="posts-manager-container">
            <h2 className="section-title">API Integration Demo</h2>

            {/* Error Display */}
            {error && <div className="error-message">{error}</div>}

            {/* Form Section */}
            <div className="form-card">
                <h3>{editingId ? 'Edit Post' : 'Create New Post'}</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            placeholder="Enter post title"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Body</label>
                        <textarea
                            name="body"
                            value={formData.body}
                            onChange={handleInputChange}
                            placeholder="Enter post content"
                            required
                            rows="4"
                        />
                    </div>
                    <div className="form-actions">
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? 'Processing...' : (editingId ? 'Update Post' : 'Create Post')}
                        </button>
                        {editingId && (
                            <button type="button" className="btn-outline" onClick={resetForm}>
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* List Section */}
            <div className="posts-list">
                <h3>Recent Posts</h3>
                {loading && <p className="loading-text">Loading...</p>}

                <div className="grid-container">
                    {posts.map(post => (
                        <div key={post.id} className="post-card">
                            <div className="post-header">
                                <span className="post-id">#{post.id}</span>
                                <div className="post-actions">
                                    <button
                                        className="icon-btn edit-btn"
                                        onClick={() => handleEdit(post)}
                                        title="Edit"
                                    >
                                        ✎
                                    </button>
                                    <button
                                        className="icon-btn delete-btn"
                                        onClick={() => handleDelete(post.id)}
                                        title="Delete"
                                    >
                                        ×
                                    </button>
                                </div>
                            </div>
                            <h4>{post.title}</h4>
                            <p>{post.body}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PostsManager;
