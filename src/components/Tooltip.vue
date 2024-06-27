<template>
	<NTooltip :placement="left" trigger="hover">
		<template #trigger>
			<span> {{ title }} </span>
		</template>
	{{ title }}
	</NTooltip>
</template>

<script lang="ts" setup>
import { withDefaults,  ref, watch, nextTick, onMounted } from 'vue'
import { NTooltip } from 'naive-ui'

type PropsType = {
	left?: string
	title: string
	text?: string
}

const props = withDefaults(defineProps<PropsType>(), {
	title: 'title',
	text: '',
	left: 'top',
})

const deafultText = ref('')
watch([() => props.title], () => {
	nextTick(() => {
		if (!props.text) {
			deafultText.value = props.title
		}
	})
})
onMounted(() => {
  console.log(props.title, 'props.title', props.text);
  
	if (!props.text) {
		deafultText.value = props.title
	}
})
</script>
