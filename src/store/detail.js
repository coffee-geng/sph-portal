import { reqAddOrUpdateShopCart, reqGoodsInfo } from "@/api"
import { getGuestID } from "@/utils/uuid_token"

const state = {
    goodsInfo:{},
    skuInfo:{},
    uuid_token: getGuestID()
}

const actions = {
    async getGoodsInfo({commit}, skuId){
        let result = await reqGoodsInfo(skuId)
        if (result.code == 200){
            commit('GET_GOODS_INFO', result.data)
        }
    },

    async addOrUpdateShopCart({commit}, { skuId, skuNum}){
        let result = await reqAddOrUpdateShopCart(skuId, skuNum)
        // 请求加入购物车后，后端返回是否成功，前端不需要保存这个结果
        if (result.code == 200){
            return "ok"
        }
        else{
            return Promise.reject(new Error("加入购物车操作失败！"))
        }
    }
}

const mutations = {
    GET_GOODS_INFO(state, goodsInfo){
        state.goodsInfo = goodsInfo
    }
}

const getters = {
    categoryView(state){ //当前子仓库的State
        return state.goodsInfo.categoryView || {}
    },
    skuInfo(state){
        return state.goodsInfo.skuInfo || {}
    },
    spuSaleAttrList(state){
        return state.goodsInfo.spuSaleAttrList || []
    }
}

export default {
    state,
    actions,
    mutations,
    getters
}