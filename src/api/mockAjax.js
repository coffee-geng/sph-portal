import axios from 'axios'
import nProgress from 'nprogress'
import "nprogress/nprogress.css"
import store from '@/store'

const requests = axios.create({
    baseURL: '/mock', //基础路径，发请求的时候路径当中会在端口后默认带有mock作为前缀
    timeout: 5000
})

requests.interceptors.request.use(config =>{
    //config: 配置对象，包括header属性
    if (store.state.detail.guestId){
        //userTempId是API中定义的保存在请求头的一个字段，表示临时用户身份ID
        config.headers.userTempId = store.state.detail.guestId
    }
    //token是API中定义的保存在请求头的一个字段，表示登录用户身份ID
    if (store.state.user.token){
        config.headers.token = store.state.user.token
    }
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