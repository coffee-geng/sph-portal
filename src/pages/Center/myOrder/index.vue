<template>
    <div class="order-right">
          <div class="order-content">
            <div class="title">
              <h3>我的订单</h3>
            </div>
            <div class="chosetype">
              <table>
                <thead>
                  <tr>
                    <th width="29%">商品</th>
                    <th width="31%">订单详情</th>
                    <th width="13%">收货人</th>
                    <th>金额</th>
                    <th>状态</th>
                    <th>操作</th>
                  </tr>
                </thead>
              </table>
            </div>
            <div class="orders">

              <table class="order-item" v-for="(order,index) in myOrder.records" :key="order.id">
                <thead>
                  <tr>
                    <th colspan="5">
                      <span class="ordertitle">{{order.createTime}}　订单编号：{{ order.outTradeNo }} <span
                          class="pull-right delete"><img src="../images/delete.png"></span></span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(cart,index) in order.orderDetailList" :key="cart.id">
                    <td width="60%">
                      <div class="typographic">
                        <img :src="cart.imgUrl" :style="{width:'100px', height:'100px'}">
                        <a href="#" class="block-text">{{ cart.skuName }}</a>
                        <span>x{{ cart.skuNum }}</span>
                        <a href="#" class="service">售后申请</a>
                      </div>
                    </td>
                    <!-- 因为v-for遍历订单的商品列表，所以下面的<td>标签会生成N次。但是这里使用了合并单元格rowspan=N，即N行的<td>会合并成一行。 -->
                    <!-- 此时，这个合并单元格会因为N次遍历，绘制N次，而项目中只需要显示第一次遍历的合并单元格，其他N-1次遍历的合并单元格是不需要的，所以这里使用v-if进行控制。 -->
                    <td :rowspan="order.orderDetailList.length" v-if="index==1" width="8%" class="center">{{ order.consignee }}</td>
                    <td :rowspan="order.orderDetailList.length" v-if="index==1" width="13%" class="center">
                      <ul class="unstyled">
                        <li>总金额¥{{ order.totalAmount }}</li>
                        <li>在线支付</li>

                      </ul>
                    </td>
                    <td :rowspan="order.orderDetailList.length" v-if="index==1" width="8%" class="center">
                      <a href="#" class="btn">{{ order.orderStatusName }} </a>
                    </td>
                    <td :rowspan="order.orderDetailList.length" v-if="index==1" width="13%" class="center">
                      <ul class="unstyled">
                        <li>
                          <a href="mycomment.html" target="_blank">评价|晒单</a>
                        </li>

                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>

            </div>
            <div class="choose-order">
              <Pagination :pageNo="pageNo" :pageSize="pageSize" :total="order.total" :continues="5"
                @selectPage="selectPage"/>
            </div>
          </div>
          <!--猜你喜欢-->
          <div class="like">
            <h4 class="kt">猜你喜欢</h4>
            <ul class="like-list">
              <li class="likeItem">
                <div class="p-img">
                  <img src="../images/itemlike01.png" />
                </div>
                <div class="attr">
                  <em>DELL戴尔Ins 15MR-7528SS 15英寸 银色 笔记本</em>
                </div>
                <div class="price">
                  <em>¥</em>
                  <i>3699.00</i>
                </div>
                <div class="commit">已有6人评价
                </div>
              </li>
              <li class="likeItem">
                <div class="p-img">
                  <img src="../images/itemlike02.png" />
                </div>
                <div class="attr">
                  Apple苹果iPhone 6s/6s Plus 16G 64G 128G
                </div>
                <div class="price">
                  <em>¥</em>
                  <i>4388.00</i>
                </div>
                <div class="commit">已有700人评价
                </div>
              </li>
              <li class="likeItem">
                <div class="p-img">
                  <img src="../images/itemlike03.png" />
                </div>
                <div class="attr">DELL戴尔Ins 15MR-7528SS 15英寸 银色 笔记本
                </div>
                <div class="price">
                  <em>¥</em>
                  <i>4088.00</i>
                </div>
                <div class="commit">已有700人评价
                </div>
              </li>
              <li class="likeItem">
                <div class="p-img">
                  <img src="../images/itemlike04.png" />
                </div>
                <div class="attr">DELL戴尔Ins 15MR-7528SS 15英寸 银色 笔记本
                </div>
                <div class="price">
                  <em>¥</em>
                  <i>4088.00</i>
                </div>
                <div class="commit">已有700人评价
                </div>
              </li>
            </ul>
          </div>
        </div>
</template>

<script>
    export default {
        name:'MyOrder',

        data(){
            return {
                pageNo:1,
                pageSize:3,
                myOrder:{} //存储API返回的我的订单数据
            }
        },

        methods:{
            async getData(){
                let result = await this.$API.reqMyOrderList(this.pageNo, this.pageSize)
                if (result == 200){
                    this.myOrder = result.data
                }
            },
            selectPage(pageNo){
                this.pageNo = pageNo
                this.getData()
            }
        },

        mounted(){
            this.getData()
        }
    }
</script>

<style lang='less' scoped>

</style>