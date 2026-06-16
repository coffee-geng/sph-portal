import axios from 'axios'
import nProgress from 'nprogress'
import "nprogress/nprogress.css"

const requests = axios.create({
    baseURL: '/api', //基础路径，发请求的时候路径当中会在端口后默认带有api作为前缀
    timeout: 5000
})

requests.interceptors.request.use(config =>{
    //config: 配置对象，包括header属性
    nProgress.start();
    return config
})

requests.interceptors.response.use(response =>{
    nProgress.done();
    return response.data
}, err =>{
    return Promise.reject(new Error('响应失败:', err))
})

export default requests