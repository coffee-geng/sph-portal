import Vue from 'vue'
import App from './App.vue'
import TypeNav from '@/components/TypeNav'

Vue.config.productionTip = false

import router from '@/router'
import store from '@/store'

if (process.env.NODE_ENV === "development") {
  require("@/mock");
}
import Carousel from '@/components/Carousel'
import 'swiper/css/swiper.css' //因为多个组件都要用到轮播图，所以在入口处引入轮播图样式
import Pagination from '@/components/Pagination'

//通过模块化统一暴露的方式引入api下所有的接口，并且将其添加到Vue原型对象上，供所有的VC,VM使用（避免在每个组件内部再import 具体的api函数）
import * as API from '@/api'

import { Button, MessageBox } from 'element-ui'
import loading from "@/assets/loading.gif";
import VueLazyload from 'vue-lazyload'

Vue.component(TypeNav.name, TypeNav)
Vue.component(Carousel.name, Carousel)
Vue.component(Pagination.name, Pagination)
Vue.component(Button.name, Button)

Vue.use(VueLazyload, {
  Loading:loading
})
import '@/plugins/validate.js' //引入表达验证插件，这个插件是在validate.js中导入并使用的，所以在这里只要引入并执行validate.js的代码就行

Vue.prototype.$msgbox = MessageBox
Vue.prototype.$alert = MessageBox.alert

import {reqGetCategoryList} from './api'

reqGetCategoryList()

new Vue({
  render: h => h(App),
  // 配置全局事件总线
  beforeCreate() {
    Vue.prototype.$bus = this,
    Vue.prototype.$API = API
  },
  router, //kv一致省略v（router必须小写）
  store
}).$mount('#app')
