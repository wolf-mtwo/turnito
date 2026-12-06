const enviroment = (process.env.NODE_ENV || 'production') as 'development' | 'production';
const ip = 'localhost';
const domain = 'unboliviano';

const BASE_PATH = {
  development: {
    ACCOUNTS: `http://${ip}:10101`,
    // ACCOUNTS: `https://accounts.${domain}.com`,
    BILLINGS: `http://${ip}:10101`,
    // BILLINGS: `https://accounts.${domain}.com`,
    FILES: `http://${ip}:10201`,
    // FILES: `https://files.${domain}.com`,

    APP: `http://${ip}:10012`,
  },
  production: {
    ACCOUNTS: `https://accounts.${domain}.com`,
    BILLINGS: `https://accounts.${domain}.com`,
    FILES: `https://files.${domain}.com`,

    APP: `https://sales.${domain}.com`,
  },
}[enviroment];

export { BASE_PATH };
