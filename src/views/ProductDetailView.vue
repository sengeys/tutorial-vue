<template>
    <div>
        <p> Product ID : {{ productId }}</p>
        <p> Product ID : {{ productName }}</p>

        <p> ID by Prop : {{ id }}</p>
        <p> Name by Prop : {{ name }}</p>
    </div>
</template>

<script>
    export default {
        name : "ProductDetailView",

        props: {
            id: {
                type: String,
                default: ""
            },

            name: {
                type: String,
                default: ""
            },
        },

        data() {
            return {
                productDoc: {},
                productId : "",
                productName : ""
            }
        },

        created () {
            let vm = this;
            vm.productId = vm.$route.params.id;
            vm.productName = vm.$route.params.name;
        },
    }
</script>

<style lang="scss" scoped>

</style>