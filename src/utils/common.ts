class CommonUtil {
	public static DateTimeFormat(dateTime: Date): string {
		let strDate = dateTime.getFullYear() + '-'
		strDate += this.ZeroDecimal(dateTime.getMonth() + 1)
		strDate += '-'
		strDate += this.ZeroDecimal(dateTime.getDate())
		strDate += ' '
		strDate += this.ZeroDecimal(dateTime.getHours())
		strDate += ':'
		strDate += this.ZeroDecimal(dateTime.getMinutes())
		strDate += ':'
		strDate += this.ZeroDecimal(dateTime.getSeconds())
		return strDate
	}
	public static ZeroDecimal(num: number): string {
		return num > 9 ? num.toString() : '0' + num
	}
}

export default CommonUtil
