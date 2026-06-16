<template>
  <!-- 商品分类导航 -->
  <div class="type-nav">
    <div class="container">
      <div @mouseleave="leaveShow" @mouseenter="enterShow">
        <h2 class="all">全部商品分类</h2>
        <!-- 只有当组件或标签应用了v-show或v-if指令时，才可使用过渡动画 -->
        <transition name="sort">
          <div class="sort" v-show="show">
            <div class="all-sort-list2">
              <div
                class="item"
                v-for="(c1, index) in categoryList"
                :key="c1.categoryId"
              >
                <h3
                  @mouseover="changeIndex(index)"
                  :class="{ cur: currentIndex == index }"
                >
                  <a
                    @click="goSearch"
                    :data-categoryName="c1.categoryName"
                    :data-category1Id="c1.categoryId"
                    >{{ c1.categoryName }}</a
                  >
                  <!-- 因为router-link是一个Vue组件实例，商品分类初始化时会创建大量的组件实例，非常耗费内存。所以在菜单上频繁滑动会出现卡顿现象。
                因此，即使router-link可以替代<a/>标签，也不建议用其替代菜单项。建议使用编程式路由导航。 -->
                  <!-- <router-link to="/search">{{ c1.categoryName }}</router-link> -->
                </h3>
                <div
                  class="item-list clearfix"
                  :style="{ display: currentIndex == index ? 'block' : 'none' }"
                >
                  <div
                    class="subitem"
                    v-for="(c2, index) in c1.categoryChild"
                    :key="c2.categoryId"
                  >
                    <dl class="fore">
                      <dt>
                        <a
                          @click="goSearch"
                          :data-categoryName="c2.categoryName"
                          :data-category2Id="c2.categoryId"
                          >{{ c2.categoryName }}</a
                        >
                        <!-- <router-link to="/search">{{ c2.categoryName }}</router-link> -->
                      </dt>
                      <dd>
                        <em
                          v-for="(c3, index) in c2.categoryChild"
                          :key="c3.categoryId"
                        >
                          <a
                            @click="goSearch"
                            :data-categoryName="c3.categoryName"
                            :data-category3Id="c3.categoryId"
                            >{{ c3.categoryName }}</a
                          >
                          <!-- <router-link to="/search">{{ c3.categoryName }}</router-link> -->
                        </em>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </transition>
      </div>
      <nav class="nav">
        <a href="###">服装城</a>
        <a href="###">美妆馆</a>
        <a href="###">尚品汇超市</a>
        <a href="###">全球购</a>
        <a href="###">闪购</a>
        <a href="###">团购</a>
        <a href="###">有趣</a>
        <a href="###">秒杀</a>
      </nav>
    </div>
  </div>
</template>

<script>
// import _ from 'lodash'
import throttle from "lodash/throttle"; //按需引入lodash，因为是默认暴露，不需要使用{}引入
import { mapState } from "vuex";

export default {
  name: "TypeNav",
  data() {
    return {
      currentIndex: -1,
      show: true,
    };
  },
  methods: {
    // changeIndex(index) {
    //   this.currentIndex = index;
    // },
    //
    changeIndex: throttle(function (index) {
      this.currentIndex = index;
    }, 100),
    goSearch(event) {
      // 不建议在每个<a/>标签上添加事件，因为整个菜单有上千个a标签，
      // 建议使用事件委派，在父节点添加一个事件即可接收所以的鼠标点击
      // 怎么确定点击的是<a/>标签？给<a/>标签添加自定义属性data-categoryName来确定是否点击的是商品分类标签
      let element = event.target;
      let { categoryname, category1id, category2id, category3id } =
        element.dataset; // 解构读取鼠标事件源的自定义属性data-categoryName（注：自定义属性在浏览器中都是小写）
      if (categoryname) {
        let location = { name: "search" };
        let query = { categoryName: categoryname };
        //根据a标签上是否定义了category1Id属性来判断当前操作的是哪个商品分类级别
        if (category1id) {
          query.category1Id = category1id;
        } else if (category2id) {
          query.category2Id = category2id;
        } else if (category3id) {
          query.category3Id = category3id;
        }
        location.query = query;
        // 搜索栏的关键字是通过params参数keyword传递过来的
        if (this.$route.params){
            location.params = this.$route.params
        }
        // 编程式导航，完成三级联动菜单跳转到Search页面
        this.$router.push(location);
      }
    },
    // 当鼠标移入全部商品分类的时候，显示商品分类
    enterShow() {
      this.show = true;
    },
    leaveShow() {
      if (this.$route.path != "/home") {
        this.show = false;
      }
      this.currentIndex = -1;
    },
  },
  mounted() {
    // 移动到App组件以防每次跳转都要重新请求网络数据
    this.$store.dispatch("categoryList");
    // 当TypeNav不是从Home路由跳转的，则进行隐藏
    if (this.$route.path != "/home") {
      this.show = false;
    }
  },
  computed: {
    ...mapState({
      categoryList: (state) => {
        //state是大仓库的state
        return state.home.categoryList;
      },
    }),
  },
};
</script>

<style lang='less' scoped>
.type-nav {
  border-bottom: 2px solid #e1251b;

  .container {
    width: 1200px;
    margin: 0 auto;
    display: flex;
    position: relative;

    .all {
      width: 210px;
      height: 45px;
      background-color: #e1251b;
      line-height: 45px;
      text-align: center;
      color: #fff;
      font-size: 14px;
      font-weight: bold;
    }

    .nav {
      a {
        height: 45px;
        margin: 0 22px;
        line-height: 45px;
        font-size: 16px;
        color: #333;
      }
    }

    .sort {
      position: absolute;
      left: 0;
      top: 45px;
      width: 210px;
      height: 461px;
      position: absolute;
      background: #fafafa;
      z-index: 999;

      .all-sort-list2 {
        .item {
          h3 {
            line-height: 30px;
            font-size: 14px;
            font-weight: 400;
            overflow: hidden;
            padding: 0 20px;
            margin: 0;

            a {
              color: #333;
            }
          }

          .item-list {
            display: none;
            position: absolute;
            width: 734px;
            min-height: 460px;
            background: #f7f7f7;
            left: 210px;
            border: 1px solid #ddd;
            top: 0;
            z-index: 9999 !important;

            .subitem {
              float: left;
              width: 650px;
              padding: 0 4px 0 8px;

              dl {
                border-top: 1px solid #eee;
                padding: 6px 0;
                overflow: hidden;
                zoom: 1;

                &.fore {
                  border-top: 0;
                }

                dt {
                  float: left;
                  width: 54px;
                  line-height: 22px;
                  text-align: right;
                  padding: 3px 6px 0 0;
                  font-weight: 700;
                }

                dd {
                  float: left;
                  width: 415px;
                  padding: 3px 0 0;
                  overflow: hidden;

                  em {
                    float: left;
                    height: 14px;
                    line-height: 14px;
                    padding: 0 8px;
                    margin-top: 5px;
                    border-left: 1px solid #ccc;
                  }
                }
              }
            }
          }
        }

        .cur {
          background-color: skyblue;
        }
      }
    }

    // 当transition的命名是sort时，过渡动画类名为sort-enter代替默认的v-enter
    .sort-enter{
        height: 0px;
    }
    .sort-enter-{
        height: 461px;
    }
    .sort-enter-active{
        transition: all .5s linear;
    }
  }
}
</style>