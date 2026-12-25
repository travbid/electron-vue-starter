<template>
  <div class="about">
    <h1>This is an about page</h1>
    <input v-model="a" /> + <input v-model="b" /> = <span>{{ ans }}</span>
    <div>{{ errMsg }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import Proc from "@/api/proc";

const a = ref("0");
const b = ref("0");
const ans = ref<number | null>(0);
const errMsg = ref("");

watch(a, (val) => {
	errMsg.value = "";
	const na = parseInt(val);
	const nb = parseInt(b.value);
	Proc.call(na, nb).then((res: number | null) => {
		if (res === null) {
			errMsg.value = "(The left side uses Native Modules, so won't work in renderer-only mode)";
		}
		ans.value = res;
	}).catch((reason: unknown) => console.log("adder catch:", reason));
});

watch(b, (val) => {
	ans.value = parseInt(a.value) + parseInt(val);
});
</script>
