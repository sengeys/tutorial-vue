

<script>
// Import
import moment from 'moment';

export default {
    // Name
    name: "MyMixin",

    // Method
    methods: {
        formatDate(value) {
            return moment(value).format("DD/MM/YYYY");
        }
    },
}
</script>

<style>

</style>