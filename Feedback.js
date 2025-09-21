import React from 'react';
import { Box, Typography, TextField, Button, Paper } from '@mui/material';

export default function Feedback() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8, mb: 8 }}>
      <Paper sx={{ p: 5, width: 550, borderRadius: 5, boxShadow: 6 }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: '#4facfe' }}>Share Your Feedback</Typography>
        <TextField fullWidth label="Name" sx={{ mb: 3 }} />
        <TextField fullWidth label="Email" sx={{ mb: 3 }} />
        <TextField fullWidth multiline rows={5} label="Your Feedback" sx={{ mb: 3 }} />
        <Button variant="contained" fullWidth sx={{ background: 'linear-gradient(to right,#4facfe,#00f2fe)' }}>Submit</Button>
      </Paper>
    </Box>
  );
}
