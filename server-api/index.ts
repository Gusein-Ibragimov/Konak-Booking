import { app } from './app'
app.listen(Number(process.env.CATALOG_PORT || 3001), () => console.log('Katalog hazır'))
