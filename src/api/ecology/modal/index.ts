export type getTotalInfoModal = {
	生态修复类: number
	其他: number
	生态破坏类: number
	[key: string]: number
}

export type getChangeTotalModal = {
	name: string
	count: number
}

export type getChangeTotalQuery = {
	node: string
	type: string
}

export type getTimeListModal = {
	id: string
	type: 3
	time: string
	label: string
	insertTime: string
	expInfo: string
}
