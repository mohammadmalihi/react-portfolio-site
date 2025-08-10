// const { createProxyMiddleware } = require('http-proxy-middleware');

// module.exports = function(app) {
//   app.use(
//     '/api', 
//     createProxyMiddleware({
//       target: 'https://samizco.ir', 
//       changeOrigin: true,
//       secure: false,
//       pathRewrite: {
//         '^/api': '/api', // مسیر تغییر یافته
//       },
//       onProxyReq: function (proxyReq, req, res) {
//         proxyReq.setHeader('X-CSRF-TOKEN', 'ZiR5PfzA5sV5iGJW2keSv41258Fakr6HnlnZe6Zz');
//       }
//     })
//   );
// };
