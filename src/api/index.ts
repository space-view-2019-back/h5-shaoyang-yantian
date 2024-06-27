import defHttp from '@/service'

interface DemoType {
	status: boolean
	info: string
}
export function getName() {
	return defHttp.get<DemoType>({
		url: 'name',
	})
}
