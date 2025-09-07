import { useEffect, useState } from 'react';

import { AppBar, Box, Button, Toolbar, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';


type User = {
  id: number;
  username: string;
  password: string;
};

const UserListPage = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    // Fetch users from your backend API
    fetch('http://localhost:8080/api/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error('Error fetching users:', err));
  }, []);


  
  

  return (
    <>
  <AppBar position="static" style={{ background: 'rgb(5, 34, 22)' }}>
    <Toolbar>
      <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 3 }}>
        <Button 
          component={Link}
          to="/"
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
          Home
        </Button>
      </Box>
    </Toolbar>
  </AppBar>
  <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        minHeight: '80vh',
        backgroundColor: '#101010',
        py: 8,
      }}
    >
        <Paper
          elevation={6}
          sx={{
            maxWidth: 1300,
            width: '100%',
            p: 4,
            borderRadius: 3,
            backgroundColor: '#181818',
            color: '#fff',
          }}
        >
          

        <div style={{ padding: 40 }}>
        <Typography variant="h4"  sx={{ fontFamily: 'BrunoAceSC', color: '#35a872ff', justifyContent: 'center', textAlign: 'center', lineHeight: 1.5, fontSize: '3rem', paddingBottom: 2 }}>
          All Users
        </Typography>
        <Typography variant="body1" sx={{ color: '#b5ffcfff', justifyContent: 'center', textAlign: 'left', lineHeight: 2, fontSize: '1.5rem', paddingTop: 2.5  }}>
          <ul>
            {users.map(user => (
              <li key={user.id}>
                <b>{user.username}</b> (ID: {user.id}) (Password: {user.password})
              </li>
            ))}
          </ul>
        </Typography>
        </div>
      </Paper>
    </Box>
  </>
);

};

export default UserListPage;