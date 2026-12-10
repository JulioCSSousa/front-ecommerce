import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import ArchiveOutlinedIcon from '@mui/icons-material/ArchiveOutlined';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import UndoOutlinedIcon from '@mui/icons-material/UndoOutlined';
import { Link as RouterLink } from 'react-router-dom';
import {
  activateAdminProduct,
  addAdminProduct,
  deactivateAdminProduct,
  fetchAdminProducts,
  updateAdminProduct,
} from '../api/adminProducts';
import { mockProductCategories } from '../utils/mockCatalog';

const emptyProduct = {
  name: '',
  category: '',
  price: '',
  saleType: 'affiliate',
  affiliateLink: '',
  imageUrl: '',
  description: '',
  isActive: true,
};

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(emptyProduct);
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [pageError, setPageError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setPageError('');
      const data = await fetchAdminProducts();
      if (!Array.isArray(data)) {
        throw new Error('A API retornou uma lista de produtos inválida.');
      }
      setProducts(data);
    } catch (error) {
      setPageError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const activeCount = products.filter((product) => product.isActive).length;
  const affiliateCount = products.filter((product) => product.saleType === 'affiliate').length;
  const dropshippingCount = products.filter((product) => product.saleType === 'dropshipping').length;
  const archivedCount = products.length - activeCount;

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('pt-BR');
    return products.filter((product) => {
      const matchesFilter =
        filter === 'all' ||
        (filter === 'active' && product.isActive) ||
        (filter === 'archived' && !product.isActive);
      const matchesQuery =
        !normalizedQuery ||
        `${product.name} ${product.category} ${product.saleType}`
          .toLocaleLowerCase('pt-BR')
          .includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    });
  }, [filter, products, query]);

  const openNewProduct = () => {
    setEditingId(null);
    setDraft(emptyProduct);
    setFormError('');
    setDialogOpen(true);
  };

  const openEditProduct = (product) => {
    setEditingId(product.id);
    setDraft({ ...product, price: String(product.price) });
    setFormError('');
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setFormError('');
  };

  const updateDraft = (key, value) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const handleSaveProduct = async (event) => {
    event.preventDefault();
    const price = Number(draft.price);
    if (!draft.name.trim() || !draft.category || !Number.isFinite(price) || price < 0) {
      setFormError('Preencha nome, categoria e um preço válido.');
      return;
    }

    if (draft.saleType === 'affiliate') {
      try {
        const affiliateLink = new URL(draft.affiliateLink);
        if (!['http:', 'https:'].includes(affiliateLink.protocol)) {
          throw new Error('URL inválida');
        }
      } catch {
        setFormError('Informe um link de afiliado válido, iniciado com http:// ou https://.');
        return;
      }
    }

    const product = {
      name: draft.name.trim(),
      category: draft.category,
      price,
      saleType: draft.saleType,
      affiliateLink: draft.saleType === 'affiliate' ? draft.affiliateLink.trim() : '',
      imageUrl: draft.imageUrl.trim(),
      description: draft.description.trim(),
      isActive: Boolean(draft.isActive),
    };

    try {
      setSaving(true);
      setFormError('');
      if (editingId) {
        await updateAdminProduct(editingId, product);
      } else {
        await addAdminProduct(product);
      }
      await loadProducts();
      closeDialog();
      setNotice(editingId ? 'Produto atualizado.' : 'Produto adicionado.');
    } catch (error) {
      setFormError(error.message);
    } finally {
      setSaving(false);
    }
  };

  const toggleProductActive = async (product) => {
    try {
      setUpdatingId(product.id);
      setPageError('');
      if (product.isActive) {
        await deactivateAdminProduct(product.id);
      } else {
        await activateAdminProduct(product.id);
      }
      await loadProducts();
      setNotice(product.isActive ? 'Produto arquivado.' : 'Produto restaurado.');
    } catch (error) {
      setPageError(error.message);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <Box className="admin-shell">
      <Box component="aside" className="admin-sidebar">
        <RouterLink to="/" className="admin-brand">
          <Box className="admin-brand-mark"><StorefrontOutlinedIcon /></Box>
          <Box>
            <Typography className="admin-brand-name">LarDoceAr</Typography>
            <Typography className="admin-brand-caption">PAINEL DA LOJA</Typography>
          </Box>
        </RouterLink>

        <Typography className="admin-nav-label">GERENCIAMENTO</Typography>
        <Button className="admin-nav-item admin-nav-item--active" startIcon={<Inventory2OutlinedIcon />}>
          Catálogo de produtos
        </Button>

        <Box className="admin-sidebar-bottom">
          <Button component={RouterLink} to="/" className="admin-back-link">
            Voltar para a loja
          </Button>
        </Box>
      </Box>

      <Box component="main" className="admin-main">
        <Box className="admin-topbar">
          <Box>
            <Typography className="admin-breadcrumb">Loja / Catálogo</Typography>
            <Typography component="h1" className="admin-page-title">Produtos</Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddOutlinedIcon />}
            onClick={openNewProduct}
            className="admin-add-button"
          >
            Adicionar produto
          </Button>
        </Box>

        {pageError && (
          <Alert severity="error" className="admin-demo-alert" onClose={() => setPageError('')}>
            {pageError}
          </Alert>
        )}

        <Box className="admin-stats">
          <Paper className="admin-stat-card" elevation={0}>
            <Box className="admin-stat-icon admin-stat-icon--green"><Inventory2OutlinedIcon /></Box>
            <Box><Typography className="admin-stat-label">Total no catálogo</Typography><Typography className="admin-stat-value">{products.length}</Typography></Box>
          </Paper>
          <Paper className="admin-stat-card" elevation={0}>
            <Box className="admin-stat-icon admin-stat-icon--blue"><CheckCircleOutlineOutlinedIcon /></Box>
            <Box><Typography className="admin-stat-label">Ativos</Typography><Typography className="admin-stat-value">{activeCount}</Typography></Box>
          </Paper>
          <Paper className="admin-stat-card" elevation={0}>
            <Box className="admin-stat-icon admin-stat-icon--sand"><LinkOutlinedIcon /></Box>
            <Box><Typography className="admin-stat-label">Afiliados</Typography><Typography className="admin-stat-value">{affiliateCount}</Typography></Box>
          </Paper>
          <Paper className="admin-stat-card" elevation={0}>
            <Box className="admin-stat-icon admin-stat-icon--rose"><ArchiveOutlinedIcon /></Box>
            <Box><Typography className="admin-stat-label">Dropshipping / arquivados</Typography><Typography className="admin-stat-value">{dropshippingCount} / {archivedCount}</Typography></Box>
          </Paper>
        </Box>

        <Paper className="admin-catalog-panel" elevation={0}>
          <Box className="admin-catalog-heading">
            <Box>
              <Typography className="admin-catalog-title">Seu catálogo</Typography>
              <Typography className="admin-catalog-caption">{filteredProducts.length} produtos encontrados</Typography>
            </Box>
            <TextField
              size="small"
              placeholder="Buscar produto..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="admin-search"
              InputProps={{
                startAdornment: <InputAdornment position="start"><SearchOutlinedIcon fontSize="small" /></InputAdornment>,
              }}
            />
          </Box>

          <Box className="admin-filter-row" role="tablist" aria-label="Filtrar produtos">
            {[
              ['all', 'Todos', products.length],
              ['active', 'Ativos', activeCount],
              ['archived', 'Arquivados', archivedCount],
            ].map(([value, label, count]) => (
              <Button
                key={value}
                role="tab"
                aria-selected={filter === value}
                className={`admin-filter ${filter === value ? 'admin-filter--active' : ''}`}
                onClick={() => setFilter(value)}
              >
                {label}<span>{count}</span>
              </Button>
            ))}
          </Box>

          <Box className="admin-table-wrap">
            <Table className="admin-table" aria-label="Catálogo de produtos">
              <TableHead>
                <TableRow>
                  <TableCell>PRODUTO</TableCell>
                  <TableCell>CATEGORIA</TableCell>
                  <TableCell>TIPO DE VENDA</TableCell>
                  <TableCell>PREÇO</TableCell>
                  <TableCell>STATUS</TableCell>
                  <TableCell align="right">AÇÕES</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id} className={!product.isActive ? 'admin-row--archived' : ''}>
                    <TableCell>
                      <Box className="admin-product-cell">
                        <Box className="admin-product-image">
                          {product.imageUrl ? (
                            <img src={product.imageUrl} alt="" />
                          ) : (
                            <Inventory2OutlinedIcon />
                          )}
                        </Box>
                        <Box className="admin-product-copy">
                          <Typography className="admin-product-name">{product.name}</Typography>
                          <Typography className="admin-product-description">{product.description || 'Sem descrição'}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell><Typography className="admin-table-text">{product.category}</Typography></TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={product.saleType === 'affiliate' ? 'Afiliado' : 'WhatsApp'}
                        className={`admin-type-chip ${product.saleType === 'affiliate' ? 'admin-type-chip--affiliate' : 'admin-type-chip--dropship'}`}
                      />
                    </TableCell>
                    <TableCell><Typography className="admin-price">{currency.format(Number(product.price) || 0)}</Typography></TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={product.isActive ? 'Ativo' : 'Arquivado'}
                        className={`admin-status-chip ${product.isActive ? 'admin-status-chip--active' : 'admin-status-chip--archived'}`}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Box className="admin-row-actions">
                        <Button
                          aria-label={`Editar ${product.name}`}
                          title="Editar"
                          className="admin-icon-button"
                          onClick={() => openEditProduct(product)}
                        >
                          <EditOutlinedIcon fontSize="small" />
                        </Button>
                        <Button
                          aria-label={product.isActive ? `Arquivar ${product.name}` : `Restaurar ${product.name}`}
                          title={product.isActive ? 'Arquivar' : 'Restaurar'}
                          className="admin-icon-button"
                          onClick={() => toggleProductActive(product)}
                          disabled={updatingId === product.id}
                        >
                          {product.isActive ? <ArchiveOutlinedIcon fontSize="small" /> : <UndoOutlinedIcon fontSize="small" />}
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
                {!loading && filteredProducts.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6}>
                      <Box className="admin-empty">
                        <Inventory2OutlinedIcon />
                        <Typography>Nenhum produto encontrado. Experimente outra busca ou adicione um produto.</Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Box>
        </Paper>
      </Box>

      <Dialog open={dialogOpen} onClose={closeDialog} fullWidth maxWidth="sm">
        <Box component="form" onSubmit={handleSaveProduct}>
          <DialogTitle className="admin-dialog-title">
            {editingId ? 'Editar produto' : 'Adicionar produto'}
            <Typography component="span">Os dados serão enviados para a API.</Typography>
          </DialogTitle>
          <DialogContent className="admin-form-content">
            {formError && <Alert severity="error">{formError}</Alert>}
            <TextField
              autoFocus
              fullWidth
              label="Nome do produto"
              value={draft.name}
              onChange={(event) => updateDraft('name', event.target.value)}
              required
            />
            <Box className="admin-form-grid">
              <FormControl fullWidth required>
                <InputLabel id="product-category-label">Categoria</InputLabel>
                <Select
                  labelId="product-category-label"
                  label="Categoria"
                  value={draft.category}
                  onChange={(event) => updateDraft('category', event.target.value)}
                >
                  {mockProductCategories.map((category) => (
                    <MenuItem value={category} key={category}>{category}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                fullWidth
                type="number"
                label="Preço"
                value={draft.price}
                onChange={(event) => updateDraft('price', event.target.value)}
                inputProps={{ min: 0, step: 0.01 }}
                required
              />
            </Box>
            <FormControl fullWidth>
              <InputLabel id="product-sale-type-label">Tipo de venda</InputLabel>
              <Select
                labelId="product-sale-type-label"
                label="Tipo de venda"
                value={draft.saleType}
                onChange={(event) => updateDraft('saleType', event.target.value)}
              >
                <MenuItem value="affiliate">Afiliado — link externo</MenuItem>
                <MenuItem value="dropshipping">Dropshipping — pedido no WhatsApp</MenuItem>
              </Select>
            </FormControl>
            {draft.saleType === 'affiliate' && (
              <TextField
                fullWidth
                label="Link de afiliado"
                placeholder="https://..."
                value={draft.affiliateLink}
                onChange={(event) => updateDraft('affiliateLink', event.target.value)}
                required
              />
            )}
            <TextField
              fullWidth
              label="URL da imagem"
              placeholder="https://..."
              value={draft.imageUrl}
              onChange={(event) => updateDraft('imageUrl', event.target.value)}
            />
            <TextField
              fullWidth
              label="Descrição"
              value={draft.description}
              onChange={(event) => updateDraft('description', event.target.value)}
              multiline
              minRows={3}
            />
            <Box className="admin-active-field">
              <Box>
                <Typography>Produto ativo</Typography>
                <Typography>Produtos inativos não aparecem na vitrine.</Typography>
              </Box>
              <Switch
                checked={Boolean(draft.isActive)}
                onChange={(event) => updateDraft('isActive', event.target.checked)}
                inputProps={{ 'aria-label': 'Produto ativo' }}
              />
            </Box>
          </DialogContent>
          <DialogActions className="admin-dialog-actions">
            <Button onClick={closeDialog} className="admin-cancel-button" disabled={saving}>Cancelar</Button>
            <Button type="submit" variant="contained" className="admin-add-button" disabled={saving}>
              {saving ? 'Salvando...' : editingId ? 'Salvar alterações' : 'Adicionar produto'}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      <Snackbar open={Boolean(notice)} autoHideDuration={3500} onClose={() => setNotice('')}>
        <Alert severity="success" onClose={() => setNotice('')}>{notice}</Alert>
      </Snackbar>
    </Box>
  );
}
