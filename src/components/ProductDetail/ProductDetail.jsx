import { useEffect, useState } from "react";
import Header from "../Home/Header";
import { useParams } from "react-router-dom";
import fetchProductById from "../../api/fetchProductById";
import { getProductPurchaseLabel, getProductPurchaseLink } from "../../utils/purchaseLinks";
import {
  Box,
  Grid,
  Typography,
  Button,
  CircularProgress,
  Paper,
} from "@mui/material";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProductById(id)
      .then((response) => setProduct(response))
      .catch((error) => {
        console.error("Erro ao buscar produto:", error);
      });
  }, [id]);

  if (!product) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  const purchaseLink = getProductPurchaseLink(product);

  return (
    <>
      <Header />

      <Box sx={{ px: { xs: 2, md: 8 }, py: 4 }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={1} sx={{ p: 2, borderRadius: 3 }}>
              <Box
                component="img"
                src={product.imageUrl || product.image || product.img}
                alt={product.name}
                sx={{
                  width: "100%",
                  maxHeight: 500,
                  objectFit: "contain",
                  borderRadius: 2,
                }}
              />
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h4" gutterBottom>
              {product.name}
            </Typography>

            <Typography variant="h5" color="primary" gutterBottom>
              {product.price?.toLocaleString("pt-br", {
                style: "currency",
                currency: "BRL",
              })}
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              {product.description}
            </Typography>

            <Button
              variant="contained"
              size="large"
              component="a"
              href={purchaseLink ?? undefined}
              target={purchaseLink ? "_blank" : undefined}
              rel={purchaseLink && product.saleType === "affiliate" ? "sponsored noopener noreferrer" : "noopener noreferrer"}
              disabled={!purchaseLink}
            >
              {getProductPurchaseLabel(product)}
            </Button>

            {product.saleType === "affiliate" && purchaseLink && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                Você será direcionado para a loja parceira para concluir a compra.
              </Typography>
            )}
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
