import { define, defineStore } from "pinia";

export const useUserStore = defineStore("user",{
    // State
    state:()=>({
        user_id: "",
        user_name: "",
        first_name: "",
        last_name: ""
    }),

    // Action
    actions: {
        changeName(state) {
            state.user_name = "Data";
        }
    },

    // Getter
    getters: {
        FullName () {
            return this.first_name + " " + this.last_name;
        }
    }

});