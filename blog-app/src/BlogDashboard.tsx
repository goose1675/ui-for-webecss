import React, { useEffect, useState, useRef } from 'react';
import { getBlogs, getUsers, createBlog, createUser, deleteBlog} from './api';
import { Typography, Paper, Button, IconButton, Divider } from '@mui/material';  
import Grid from '@mui/material/Grid';
import './technoFont.css';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { Link } from 'react-router-dom';
import { Edit, Delete } from '@mui/icons-material';


import Box from '@mui/material/Box';




const calculateReadingTime = (text: string | undefined | null)  => {
  if (!text) return 1;
  const wordsPerMinute = 200;
  const words = text.split(' ').length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return minutes;
};
interface Blog {
  id: number;
  title: string;
  content: string;
  user?: User;
  createdAt?: string;
  likes?: number;
}

interface User {
  id: number;
  username: string;
  email: string;
  password?: string;
}

const BlogDashboard = () => {  
  const [data, setData] = useState<Blog[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');  
  const [newAuthor, setNewAuthor] = useState('');
  const [showUserForm, setShowUserForm] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [newUserPassword, setNewUserPassword] = useState('');
  const [editPassword, setEditPassword] = useState('');
  const [newBlogPassword, setNewBlogPassword] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showUserList, setShowUserList] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<Blog[]>([]);

  const [showJumpscare, setShowJumpscare] = useState(false);

  const jumpscareTimeout = useRef<number | null>(null);

  useEffect(() => {
    if (showJumpscare) {
  
      if (jumpscareTimeout.current) clearTimeout(jumpscareTimeout.current);
      jumpscareTimeout.current = setTimeout(() => setShowJumpscare(false), 300);
    }
    // Cleanup on unmount or when showJumpscare changes
    return () => {
      if (jumpscareTimeout.current) clearTimeout(jumpscareTimeout.current);
    };
  }, [showJumpscare]);


  const fetchUsers = async () => {
    try {
      const jsonData = await getUsers();
      setUsers(jsonData);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };





  
  useEffect(() => {  
    fetchData();
    fetchUsers();  
  }, []);  

  
  
  const fetchData = async () => {
    try {
      const jsonData = await getBlogs();
      setData(jsonData);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };




  const handleAddUser = async () => {
    if (newUsername && newUserEmail) {
      try {
        const user = await createUser({
          username: newUsername,
          email: newUserEmail,
          password: newUserPassword
        });
        alert(`User created successfully! User ID: ${user.id}`);
        setNewUsername('');
        setNewUserEmail('');
        setNewUserPassword('');
        setShowUserForm(false);
        fetchUsers();
      } catch (error) {
        console.error('Error:', error);
        alert('Error creating user');
      }
    } else {
      alert('Please fill in all fields!');
    }
  };





  const handlePublish = async () => {
    if (newTitle && newAuthor && newContent) {
      try {
        await createBlog({
          title: newTitle,
          content: newContent,
          user: { id: Number(newAuthor) },
          password: newBlogPassword
        });
        alert('Blog post created successfully!');
        fetchData();
        setNewTitle('');
        setNewAuthor('');
        setNewContent('');
        setNewBlogPassword('');
        setShowForm(false);
      } catch (error) {
        console.error('Error:', error);
        alert('Error creating blog post');
      }
    } else {
      alert('Please fill in all fields!');
    }
  };






  const handleDeleteBlog = async (blogId: number) => {
    const password = prompt("Enter the author's password to delete this blog:");
    if (!password) return;
    try {
      await deleteBlog(blogId, password);
      alert('Blog deleted!');
      fetchData();
    } catch (error) {
      alert('Incorrect password or Error deleting blog');
      console.error('Error:', error);
    }
  };








  return (
    <>
      <AppBar position="static" style={{ background: '#000000ff' }}>
        <Toolbar>
            <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 3,}}>
              <Button
                component={Link}
                to="/about"
                color="inherit"
                sx={{
                  fontFamily: 'BrunoAceSC',
                  fontSize: '1rem',
                  color: '#35a872ff',
                  border: '2px solid #35a872ff',
                  borderRadius: '8px',
                  px: 3,
                  py: 1,
                  mx: 2,
                  background: 'rgba(0,0,0,0.15)',
                  '&:hover': {
                    background: 'rgba(53,168,114,0.1)',
                    borderColor: '#35a872ff',

                  },
                  
                }}
              >
                About
              </Button>
              <Button
                color="inherit"
                onClick={() => setShowUserForm(true)}
                sx={{
                  fontFamily: 'BrunoAceSC',
                  fontSize: '1rem',
                  color: '#35a872ff',
                  border: '2px solid #35a872ff',
                  borderRadius: '8px',
                  px: 3,
                  py: 1,
                  mx: 2,
                  background: 'rgba(0,0,0,0.15)',
                  '&:hover': {
                    background: 'rgba(53,168,114,0.1)',
                    borderColor: '#35a872ff',
                  },
                }}
              >
                Add User
              </Button>
              <Button
                color="inherit"
                onClick={() => setShowForm(true)}
                sx={{
                  fontFamily: 'BrunoAceSC',
                  fontSize: '1rem',
                  color: '#35a872ff',
                  border: '2px solid #35a872ff',
                  borderRadius: '8px',
                  px: 3,
                  py: 1,
                  mx: 2,
                  background: 'rgba(0,0,0,0.15)',
                  '&:hover': {
                    background: 'rgba(53,168,114,0.1)',
                    borderColor: '#35a872ff',
                  },
                }}
              >
                Add Post
              </Button>
              <Button
                color="inherit"
                onClick={() => setShowSearch(true)}
                sx={{
                  fontFamily: 'BrunoAceSC',
                  fontSize: '1rem',
                  color: '#35a872ff',
                  border: '2px solid #35a872ff',
                  borderRadius: '8px',
                  px: 3,
                  py: 1,
                  mx: 2,
                  background: 'rgba(0,0,0,0.15)',
                  '&:hover': {
                    background: 'rgba(53,168,114,0.1)',
                    borderColor: '#35a872ff',
                  },
                }}
              >
                Search  
              
              </Button>
              <Button
                component={Link}
                to="/users"
                color="inherit"
                sx={{
                  fontFamily: 'BrunoAceSC',
                  fontSize: '1rem',
                  color: '#35a872ff',
                  border: '2px solid #35a872ff',
                  borderRadius: '8px',
                  px: 3,
                  py: 1,
                  mx: 2,
                  background: 'rgba(0,0,0,0.15)',
                  '&:hover': {
                    background: 'rgba(53,168,114,0.1)',
                    borderColor: '#35a872ff',
                  },
                }}
              >
                Show Users
              </Button>

              </Box>
        </Toolbar>
      </AppBar>
      <div className="animated-bg" style={{
        padding: '0px',
        backgroundColor: '#000000ff',
        minHeight: '65vh',
        paddingTop: '20px',
        paddingBottom: '10px',
    }}>  

    <Box sx={{ display: 'flex', alignItems: 'center', mt: 4 }}>
      <Typography variant="h4" gutterBottom style={{ color: '#35a872ff', fontSize: '3.8rem', textAlign: 'center', fontFamily: 'BrunoAceSC', padding: '20px', paddingTop: '50px', paddingBottom: '30px', fontStyle: 'italic'  }}>  
        <u>Compence: A Computer Science Blogpage</u>
      </Typography>
          <Box
            component={Link}
            to="/"
          >
            <Box
              component="img"
              src="/logo.png"
              alt="logo"
              sx={{
                height: 220,
                width: 220,
                marginRight: 3,
                borderRadius: 2,
                boxShadow: 3,
                objectFit: 'contain',
                background: '#222',
                p: 2,
              }}
            />

          </Box>
        </Box>
        </div>
      <Divider style={{ background: '#35a872ff', }} />        
      <Grid container spacing={3} justifyContent="center">  
        <Grid size={12}>
          <Paper elevation={3} style={{ padding: '3rem', backgroundColor: '#000000ec', minWidth: '1200px' }}>  
            <Typography
              variant="h4" gutterBottom style={{
                color: '#35a872ff',
                textAlign: 'center',
                fontFamily: 'BrunoAceSC',
                textDecoration: 'underline',
                fontSize: '3rem',
                lineHeight: 2.5
              }}
            >
              Blog Posts 
            </Typography>
            <div  style={{
                display: 'grid',
                gridTemplateColumns: window.innerWidth < 768
                  ? '1fr'
                  : 'repeat(auto-fit, minmax(350px, 1fr))',
                gap: '25px'
              }}
              >
              {data.map((blog) => (
                <React.Fragment key={blog.id}>
                  <div className="animated-border" style={{
                    border: '2px solid #121713ff',
                    borderRadius: '10px',
                    padding: '20px',
                    margin: '20px 0',
                    backgroundColor: '#010f07ff',
                    position: 'relative'
                  }}>
                    <h3 style={{ color: '#a3ffb6ff', textAlign: 'center', fontFamily: 'BrunoAceSC', lineHeight: 1.5}}>
                      <b>{blog.title}</b>
                    </h3>
                    <IconButton
                        aria-label="delete"
                        onClick={() => handleDeleteBlog(blog.id)}
                        size="small"
                        style={{position: 'absolute', bottom: 10, right: 15, paddingTop: 5, color: '#ff006aff'}}
                      >
                        <Delete />
                      </IconButton>
                      
                      <IconButton
                        aria-label="edit"
                        onClick={() => {
                          setEditingBlog(blog);
                          setEditTitle(blog.title);
                          setEditContent(blog.content);
                        }}
                        size="small"
                        style={{ position: 'absolute', bottom: 10, right: 50, paddingTop: 5, color: '#1976d2' }}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        aria-label="like"
                        
                        onClick={async () => {
                          const res = await fetch(`http://localhost:8080/api/blogs/${blog.id}/like`, { method: 'PUT' });
                          if (res.ok) {
                            const updatedBlog = await res.json();
                            setData(prev =>
                              prev.map(b => (b.id === updatedBlog.id ? updatedBlog : b))
                            );
                          }
                        }}
                        size="small"
                        style={{ position: 'absolute', bottom: 10, right: 85, paddingTop: 5,  color: '#ffa600ff' }}
                      >
                        <span role="img" aria-label="like">👍</span>  ({blog.likes ?? 0})
                      </IconButton>
                    <p style={{ color: '#35a872ff', textAlign: 'center', fontFamily: 'BrunoAceSC' }}>
                      By: {blog.user?.username ?? "Unknown"} (ID: {blog.user?.id ?? "?"})
                    </p>
                    <p style={{ color: '#b5ffcfff', textAlign: 'center', fontFamily: 'TechnoFont', marginBottom: 0 }}>
                      {calculateReadingTime(blog.content)} min read
                    </p>
                    <p style={{ color: '#b5ffcfff', textAlign: 'center', fontFamily: 'TechnoFont', marginBottom: 0 }}>
                      {blog.createdAt
                        ? new Date(blog.createdAt).toLocaleDateString(undefined, {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })
                        : 'Unknown date'}
                    </p>
                    <p style={{ color: '#35a872ff', textAlign: 'center', fontFamily: 'TechnoFont', lineHeight: 1.8 }}>{blog.content}</p>



                  </div>
                  {editingBlog && editingBlog.id === blog.id && (
                    <div style={{
                      backgroundColor: '#f0f0f0',
                      padding: '20px',
                      borderRadius: '10px',
                      margin: '20px 0'
                    }}>
                      <h3>Edit Blog Post</h3>
                      <div style={{ marginBottom: '15px' }}>
                        <label>Title:</label><br />
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                        />
                      </div>
                      <div style={{ marginBottom: '15px' }}>
                        <label>Content:</label><br />
                        <textarea
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd', height: '100px' }}
                        />
                      </div>
                      <div style={{ marginBottom: '15px' }}>
                        <label>Password:</label><br />
                        <input
                          type="password"
                          value={editPassword}
                          onChange={(e) => setEditPassword(e.target.value)}
                          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                          placeholder="Enter password to save changes"
                        />
                      </div>
                      <button
                        onClick={async () => {
                          try {
                            const response = await fetch(`http://localhost:8080/api/blogs/${editingBlog.id}`, {
                              method: 'PUT',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({
                                title: editTitle,
                                content: editContent,
                                user: { id: editingBlog?.user?.id },
                                password: editPassword, // Include the password for editing
                              }),
                            });
                            if (response.ok) {
                              alert('Blog updated!');
                              setEditingBlog(null);
                              fetchData();
                              setEditPassword('');
                            } else {
                              alert('Error updating blog');
                            }
                          } catch (error) {
                            console.error('Error:', error);
                            alert('Error updating blog');
                          }
                        }}
                        style={{
                          backgroundColor: '#1976d2',
                          color: 'white',
                          padding: '10px 20px',
                          border: 'none',
                          borderRadius: '5px',
                          marginRight: '10px'
                        }}
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingBlog(null)}
                        style={{
                          backgroundColor: '#888',
                          color: 'white',
                          padding: '10px 20px',
                          border: 'none',
                          borderRadius: '5px'
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
            {showForm && (
              <div style={{
              position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
              background: 'rgba(0,0,0,0.7)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <div style={{ background: '#fff', padding: 30, borderRadius: 10, minWidth: 500 }}>

                <h3>Create New Blog Post</h3>
                <div style={{ marginBottom: '15px' }}>
                  <label>Title:</label><br />
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                    placeholder="Enter your blog title"
                  />
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <label>Id:</label><br />
                  <select
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                  >
                    <option value="">Select Author ID</option>
                    {users.map(user => (
                      <option key={user.id} value={user.id}>
                        {user.username} (ID: {user.id})
                      </option>
                    ))}
                  </select>
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <label>Content:</label><br />
                  <textarea
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd', height: '100px' }}
                    placeholder="Write your blog content here..."
      
                  />
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <label>Password:</label><br />
                  <input
                    type="password"
                    value={newBlogPassword}
                    onChange={(e) => setNewBlogPassword(e.target.value)}
                    style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                    placeholder="Enter password to publish"
                  />                  
                </div>

                <button
                  onClick={handlePublish}
                  style={{
                    backgroundColor: '#00b46fff',
                    color: 'white',
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '5px',
                    marginRight: '10px'
                  }}
                >
                  Publish Post
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  style={{
                    backgroundColor: '#888',
                    color: 'white',
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '5px'
                  }}
                >
                  Cancel
                </button>
              </div>
              </div>
            )}
            {showUserForm && (
              <div style={{
                position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <div style={{ background: '#fff', padding: 30, borderRadius: 10, minWidth: 500 }}>
                <h3>Create New User</h3>
                <div style={{ marginBottom: '15px' }}>
                  <label>Username:</label><br />
                  <input
                    type="text"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                    placeholder="Enter username"
                  />
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <label>Email: </label>
                  <input
                    type="text"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ddd" }}
                    placeholder='Enter Email'
                  />
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <label>Password:</label><br />
                  <input
                    type="password"
                    value={newUserPassword}
                    onChange={(e) => setNewUserPassword(e.target.value)}
                    style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                    placeholder="Enter password"
                  />
                </div>
                <button
                  onClick={handleAddUser}
                  style={{
                    backgroundColor: '#31b528b2',
                    color: 'white',
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '5px',
                    marginRight: '10px'
                  }}
                >
                  Create User
                </button>
                <button
                  onClick={() => setShowUserForm(false)}
                  style={{
                    backgroundColor: '#888',
                    color: 'white',
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '5px'
                  }}
                >
                  Cancel
                </button>
                <Button
                  variant="contained"
                  color="error"
                  style={{ marginBottom: '20px' }}
                  onClick={() => setShowJumpscare(true)}
                >
                  DO NOT CLICK
                </Button>
              

              </div>  
              </div>
            )}  
          </Paper>  
        </Grid>  
      </Grid>  
      
      
      {showJumpscare && (
      <div
        style={{
          position: 'fixed',
          top: 0, left: 0, width: '100vw', height: '100vh',
          
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column'
        }}
        onClick={() => setShowJumpscare(false)}
      >
        <img
          src="/jumpscare.png" // Place your image in public/jumpscare.png
          alt="Jumpscare"
          style={{ maxWidth: '110vw', maxHeight: '120vh', animation: 'jumpscare-grow 0.25s linear forwards' }}
          onLoad={() => {

          }}
        />
      
      </div>
      )}

      {showSearch && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(0,0,0,0.7)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div style={{ background: '#fff', padding: 30, borderRadius: 10, minWidth: 350 }}>
            <h3>Search Blog Posts</h3>
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Enter blog title or content"
              style={{ width: '100%', marginBottom: 10, padding: 8 }}
            />
            <button
              onClick={() => {
                setSearchResults(
                  data.filter(blog =>
                    blog.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    blog.content?.toLowerCase().includes(searchTerm.toLowerCase())
                  )
                );
              }}
              style={{ marginRight: 10 }}
            >
              Search
            </button>
            <button onClick={() => { setShowSearch(false); setSearchTerm(''); setSearchResults([]); }}>Close</button>
            <div style={{ marginTop: 15 }}>
              {searchResults.map(blog => (
                <div key={blog.id} style={{ borderBottom: '1px solid #ccc', padding: 5 }}>
                  <b>{blog.title}</b> by {blog.user?.username ?? "Unknown"} (ID: {blog.user?.id ?? "?"})
                  <div style={{ fontSize: 12 }}>{blog.content}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showUserList && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(0,0,0,0.7)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div style={{ background: '#fff', padding: 30, borderRadius: 10, minWidth: 350 }}>
            <h3>All Users</h3>
            <ul>
              {users.map(user => (
                <li key={user.id}>
                  <b>{user.username}</b> (ID: {user.id})
                </li>
              ))}
            </ul>
            <button onClick={() => setShowUserList(false)}>Close</button>
          </div>
        </div>
      )}
    
  </>
  );
};

export default BlogDashboard;