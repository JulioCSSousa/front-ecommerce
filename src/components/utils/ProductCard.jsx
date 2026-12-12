import { useContext } from "react";
import PropTypes from "prop-types";
import { Link as RouterLink } from "react-router-dom";
import {
  Typography,
  Button as MuiButton,
  Card,
  CardMedia,
  CardContent,
  CardActions,
} from "@mui/material";
import { AppContext } from "../../context/appContext";

export default function ProductCard({ data }) {
  const { cartItems, setCartItems } = useContext(AppContext);

  const handleAddToCart = () => {
    const existingItem = cartItems.find((item) => item.id === data.id);

    if (existingItem) {
      setCartItems((items) =>
        items.map((item) =>
          item.id === data.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
      );
      return;
    }

    ProductCard.propTypes = {
      data: PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
        name: PropTypes.string.isRequired,
        imageUrl: PropTypes.string,
        price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
        description: PropTypes.string,
        linkTo: PropTypes.string.isRequired,
      }).isRequired,
    };

    setCartItems((items) => [
      ...items,
      {
        id: data.id,
        name: data.name,
        imageUrl: data.imageUrl,
        price: Number(data.price) || 0,
        quantity: 1,
      },
    ]);
  };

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
          onClick={handleAddToCart}
          sx={{
            backgroundColor: "#4e5b43",
            textTransform: "none",
            "&:hover": { backgroundColor: "#3d4934" },
          }}
        >
          Adicionar ao carrinho
        </MuiButton>
      </CardActions>
    </Card>
  );
}
