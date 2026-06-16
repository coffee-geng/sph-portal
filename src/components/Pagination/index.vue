<template>
    <div class="pagination">
        <button :disabled="pageNo <= 1" @click="prevPage">上一页</button>
        <button v-if="continuesNums.start > 1" :class="{active: pageNo == 1}"
            @click="gotoPage(1)">1</button>
        <button v-if="continuesNums.start > 2">···</button>

        <!-- 分页器中间部分 -->
        <button v-for="page in continuesNums.pages" :key="page" v-if="page >= continuesNums.start"
            :class="{active: pageNo == page}" @click="gotoPage(page)">{{ page }}</button>

        <button v-if="continuesNums.end < totalPage - 1">···</button>
        <button v-if="continuesNums.end < totalPage" :class="{active: pageNo == totalPage}"
        @click="gotoPage(totalPage)">{{ totalPage }}</button>
        <button :disabled="pageNo >= totalPage" @click="nextPage">下一页</button>

        <button style="margin-left: 30px">共 {{ total }} 条</button>
    </div>
</template>

<script>
    export default {
        name: "Pagination",
        props: ['pageNo', 'pageSize', 'total', 'continues'],
        computed:{
            totalPage(){
                return Math.ceil(this.total / this.pageSize)
            },
            continuesNums(){
                const {pageNo, totalPage, continues} = this
                let start = 0, end = 0; //分页器从1开始
                let pages = [];
                if (totalPage <= continues) { // 总页数小于连续页码数
                    start = 1
                    end = this.totalPage
                }
                else {
                    start = pageNo - Math.floor(continues / 2)
                    end = pageNo + Math.floor(continues / 2)
                    // 如果计算出的连续页范围越界，则需调整连续页的起始或结束页码
                    if (start < 1){
                        start = 1
                        end = continues
                    }
                    else if (end > totalPage){
                        start = totalPage - continues + 1
                        end = totalPage
                    }
                }
                // 生成页码数组
                for (let i = start; i <= end; i++) {
                    pages.push(i);
                }
                return {start, end, pages}
            }
        },

        methods:{
            prevPage(){
                this.$emit('selectPage', this.pageNo - 1)
            },
            nextPage(){
                this.$emit('selectPage', this.pageNo + 1)
            },
            gotoPage(pageNo){
                this.$emit('selectPage', pageNo)
            }
        }
    }
</script>

<style lang="less" scoped>
    .pagination {
        text-align: center;
        button {
            margin: 0 5px;
            background-color: #f4f4f5;
            color: #606266;
            outline: none;
            border-radius: 2px;
            padding: 0 4px;
            vertical-align: top;
            display: inline-block;
            font-size: 13px;
            min-width: 35.5px;
            height: 28px;
            line-height: 28px;
            cursor: pointer;
            box-sizing: border-box;
            text-align: center;
            border: 0;

            &[disabled] {
                color: #c0c4cc;
                cursor: not-allowed;
            }

            &.active {
                cursor: not-allowed;
                background-color: #409eff;
                color: #fff;
            }
        }
    }
    
    .active {
        background: skyblue;
    }
</style>