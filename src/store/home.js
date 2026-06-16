import { reqGetCategoryList, reqGetBannerList, reqGetFloorList } from "@/api"

const state = {
    categoryList:[],
    bannerList:[],
    floorList:[]
}

const actions = {
    async categoryList({commit}){
        let result = await reqGetCategoryList()
        if (result.code == 200){
            commit('CATEGORY_LIST', result.data)
        }
    },

    async getBannerList({commit}){
        let result = await reqGetBannerList()
        if (result.code == 200){
            commit('BANNER_LIST', result.data)
        }
    },

    async getFloorList({commit}){
        let result = await reqGetFloorList()
        if (result.code == 200){
            commit('FLOOR_LIST', result.data)
        }
    }
}

const mutations = {
    CATEGORY_LIST(state, categoryList){
        state.categoryList = categoryList
    },

    BANNER_LIST(state, bannerList){
        state.bannerList = bannerList
    },

    FLOOR_LIST(state, floorList){
        state.floorList = floorList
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