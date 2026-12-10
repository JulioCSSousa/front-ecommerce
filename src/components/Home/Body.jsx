import { useContext, useEffect, useState } from 'react';
import { Box, Button, Container, Grid, Typography } from '@mui/material';
import BedOutlinedIcon from '@mui/icons-material/BedOutlined';
import CleaningServicesOutlinedIcon from '@mui/icons-material/CleaningServicesOutlined';
import DiningOutlinedIcon from '@mui/icons-material/DiningOutlined';
import HomeRepairServiceOutlinedIcon from '@mui/icons-material/HomeRepairServiceOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import WeekendOutlinedIcon from '@mui/icons-material/WeekendOutlined';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import ProductCard from '../utils/ProductCard';
import SearchBar from '../utils/SearchBar';
import Load from '../utils/Load';
import fetchProducts from '../../api/fetchProducts';
import { AppContext } from '../../context/appContext';
import { getProductPurchaseLink } from '../../utils/purchaseLinks';

const categories = [
  { id: 'cozinha', title: 'Cozinha & mesa', description: 'Praticidade para preparar e servir.', icon: <DiningOutlinedIcon className="home-category-card__icon" /> },
  { id: 'organizacao', title: 'Organização', description: 'Soluções para deixar tudo no lugar.', icon: <Inventory2OutlinedIcon className="home-category-card__icon" /> },
  { id: 'decoracao', title: 'Decoração & iluminação', description: 'Detalhes que dão vida aos ambientes.', icon: <LightbulbOutlinedIcon className="home-category-card__icon" /> },
  { id: 'cama-banho', title: 'Cama, mesa & banho', description: 'Conforto para os momentos de descanso.', icon: <BedOutlinedIcon className="home-category-card__icon" /> },
  { id: 'limpeza', title: 'Limpeza & lavanderia', description: 'Mais facilidade no cuidado da casa.', icon: <CleaningServicesOutlinedIcon className="home-category-card__icon" /> },
  { id: 'utilidades', title: 'Utilidades domésticas', description: 'Pequenos aliados para a rotina.', icon: <HomeRepairServiceOutlinedIcon className="home-category-card__icon" /> },
];

function ProductCollection({ products }) {
  return (
    <Grid container spacing={3} className="home-product-grid">
      {products.map((product) => (
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
          <ProductCard
            data={{
              name: product.name,
              imageUrl: product.imageUrl || product.image,
              price: product.price,
              description: product.description,
              saleType: product.saleType,
              affiliateLink: product.affiliateLink,
              linkTo: `/products/${product.id}`,
            }}
          />
        </Grid>
      ))}
    </Grid>
  );
}

function ProductSection({ id, eyebrow, title, description, products, emptyMessage }) {
  return (
    <Container component="section" maxWidth={false} className="home-products" id={id}>
      <Box className="home-section-heading">
        <Typography className="home-section-eyebrow">{eyebrow}</Typography>
        <Typography component="h2" className="home-section-title">
          {title}
        </Typography>
        <Typography className="home-section-description">{description}</Typography>
      </Box>
      {products.length > 0 ? (
        <ProductCollection products={products} />
      ) : (
        <Box className="home-empty">
          <HomeOutlinedIcon sx={{ mb: 1, fontSize: 32, color: '#788369' }} />
          <Typography>{emptyMessage}</Typography>
        </Box>
      )}
    </Container>
  );
}

export default function Body() {
  const [products, setProducts] = useState([]);
  const { valueInput } = useContext(AppContext);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoad] = useState(true);

  useEffect(() => {
    setLoad(true);
    fetchProducts()
      .then((response) => {
        if (Array.isArray(response)) {
          setAllProducts(response);
          setProducts(response);
        } else {
          console.error('Erro: resposta inválida de fetchProducts');
          setProducts([]);
        }
        setLoad(false);
      })
      .catch((error) => {
        console.error('Erro na requisição:', error);
        setLoad(false);
      });
  }, []);

  useEffect(() => {
    if (!valueInput) {
      setProducts(allProducts);
      return;
    }

    const query = valueInput.toLowerCase();
    setProducts(
      allProducts.filter((product) =>
        `${product.name ?? ''} ${product.description ?? ''}`.toLowerCase().includes(query)
      )
    );
  }, [valueInput, allProducts]);

  const affiliateProducts = products.filter(
    (product) => product.saleType === 'affiliate' && getProductPurchaseLink(product)
  );
  const dropshippingProducts = products.filter(
    (product) => product.saleType === 'dropshipping' && getProductPurchaseLink(product)
  );
  const unconfiguredProducts = products.filter((product) => !getProductPurchaseLink(product));

  return (
    <main className="home-page">
      <Box component="section" className="home-hero" id="inicio">
        <Box className="home-hero__copy">
          <Typography className="home-eyebrow">LarDoceAr · casa & utilidades</Typography>
          <Typography component="h1" className="home-hero__title">
            Tudo para a casa que tem a <em>sua cara.</em>
          </Typography>
          <Typography className="home-hero__description">
            Encontre utilidades, decoração e detalhes que deixam cada cantinho mais funcional, bonito e acolhedor.
          </Typography>
          <Button className="home-hero__button" href="#colecao">
            Explore a loja
          </Button>
        </Box>
        <Box className="home-hero__art" aria-hidden="true">
          <Box className="home-hero__art-orb" />
          <Box className="home-hero__art-card">
            <WeekendOutlinedIcon className="home-hero__art-main-icon" />
            <Typography className="home-hero__art-label">um lugar para chamar de seu</Typography>
          </Box>
          <Box className="home-hero__art-tag home-hero__art-tag--kitchen">
            <DiningOutlinedIcon />
            <span>Cozinha</span>
          </Box>
          <Box className="home-hero__art-tag home-hero__art-tag--light">
            <LightbulbOutlinedIcon />
            <span>Decoração</span>
          </Box>
          <Box className="home-hero__art-tag home-hero__art-tag--storage">
            <Inventory2OutlinedIcon />
            <span>Organização</span>
          </Box>
        </Box>
      </Box>

      <Box className="home-search">
        <SearchBar />
      </Box>

      <Box component="section" className="home-benefits" aria-label="Diferenciais da loja">
        <Box className="home-benefit">
          <LocalShippingOutlinedIcon />
          <Typography className="home-benefit__text">Um carinho entregue na sua casa</Typography>
        </Box>
        <Box className="home-benefit">
          <HomeOutlinedIcon />
          <Typography className="home-benefit__text">Ideias para cada ambiente</Typography>
        </Box>
        <Box className="home-benefit">
          <CheckCircleOutlineOutlinedIcon />
          <Typography className="home-benefit__text">Praticidade para a rotina</Typography>
        </Box>
      </Box>

      <Container component="section" maxWidth={false} className="home-categories" id="categorias">
        <Box className="home-section-heading">
          <Typography className="home-section-eyebrow">Do seu jeito, em cada cantinho</Typography>
          <Typography component="h2" className="home-section-title">
            Tudo para cuidar da sua casa
          </Typography>
          <Typography className="home-section-description">
            Da cozinha à decoração, encontre o que combina com o seu espaço e sua rotina.
          </Typography>
        </Box>
        <Box className="home-category-grid">
          {categories.map((category) => (
            <a className="home-category-card" href="#afiliados" id={category.id} key={category.id}>
              <Box>
                <Typography component="h3" className="home-category-card__title">
                  {category.title}
                </Typography>
                <Typography className="home-category-card__description">
                  {category.description}
                </Typography>
              </Box>
              {category.icon}
            </a>
          ))}
        </Box>
      </Container>

      <Box id="colecao">
        {loading ? (
          <Box className="home-products">
            <Load />
          </Box>
        ) : (
          <>
            <ProductSection
              id="afiliados"
              eyebrow="Compre com nossos parceiros"
              title={valueInput ? 'Resultados de afiliados' : 'Ofertas de afiliados'}
              description="Ao escolher uma oferta, você segue para a loja parceira para concluir a compra."
              products={affiliateProducts}
              emptyMessage={valueInput ? 'Nenhuma oferta parceira encontrada para esta busca.' : 'As ofertas de afiliados estarão disponíveis em breve.'}
            />
            <ProductSection
              id="dropshipping"
              eyebrow="Atendimento direto"
              title={valueInput ? 'Resultados para pedido pelo WhatsApp' : 'Peça pelo WhatsApp'}
              description="Fale diretamente com a gente para consultar disponibilidade e fazer seu pedido."
              products={dropshippingProducts}
              emptyMessage={valueInput ? 'Nenhum produto para pedido pelo WhatsApp encontrado nesta busca.' : 'Os produtos para pedido pelo WhatsApp estarão disponíveis em breve.'}
            />
            {unconfiguredProducts.length > 0 && (
              <ProductSection
                id="em-configuracao"
                eyebrow="Catálogo"
                title="Produtos em preparação"
                description="Estes itens precisam de um tipo de venda e link configurados antes de receber pedidos."
                products={unconfiguredProducts}
                emptyMessage=""
              />
            )}
          </>
        )}
      </Box>
    </main>
  );
}
