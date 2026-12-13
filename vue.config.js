const { renderResume } = require('./Scripts/build-resume.cjs');

module.exports = {
    devServer: {
      setupMiddlewares(middlewares) {
        middlewares.unshift({
          name: 'generated-resume',
          path: '/resume.html',
          middleware(req, res, next) {
            if (req.method !== 'GET' && req.method !== 'HEAD') return next();
            if (req.path !== '/') return next();
            res.set('Cache-Control', 'no-store');
            res.type('html').send(renderResume());
          },
        });
        return middlewares;
      },
    },
    publicPath: './',
  }