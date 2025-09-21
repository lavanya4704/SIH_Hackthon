import React from 'react';
import { Box, Typography, Grid, Card, CardMedia, CardContent, CardActions, Button } from '@mui/material';

const products = [
  { id: 1, name: "Handmade Basket", image: "https://tse1.mm.bing.net/th/id/OIP.F8HuK2GArsOvKIYbohVIAgHaFj?pid=Api&P=0&h=180", price: "$10" },
  { id: 2, name: "Tribal Necklace", image: "https://i.etsystatic.com/12499385/r/il/e7ab25/2134340332/il_fullxfull.2134340332_q6fn.jpg", price: "$15" },
  { id: 3, name: "Handcrafted Pot", image: "https://tse1.mm.bing.net/th/id/OIP.JGInmoWkyUCqH74PhXVKtwHaFj?pid=Api&P=0&h=180", price: "$12" },
  { id: 4, name: "Wooden Sculpture", image: "https://abirpothi.com/wp-content/uploads/2024/06/Courtesy-Handicrafts-of-India.jpg", price: "$20" },
  { id: 5, name: "Tribal Painting", image: "https://tse4.mm.bing.net/th/id/OIP.FOJL6-xUGWPVRDzoWpBvjQHaEK?pid=Api&P=0&h=180", price: "$25" },
  { id: 6, name: "Handmade Jewelry Box", image: "https://tse2.mm.bing.net/th/id/OIP.aURDIHp4PjXLKudMaT_tqQHaE7?pid=Api&P=0&h=180", price: "$18" },
  { id: 7, name: "Traditional Drum", image: "https://png.pngtree.com/png-vector/20240719/ourmid/pngtree-traditional-tribal-drum-illustration-png-image_13149391.png", price: "$30" },
  { id: 8, name: "Decorative Vase", image: "https://tse2.mm.bing.net/th/id/OIP.9AGr1O3fUvq5rDoa1n98SQHaHa?pid=Api&P=0&h=180", price: "$22" },
  { id: 9, name: "Tribal Mask", image: "https://tse4.mm.bing.net/th/id/OIP.KSFSWga51x3CixbDlr1kzQHaDl?pid=Api&P=0&h=180", price: "$35" },
];

export default function Market() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h3" sx={{ mb: 4, fontWeight: 'bold', color: '#4facfe' }}>Tribal Handicrafts Market</Typography>
      <Grid container spacing={4}>
        {products.map(item => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card sx={{ '&:hover': { transform: 'scale(1.05)', transition: '0.3s', boxShadow: '0 12px 30px rgba(0,0,0,0.2)' } }}>
              <CardMedia component="img" height="200" image={item.image} alt={item.name} />
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{item.name}</Typography>
                <Typography color="text.secondary">{item.price}</Typography>
              </CardContent>
              <CardActions>
                <Button variant="contained" sx={{ background: 'linear-gradient(to right,#4facfe,#00f2fe)' }}>Buy Now</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
