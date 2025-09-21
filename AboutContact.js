import React from 'react';
import { Box, Typography, Paper, Link } from '@mui/material';

export default function AboutContact() {
  return (
    <Box sx={{ p: 3, mb: 5 }}>
      {/* Title */}
      <Typography variant="h3" sx={{ mb: 3, fontWeight: 'bold', color: '#4facfe' }}>
        About Jharkhand Tourism
      </Typography>

      {/* About Section */}
      <Paper sx={{ p: 4, borderRadius: 5, boxShadow: 4, mb: 4 }}>
        <Typography sx={{ mb: 2 }}>
          Welcome to the Jharkhand Digital Tourism Platform! Our mission is to promote tourism in Jharkhand using the latest technology including AI, VR/AR, and blockchain to create a safe, interactive, and engaging experience.
        </Typography>
        <Typography sx={{ mb: 2 }}>
          Explore the breathtaking waterfalls, national parks, cultural heritage sites, and tribal handicrafts. Support local communities by discovering and purchasing authentic local products.
        </Typography>
        <Typography sx={{ mb: 2 }}>
          Our platform provides personalized itineraries, virtual tours, interactive maps, and easy access to local guides to make your travel planning smooth and enjoyable.
        </Typography>
      </Paper>

      {/* Contact Info */}
      <Paper sx={{ p: 4, borderRadius: 5, boxShadow: 4, mb: 4 }}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>Contact Us</Typography>
        <Typography sx={{ mb: 1 }}>Email: <Link href="mailto:info@jharkhandtourism.in" underline="hover">info@jharkhandtourism.in</Link></Typography>
        <Typography sx={{ mb: 1 }}>Phone: +91-1234567890</Typography>
        <Typography sx={{ mb: 1 }}>Address: Tourism Department, Ranchi, Jharkhand, India</Typography>
        <Typography sx={{ mb: 1 }}>Website: <Link href="https://www.jharkhandtourism.in" target="_blank" underline="hover">www.jharkhandtourism.in</Link></Typography>
        <Typography sx={{ mb: 1 }}>Social Media:</Typography>
        <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
          <Link href="https://www.facebook.com/jharkhandtourism" target="_blank" underline="hover" color="primary">Facebook</Link>
          <Link href="https://www.instagram.com/jharkhandtourism" target="_blank" underline="hover" color="secondary">Instagram</Link>
          <Link href="https://twitter.com/jharkhandtour" target="_blank" underline="hover" color="info.main">Twitter</Link>
        </Box>
      </Paper>

      {/* Thank You Message */}
      <Paper sx={{ p: 4, borderRadius: 5, boxShadow: 4, backgroundColor: '#6c5ce7', color: '#fff' }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Thank You for Visiting Our Site!
        </Typography>
        <Typography sx={{ mt: 1 }}>
          We hope you enjoy exploring the beauty, culture, and heritage of Jharkhand. Safe travels and happy adventures!
        </Typography>
      </Paper>
    </Box>
  );
}
