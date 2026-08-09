import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider', mt: 'auto', py: 3 }}>
      <Container maxWidth="lg">
        <Grid container spacing={2} justifyContent="space-between" alignItems="flex-start">
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" fontWeight="bold">Uninet</Typography>
            <Typography variant="body2" color="text.secondary">
              Campus engagement platform by IEEE SBC — Wayamba University of Sri Lanka.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>Links</Typography>
            <Stack spacing={0.5}>
              <Link href="#" variant="body2" underline="hover">Terms of Service</Link>
              <Link href="#" variant="body2" underline="hover">Privacy Policy</Link>
              <Link href="#" variant="body2" underline="hover">IEEE WIE Contact</Link>
              <Link href="#" variant="body2" underline="hover">HackElite Info</Link>
            </Stack>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>Follow Us</Typography>
            <Stack direction="row" spacing={1}>
              <IconButton size="small" aria-label="Facebook"><FacebookIcon fontSize="small" /></IconButton>
              <IconButton size="small" aria-label="LinkedIn"><LinkedInIcon fontSize="small" /></IconButton>
              <IconButton size="small" aria-label="GitHub"><GitHubIcon fontSize="small" /></IconButton>
            </Stack>
          </Grid>
        </Grid>
        <Divider sx={{ my: 2 }} />
        <Typography variant="body2" color="text.secondary" align="center">
          © {new Date().getFullYear()} MIZU · IEEE SBC Wayamba University of Sri Lanka
        </Typography>
      </Container>
    </Box>
  );
}
