module.exports = {
   lintOnSave: false, // 禁用 ESLint 检查
   configureWebpack: {
    devtool: 'source-map',
    devServer:{
      proxy:{
        '/api':{
          target: 'http://gmall-h5-api.atguigu.cn',
          // 因为服务器地址都是以api/开头的，所以不需要pathRewrite
          // 如果服务器地址没有以api/开头，但是请求代理都是/api作为前缀匹配服务器地址的，就必须使用pathRewrite，使最终访问的服务器路径不带api/
          // pathRewrite: {'^/api': ''}
        }
      }
      
    }
  }
};