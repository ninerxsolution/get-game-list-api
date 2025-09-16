const dotenvx = require('@dotenvx/dotenvx');
const path = require('path');

function resolvePath(...args) {
    return path.resolve(...args);
}

dotenvx.config({
    path: resolvePath(__dirname, '.env')
});

// Check NODE_ENV to choose the appropriate .env file
let envFile = '.env';

if (process.env.NODE_ENV === 'production') {
    envFile = '.env.prod';
} else if (process.env.NODE_ENV === 'uat') {
    envFile = '.env.uat';
} else if (process.env.NODE_ENV === 'development') {
    envFile = '.env.development';
} else if (process.env.NODE_ENV === 'local') {
    envFile = '.env.local';
}

dotenvx.config({ path: resolvePath(__dirname, envFile) });
