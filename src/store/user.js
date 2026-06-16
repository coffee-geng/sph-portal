import { reqGetCode, reqUserRegister, reqUserLogin, reqUserInfo, reqLogout } from "@/api"
import { setToken, getToken, removeToken } from "@/utils/token"

const state = {
    code:'',
    token: getToken(),
    userInfo:{}
}

const actions = {
    // 为了前端测试方便，调用此接口直接返回验证码
    async getCode({commit}, phone){
        let result = await reqGetCode(phone)
        if (result.code == 200){
            commit('GET_CODE',result.data)
            return 'ok'
        }
        else{
            return Promise.reject(new Error('请求验证码失败！'))
        }
    },

    async userRegister({commit}, user){
        let result = await reqUserRegister(user)
        if (result.code == 200){
            return 'ok'
        }
        else{
            return Promise.reject(new Error('用户注册失败！'))
        }
    },

    async userLogin({commit}, data){
        let result = await reqUserLogin(data)
        if (result.code == 200){
            commit('USER_LOGIN', result.data.token)
            return 'ok'
        }
        else{
            return Promise.reject(new Error('用户注册失败！'))
        }
    },

    async getUserInfo({commit}){
        let result = await reqUserInfo()
        if (result.code == 200){
            commit('GET_USER_INFO', result.data)
            setToken('TOKEN', result.data.token)
            return 'ok'
        }
        else{
            return Promise.reject(new Error('获取用户信息失败！'))
        }
    },

    async userLogout(){
        let result = await reqUserInfo()
        if (result.code == 200){
            setToken('TOKEN', result.data.token)
            removeToken()
            return 'ok'
        }
        else{
            return Promise.reject(new Error('退出登录失败！'))
        }
    }
}

const mutations = {
    GET_CODE(state, code){
        state.code = code
    },
    USER_LOGIN(state, token){
        state.token = token
    },
    GET_USER_INFO(state, userInfo){
        state.userInfo = userInfo   
    },
    LOGOUT(state){
        state.token = ''
        state.userInfo = {}
    }
}

const getters = {
    
}

export default {
    state,
    actions,
    mutations,
    getters
}