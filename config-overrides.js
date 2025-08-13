const webpack = require('webpack');

module.exports = function override(config, env) {
    config.resolve.fallback = {
        crypto: require.resolve('crypto-browserify'),
        stream: require.resolve('stream-browserify'),
        path: require.resolve('path-browserify'),
        os: require.resolve('os-browserify/browser'),
        url: require.resolve('url/'),
        http: require.resolve('stream-http'),
        https: require.resolve('https-browserify'),
        zlib: require.resolve('browserify-zlib'),
        assert: require.resolve('assert/'),
        util: require.resolve('util/'),
        // Add other fallbacks as needed based on errors
        fs: false, // fs is typically not polyfillable in the browser
        tls: false, // tls is typically not polyfillable in the browser
        net: false, // net is typically not polyfillable in the browser
        http2: false, // http2 is typically not polyfillable in the browser
        dns: false, // dns is typically not polyfillable in the browser
    };

    config.plugins = (
        config.plugins || []
    ).concat([
        new webpack.ProvidePlugin({
            process: 'process/browser',
            Buffer: ['buffer', 'Buffer'],
        }),
    ]);

    return config;
};