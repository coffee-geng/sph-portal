import requests from "./ajax";
import mockRequests from "./mockAjax"

//三级联动接口 /api/product/getBaseCategoryList

export const reqGetCategoryList = () =>{
    return mockRequests({
        url: "/product/getBaseCategoryList",
        method: "get",
    });
}

export const reqGetBannerList = () =>{
    return mockRequests.get('/banner')
}

export const reqGetFloorList = () =>{
    return mockRequests.get('/floor')
}

// 注意：请求参数如果是请求体data，至少是一个空对象
export const reqGetSearchInfo = (params) =>{
    return mockRequests({
        url: '/list',
        method:'post',
        data:params
    })
}

// 获取商品详情接口
export const reqGoodsInfo = (skuId) => {
  return mockRequests({
    url: `/item/${skuId}`,
    method: "get",
  });
};

// 将产品详情信息添加到购物车中(获取更新某一个产品的个数)
// 如果产品已存在，则修改产品的个数，这时，skuNum表示变化量，而不是最终值
export const reqAddOrUpdateShopCart = (skuId, skuNum) => {
  console.log("添加购物车请求的参数:", skuId, skuNum);
  return mockRequests({
    url: `/cart/addToCart/${skuId}/${skuNum}`,
    method: "post",
  });
};

// /cart/cartList  get
// 获取购物车列表数据接口
export const reqCartList = () => {
  return mockRequests({
    url: "/cart/cartList",
    method: "get",
  });
};

// 获取购物车列表数据接口
export const reqDeleteCart = (skuId) => {
  console.log("调用删除商品列表接口");
  return mockRequests({
    url: `/cart/deleteCart/${skuId}`,
    method: "delete",
  });
};

// 修改商品选中状态
export const reqUpdateCheckedBySkuId = (skuId, isChecked) => {
  console.log("调用修改商品选中状态接口:", skuId, isChecked);
  return mockRequests({
    url: `/cart/checkCart/${skuId}/${isChecked}`,
    method: "get",
  });
};

export const reqGetCode = (phone) => {
  console.log("调用获取手机验证码接口:", phone);
  return mockRequests({
    url: `/user/passport/sendCode/${phone}`,
    method: "get",
  });
};

export const reqUserRegister = (param) => {
  console.log("用户注册接口:", param);
  return mockRequests({
    url: "/user/passport/register",
    method: "post",
    data: param,
  });
};

// 登录
export const reqUserLogin = (data) => {
  console.log("用户登录接口:", data);
  return mockRequests({
    url: "/user/passport/login",
    method: "post",
    data: data,
  });
};

// 带token获取用户的信息
export const reqUserInfo = () => {
  console.log("获取用户信息接口:");
  return mockRequests({
    url: "/user/passport/auth/getUserInfo",
    method: "get",
  });
};

// 退出登录
export const reqLogout = () => {
  console.log("退出登录接口:");
  return mockRequests({
    url: "/user/passport/logout",
    method: "get",
  });
};

// 获取用户地址信息
export const reqAddressInfoList = () => {
  console.log("获取用户地址信息接口:");
  return mockRequests({
    url: "/user/userAddress/auth/findUserAddressList",
    method: "get",
  });
};

// 获取交易页信息
export const reqTradeInfo = () => {
  console.log("获取交易页信息接口:");
  return mockRequests({
    url: "/order/auth/trade",
    method: "get",
  });
};

// 提交订单
export const reqSubmitOrder = (tradeNo, orderInfo) => {
  console.log("提交订单接口:", tradeNo, orderInfo);
  return mockRequests({
    url: `/order/auth/submitOrder?tradeNo=${tradeNo}`,
    method: "post",
    data: orderInfo,
  });
};

// 支付信息接口
export const reqPayInfo = (orderId) => {
  console.log("获取支付信息接口:", orderId);
  return mockRequests({
    url: `/payment/weixin/createNative/${orderId}`,
    method: "get",
  });
};

// 获取支付订单状态
export const reqPayStatus = (orderId) => {
  console.log("获取支付订单状态接口:", orderId);
  return mockRequests({
    url: `/payment/weixin/queryPayStatus/${orderId}`,
    method: "get",
  });
};

// 我的订单： /order/auth/{page}/{limit} get
export const reqMyOrderList = (page, limit) => {
  console.log("我的订单接口:", page, limit);
  return mockRequests({
    url: `/order/auth/${page}/${limit}`,
    method: "get",
  });
};