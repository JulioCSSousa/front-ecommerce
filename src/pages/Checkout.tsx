import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Home/Header';
import { getUserAuth } from '../storage/AuthenticatorStorage';
import { AppContext } from '../context/appContext';
import {
  createPixCharge,
  generatePixQrCode,
  getEfiToken,
  getPixLocationId,
} from '../api/pix';

import {
  Box,
  Button,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
  Paper
} from '@mui/material';

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, setCartItems } = useContext(AppContext);
  const [step, setStep] = useState(0);
  const [auth, setAuth] = useState({ name: '', email: '' });
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [cpf, setCpf] = useState('');
  const [pixData, setPixData] = useState(null);
  const [pixLoading, setPixLoading] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  useEffect(() => {
    const data = getUserAuth();
    if (data) {
      setAuth(data);
    }
  }, []);

  const handleNext = () => {
    if (!auth.name) {
      navigate('/login');
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (step === 0) {
      navigate(-1);
    } else {
      setStep((prev) => prev - 1);
    }
  };

  const handleFinish = () => {
    if (paymentMethod === 'pix' && !pixData) {
      setPaymentError('Gere o QR Code Pix antes de concluir.');
      return;
    }

    setCartItems([]);
    alert('Compra finalizada!');
    navigate('/');
  };

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity || 1),
    0
  );

  const handleGeneratePix = async () => {
    const normalizedCpf = cpf.replace(/\D/g, '');

    if (normalizedCpf.length !== 11) {
      setPaymentError('Informe um CPF válido com 11 dígitos.');
      return;
    }

    try {
      setPixLoading(true);
      setPaymentError('');

      const token = await getEfiToken();
      const charge = await createPixCharge({
        chave: 'juliosousa.dev@gmail.com',
        solicitacaoPagador: `Pedido LarDoceAr - ${cartItems.length} item(ns)`,
        devedor: {
          cpf: normalizedCpf,
          nome: auth.name,
        },
        calendario: {
          expiracao: 3600,
        },
        valor: {
          original: total.toFixed(2),
        },
      });
      const locationId = getPixLocationId(charge);
      const qrCode = await generatePixQrCode(token, locationId);

      setPixData({
        locationId,
        payload:
          qrCode?.qrcode ||
          qrCode?.qrCode ||
          qrCode?.pixCopiaECola ||
          qrCode?.pixCopiaEcola ||
          qrCode?.data?.qrcode ||
          qrCode?.data?.qrCode ||
          qrCode?.data?.pixCopiaECola ||
          qrCode?.data?.pixCopiaEcola,
        image:
          qrCode?.imagemQrcode ||
          qrCode?.imagemQRCODE ||
          qrCode?.image ||
          qrCode?.data?.imagemQrcode ||
          qrCode?.data?.imagemQRCODE ||
          qrCode?.data?.image,
      });
    } catch (error) {
      setPaymentError(error instanceof Error ? error.message : 'Não foi possível gerar o Pix.');
    } finally {
      setPixLoading(false);
    }
  };

  const handleCopyPix = async () => {
    if (!pixData?.payload) return;

    await navigator.clipboard.writeText(pixData.payload);
  };

  return (
    <>
      <Header />
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Stepper activeStep={step} alternativeLabel>
            {['Identificação', 'Entrega', 'Pagamento'].map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <Box mt={4}>
            {step === 0 && (
              <>
                {auth.name ? (
                  <>
                    <TextField
                      label="Nome"
                      value={auth.name}
                      fullWidth
                      disabled
                      margin="normal"
                    />
                    <TextField
                      label="E-mail"
                      value={auth.email}
                      fullWidth
                      disabled
                      margin="normal"
                    />
                  </>
                ) : (
                  <Typography textAlign="center" color="text.secondary" mt={2}>
                    Você não está logado. Clique no botão abaixo para fazer login.
                  </Typography>
                )}
              </>
            )}

            {step === 1 && (
              <FormControl fullWidth margin="normal">
                <InputLabel id="delivery-label">Modo de entrega</InputLabel>
                <Select labelId="delivery-label" defaultValue="normal">
                  <MenuItem value="express">Entrega Express</MenuItem>
                  <MenuItem value="normal">Entrega Normal</MenuItem>
                </Select>
              </FormControl>
            )}

            {step === 2 && (
              <>
                <FormControl fullWidth margin="normal">
                  <InputLabel id="payment-label">Método de pagamento</InputLabel>
                  <Select
                    labelId="payment-label"
                    value={paymentMethod}
                    onChange={(event) => {
                      setPaymentMethod(event.target.value);
                      setPaymentError('');
                    }}
                  >
                    <MenuItem value="credit">Cartão de crédito</MenuItem>
                    <MenuItem value="debit">Cartão de débito</MenuItem>
                    <MenuItem value="pix">Pix</MenuItem>
                  </Select>
                </FormControl>
                <Typography sx={{ mt: 2 }} fontWeight="bold">
                  Total: {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </Typography>
                {paymentMethod === 'pix' && (
                  <Box sx={{ mt: 2 }}>
                    <TextField
                      label="CPF do pagador"
                      value={cpf}
                      onChange={(event) =>
                        setCpf(event.target.value.replace(/\D/g, '').slice(0, 11))
                      }
                      inputProps={{ inputMode: 'numeric', maxLength: 11 }}
                      fullWidth
                      margin="normal"
                    />
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={handleGeneratePix}
                      disabled={pixLoading}
                    >
                      {pixLoading ? 'Gerando QR Code...' : 'Gerar pagamento Pix'}
                    </Button>
                    {paymentError && (
                      <Typography color="error" sx={{ mt: 2 }}>
                        {paymentError}
                      </Typography>
                    )}
                    {pixData && (
                      <Box sx={{ mt: 3, textAlign: 'center' }}>
                        {pixData.image && (
                          <Box
                            component="img"
                            src={pixData.image.startsWith('data:image') ? pixData.image : `data:image/png;base64,${pixData.image}`}
                            alt="QR Code Pix"
                            sx={{ width: 220, maxWidth: '100%', mb: 2 }}
                          />
                        )}
                        {pixData.payload && (
                          <>
                            <Typography variant="body2" sx={{ wordBreak: 'break-all', mb: 1 }}>
                              {pixData.payload}
                            </Typography>
                            <Button variant="text" onClick={handleCopyPix}>
                              Copiar código Pix
                            </Button>
                          </>
                        )}
                      </Box>
                    )}
                  </Box>
                )}
              </>
            )}
          </Box>

          <Box mt={4} display="flex" justifyContent="space-between">
            <Button variant="outlined" onClick={handleBack}>
              Voltar
            </Button>

            <Button
              variant="contained"
              onClick={step === 2 ? handleFinish : handleNext}
            >
              {step === 0 && !auth.name
                ? 'Fazer login'
                : step === 2
                ? 'Concluir'
                : 'Avançar'}
            </Button>
          </Box>
        </Paper>
      </Container>
    </>
  );
}
