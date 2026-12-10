# LarDoceAr — Casa e Utilidades

Loja online de produtos para casa, decoração e utilidades domésticas.

Loja: https://lar-doce-ar.netlify.app

## Cadastro de produtos

Os produtos são carregados pela API. Cada item precisa informar `saleType`:

- `affiliate`: exige também `affiliateLink` com uma URL `http` ou `https`; o botão abre a oferta da loja parceira.
- `dropshipping`: o botão abre uma conversa no WhatsApp com o nome do produto preenchido.

Exemplos:

```json
{
  "name": "Organizador de cozinha",
  "imageUrl": "https://exemplo.com/organizador.jpg",
  "price": 89.9,
  "description": "Organizador para uso doméstico",
  "saleType": "affiliate",
  "affiliateLink": "https://loja-parceira.com/produto"
}
```

```json
{
  "name": "Luminária de mesa",
  "imageUrl": "https://exemplo.com/luminaria.jpg",
  "price": 129.9,
  "description": "Luminária para ambientes internos",
  "saleType": "dropshipping"
}
```

Produtos sem tipo de venda válido ou sem link de afiliado ficam na seção de preparação, sem botão de compra ativo.

As rotas e telas de login/cadastro continuam no projeto, mas os controles de acesso e o carrinho estão ocultos no cabeçalho.

## Painel administrativo

Acesse `/admin` para gerenciar o catálogo. O painel lista produtos ativos e desativados e permite adicionar, editar, desativar e reativar produtos por meio das rotas administrativas da API.
