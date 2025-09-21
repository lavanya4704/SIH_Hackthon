import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Paper } from '@mui/material';

export default function Home() {
  const [isRegister, setIsRegister] = useState(true);

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 12, mb: 5 }}>
      <Paper sx={{ 
        p: 5, 
        width: 420, 
        background: '#ffffff',
        borderRadius: 3, 
        textAlign: 'center',
        boxShadow: 4
      }}>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#6c5ce7' }}>
          {isRegister ? "Register" : "Sign In"}
        </Typography>
        <TextField 
          fullWidth 
          label="Username" 
          sx={{ mb: 2, 
            input: { color: '#2d3436' }, 
            label: { color: '#6c5ce7' },
            '& .MuiOutlinedInput-notchedOutline': { borderColor: '#6c5ce7' },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#00cec9' }
          }} 
        />
        <TextField 
          fullWidth 
          label="Email" 
          sx={{ mb: 2, 
            input: { color: '#2d3436' }, 
            label: { color: '#6c5ce7' },
            '& .MuiOutlinedInput-notchedOutline': { borderColor: '#6c5ce7' },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#00cec9' }
          }} 
        />
        <TextField 
          fullWidth 
          label="Password" 
          type="password" 
          sx={{ mb: 3, 
            input: { color: '#2d3436' }, 
            label: { color: '#6c5ce7' },
            '& .MuiOutlinedInput-notchedOutline': { borderColor: '#6c5ce7' },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#00cec9' }
          }} 
        />
        <Button variant="contained" fullWidth sx={{ mb: 2, background: 'linear-gradient(90deg,#6c5ce7,#00cec9)' }}>
          {isRegister ? "Register" : "Sign In"}
        </Button>
        <Button variant="text" onClick={() => setIsRegister(!isRegister)} sx={{ color: '#6c5ce7' }}>
          {isRegister ? "Already have an account? Sign In" : "New user? Register"}
        </Button>
      </Paper>
    </Box>
  );
}
