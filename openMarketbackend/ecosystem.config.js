module.exports = {
  apps: [
    {
      name: "openMarketBackend",
      script: "./bin/www",
      instances: "max",
      exec_mode: "cluster",
      watch: false,
      env: {
        NODE_ENV: "development"
      },
      env_production: {
        NODE_ENV: "production"
      }
    }
  ]
};