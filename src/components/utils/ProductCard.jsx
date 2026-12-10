import { Link as RouterLink } from "react-router-dom";
import {
  Typography,
  Button as MuiButton,
  Card,
  CardMedia,
  CardContent,
  CardActions,
} from "@mui/material";
import { getProductPurchaseLabel, getProductPurchaseLink } from "../../utils/purchaseLinks";

export default function ProductCard({ data }) {
  const purchaseLink = getProductPurchaseLink(data);

  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        maxWidth: "none",
        border: "1px solid #eae7df",
        borderRadius: 3,
        backgroundColor: "#fff",
        boxShadow: "0 8px 24px rgba(48, 53, 41, 0.04)",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 14px 32px rgba(48, 53, 41, 0.1)",
        },
      }}
    >
      <RouterLink to={data.linkTo} style={{ textDecoration: "none" }}>
        <CardMedia
          component="img"
          image={data.imageUrl}
          alt={`Imagem de ${data.name}`}
          sx={{
            height: "180px",
            objectFit: "contain",
            backgroundColor: "#f7f6f1",
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            transition: "0.3s",
          }}
        />
      </RouterLink>

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {data.name}
        </Typography>

        <Typography variant="h6" color="primary" gutterBottom>
          {data.price.toLocaleString("pt-br", {
            style: "currency",
            currency: "BRL",
          })}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {data.description}
        </Typography>
      </CardContent>

      <CardActions
        sx={{
          display: "flex",
          justifyContent: "stretch",
          px: 2,
          pb: 2,
        }}
      >
        <MuiButton
          size="small"
          fullWidth
          variant="contained"
          component="a"
          href={purchaseLink ?? undefined}
          target={purchaseLink ? "_blank" : undefined}
          rel={purchaseLink && data.saleType === "affiliate" ? "sponsored noopener noreferrer" : "noopener noreferrer"}
          disabled={!purchaseLink}
          sx={{
            backgroundColor: "#4e5b43",
            textTransform: "none",
            "&:hover": { backgroundColor: "#3d4934" },
          }}
        >
          {getProductPurchaseLabel(data)}
        </MuiButton>
      </CardActions>
    </Card>
  );
}
