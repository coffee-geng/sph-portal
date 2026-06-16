import { reqCartList, reqDeleteCart, reqUpdateCheckedBySkuId } from "@/api"

const state = {
    shopcartList:[]
}

const actions = {
    async getShopCartList({commit}){
        let result = await reqCartList()
        if (result.code == 200){
            commit('SHOPCART_LIST', result.data)
        }
    },

    async deleteCartListBySkuId({commit}, skuId){
        let result = await reqDeleteCart(skuId)
        if (result.code == 200){
            return 'ok'
        }
        else{
            return Promise.reject(new Error('无法删除指定的购物车商品'))
        }
    },

    async deleteAllCheckedCartList(context){
        const {dispatch, getters} = context;
        let promiseAll = []
        getters.cartList.forEach(item =>{
            if (item.isChecked == 1){
                let promise = dispatch('deleteCartListBySkuId', item.skuId)
                promiseAll.push(promise)
            }
        })
        return Promise.all(promiseAll)
    },

    async updateCheckedBySkuId({commit}, {skuId, isChecked}){
        let result = await reqUpdateCheckedBySkuId(skuId, isChecked)
        if (result.code == 200){
            return 'ok'
        }
        else{
            return Promise.reject(new Error('无法更新的购物车商品选中状态'))
        }
    },

    async updateAllCartChecked(context, isChecked){
        const {dispatch, state} = context;
        let promiseAll = []
        state.cartList[0].cartInfoList.forEach(item =>{
            if (item.isChecked != isChecked){
                let promise = dispatch('updateCheckedBySkuId', {skuId:item.skuId, isChecked})
                promiseAll.push(promise)
            }
        })
        return Promise.all(promiseAll)
    }
}

const mutations = {
    SHOPCART_LIST(state, cartList){
        state.shopcartList = cartList
    }
}

const getters = {
    // 从API:shopCartInfo中得到的数据是一个数组，但这个数组始终只有一个元素，购物车的真实数据是在cartInfoList属性中
    // 所以需要用计算属性返回购物车的真实数据
    cartList(state){
        return (state.shopcartList[0] || {}).cartInfoList || []
    }
}

export default {
    state,
    actions,
    mutations,
    getters
}