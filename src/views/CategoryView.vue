<template>
    <div>
        <h1>This is Catagory Page</h1>
        <v-col cols="12" md="12" sm="12">
            <v-btn @click="handleAdd()" rounded="xs" color="success">
                <v-icon>mdi-plus</v-icon> Add Product
            </v-btn>
        </v-col>
    </div>
</template>

<script>
export default {
    name: "CategoryView",
    data() {
        return {
            category: ""
        }
    },

    
}
</script>

<style lang="scss" scoped></style>