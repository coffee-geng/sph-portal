import { reqAddressInfoList, reqTradeInfo } from "@/api"

const state = {
    addressList:[],
    tradeInfo:{}
}

const actions = {
    async getAddressInfoList({commit}){
        let result = await reqAddressInfoList()
        if (result.code == 200){
            commit('GET_ADDRESS_INFO_LIST', result.data)
        }
    },
    async getTradeInfo({commit}){
        let result = await reqTradeInfo()
        if (result.code == 200){
            commit('GET_TRADE_INFO', result.data)
        }
    }
}



const mutations = {
    GET_ADDRESS_INFO_LIST(state, addressList){
        state.addressList = addressList
    },
    GET_TRADE_INFO(state, tradeInfo){
        state.tradeInfo = tradeInfo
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