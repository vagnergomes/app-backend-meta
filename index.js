require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

const port = process.env.PORT_OUT;

const loginLdapRouter = require('./routes/LoginLdapRouter');
const comissaoRouter = require('./routes/ComissaoRouter');
const clientesRouter = require('./routes/ClientesRouter');
const clienteCulturasRouter = require('./routes/ClienteCulturasRouter');
const culturasRouter = require('./routes/CulturasRouter');
const consultorRouter = require('./routes/ConsultorRouter');
const usuarioRouter = require('./routes/UsuarioRouter');
const unidadeRouter = require('./routes/UnidadeRouter');
const metasVendasRouter = require('./routes/MetasVendasRouter');

app.use(cors());
app.use(express.json());
app.use('/api', loginLdapRouter)
app.use('/api', comissaoRouter);
app.use('/api', clientesRouter);
app.use('/api', clienteCulturasRouter);
app.use('/api', culturasRouter);
app.use('/api', consultorRouter);
app.use('/api', usuarioRouter);
app.use('/api', unidadeRouter);
app.use('/api', metasVendasRouter);


app.listen(port, () => {
    console.log("Rodando na porta " + port + '...')
})
