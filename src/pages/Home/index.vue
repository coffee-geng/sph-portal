<template>
    <div>
        <TypeNav />
        <ListContainer />
        <Recommend />
        <Rank />
        <Like />
        <Floor v-for="(floor,index) in floorList" :key="floor.id" :floorData="floor"/>
        <Brand />
    </div>
</template>

<script>
    import ListContainer from '@/pages/Home/ListContainer'
    import Recommend from '@/pages/Home/Recommend'
    import Rank from '@/pages/Home/Rank'
    import Like from '@/pages/Home/Like'
    import Floor from '@/pages/Home/Floor'
    import Brand from '@/pages/Home/Brand'

    import { mapState } from 'vuex'

    export default {
        name: 'Home',
        components:{
            ListContainer,
            Recommend,
            Rank,
            Like,
            Floor,
            Brand
        },
        computed:{
            ...mapState({
                floorList: (state) => state.home.floorList
            })
        },
        mounted(){
            this.$store.dispatch('getFloorList')
            this.$store.dispatch('getUserInfo')
        }
    }
</script>

<style lang='less' scoped>

</style>