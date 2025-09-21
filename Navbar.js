import React from 'react';
import { AppBar, Toolbar, Button, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <AppBar position="sticky" sx={{ background: 'linear-gradient(90deg, #6c5ce7, #00cec9)' }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
          Jharkhand Tourism
        </Typography>
        {['/', '/map-vr', '/market', '/feedback', '/about'].map((path, i) => {
          const labels = ["Home","Map & VR","Market","Feedback","About"];
          return (
            <Button key={i} component={Link} to={path} sx={{ color: 'white', mx: 1, fontWeight: 500 }}>
              {labels[i]}
            </Button>
          );
        })}
      </Toolbar>
    </AppBar>
  );
}
