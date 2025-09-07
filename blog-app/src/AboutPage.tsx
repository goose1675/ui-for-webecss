

import { AppBar, Box, Button, Toolbar, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';







const AboutPage = () => (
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
        

        <Typography variant="h4"  sx={{ fontFamily: 'BrunoAceSC', color: '#35a872ff', justifyContent: 'center', textAlign: 'center', lineHeight: 1.5, fontSize: '3rem', paddingBottom: 2 }}>
          About Compence
        </Typography>
        <Typography variant="body1" sx={{ color: '#b5ffcfff', justifyContent: 'center', textAlign: 'left', lineHeight: 2, fontSize: '1.5rem', paddingTop: 2.5  }}>
        Compence is a vibrant Computer Science blog platform where users can share insights, explore ideas, and engage with content on programming, technology, and beyond. Built with React and Spring Boot, it reflects a deep passion for learning and innovation. Whether you're a student, a professional, or simply curious about tech, Compence is dedicated to fostering a community where knowledge, creativity, and experience come together to inspire growth in the world of computer science.
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 4 }}>

          <Typography
            variant="body1"
            sx={{
              color: '#b5ffcfff',
              textAlign: 'left',
              lineHeight: 2,
              fontSize: '1.5rem',
              paddingTop: 2.5,
              width: '70%',
            }}
          >
            It was created by Agam Sabharwal as a project for the PCC High School Internship Program, showcasing a commitment to excellence and a passion for technology. He can be contacted at AgamSabharwal@gmail.com for any inquiries or collaborations.  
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
                height: 250,
                width: 250,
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
      </Paper>
    </Box>
  </>
);


export default AboutPage;

