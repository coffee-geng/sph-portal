// 路由懒加载：当打包构建应用时，js包会变得非常大，影响页面加载。
// 如果我们把不同路由对应的组件分割为不同的代码块，然后当路由被访问时才加载对应的组件，这样就更高效。
const Home = () => import('@/pages/Home')
const Search = () => import('@/pages/Search')
const Detail = () => import('@/pages/Detail')
const AddCartSuccess = () => import('@/pages/AddCartSuccess')
const ShopCart = () => import('@/pages/ShopCart')
const Trade = () => import('@/pages/Trade')
const Pay = () => import('@/pages/Pay')
const PaySuccess = () => import('@/pages/PaySuccess')
const Center = () => import('@/pages/Center')
const MyOrder = () => import('@/pages/Center/myOrder')
const GroupOrder = () => import('@/pages/Center/groupOrder')

import Login from "@/pages/Login";
import Register from "@/pages/Register";

export default [
  {
    path: "/home",
    component: Home,
    meta: {
      showFooter: true,
    },
  },
  {
    name: "search",
    path: "/search/:keyword?",
    component: Search,
    meta: {
      showFooter: true,
    },
  },
  {
    name: "detail",
    path: "/detail/:skuId",
    component: Detail,
    meta: {
      showFooter: true,
    },
  },
  {
    name: "addcartsuccess",
    path: "/addcartsuccess",
    component: AddCartSuccess,
    meta: {
      showFooter: true,
    },
  },
  {
    name: "shopcart",
    path: "/shopcart",
    component: ShopCart,
    meta: {
      showFooter: true,
    },
  },
  {
    name: "trade",
    path: "/trade",
    component: Trade,
    meta: {
      showFooter: true,
    },
    // 路由独享守卫
    beforeEnter: (to, from, next) => {
        if (from.path == '/shopcart' || from.path == '/addcartsuccess'){
            next()
        }
        else{
            // 只有从购物车页面可以导航去交易页面，否则将回退到from指定页面。
            // 即使用户在地址栏手动跳转过来，也会在不符合条件时，回退到from页面，并且自动将地址改为from页面地址
            next(false) 
        }
    }
  },
  {
    name: "pay",
    path: "/pay",
    component: Pay,
    meta: {
      showFooter: true,
    },
    beforeEnter: (to, from, next) => {
        if (from.path == '/trade'){
            next()
        }
        else{
            // 只有从购物车页面可以导航去交易页面，否则将回退到from指定页面。
            // 即使用户在地址栏手动跳转过来，也会在不符合条件时，回退到from页面，并且自动将地址改为from页面地址
            next(false) 
        }
    }
  },
  {
    name: "paySuccess",
    path: "/paySuccess",
    component: PaySuccess,
    meta: {
      showFooter: true,
    },
  },
  {
    name: "center",
    path: "/center",
    component: Center,
    meta: {
      showFooter: true,
    },
    children:[
        {
            path:'myOrder',
            component:MyOrder
        },
        {
            path:'groupOrder',
            component:GroupOrder
        },
        {
            path: '/center',
            redirect:'/center/myOrder'
        }
    ]
  },
  {
    path: "/login",
    component: Login,
    meta: {
      showFooter: false,
    },
  },
  {
    path: "/register",
    component: Register,
    meta: {
      showFooter: false,
    },
  },
  {
    path: "*",
    redirect: "/home",
  },
];
