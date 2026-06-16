import { reqGetSearchInfo } from "@/api"

const state = {
    searchList: {}
}

const actions = {
    async getSearchList({commit}, payload={}){
        let result = await reqGetSearchInfo(payload)
        if (result.code == 200){
            result.data.pageNo = payload.pageNo
            commit('GET_SEARCH_LIST', result.data)
        }
    }
}

const mutations = {
    GET_SEARCH_LIST(state, searchList){
        state.searchList = searchList
    }
}

// 计算属性，在项目中为了简化仓库中的数据而生
const getters = {
    // 当前形参state是当前子仓库的state
    goodsList(state){
        //state是空对象（请求错误）
        return state.searchList.goodsList || [];
    },

    trademarkList(state){
        return state.searchList.trademarkList || [];
    },

    attrsList(state){
        return state.searchList.attrsList || [];
    }
}

export default {
    state,
    actions,
    mutations,
    getters
}