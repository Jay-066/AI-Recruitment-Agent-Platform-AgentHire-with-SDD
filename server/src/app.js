const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const path = require('path');

const { authRoutes } = require('./routes/auth');
const { jobRoutes } = require('./routes/jobs');
const { candidateRoutes } = require('./routes/candidates');
const { workflowRoutes } = require('./routes/workflow');
const { errorHandler, notFoundHandler } = require('./middleware/errors');

const app = express();

// Hosts like Render sit behind one proxy hop; trust it so req.ip (and the rate limiter) see the
// real client address instead of counting every visitor as the proxy.
app.set('trust proxy', 1);

app.use(
  cors({
    origin: true,
    credentials: true
  })
);
app.use(helmet());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 250,
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.get('/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      service: 'ai-recruitment-platform-server',
      timestamp: new Date().toISOString()
    }
  });
});

app.use('/auth', authRoutes);
app.use('/jobs', jobRoutes);
app.use('/candidates', candidateRoutes);
app.use('/workflow', workflowRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = { app };
