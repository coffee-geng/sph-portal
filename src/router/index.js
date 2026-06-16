import Vue from 'vue';
import VueRouter from 'vue-router';
import routes from './routes'
import store from '@/store'

Vue.use(VueRouter);

// 先把VueRouter.prototype.push 保存一分
let originPush = VueRouter.prototype.push;
let originReplace = VueRouter.prototype.replace;
// 重写push|replace
// 告诉原来的push方法
VueRouter.prototype.push = function (location, resolve, reject) {
  if (resolve && reject) {
    // call || apply区别：相同点，都可以调用函数的上下文一次
    // 不同点:call与apply传递参数: call传递参数用逗号隔开，apply方法执行，传递数组
    originPush.call(this, location, resolve, reject);
  } else {
    originPush.call(
      this,
      location,
      () => {},
      () => {},
    );
  }
};

VueRouter.prototype.replace = function (location, resolve, reject) {
  if (resolve && reject) {
    originReplace.call(this, location, resolve, reject);
  } else {
    originReplace.call(
      this,
      location,
      () => {},
      () => {},
    );
  }
};

const router = new VueRouter({
    routes,
    scrollBehavior(to, from, savedPosition){
        return { y: 0 } //控制路由页面切换后滚动条在最顶部
    }
})

router.beforeEach(async (to, from, next) =>{
  let token = store.state.user.token
  let userName = store.state.user.userInfo.name
  if (token){
    if (to.path == '/login' || to.path == '/register'){
      next('/home') // 如果用户已经登录了，当导航去登录页时，会退到首页
    }
    else{
      //如果用户已经登录了，并且导航去其他页
      //如果仓库中有用户信息，直接放行
      if (userName){
        next()
      }
      else{ //否则，需等到获取用户信息后再放行
        try
        {
          await store.dispatch('getUserInfo')
          next()
        }
        catch(err){ //如果获取不到用户信息，则说明当前token过期或失效了
          store.dispatch('userLogout') //退出登录，然后返回到登录页
          next('/login')
        }
      }
    }
  }
  else{
    // 未登录状态，不能导航到交易相关，支付相关或个人中心
    let toPath = to.path
    if (toPath.indexOf('/trade') != -1 || toPath.indexOf('/pay') != -1 || toPath.indexOf('/center') != -1){
      // 导航路径中添加redirect是为了解决系统拒绝用户在未登录状态下导航去交易相关页面，并强制切换到登录页面。
      // 当用户登录后，系统需自动导航到最后用户想去的页面（此时，需要用redirect存储重定向的页面）
      // 在Login组件中，到调用登录函数，会先读取路由的重定向信息
      next('/login?redirect='+toPath)
    }
    else{
      next() //其他页面在未登录状态下也能放行
    }
  }
})

export default router