import { Box, Button, Stack } from '@mui/material';

const categories = [
  { label: 'Destaques', href: '#inicio' },
  { label: 'Cozinha & mesa', href: '#cozinha' },
  { label: 'Organização', href: '#organizacao' },
  { label: 'Decoração', href: '#decoracao' },
  { label: 'Cama & banho', href: '#cama-banho' },
  { label: 'Limpeza & lavanderia', href: '#limpeza' },
  { label: 'Utilidades', href: '#utilidades' },
  { label: 'Afiliados', href: '#afiliados' },
  { label: 'Pedidos por WhatsApp', href: '#dropshipping' },
];

export default function Navbar() {
  return (
    <Box component="nav" aria-label="Categorias da loja">
      <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap">
        {categories.map((category) => (
          <Button key={category.label} href={category.href} variant="text">
            {category.label}
          </Button>
        ))}
      </Stack>
    </Box>
  );
}
