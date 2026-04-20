const express = require('express');
const { v4: uuidv4 } = require('uuid');
const app = express();
const port = process.env.PORT || 4000;
app.use(express.static('public'));
app.get('/notify', (req, res)=>{
  res.json({ msg: 'Deployment started' });
});
app.get('/debug/success', (req, res) => {
  const traceId = uuidv4();
  res.json({ result: { ok: true, trace_id: traceId, data: 'successful operation' } });
});
app.get('/debug/error', (req, res) => {
  const code = req.query.code || 'INTERNAL_ERROR';
  const message = req.query.message || 'Test error from debug endpoint';
  const status = parseInt(req.query.status) || 400;
  const traceId = uuidv4();
  res.status(status).json({ error: { code, message, trace_id: traceId } });
});
app.listen(port, ()=>{ console.log('Notifications UI on', port); });
