import React, { useState } from 'react';
import { Box, Typography, Paper, TextField, MenuItem, Grid, Card, CardMedia } from '@mui/material';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const destinations = [
  { name: 'Jonha Falls', img: 'https://travelothon.com/wp-content/uploads/2022/09/hirni-water-falls.jpg', lat: 23.645, lng: 85.466 },
  { name: 'Bhaidhyanath temple', img: 'https://chaloghumane.com/wp-content/uploads/2021/08/Baidyanath-Temple.jpg', lat: 24.141, lng: 86.423 },
  { name: 'Dassam Falls', img: 'https://www.godigit.com/content/dam/godigit/directportal/en/contenthm/ranchi.jpg', lat: 23.365, lng: 85.325 },
  { name: 'Betla National Park', img: 'http://www.lifeberrys.com/img/article/dalma-1600326629-lb.jpg', lat: 23.706, lng: 84.073 },
  { name: 'Ranchi Hill', img: 'https://www.hlimg.com/images/places2see/738X538/placetosee_1523526643m3.jpg', lat: 23.372, lng: 85.334 },
  { name: 'Netarhat', img: 'http://www.jharkhandculture.com/sites/default/files/inline-images/habg.jpg', lat: 23.050, lng: 84.123 },
  { name: 'Parasnath Hill', img: 'https://staticimg.amarujala.com/assets/images/2023/04/24/750x506/bhadrakali-temple_1682332410.jpeg', lat: 24.216, lng: 86.649 },
];

export default function MapVR() {
  const [selectedDestination, setSelectedDestination] = useState(destinations[0]);

  return (
    <Box sx={{ p: 3, backgroundColor: '#000', minHeight: '100vh', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      
      {/* Title */}
      <Typography variant="h3" sx={{ mb: 5, fontWeight: 'bold', color: '#6c5ce7' }}>
        Explore Jharkhand
      </Typography>

      {/* Search Bar in the Middle */}
      <TextField
        select
        label="Search Destination"
        value={selectedDestination.name}
        onChange={(e) =>
          setSelectedDestination(destinations.find(d => d.name === e.target.value))
        }
        sx={{
          mb: 4,
          width: 300,
          backgroundColor: '#1a1a1a',
          borderRadius: 2,
          '& .MuiInputBase-input': { color: '#fff', fontWeight: 500 },
          '& .MuiInputLabel-root': { color: '#fff' },
          '& .MuiOutlinedInput-notchedOutline': { borderColor: '#fff' },
        }}
      >
        {destinations.map((dest, index) => (
          <MenuItem key={index} value={dest.name}>
            {dest.name}
          </MenuItem>
        ))}
      </TextField>

      {/* Big Selected Image */}
      <Paper sx={{ mb: 4, borderRadius: 5, overflow: 'hidden', boxShadow: 6, width: '80%' }}>
        <CardMedia
          component="img"
          height="400"
          image={selectedDestination.img}
          alt={selectedDestination.name}
        />
        <Typography sx={{ p: 2, fontWeight: 600, color: '#00cec9' }}>
          {selectedDestination.name}
        </Typography>
      </Paper>

      {/* Thumbnails */}
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 600, color: '#fff' }}>Other Destinations</Typography>
      <Grid container spacing={2} sx={{ mb: 4, justifyContent: 'center' }}>
        {destinations.map((dest, index) => (
          <Grid item xs={6} sm={3} md={2} key={index}>
            <Card
              sx={{
                cursor: 'pointer',
                border: selectedDestination.name === dest.name ? '2px solid #6c5ce7' : 'none',
                '&:hover': { transform: 'scale(1.05)', transition: '0.3s', boxShadow: '0 12px 25px rgba(0,0,0,0.2)' }
              }}
              onClick={() => setSelectedDestination(dest)}
            >
              <CardMedia
                component="img"
                height="100"
                image={dest.img}
                alt={dest.name}
              />
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Interactive Map */}
      <Typography variant="h4" sx={{ mb: 2, fontWeight: 600, color: '#00cec9' }}>Interactive Map</Typography>
      <Paper sx={{ width: '100%', height: 500, borderRadius: 5, overflow: 'hidden', boxShadow: 4, mb: 5 }}>
        <MapContainer center={[23.5, 85.3]} zoom={7} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {destinations.map((dest, i) => (
            <Marker
              key={i}
              position={[dest.lat, dest.lng]}
              eventHandlers={{
                click: () => setSelectedDestination(dest),
              }}
            >
              <Popup>{dest.name}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </Paper>
    </Box>
  );
}
