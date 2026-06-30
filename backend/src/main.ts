import { createApp } from './config/createApp';

const PORT = parseInt(process.env.PORT || '3003');
const app = createApp();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
