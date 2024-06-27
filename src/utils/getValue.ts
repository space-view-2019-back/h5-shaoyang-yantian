
// 获取数值小数点后多少位
export const getValueToFixed = (value: number, number: number) => {
	return value % 1 === 0 ? value : Number(value).toFixed(number)
}

// 获取平方米 | 平方公里
export const getPFMValue = (m: number) => {
	return m > 1000000 ? getValueToFixed(m * 0.000001, 2) + 'km²' : Number(m).toFixed(2) + '㎡'
}
