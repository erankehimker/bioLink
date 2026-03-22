import { useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline, Container, Box, Stack, Avatar, Typography, Button, IconButton } from '@mui/material';
import { Brightness4, Brightness7, GitHub, Twitter, Language, Instagram } from '@mui/icons-material';
import type { LinkItem } from './types/LinkItem';

  // 1. Create the dynamic theme
// 1. Move this OUTSIDE the function
const theme = createTheme({
  palette: {
    mode: 'dark',
  },
});

function App() {
  const [darkMode, setDarkMode] = useState(true);



  // 2. Your Link Data
  const links: LinkItem[] = [
    { label: 'GitHub', url: 'https://github.com', icon: <GitHub /> },
    { label: 'Twitter', url: 'https://twitter.com', icon: <Twitter /> },
    { label: 'Portfolio', url: 'https://mywebsite.com', icon: <Language /> },
    { label: 'Instagram', url: 'https://instagram.com', icon: <Instagram /> },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Resets CSS and sets background color based on theme */}
      <Container maxWidth="xs">
        <Box sx={{ py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh' }}>
          
          {/* Dark Mode Toggle */}
          <Box sx={{ alignSelf: 'flex-end' }}>
            <IconButton onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Brightness7 /> : <Brightness4 />}
            </IconButton>
          </Box>

          {/* Profile Section */}
          <Avatar 
            sx={{ width: 100, height: 100, mb: 2, border: '4px solid', borderColor: 'primary.main' }}
            src="https://via.placeholder.com/150" 
          />
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Alex Developer
          </Typography>
          <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
            Building beautiful UIs with React & TypeScript. 🚀
          </Typography>

          {/* Links Section */}
          <Stack spacing={2} sx={{ width: '100%' }}>
            {links.map((link) => (
              <Button
                key={link.label}
                variant="outlined"
                size="large"
                startIcon={link.icon}
                href={link.url}
                target="_blank"
                sx={{ 
                  borderRadius: '12px', 
                  textTransform: 'none',
                  fontSize: '1.1rem',
                  py: 1.5,
                  transition: '0.3s',
                  '&:hover': { transform: 'scale(1.02)', backgroundColor: 'primary.main', color: 'white' }
                }}
              >
                {link.label}
              </Button>
            ))}
          </Stack>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;